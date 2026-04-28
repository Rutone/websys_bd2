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
import SchoolInfo from './pages/Teacher/teacherSchoolInfo';
import StudentSchool from './pages/Student/studentSchoolInfo';
import StudentSchoolList from './pages/Student/studentSchoolList';  
import SysAdminSchoolView from './pages/Admin/sysAdminSchoolView';

export default function App() {
  const { user } = useContext(UserContext);

  const getRedirectPath = () => {
    if (!user) return "/layout/login";
    return "/team1/home"; 
  };

  return (
    <Routes>
      {/* Нэвтрэх хэсэг */}
      <Route path="layout/login" element={user ? <Navigate to="team1/home" replace /> : <Login />} />

      {/* TEAM 1 - Үндсэн замууд (Nested Routes) */}
      <Route path="team1">
        
        {/* Нүүр хуудас */}
        <Route path="home" element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'schoolAdmin']}>
            <Home />
          </ProtectedRoute>
        } />

        {/* --- СУРГУУЛИЙН ХЭСЭГ (ОЮУТАН/БАГШ ХАРАХ) --- */}
        <Route path="school-list" element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'schoolAdmin']}>
            <StudentSchoolList />
          </ProtectedRoute>
        } />

        <Route path="school/:id" element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'schoolAdmin']}>
            <StudentSchool />
          </ProtectedRoute>
        } />

        {/* --- АДМИНЫ ХЭСЭГ --- */}
        <Route path="sysAdmin" element={
          <ProtectedRoute roles={['admin']}>
            <SystemAdminDashboard />
          </ProtectedRoute>
        } />

      <Route path="sysAdmin/schools/:id" element={
  <ProtectedRoute roles={['admin']}>
    <SysAdminSchoolView />
  </ProtectedRoute>
} />

        <Route path="schoolAdmin" element={
          <ProtectedRoute roles={['schoolAdmin']}>
            <SchoolAdminDashboard />
          </ProtectedRoute>
        } />

        {/* --- ХИЧЭЭЛИЙН ХЭСЭГ --- */}
        <Route path="courses/:courseId" element={
          <ProtectedRoute roles={['student']}>
            <StudentSubject />
          </ProtectedRoute>
        } />

        <Route path="teacher/courses/create" element={
          <ProtectedRoute roles={['teacher']}>
            <TeacherCreate />
          </ProtectedRoute>
        } />
        
        <Route path="teacher/courses/:course_id" element={
          <ProtectedRoute roles={['teacher']}>
            <TeacherPage />
          </ProtectedRoute>
        } />
        
        <Route path="teacher/courses/:course_id/edit" element={
          <ProtectedRoute roles={['teacher']}>
            <TeacherSubjectEdit />
          </ProtectedRoute>
        } />
      </Route>

      {/* Үндсэн замуудын чиглүүлэг (Redirects) */}
      <Route path="/" element={<Navigate to={getRedirectPath()} replace />} />
      <Route path="*" element={<Navigate to={getRedirectPath()} replace />} />
    </Routes>
  );
}