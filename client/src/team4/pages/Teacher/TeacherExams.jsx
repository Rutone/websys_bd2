import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TeacherExams.css';

export default function TeacherExams() {
  const { teacherExams, deleteExam } = useApp();

  return (
    <div className="grid-2 teacher-exam-grid">
      <section className="card">
        <div className="split-header">
          <div>
            <h2 className="card-title">Шалгалтын жагсаалт</h2>
          </div>
          <Link className="primary-btn teacher-link-btn" to="/team4/teacher/exams/new">Шалгалт нэмэх</Link>
        </div>
        <div className="teacher-exam-list">
          {teacherExams.length ? teacherExams.map((exam) => (
            <div className="teacher-exam-item" key={exam.id}>
              <div>
                <strong>{exam.title}</strong>
                <span>{exam.courseTitle} • {exam.questions.length} асуулт • {exam.duration} мин</span>
              </div>
              <div className="actions">
                <Link to={`/team4/teacher/exams/${exam.id}/edit`} className="secondary-btn teacher-link-btn">Засах</Link>
                <button type="button" className="danger-btn" onClick={() => deleteExam(exam.id)}>Устгах</button>
              </div>
            </div>
          )) : <div className="empty-box">Шалгалт нэмэгдээгүй байна.</div>}
        </div>
      </section>

      <section className="card">
        <div className="split-header"><h2 className="card-title">Шалгалтын хураангуй</h2><span className="badge badge-orange">{teacherExams.length}</span></div>
        <div className="teacher-exam-list">
          {teacherExams.length ? teacherExams.map((exam) => (
            <div className="teacher-exam-item" key={`${exam.id}_summary`}>
              <strong>{exam.title}</strong>
              <span>{exam.courseTitle}</span>
              <span>{exam.description || 'Тайлбар оруулаагүй'}</span>
            </div>
          )) : <div className="empty-box">Шалгалтын мэдээлэл алга.</div>}
        </div>
      </section>
    </div>
  );
}
