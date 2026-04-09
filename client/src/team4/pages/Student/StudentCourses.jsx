import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentCourses.css';

export default function StudentCourses() {
  const { studentCourses } = useApp();
  return (
    <section className="card">
      <div className="split-header"><h2 className="card-title">Хичээлийн жагсаалт</h2><span className="badge badge-blue">{studentCourses.length} хичээл</span></div>
      <div className="course-list-grid">
        {studentCourses.length ? studentCourses.map((course) => (
          <Link to={`/team4/student/courses/${course.id}`} key={course.id} className="course-card-link">
            <div className="course-code">{course.code}</div>
            <h3>{course.title}</h3>
            <p>{course.description || 'Тайлбар оруулаагүй'}</p>
            <div className="course-meta-row"><span>{course.credits} кредит</span><span>{course.teacherName}</span></div>
            <div className="course-meta-row"><span>{course.day || '-'} • {course.time || '-'}</span><span>{course.classType || course.lessonType || '-'}</span></div>
          </Link>
        )) : <div className="empty-box">Хичээл хараахан нэмэгдээгүй байна.</div>}
      </div>
    </section>
  );
}
