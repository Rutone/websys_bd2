import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const { currentUser, studentCourses, studentTeams, attempts } = useApp();
  const myAttempts = attempts.filter((item) => item.studentId === currentUser.id);
  const average = myAttempts.length ? Math.round(myAttempts.reduce((sum, item) => sum + item.percent, 0) / myAttempts.length) : 0;

  return (
    <div className="student-dashboard">
      <div className="grid-4">
        <div className="stat-card"><div className="stat-label">Нийт хичээл</div><div className="stat-value">{studentCourses.length}</div><div className="stat-meta">Энэ улирал</div></div>
        <div className="stat-card"><div className="stat-label">Нийт баг</div><div className="stat-value">{studentTeams.length}</div><div className="stat-meta">Бүртгэлтэй багууд</div></div>
        <div className="stat-card"><div className="stat-label">Дундаж үнэлгээ</div><div className="stat-value">{average}%</div><div className="stat-meta">Өгсөн шалгалтаас</div></div>
        <div className="stat-card"><div className="stat-label">Оюутны код</div><div className="stat-value student-code-box">{currentUser.studentCode || '-'}</div><div className="stat-meta">{currentUser.school}</div></div>
      </div>
      <div className="grid-2 student-main-grid">
        <section className="card">
          <div className="split-header"><h2 className="card-title">Миний хичээлүүд</h2><Link to="/team4/student/courses" className="badge badge-blue">Бүгд</Link></div>
          <div className="student-list-grid">
            {studentCourses.length ? studentCourses.map((course) => (
              <Link key={course.id} to={`/team4/student/courses/${course.id}`} className="student-mini-card">
                <div className="student-mini-code">{course.code}</div>
                <div className="student-mini-title">{course.title}</div>
                <div className="student-mini-meta">{course.teacherName} • {course.credits} кредит</div>
              </Link>
            )) : <div className="empty-box">Одоогоор хичээл нэмэгдээгүй байна.</div>}
          </div>
        </section>
        <section className="card">
          <div className="split-header"><h2 className="card-title">Миний багууд</h2><Link to="/team4/student/teams" className="badge badge-purple">Бүгд</Link></div>
          <div className="student-list-grid">
            {studentTeams.length ? studentTeams.map((team) => (
              <Link key={team.id} to={`/team4/student/teams/${team.id}`} className="student-mini-card">
                <div className="student-mini-code">{team.name}</div>
                <div className="student-mini-title">{team.courseTitle}</div>
                <div className="student-mini-meta">{team.members.length} гишүүн • Ирц {team.attendance}%</div>
              </Link>
            )) : <div className="empty-box">Одоогоор баг үүсээгүй байна.</div>}
          </div>
        </section>
      </div>
    </div>
  );
}
