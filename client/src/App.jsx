import { Routes, Route } from 'react-router-dom';
import StudentLayout from './components/layout/StudentLayout';
import AdminLayout from './components/layout/AdminLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import NotFoundPage from './pages/NotFoundPage';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import QuizListPage from './pages/student/QuizList';
import QuizDetailPage from './pages/student/QuizDetail';
import QuizTakingPage from './pages/student/QuizTaking';
import QuizResultsPage from './pages/student/QuizResults';
import QuizHistoryPage from './pages/student/QuizHistory';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminQuizListPage from './pages/admin/QuizList';
import CreateQuizPage from './pages/admin/CreateQuiz';
import EditQuizPage from './pages/admin/EditQuiz';
import StudentListPage from './pages/admin/Students';
import StudentDetailPage from './pages/admin/StudentDetail';
import AdminResultsPage from './pages/admin/Results';
import ProfilePage from './pages/Profile';
import SettingsPage from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Student routes */}
      <Route element={<StudentLayout />}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/quizzes" element={<QuizListPage />} />
        <Route path="/quizzes/:id" element={<QuizDetailPage />} />
        <Route path="/quizzes/:id/take" element={<QuizTakingPage />} />
        <Route path="/quizzes/:id/results/:attemptId" element={<QuizResultsPage />} />
        <Route path="/history" element={<QuizHistoryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Admin routes */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/quizzes" element={<AdminQuizListPage />} />
        <Route path="/admin/quizzes/new" element={<CreateQuizPage />} />
        <Route path="/admin/quizzes/:id/edit" element={<EditQuizPage />} />
        <Route path="/admin/students" element={<StudentListPage />} />
        <Route path="/admin/students/:id" element={<StudentDetailPage />} />
        <Route path="/admin/results" element={<AdminResultsPage />} />
        <Route path="/admin/profile" element={<ProfilePage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
