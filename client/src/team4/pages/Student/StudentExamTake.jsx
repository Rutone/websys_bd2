import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentExamTake.css';

export default function StudentExamTake() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { studentExams, submitExam } = useApp();
  const exam = studentExams.find((item) => item.id === examId);
  const [answers, setAnswers] = useState({});
  const orderedQuestions = useMemo(() => exam?.questions || [], [exam]);

  if (!exam) return <div className="empty-box">Шалгалт олдсонгүй.</div>;

  const submit = (event) => {
    event.preventDefault();
    submitExam(exam.id, answers);
    navigate(`/team4/student/exams/${exam.id}/result`);
  };

  return (
    <form className="card exam-take-card" onSubmit={submit}>
      <div className="split-header"><div><h2 className="card-title">{exam.title}</h2><div className="exam-take-meta">{exam.courseTitle} • {exam.duration} минут</div></div><span className="badge badge-orange">{exam.questions.length} асуулт</span></div>
      <div className="exam-question-list">
        {orderedQuestions.map((question, index) => (
          <div className="exam-question-box" key={question.id}>
            <div className="exam-question-title">{index + 1}. {question.text}</div>
            {question.type === 'tf' ? (
              <div className="exam-option-group">
                <label><input type="radio" name={question.id} value="true" checked={answers[question.id] === 'true'} onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })} /> Үнэн</label>
                <label><input type="radio" name={question.id} value="false" checked={answers[question.id] === 'false'} onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })} /> Худал</label>
              </div>
            ) : (
              <div className="exam-option-group exam-option-group--column">
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex}><input type="radio" name={question.id} value={String(optionIndex)} checked={answers[question.id] === String(optionIndex)} onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })} /> {option}</label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <button className="primary-btn">Шалгалт дуусгах</button>
    </form>
  );
}
