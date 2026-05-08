import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import CourseSubmissions from "./pages/CourseSubmissions";
import LessonSubmissions from "./pages/LessonSubmissions";
import SubmissionForm from "./pages/SubmissionForm";
import SubmissionDetail from "./pages/SubmissionDetail";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentCourses from "./pages/student/StudentCourses";
import StudentAssignments from "./pages/student/StudentAssignments";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";

const Index = () => {
  return (
    <Routes>
      <Route path="" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="student" element={<StudentDashboard />} />
        <Route path="student/courses" element={<StudentCourses />} />
        <Route path="student/courses/:course_id/assignments" element={<StudentAssignments />} />
        <Route path="teacher" element={<TeacherDashboard />} />
        <Route path="student/courses/:course_id/lessons/:lesson_id/submissions/create" element={<SubmissionForm />} />
        <Route path="student/courses/:course_id/lessons/:lesson_id/submissions/:submission_id/edit" element={<SubmissionForm />} />
        <Route path="student/submissions/:submission_id" element={<SubmissionDetail />} />
        <Route path="teacher/courses/:course_id/submissions" element={<CourseSubmissions />} />
        <Route path="teacher/courses/:course_id/lessons/:lesson_id/submissions" element={<LessonSubmissions />} />
        <Route path="teacher/submissions/:submission_id/review" element={<SubmissionDetail />} />
        <Route path="courses/:course_id/submissions" element={<CourseSubmissions />} />
        <Route path="courses/:course_id/lessons/:lesson_id/submissions" element={<LessonSubmissions />} />
        <Route path="courses/:course_id/lessons/:lesson_id/submissions/create" element={<SubmissionForm />} />
        <Route path="courses/:course_id/lessons/:lesson_id/submissions/:submission_id/edit" element={<SubmissionForm />} />
        <Route path="submissions/:submission_id" element={<SubmissionDetail />} />
      </Route>
    </Routes>
  );
};

export default Index;
