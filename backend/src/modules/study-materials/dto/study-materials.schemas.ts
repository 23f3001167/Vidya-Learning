import { z } from "zod";

const pagination = {
  page: z.coerce.number().int().min(1).max(100000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
};

export const studentListQuerySchema = z.object(pagination);
export type StudentListQuery = z.infer<typeof studentListQuerySchema>;
