import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './TeacherTeams.css';

export default function TeacherTeams() {
  const { teacherTeams, teacherCourses, teacherStudents, createTeam, updateTeam, deleteTeam, removeMemberFromTeam } = useApp();
  const [form, setForm] = useState({ name: '', courseId: '', members: [], attendance: 90 });
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState('');
  const selectedCourse = teacherCourses.find((course) => course.id === form.courseId);

  const toggleMember = (memberId) => {
    setForm((prev) => ({ ...prev, members: prev.members.includes(memberId) ? prev.members.filter((id) => id !== memberId) : [...prev.members, memberId] }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!selectedCourse) return;
    if (editId) {
      await updateTeam(editId, { ...form, courseTitle: selectedCourse.title });
      setMessage('Баг амжилттай шинэчлэгдлээ.');
      setForm({ name: '', courseId: '', members: [], attendance: 90 });
      setEditId('');
      return;
    }

    const result = await createTeam({ ...form, courseTitle: selectedCourse.title });
    setMessage(result?.message || (result?.ok ? 'Баг амжилттай үүслээ.' : 'Баг үүсгэхэд алдаа гарлаа.'));

    if (result?.ok) {
      setForm({ name: '', courseId: '', members: [], attendance: 90 });
      setEditId('');
    }
  };

  const availableStudents = selectedCourse ? teacherStudents.filter((student) => selectedCourse.students.includes(student.id)) : [];

  const startEdit = (team) => {
    setEditId(team.id);
    setForm({ name: team.name, courseId: team.courseId, members: team.members, attendance: team.attendance || 90 });
  };

  return (
    <div className="grid-2 teacher-team-grid">
      <section className="card">
        <h2 className="card-title">{editId ? 'Баг засах' : 'Баг үүсгэх'}</h2>
        {message && <div className="success-box">{message}</div>}
        <form onSubmit={submit}>
          <div className="form-row"><label className="label">Багийн нэр</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-row"><label className="label">Хичээл</label><select className="select" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value, members: [] })}><option value="">Сонгох</option>{teacherCourses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}</select></div>
          <div className="form-row"><label className="label">Дундаж ирц</label><input className="input" type="number" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: Number(e.target.value) })} /></div>
          <div className="form-row"><label className="label">Гишүүд</label><div className="team-member-picker">{availableStudents.length ? availableStudents.map((student) => <label className="teacher-check-item" key={student.id}><input type="checkbox" checked={form.members.includes(student.id)} onChange={() => toggleMember(student.id)} /> {student.name} ({student.studentCode})</label>) : <div className="empty-box">Энэ хичээлд нэмэгдсэн оюутан алга.</div>}</div></div>
          <div className="actions"><button className="primary-btn">{editId ? 'Баг шинэчлэх' : 'Баг хадгалах'}</button>{editId ? <button type="button" className="secondary-btn" onClick={() => { setForm({ name: '', courseId: '', members: [], attendance: 90 }); setEditId(''); }}>Болих</button> : null}</div>
        </form>
      </section>
      <section className="card">
        <div className="split-header"><h2 className="card-title">Багууд</h2><span className="badge badge-purple">{teacherTeams.length}</span></div>
        <div className="teacher-team-list">{teacherTeams.length ? teacherTeams.map((team) => {
          const members = teacherStudents.filter((student) => team.members.includes(student.id));
          return <div className="teacher-team-item" key={team.id}><div><strong>{team.name}</strong><span>{team.courseTitle} • {team.members.length} гишүүн</span><div className="team-tags">{members.map((m) => <div key={m.id} className="team-tag">{m.studentCode}<button type="button" onClick={() => removeMemberFromTeam(team.id, m.id)}>×</button></div>)}</div></div><div className="actions"><button type="button" className="secondary-btn" onClick={() => startEdit(team)}>Засах</button><button type="button" className="danger-btn" onClick={() => deleteTeam(team.id)}>Устгах</button></div></div>;
        }) : <div className="empty-box">Баг үүсээгүй байна.</div>}</div>
      </section>
    </div>
  );
}
