import { CURRICULUM_DATA } from '../data/curriculum';
import { apiClient } from './apiClient';

// Live PostgreSQL-hydrated cache keyed by classId / subjectId / chapterId.
// Starts with static curriculum only for initial synchronous fallback when offline.
let classesCache = CURRICULUM_DATA.map((cls) => ({
  ...cls,
  subjects: [...(cls.subjects || [])],
}));

const loadedClasses = new Set();
const loadedSubjects = new Set();
const loadedChapters = new Set();

function normalizeSection(sec, fallbackSection) {
  return {
    ...(fallbackSection || {}),
    ...sec,
    content: sec.content ?? sec.contentMarkdown ?? fallbackSection?.content ?? '',
    contentMarkdown: sec.contentMarkdown ?? sec.content ?? fallbackSection?.content ?? '',
    keyPoints: Array.isArray(sec.keyPoints)
      ? sec.keyPoints
      : fallbackSection?.keyPoints || [],
    diagrams: Array.isArray(sec.diagrams)
      ? sec.diagrams
      : fallbackSection?.diagrams || [],
  };
}

function normalizeChapter(ch, fallbackChapter) {
  const incomingSections = Array.isArray(ch.sections) ? ch.sections : null;
  const fallbackSections = fallbackChapter?.sections || [];
  const sections = incomingSections
    ? incomingSections.map((sec) =>
        normalizeSection(
          sec,
          fallbackSections.find((f) => f.id === sec.id)
        )
      )
    : fallbackSections;

  return {
    ...(fallbackChapter || {}),
    ...ch,
    sections,
    sectionCount: ch.sectionCount ?? sections.length ?? fallbackChapter?.sectionCount ?? 0,
    learningGoals: Array.isArray(ch.learningGoals)
      ? ch.learningGoals
      : fallbackChapter?.learningGoals || [],
  };
}

function normalizeSubject(sub, fallbackSubject) {
  const incomingChapters = Array.isArray(sub.chapters) ? sub.chapters : null;
  const fallbackChapters = fallbackSubject?.chapters || [];
  const chapters = incomingChapters
    ? incomingChapters.map((ch) =>
        normalizeChapter(
          ch,
          fallbackChapters.find((f) => f.id === ch.id)
        )
      )
    : fallbackChapters;

  return {
    ...(fallbackSubject || {}),
    ...sub,
    name: sub.name || sub.title || fallbackSubject?.name || '',
    title: sub.title || sub.name || fallbackSubject?.title || '',
    chapters,
    totalChapters: sub.totalChapters ?? chapters.length,
  };
}

function upsertClass(cls) {
  const idx = classesCache.findIndex((c) => c.id === cls.id);
  if (idx === -1) {
    classesCache = [...classesCache, { ...cls, subjects: cls.subjects || [] }];
    return;
  }
  classesCache[idx] = {
    ...classesCache[idx],
    ...cls,
    subjects: cls.subjects?.length ? cls.subjects : classesCache[idx].subjects || [],
  };
}

function upsertSubject(classId, subject) {
  const clsIdx = classesCache.findIndex((c) => c.id === classId);
  if (clsIdx === -1) return;
  const existing = classesCache[clsIdx].subjects || [];
  const subIdx = existing.findIndex((s) => s.id === subject.id);
  const nextSub = normalizeSubject(subject, subIdx >= 0 ? existing[subIdx] : undefined);
  const nextSubjects =
    subIdx === -1
      ? [...existing, nextSub]
      : existing.map((s, i) => (i === subIdx ? nextSub : s));
  classesCache[clsIdx] = { ...classesCache[clsIdx], subjects: nextSubjects };
}

function upsertChapter(classId, subjectId, chapter) {
  const clsIdx = classesCache.findIndex((c) => c.id === classId);
  if (clsIdx === -1) return;
  const subjects = classesCache[clsIdx].subjects || [];
  const subIdx = subjects.findIndex((s) => s.id === subjectId);
  if (subIdx === -1) return;
  const existingChapters = subjects[subIdx].chapters || [];
  const chIdx = existingChapters.findIndex((c) => c.id === chapter.id);
  const nextCh = normalizeChapter(chapter, chIdx >= 0 ? existingChapters[chIdx] : undefined);
  const nextChapters =
    chIdx === -1
      ? [...existingChapters, nextCh]
      : existingChapters.map((c, i) => (i === chIdx ? nextCh : c));
  const nextSubjects = subjects.map((s, i) =>
    i === subIdx ? { ...s, chapters: nextChapters } : s
  );
  classesCache[clsIdx] = { ...classesCache[clsIdx], subjects: nextSubjects };
}

export const getClasses = () => classesCache;

export const getClassById = (classId) => {
  if (!classId) return classesCache[0];
  return classesCache.find((c) => c.id === classId) || classesCache[0];
};

export const getSubjectsByClass = (classId) => {
  const schoolClass = getClassById(classId);
  return schoolClass ? schoolClass.subjects : [];
};

export const getSubjectById = (classId, subjectId) => {
  const schoolClass = getClassById(classId);
  return schoolClass?.subjects.find((s) => s.id === subjectId);
};

export const getChapterById = (classId, subjectId, chapterId) => {
  const schoolClass = getClassById(classId);
  const subject = schoolClass?.subjects.find((s) => s.id === subjectId);
  const chapter = subject?.chapters.find((c) => c.id === chapterId);
  return { schoolClass, subject, chapter };
};

export async function loadClassesFromApi(force = false) {
  if (!force && loadedClasses.has('__all__')) return classesCache;
  try {
    const res = await apiClient.get('/api/v1/curriculum/classes');
    if (Array.isArray(res.data) && res.data.length > 0) {
      res.data.forEach(upsertClass);
      loadedClasses.add('__all__');
    }
  } catch {
    // Keep existing cache when offline
  }
  return classesCache;
}

export async function loadClassCurriculumFromApi(classId, force = false) {
  const targetClassId = classId || 'class-10';
  if (!force && loadedClasses.has(targetClassId)) {
    return {
      schoolClass: getClassById(targetClassId),
      subjects: getSubjectsByClass(targetClassId),
    };
  }
  try {
    await loadClassesFromApi(force);
    const subRes = await apiClient.get(
      `/api/v1/curriculum/classes/${encodeURIComponent(targetClassId)}/subjects`
    );
    if (Array.isArray(subRes.data)) {
      const detailedSubjects = await Promise.all(
        subRes.data.map(async (sub) => {
          try {
            const detail = await apiClient.get(
              `/api/v1/curriculum/subjects/${encodeURIComponent(sub.id)}`
            );
            loadedSubjects.add(sub.id);
            return detail.data;
          } catch {
            return sub;
          }
        })
      );
      detailedSubjects.forEach((sub) => upsertSubject(targetClassId, sub));
      loadedClasses.add(targetClassId);
    }
  } catch {
    // Keep existing cache when offline
  }
  return {
    schoolClass: getClassById(targetClassId),
    subjects: getSubjectsByClass(targetClassId),
  };
}

export async function loadSubjectFromApi(classId, subjectId, force = false) {
  const targetClassId = classId || 'class-10';
  if (!subjectId) return { schoolClass: getClassById(targetClassId), subject: undefined };
  if (!force && loadedSubjects.has(subjectId)) {
    return {
      schoolClass: getClassById(targetClassId),
      subject: getSubjectById(targetClassId, subjectId),
    };
  }
  try {
    await loadClassesFromApi();
    const res = await apiClient.get(
      `/api/v1/curriculum/subjects/${encodeURIComponent(subjectId)}`
    );
    if (res.data) {
      upsertSubject(targetClassId, res.data);
      loadedSubjects.add(subjectId);
    }
  } catch {
    // Keep existing cache when offline
  }
  return {
    schoolClass: getClassById(targetClassId),
    subject: getSubjectById(targetClassId, subjectId),
  };
}

export async function loadChapterFromApi(classId, subjectId, chapterId, force = false) {
  const targetClassId = classId || 'class-10';
  if (!chapterId) return getChapterById(targetClassId, subjectId, chapterId);
  if (!force && loadedChapters.has(chapterId)) {
    return getChapterById(targetClassId, subjectId, chapterId);
  }
  try {
    await loadSubjectFromApi(targetClassId, subjectId);
    const res = await apiClient.get(
      `/api/v1/curriculum/chapters/${encodeURIComponent(chapterId)}`
    );
    if (res.data) {
      upsertChapter(
        res.data.classId || targetClassId,
        res.data.subjectId || subjectId,
        res.data
      );
      loadedChapters.add(chapterId);
    }
  } catch {
    // Keep existing cache when offline
  }
  return getChapterById(targetClassId, subjectId, chapterId);
}
