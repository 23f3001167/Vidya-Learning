import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { StudentOnboardingPage } from '../pages/StudentOnboardingPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ProfilePage } from '../pages/ProfilePage';
import { CoursesPage } from '../pages/CoursesPage';
import { SubjectDetailsPage } from '../pages/SubjectDetailsPage';
import { ChapterReaderPage } from '../pages/ChapterReaderPage';
import { BookmarksPage } from '../pages/BookmarksPage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { SettingsPage } from '../pages/SettingsPage';
import { ContactPage } from '../pages/ContactPage';
import { StudyMaterialsPage } from '../pages/StudyMaterialsPage';
import { ProtectedRoute } from './ProtectedRoute';

export function AppRouter() {
  return (
    <Routes>
        {/* Public Landing & Marketing Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Student Onboarding */}
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <StudentOnboardingPage />
            </ProtectedRoute>
          }
        />

        {/* Authenticated Student Portal */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:classId/:subjectId" element={<SubjectDetailsPage />} />
          <Route
            path="/courses/:classId/:subjectId/materials"
            element={<StudyMaterialsPage />}
          />
          <Route
            path="/courses/:classId/:subjectId/:chapterId"
            element={<ChapterReaderPage />}
          />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
  );
}
