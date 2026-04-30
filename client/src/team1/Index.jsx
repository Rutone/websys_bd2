import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Example from "./Example";
import CoursePage from "./pages/Student/studentSubject"; 
import TeacherCreate from "./pages/Teacher/teacherCreate";
import TeacherPage from "./pages/Teacher/teacherSubject";
import TeacherSubjectEdit from "./pages/Teacher/teacherSubjectEdit";
import SystemAdminDashboard from "./pages/Admin/sysAdmin";
import SchoolAdminDashboard from "./pages/Admin/schoolAdmin";
import SchoolInfo from "./pages/Teacher/teacherSchoolInfo";
import EditSchoolInfo from "./pages/Teacher/teacherSchoolEdit";
import StudentSchool from "./pages/Student/studentSchoolInfo";
import TeacherCourseEdit from "./pages/Teacher/teacherCourseEdit";
import StudentSchoolList from "./pages/Student/studentSchoolList";
import SysAdminSchoolView from "./pages/Admin/sysAdminSchoolView";
import Report from "./pages/Report"; 
import CourseReport from "./pages/CourseReport";

const Index = () => {
  return (
    <Routes>
      <Route path="/*" element={<Layout />}>

        {/* HOME */}
        <Route index element={<Home />} />

      {/* ✅ REPORT (ЭНЭ Л ЧУХАЛ) */}  
        <Route path="report" element={<Report />} />
        <Route path="course-report" element={<CourseReport />} />
        <Route path="example" element={<Example />} />
        <Route path="courses/:course_id" element={<CoursePage />} />
        <Route path="courses/create" element={<TeacherCreate />} />
        <Route path="courses/:course_id" element={<TeacherPage />} />
        <Route path="courses/:course_id/edit" element={<TeacherSubjectEdit />} />
        <Route path="sysAdmin" element={<SystemAdminDashboard />} />
        <Route path="schoolAdmin" element={<SchoolAdminDashboard />} />
        <Route path="school/:school_id" element={<SchoolInfo/>} />
        <Route path="school/:school_id/edit" element={<EditSchoolInfo/>} />
        <Route path="student/:course_id" element={<StudentSchool/>} />
        <Route path="teacher/courses/:course_id/edit" element={<TeacherCourseEdit />} />
        <Route path="student/schools" element={<StudentSchoolList />} />
        <Route path="sysAdmin/schools/:id" element={<SysAdminSchoolView />} />

      </Route>
    </Routes>
  );
};

export default Index;