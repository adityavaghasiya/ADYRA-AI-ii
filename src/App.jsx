import { Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AppLayout from './components/layout/AppLayout'
import LearningLayout from './components/layout/LearningLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import { Landing } from './pages/Landing'
import Auth from './pages/Auth'
import {
  AITutorPage, LearnerProfilePage, LearningCategoryPage, MyLearningHub,
  PersonalizedDashboard, SubjectsPage,
} from './pages/PersonalizedLearning'
import {
  AchievementsPage, AssistantPage, CourseDetailsPage, CoursesPage, FlashcardsPage, LearnPage, MyLearning,
  NotesPage, PlannerPage, ProgressPage, ProfilePage, QuizPage, RoleDashboard, StudentDashboard,
} from './pages/ProductPages'

export default function App() {
  return <>
    <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontFamily: 'DM Sans, sans-serif' } }} />
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route path="/forgot-password" element={<Auth mode="forgot" />} />
      <Route path="/reset-password" element={<Auth mode="reset" />} />
      <Route path="/onboarding" element={<Navigate to="/personalized-dashboard" replace />} />
      <Route element={<LearningLayout />}>
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/learning/:slug" element={<LearningCategoryPage />} />
        <Route path="/ai-tutor" element={<AITutorPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/personalized-dashboard" element={<PersonalizedDashboard />} />
          <Route path="/my-learning-hub" element={<MyLearningHub />} />
          <Route path="/profile-hub" element={<LearnerProfilePage />} />
        </Route>
      </Route>
      <Route element={<AppLayout />}>
        <Route path="/app" element={<StudentDashboard />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/categories" element={<CoursesPage />} />
        <Route path="/course/:id" element={<CourseDetailsPage />} />
        <Route path="/my-learning" element={<MyLearning />} />
        <Route path="/learn/:id" element={<LearnPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/instructor" element={<RoleDashboard role="instructor" />} />
        <Route path="/admin" element={<RoleDashboard role="admin" />} />
        <Route path="/search" element={<CoursesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
}
