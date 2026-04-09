import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentExams.css';

export default function StudentExams() {
  const { studentExams, attempts, currentUser } = useApp();
  return (
    <section className="card">
      <div className="split-header"><h2 className="card-title">Шалгалтууд</h2><span className="badge badge-orange">{studentExams.length} шалгалт</span></div>
      <div className="exam-list-grid">
        {studentExams.length ? studentExams.map((exam) => {
          const attempt = attempts.find((item) => item.examId === exam.id && item.studentId === currentUser.id);
          return (
            <div className="exam-list-card" key={exam.id}>
              <div className="exam-list-top"><strong>{exam.title}</strong><span>{exam.courseTitle}</span></div>
              <div className="exam-list-meta">{exam.questions.length} асуулт • {exam.duration} мин</div>
              <div className="actions">
                {!attempt ? <Link className="primary-btn" to={`/team4/student/exams/${exam.id}/take`}>Шалгалт өгөх</Link> : <Link className="secondary-btn" to={`/team4/student/exams/${exam.id}/result`}>Үр дүн харах</Link>}
              </div>
            </div>
          );
        }) : <div className="empty-box">Шалгалт хараахан нэмэгдээгүй байна.</div>}
      </div>
    </section>
  );
}
