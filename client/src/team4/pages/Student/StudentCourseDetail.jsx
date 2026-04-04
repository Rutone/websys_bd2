import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentCourseDetail.css';

export default function StudentCourseDetail() {
  const { courseId } = useParams();
  const { studentCourses, teams } = useApp();
  const course = studentCourses.find((item) => item.id === courseId);
  const courseTeams = useMemo(() => teams.filter((team) => team.courseId === courseId), [teams, courseId]);

  if (!course) return <div className="empty-box">Хичээл олдсонгүй.</div>;

  return (
    <div className="grid-2">
      <section className="card">
        <div className="course-detail-code">{course.code}</div>
        <h2 className="card-title">{course.title}</h2>
        <p className="course-detail-text">{course.description || 'Тайлбар оруулаагүй байна.'}</p>
        <div className="course-detail-info">
          <div><span>Багш</span><strong>{course.teacherName}</strong></div>
          <div><span>Кредит</span><strong>{course.credits}</strong></div>
          <div><span>Гариг / Цаг</span><strong>{course.day || '-'} / {course.time || '-'}</strong></div>
          <div><span>Анги</span><strong>{course.classroom || '-'}</strong></div>
          <div><span>Хичээлийн хэлбэр</span><strong>{course.classType || '-'}</strong></div>
          <div><span>Нэмэлт хэлбэр</span><strong>{course.lessonType || '-'}</strong></div>
          <div><span>Шалгалтын хуваарь</span><strong>{course.examSchedule || '-'}</strong></div>
          <div><span>Шалгалтын тайлбар</span><strong>{course.examDescription || '-'}</strong></div>
        </div>
      </section>
      <section className="card">
        <h2 className="card-title">Холбогдох багууд</h2>
        <div className="course-detail-team-list">
          {courseTeams.length ? courseTeams.map((team) => <div key={team.id} className="course-team-item"><strong>{team.name}</strong><span>{team.members.length} гишүүн • Ирц {team.attendance}%</span></div>) : <div className="empty-box">Энэ хичээлд баг хараахан үүсээгүй.</div>}
        </div>
      </section>
    </div>
  );
}
