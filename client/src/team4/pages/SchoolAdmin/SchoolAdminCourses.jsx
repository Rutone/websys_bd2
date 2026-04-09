import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const initialForm = {
  teacherId: '',
  title: '',
  code: '',
  credits: 3,
  description: '',
  day: '',
  time: '',
  classType: '',
  classroom: '',
  lessonType: '',
  examSchedule: '',
  examDescription: '',
};

export default function SchoolAdminCourses() {
  const { schoolAdminUsers, schoolAdminCourses, createCourseForTeacher } = useApp();
  const teachers = useMemo(() => schoolAdminUsers.filter((user) => user.role === 'teacher'), [schoolAdminUsers]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const result = createCourseForTeacher(form);
    setMessage(result.message || (result.ok ? 'Амжилттай.' : 'Алдаа гарлаа.'));
    if (result.ok) setForm(initialForm);
  };

  return (
    <div className="grid-2">
      <section className="card teacher-form-page">
        <div className="split-header">
          <div>
            <h2 className="card-title">Багш дээр анхны хичээл нэмэх</h2>
            <div className="muted-text">Сургуулийн админ өөрийн сургуулийн багш дээр хичээл үүсгэнэ.</div>
          </div>
          <span className="badge badge-blue">{teachers.length} багш</span>
        </div>
        {message && <div className="success-box">{message}</div>}
        <form onSubmit={submit}>
          <div className="form-row">
            <label className="label">Багш сонгох</label>
            <select className="select" value={form.teacherId} onChange={(e) => setForm({ ...form, teacherId: e.target.value })}>
              <option value="">Сонгох</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name} {teacher.teacherCode ? `(${teacher.teacherCode})` : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="form-row"><label className="label">Хичээлийн нэр</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="grid-2">
            <div className="form-row"><label className="label">Хич.код</label><input className="input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
            <div className="form-row"><label className="label">Кредит</label><input className="input" type="number" value={form.credits} onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })} /></div>
          </div>
          <div className="grid-2">
            <div className="form-row"><label className="label">Гариг</label><input className="input" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} placeholder="Даваа" /></div>
            <div className="form-row"><label className="label">Цаг</label><input className="input" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="09:00 - 10:30" /></div>
          </div>
          <div className="grid-2">
            <div className="form-row"><label className="label">Хичээлийн төрөл</label><input className="input" value={form.classType} onChange={(e) => setForm({ ...form, classType: e.target.value })} placeholder="Лекц" /></div>
            <div className="form-row"><label className="label">Анги</label><input className="input" value={form.classroom} onChange={(e) => setForm({ ...form, classroom: e.target.value })} placeholder="217" /></div>
          </div>
          <div className="form-row"><label className="label">Тайлбар</label><textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="actions">
            <button className="primary-btn">Хичээл нэмэх</button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="split-header">
          <h2 className="card-title">Үүсгэсэн хичээлүүд</h2>
          <span className="badge badge-blue">{schoolAdminCourses.length}</span>
        </div>
        <div className="teacher-course-list">
          {schoolAdminCourses.length ? schoolAdminCourses.map((course) => (
            <div className="teacher-course-item" key={course.id}>
              <div className="teacher-course-main">
                <strong>{course.code} • {course.title}</strong>
                <span>{course.teacherName} • {course.day || '-'} • {course.time || '-'}</span>
                <small>{course.classType || '-'} • {course.classroom || '-'} • {course.students.length} оюутан • {(course.coTeacherIds || []).length + 1} багш</small>
              </div>
            </div>
          )) : <div className="empty-box">Одоогоор хичээл нэмээгүй байна.</div>}
        </div>
      </section>
    </div>
  );
}
