import { Navigate, Route, Routes } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from './contexts/UserContext'; 
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Layout/Login';
import Home from './pages/Home'; 
import StudentSubject from './pages/Student/studentSubject'; 
import TeacherCreate from './pages/Teacher/teacherCreate'; 
import TeacherPage from './pages/Teacher/teacherSubject'; 
import TeacherSubjectEdit from './pages/Teacher/teacherSubjectEdit'; 
import SystemAdminDashboard from './pages/Admin/admin'; 
import SchoolAdminDashboard from './pages/Admin/schoolAdmin'; 

export default function App() {
  const { user } = useContext(UserContext);

  const getRedirectPath = () => {
    if (!user) return "/layout/login";
    return "/team1/home"; 
  };

  return (
    <Routes>
      <Route path="/*" element={<Navigate to={getRedirectPath()} replace />} />
      <Route path="/layout/login" element={user ? <Navigate to="/team1/home" replace /> : <Login />} />

      <Route path="team1">
        {/* Нэвтэрсэн бүх хэрэглэгчийн Home */}
        <Route path="home" element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'schoolAdmin']}>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="courses/:courseId" element={
          <ProtectedRoute roles={['student']}>
            <StudentSubject />
          </ProtectedRoute>
        } />

        <Route path="teacher">
          <Route path="courses/create" element={
            <ProtectedRoute roles={['teacher']}>
              <TeacherCreate />
            </ProtectedRoute>
          } />
          <Route path="courses/:course_id" element={
            <ProtectedRoute roles={['teacher']}>
              <TeacherPage />
            </ProtectedRoute>
          } />
          <Route path="courses/:course_id/edit" element={
            <ProtectedRoute roles={['teacher']}>
              <TeacherSubjectEdit />
            </ProtectedRoute>
          } />
        </Route>
        <Route path="admin">
          <Route path="/admin-test" element={
            <ProtectedRoute roles={['admin']}>
              <SystemAdminDashboard />
            </ProtectedRoute>
          } />
        </Route>
        <Route path="schoolAdmin">
           <Route path="/systemAdmin-test" element={
            <ProtectedRoute roles={['schoolAdmin']}>
              <SchoolAdminDashboard />
            </ProtectedRoute>
          } />
        </Route>
      </Route>

      <Route path="/*" element={<Navigate to={getRedirectPath()} replace />} />
    </Routes>
  );
}