import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  getClasses,
  syncChapterFromApi,
  syncClassCurriculumFromApi,
  syncClassesFromApi,
  syncSectionFromApi,
  syncSubjectFromApi,
} from '../../services/curriculumService';
import { SchoolClass, Subject, Chapter, Section } from '../../types/curriculum';

export interface CurriculumState {
  classes: SchoolClass[];
  activeClassId: string;
  selectedSubject: Subject | null;
  selectedChapter: Chapter | null;
  selectedSection: Section | null;
  loading: boolean;
  error: string | null;
}

const initialState: CurriculumState = {
  classes: getClasses(),
  activeClassId: 'class-8',
  selectedSubject: null,
  selectedChapter: null,
  selectedSection: null,
  loading: false,
  error: null,
};

export const fetchClassesThunk = createAsyncThunk(
  'curriculum/fetchClasses',
  async () => {
    const classes = await syncClassesFromApi();
    return [...classes];
  }
);

export const fetchSubjectsThunk = createAsyncThunk(
  'curriculum/fetchSubjects',
  async (classId: string) => {
    const schoolClass = await syncClassCurriculumFromApi(classId);
    return {
      classId,
      subjects: schoolClass?.subjects || [],
      classes: [...getClasses()],
    };
  }
);

export const fetchSubjectThunk = createAsyncThunk(
  'curriculum/fetchSubject',
  async (subjectId: string) => {
    const res = await syncSubjectFromApi(subjectId);
    return {
      subject: res?.subject || null,
      classes: [...getClasses()],
    };
  }
);

export const fetchChapterThunk = createAsyncThunk(
  'curriculum/fetchChapter',
  async (chapterId: string) => {
    const res = await syncChapterFromApi(chapterId);
    return {
      chapter: res?.chapter || null,
      classes: [...getClasses()],
    };
  }
);

export const fetchSectionThunk = createAsyncThunk(
  'curriculum/fetchSection',
  async (sectionId: string) => {
    const res = await syncSectionFromApi(sectionId);
    return {
      section: res?.section || null,
      classes: [...getClasses()],
    };
  }
);

const curriculumSlice = createSlice({
  name: 'curriculum',
  initialState,
  reducers: {
    setActiveClassId: (state, action: PayloadAction<string>) => {
      state.activeClassId = action.payload;
    },
    clearCurriculumSelections: (state) => {
      state.selectedSubject = null;
      state.selectedChapter = null;
      state.selectedSection = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchClassesThunk.fulfilled, (state, action) => {
      if (action.payload && action.payload.length > 0) {
        state.classes = action.payload;
      }
    });
    builder.addCase(fetchSubjectsThunk.fulfilled, (state, action) => {
      if (action.payload?.classes?.length > 0) {
        state.classes = action.payload.classes;
      }
    });
    builder.addCase(fetchSubjectThunk.fulfilled, (state, action) => {
      if (action.payload?.classes?.length > 0) {
        state.classes = action.payload.classes;
      }
      state.selectedSubject = action.payload.subject;
    });
    builder.addCase(fetchChapterThunk.fulfilled, (state, action) => {
      if (action.payload?.classes?.length > 0) {
        state.classes = action.payload.classes;
      }
      state.selectedChapter = action.payload.chapter;
    });
    builder.addCase(fetchSectionThunk.fulfilled, (state, action) => {
      if (action.payload?.classes?.length > 0) {
        state.classes = action.payload.classes;
      }
      state.selectedSection = action.payload.section;
    });
  },
});

export const { setActiveClassId, clearCurriculumSelections } = curriculumSlice.actions;
export default curriculumSlice.reducer;
