import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TeacherExams.css';

const emptyQuestion = () => ({ id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`, text: '', type: 'tf', options: [''], answer: 'true' });

export default function TeacherExamForm() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { teacherExams, teacherCourses, createExam, updateExam } = useApp();
  const editingExam = useMemo(() => teacherExams.find((exam) => exam.id === examId), [teacherExams, examId]);
  const [form, setForm] = useState({ title: '', courseId: '', duration: 20, description: '', questions: [emptyQuestion()] });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!examId) {
      setForm({ title: '', courseId: '', duration: 20, description: '', questions: [emptyQuestion()] });
      return;
    }
    if (editingExam) {
      setForm({
        title: editingExam.title || '',
        courseId: editingExam.courseId || '',
        duration: editingExam.duration || 20,
        description: editingExam.description || '',
        questions: editingExam.questions?.length ? editingExam.questions : [emptyQuestion()],
      });
    }
  }, [examId, editingExam]);

  const selectedCourse = useMemo(() => teacherCourses.find((course) => course.id === form.courseId), [teacherCourses, form.courseId]);

  const updateQuestion = (questionId, patch) => {
    setForm((prev) => ({ ...prev, questions: prev.questions.map((question) => question.id === questionId ? { ...question, ...patch } : question) }));
  };

  const addQuestion = () => setForm((prev) => ({ ...prev, questions: [...prev.questions, emptyQuestion()] }));

  const removeQuestion = (questionId) => {
    setForm((prev) => ({
      ...prev,
      questions: prev.questions.length === 1 ? prev.questions : prev.questions.filter((question) => question.id !== questionId),
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!selectedCourse) return;
    const normalized = form.questions.map((question) => ({
      ...question,
      options: question.type === 'mcq' ? question.options.filter(Boolean) : [],
      answer: question.answer,
    }));

    if (examId && editingExam) {
      updateExam(examId, { ...form, courseTitle: selectedCourse.title, questions: normalized });
      setMessage('Шалгалт амжилттай шинэчлэгдлээ.');
      setTimeout(() => navigate('/team4/teacher/exams'), 700);
      return;
    }

    const result = await createExam({ ...form, courseTitle: selectedCourse.title, questions: normalized });
    setMessage(result?.message || (result?.ok ? 'Шалгалт амжилттай нэмэгдлээ.' : 'Шалгалт нэмэхэд алдаа гарлаа.'));

    if (result?.ok) {
      setTimeout(() => navigate('/team4/teacher/exams'), 700);
    }
  };

  if (examId && !editingExam) {
    return <section className="card"><div className="empty-box">Засах шалгалт олдсонгүй.</div></section>;
  }

  return (
    <section className="card teacher-form-page">
      <div className="split-header">
        <div>
          <h2 className="card-title">{examId ? 'Шалгалт засах' : 'Шалгалт нэмэх'}</h2>
        </div>
        <Link className="secondary-btn teacher-link-btn" to="/team4/teacher/exams">Жагсаалт руу буцах</Link>
      </div>
      {message && <div className="success-box">{message}</div>}
      <form onSubmit={submit}>
        <div className="form-row"><label className="label">Шалгалтын нэр</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div className="grid-2">
          <div className="form-row"><label className="label">Хичээл</label><select className="select" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}><option value="">Сонгох</option>{teacherCourses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}</select></div>
          <div className="form-row"><label className="label">Хугацаа /мин/</label><input className="input" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })} /></div>
        </div>
        <div className="form-row"><label className="label">Тайлбар</label><textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="teacher-question-area">
          {form.questions.map((question, index) => (
            <div className="teacher-question-box" key={question.id}>
              <div className="split-header teacher-question-title-row">
                <div className="teacher-question-head">Асуулт {index + 1}</div>
                <button type="button" className="danger-btn" onClick={() => removeQuestion(question.id)}>Устгах</button>
              </div>
              <div className="form-row"><input className="input" placeholder="Асуулт" value={question.text} onChange={(e) => updateQuestion(question.id, { text: e.target.value })} /></div>
              <div className="form-row"><select className="select" value={question.type} onChange={(e) => updateQuestion(question.id, { type: e.target.value, options: e.target.value === 'mcq' ? [''] : [], answer: e.target.value === 'mcq' ? '0' : 'true' })}><option value="tf">Үнэн / Худал</option><option value="mcq">Сонголттой</option></select></div>
              {question.type === 'tf' ? (
                <div className="form-row"><select className="select" value={question.answer} onChange={(e) => updateQuestion(question.id, { answer: e.target.value })}><option value="true">Үнэн</option><option value="false">Худал</option></select></div>
              ) : (
                <>
                  <div className="form-row"><label className="label">Сонголтууд</label>{question.options.map((option, optionIndex) => <input key={optionIndex} className="input teacher-option-input" value={option} onChange={(e) => updateQuestion(question.id, { options: question.options.map((item, idx) => idx === optionIndex ? e.target.value : item) })} placeholder={`Сонголт ${optionIndex + 1}`} />)}<button type="button" className="secondary-btn" onClick={() => updateQuestion(question.id, { options: [...question.options, ''] })}>Сонголт нэмэх</button></div>
                  <div className="form-row"><label className="label">Зөв хариу</label><select className="select" value={question.answer} onChange={(e) => updateQuestion(question.id, { answer: e.target.value })}>{question.options.map((_, optionIndex) => <option key={optionIndex} value={String(optionIndex)}>{optionIndex + 1}-р сонголт</option>)}</select></div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="actions"><button type="button" className="secondary-btn" onClick={addQuestion}>Асуулт нэмэх</button><button className="primary-btn">{examId ? 'Шалгалт шинэчлэх' : 'Шалгалт хадгалах'}</button><button type="button" className="secondary-btn" onClick={() => navigate('/team4/teacher/exams')}>Болих</button></div>
      </form>
    </section>
  );
}
