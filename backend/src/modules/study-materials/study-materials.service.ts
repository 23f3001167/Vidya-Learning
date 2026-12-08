import { stat, unlink } from "node:fs/promises";
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { DbService } from "../../db/db.service";
import { assertStorageKey, resolveStoragePath } from "./pdf-storage";

type MaterialRow = {
  id: string;
  title: string;
  originalFilename: string;
  mimeType: string;
  fileSize: string;
  isActive: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
  subjectId: string;
  subjectName: string;
  classId: string;
  grade: number;
  className: string;
};

type StreamRow = {
  originalFilename: string;
  mimeType: string;
  fileSize: string;
  storageKey: string;
  checksum: string;
  updatedAt: Date | string;
  classId: string;
  activeClassId: string | null;
};

const MATERIAL_COLUMNS = `
  sm.id, sm.title, sm.original_filename AS "originalFilename",
  sm.mime_type AS "mimeType", sm.file_size AS "fileSize",
  sm.is_active AS "isActive", sm.created_at AS "createdAt", sm.updated_at AS "updatedAt",
  sm.subject_id AS "subjectId", s.name AS "subjectName",
  s."classId" AS "classId", sc.grade AS "grade", sc.title AS "className"`;

const MATERIAL_FROM = `
  FROM study_materials sm
  JOIN "Subject" s ON s.id = sm.subject_id
  JOIN "SchoolClass" sc ON sc.id = s."classId"`;

const toIso = (value: Date | string): string =>
  value instanceof Date ? value.toISOString() : String(value);

const toStudentDto = (row: MaterialRow) => ({
  id: row.id,
  title: row.title,
  originalFilename: row.originalFilename,
  mimeType: row.mimeType,
  fileSize: Number(row.fileSize),
  createdAt: toIso(row.createdAt),
  viewUrl: `/api/study-materials/${row.id}/view`,
  downloadUrl: `/api/study-materials/${row.id}/view?download=1`,
});

@Injectable()
export class StudyMaterialsService {
  constructor(@Inject(DbService) private readonly db: DbService) {}

  async listForStudent(
    classId: string,
    subjectId: string,
    userId: string,
    query: { page: number; limit: number }
  ) {
    const access = await this.db.queryOne<{
      subjectExists: boolean;
      activeClassId: string | null;
    }>(
      `SELECT EXISTS(
         SELECT 1 FROM "Subject" WHERE "id" = $1 AND "classId" = $2
       ) AS "subjectExists",
       (SELECT "activeClassId" FROM "StudentProfile" WHERE "userId" = $3) AS "activeClassId"`,
      [subjectId, classId, userId]
    );
    if (!access?.subjectExists) throw new NotFoundException({ error: "Subject not found for this class" });
    if (!access.activeClassId || access.activeClassId !== classId) {
      throw new BadRequestException({ error: "This material is not available for your class" });
    }

    const params = [subjectId, classId];
    const limit = query.limit ?? 20;
    const page = query.page ?? 1;
    const offset = (page - 1) * limit;
    const where = ` WHERE sm.is_active AND sm.subject_id = $1 AND s."classId" = $2`;

    const [{ rows: totalRows }, { rows }] = await Promise.all([
      this.db.query<{ count: number }>(
        `SELECT COUNT(*)::int AS count ${MATERIAL_FROM}${where}`,
        params
      ),
      this.db.query<MaterialRow>(
        `SELECT ${MATERIAL_COLUMNS} ${MATERIAL_FROM}${where}
          ORDER BY sm.created_at DESC, sm.id DESC
          LIMIT $3 OFFSET $4`,
        [...params, limit, offset]
      ),
    ]);

    const total = totalRows[0]?.count ?? 0;
    return {
      items: rows.map(toStudentDto),
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  /** Returns trusted metadata for streaming; never a filesystem path. */
  async getForStreaming(id: string, userId: string | null): Promise<{
    storageKey: string;
    originalFilename: string;
    mimeType: string;
    fileSize: number;
    checksum: string;
    updatedAt: string;
  }> {
    const row = await this.db.queryOne<StreamRow>(
      `SELECT sm.original_filename AS "originalFilename", sm.mime_type AS "mimeType",
              sm.file_size AS "fileSize", sm.storage_key AS "storageKey",
              sm.checksum, sm.updated_at AS "updatedAt", s."classId" AS "classId",
              (SELECT "activeClassId" FROM "StudentProfile" WHERE "userId" = $2) AS "activeClassId"
         FROM study_materials sm
         JOIN "Subject" s ON s.id = sm.subject_id
        WHERE sm.id = $1 AND sm.is_active`,
      [id, userId]
    );
    if (!row) throw new NotFoundException({ error: "Study material not found" });

    assertStorageKey(row.storageKey);
    if (row.activeClassId !== row.classId) {
      throw new BadRequestException({ error: "This material is not available for your class" });
    }

    const filePath = resolveStoragePath(row.storageKey);
    const fileStat = await stat(filePath).catch(() => null);
    if (!fileStat?.isFile()) {
      throw new NotFoundException({ error: "Study material file is unavailable" });
    }

    return {
      storageKey: row.storageKey,
      originalFilename: row.originalFilename,
      mimeType: row.mimeType,
      fileSize: fileStat.size,
      checksum: row.checksum,
      updatedAt: toIso(row.updatedAt),
    };
  }
}

/** Used by the streaming controller to get the checked absolute path. */
export const streamFilePath = (storageKey: string): string => resolveStoragePath(storageKey);

/** Kept for tests that need to assert the physical file is gone. */
export const fileExists = async (storageKey: string): Promise<boolean> => {
  const path = resolveStoragePath(storageKey);
  return stat(path).then(() => true).catch(() => false);
};

export const removePhysicalFile = async (storageKey: string): Promise<void> =>
  unlink(resolveStoragePath(storageKey)).catch(() => undefined);
