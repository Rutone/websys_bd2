import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TeacherCourses.css';

const initialForm = {
  title: '', code: '', credits: 3, description: '',
  day: '', time: '', classType: '', classroom: '', lessonType: '', examSchedule: '', examDescription: '',
};

export default function TeacherCourseForm() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { teacherCourses, createCourse, updateCourse } = useApp();
  const editingCourse = useMemo(() => teacherCourses.find((course) => course.id === courseId), [teacherCourses, courseId]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!courseId) {
      setForm(initialForm);
      return;
    }
    if (editingCourse) {
      setForm({
        title: editingCourse.title || '',
        code: editingCourse.code || '',
        credits: editingCourse.credits || 3,
        description: editingCourse.description || '',
        day: editingCourse.day || '',
        time: editingCourse.time || '',
        classType: editingCourse.classType || '',
        classroom: editingCourse.classroom || '',
        lessonType: editingCourse.lessonType || '',
        examSchedule: editingCourse.examSchedule || '',
        examDescription: editingCourse.examDescription || '',
      });
    }
  }, [courseId, editingCourse]);

  const submit = async (event) => {
    event.preventDefault();
    if (courseId && editingCourse) {
      await updateCourse(courseId, form);
      setMessage('Хичээл амжилттай шинэчлэгдлээ.');
      setTimeout(() => navigate('/team4/teacher/courses'), 700);
      return;
    }

    const result = await createCourse({ ...form, students: [] });
    setMessage(result?.message || (result?.ok ? 'Хичээл амжилттай нэмэгдлээ.' : 'Хичээл нэмэхэд алдаа гарлаа.'));

    if (result?.ok) {
      setForm(initialForm);
      setTimeout(() => navigate('/team4/teacher/courses'), 700);
    }
  };

  if (courseId && !editingCourse) {
    return <section className="card"><div className="empty-box">Засах хичээл олдсонгүй.</div></section>;
  }

  return (
    <section className="card teacher-form-page">
      <div className="split-header">
        <div>
          <h2 className="card-title">{courseId ? 'Хичээл засах' : 'Хичээл нэмэх'}</h2>
        </div>
        <Link className="secondary-btn teacher-link-btn" to="/team4/teacher/courses">Жагсаалт руу буцах</Link>
      </div>
      {message && <div className="success-box">{message}</div>}
      <form onSubmit={submit}>
        <div className="form-row"><label className="label">Хичээлийн нэр</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div className="grid-2">
          <div className="form-row"><label className="label">Гариг</label><input className="input" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} placeholder="Даваа" /></div>
          <div className="form-row"><label className="label">Цаг</label><input className="input" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="09:00 - 10:30" /></div>
        </div>
        <div className="grid-2">
          <div className="form-row"><label className="label">Хич.код</label><input className="input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
          <div className="form-row"><label className="label">Кредит</label><input className="input" type="number" value={form.credits} onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })} /></div>
        </div>
        <div className="grid-2">
          <div className="form-row"><label className="label">Хич.нэр / дэлгэрэнгүй</label><input className="input" value={form.lessonType} onChange={(e) => setForm({ ...form, lessonType: e.target.value })} placeholder="Програмчлал 1" /></div>
          <div className="form-row"><label className="label">Хич.хэлбэр</label><input className="input" value={form.classType} onChange={(e) => setForm({ ...form, classType: e.target.value })} placeholder="Лекц" /></div>
        </div>
        <div className="grid-2">
          <div className="form-row"><label className="label">Анги</label><input className="input" value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })} placeholder="217-р анги" /></div>
          <div className="form-row"><label className="label">Хэлбэр</label><input className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Танхим / Онлайн" /></div>
        </div>
        <div className="form-row"><label className="label">Шалгалтын хуваарь</label><input className="input" value={form.examSchedule} onChange={(e) => setForm({ ...form, examSchedule: e.target.value })} placeholder="2025-12-20 10:00" /></div>
        <div className="form-row"><label className="label">Шалгалтын тайлбар</label><textarea className="textarea" value={form.examDescription} onChange={(e) => setForm({ ...form, examDescription: e.target.value })} placeholder="Шалгалтын дэлгэрэнгүй" /></div>
        <div className="actions">
          <button className="primary-btn">{courseId ? 'Хичээл шинэчлэх' : 'Хичээл хадгалах'}</button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/team4/teacher/courses')}>Болих</button>
        </div>
      </form>
    </section>
  );
}
