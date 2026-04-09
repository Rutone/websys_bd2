import { Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import StudentLayout from './pages/Student/StudentLayout';
import StudentDashboard from './pages/Student/StudentDashboard';
import StudentProfile from './pages/Student/StudentProfile';
import StudentCourses from './pages/Student/StudentCourses';
import StudentCourseDetail from './pages/Student/StudentCourseDetail';
import StudentTeams from './pages/Student/StudentTeams';
import StudentTeamDetail from './pages/Student/StudentTeamDetail';
import StudentExams from './pages/Student/StudentExams';
import StudentExamTake from './pages/Student/StudentExamTake';
import StudentExamResult from './pages/Student/StudentExamResult';
import TeacherLayout from './pages/Teacher/TeacherLayout';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import TeacherStudents from './pages/Teacher/TeacherStudents';
import TeacherCourses from './pages/Teacher/TeacherCourses';
import TeacherCourseForm from './pages/Teacher/TeacherCourseForm';
import TeacherTeams from './pages/Teacher/TeacherTeams';
import TeacherExams from './pages/Teacher/TeacherExams';
import TeacherExamForm from './pages/Teacher/TeacherExamForm';
import TeacherProfile from './pages/Teacher/TeacherProfile';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminReports from './pages/Admin/AdminReports';
import AdminSettings from './pages/Admin/AdminSettings';
import SchoolAdminLayout from './pages/SchoolAdmin/SchoolAdminLayout';
import SchoolAdminDashboard from './pages/SchoolAdmin/SchoolAdminDashboard';
import SchoolAdminApprovals from './pages/SchoolAdmin/SchoolAdminApprovals';
import SchoolAdminUsers from './pages/SchoolAdmin/SchoolAdminUsers';
import SchoolAdminCourses from './pages/SchoolAdmin/SchoolAdminCourses';
import SystemUserHome from './pages/SystemUser/SystemUserHome';

const BASE = '/team4';

export default function App() {
  const { currentUser } = useApp();
  const home = currentUser ? `${BASE}/${currentUser.role}` : `${BASE}/login`;

  return (
    <Routes>
      <Route index element={<Navigate to={home} replace />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />

      <Route path="student" element={<ProtectedRoute roles={['student']}><StudentLayout /></ProtectedRoute>}>
        <Route index element={<StudentDashboard />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="courses/:courseId" element={<StudentCourseDetail />} />
        <Route path="teams" element={<StudentTeams />} />
        <Route path="teams/:teamId" element={<StudentTeamDetail />} />
        <Route path="exams" element={<StudentExams />} />
        <Route path="exams/:examId/take" element={<StudentExamTake />} />
        <Route path="exams/:examId/result" element={<StudentExamResult />} />
      </Route>

      <Route path="teacher" element={<ProtectedRoute roles={['teacher']}><TeacherLayout /></ProtectedRoute>}>
        <Route index element={<TeacherDashboard />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="courses" element={<TeacherCourses />} />
        <Route path="courses/new" element={<TeacherCourseForm />} />
        <Route path="courses/:courseId/edit" element={<TeacherCourseForm />} />
        <Route path="teams" element={<TeacherTeams />} />
        <Route path="exams" element={<TeacherExams />} />
        <Route path="exams/new" element={<TeacherExamForm />} />
        <Route path="exams/:examId/edit" element={<TeacherExamForm />} />
        <Route path="profile" element={<TeacherProfile />} />
      </Route>

      <Route path="system-admin" element={<ProtectedRoute roles={['system-admin']}><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="school-admin" element={<ProtectedRoute roles={['school-admin']}><SchoolAdminLayout /></ProtectedRoute>}>
        <Route index element={<SchoolAdminDashboard />} />
        <Route path="approvals" element={<SchoolAdminApprovals />} />
        <Route path="users" element={<SchoolAdminUsers />} />
        <Route path="courses" element={<SchoolAdminCourses />} />
      </Route>

      <Route path="system-user" element={<ProtectedRoute roles={['system-user']}><SystemUserHome /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}
