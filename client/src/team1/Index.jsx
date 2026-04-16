import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Example from "./Example";
import CoursePage from "./pages/Student/studentSubject"; 
import TeacherCreate from "./pages/Teacher/teacherCreate";
import TeacherPage from "./pages/Teacher/teacherSubject";
import TeacherSubjectEdit from "./pages/Teacher/teacherSubjectEdit";
import SystemAdminDashboard from "./pages/Admin/admin";
import SchoolAdminDashboard from "./pages/Admin/schoolAdmin";
import SchoolInfo from "./pages/Teacher/teacherSchoolInfo";
import EditSchoolInfo from "./pages/Teacher/teacherSchoolEdit";
import StudentSchool from "./pages/Student/studentSchoolInfo";
import TeacherCourseEdit from "./pages/Teacher/teacherCourseEdit";
const Index = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        
        <Route path="example" element={<Example />} />
        <Route path="/courses/:course_id" element={<CoursePage />} />
        <Route path="/courses/create" element={<TeacherCreate />} />
        <Route path="/courses/:course_id" element={<TeacherPage />} />
        <Route path="/courses/:course_id/edit" element={<TeacherSubjectEdit />} />
        <Route path="/admin-test" element={<SystemAdminDashboard />} />
        <Route path="/systemAdmin-test" element={<SchoolAdminDashboard />} />
        <Route path="/school/:school_id" element={<SchoolInfo/>} />
        <Route path="/school/:school_id/edit" element={<EditSchoolInfo/>} />
        <Route path="/student/:course_id" element={<StudentSchool/>} />
        <Route path="/teacher/courses/:course_id/edit" element={<TeacherCourseEdit />} />
      </Route>
    </Routes>
  );
};

export default Index;