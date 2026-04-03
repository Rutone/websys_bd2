import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './AdminUserForm.css';

const schools = ['ШУТИС', 'МУИС', 'СЭЗИС', 'ХААИС', 'МУБИС'];

export default function AdminUserForm({ mode }) {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { users, adminCreateUser, updateUser } = useApp();
  const editingUser = useMemo(() => users.find((user) => user.id === userId), [users, userId]);
  const [form, setForm] = useState(editingUser || { name: '', email: '', phone: '', password: '123', role: 'student', school: schools[0], department: '', studentCode: '', teacherCode: '' });
  const [message, setMessage] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (mode === 'edit' && editingUser) {
      updateUser(editingUser.id, form);
      setMessage('Хэрэглэгч шинэчлэгдлээ.');
      setTimeout(() => navigate('/admin/users'), 700);
      return;
    }
    const result = adminCreateUser(form);
    setMessage(result.ok ? 'Хэрэглэгч амжилттай нэмэгдлээ.' : result.message);
    if (result.ok) setTimeout(() => navigate('/admin/users'), 700);
  };

  return (
    <section className="card admin-user-form-card">
      <h2 className="card-title">{mode === 'edit' ? 'Хэрэглэгч засах' : 'Шинэ хэрэглэгч бүртгэх'}</h2>
      {message && <div className="success-box">{message}</div>}
      <form onSubmit={submit}>
        <div className="grid-2">
          <div className="form-row"><label className="label">Нэр</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-row"><label className="label">И-мэйл</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="form-row"><label className="label">Утас</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="form-row"><label className="label">Нууц үг</label><input className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div className="form-row"><label className="label">Эрх</label><select className="select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="student">Оюутан</option><option value="teacher">Багш</option><option value="admin">Админ</option></select></div>
          <div className="form-row"><label className="label">Сургууль</label><select className="select" value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })}>{schools.map((school) => <option key={school} value={school}>{school}</option>)}</select></div>
          <div className="form-row"><label className="label">Тэнхим</label><input className="input" value={form.department || ''} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
          {form.role === 'student' && <div className="form-row"><label className="label">Оюутны код</label><input className="input" value={form.studentCode || ''} onChange={(e) => setForm({ ...form, studentCode: e.target.value })} /></div>}
          {form.role === 'teacher' && <div className="form-row"><label className="label">Багшийн код</label><input className="input" value={form.teacherCode || ''} onChange={(e) => setForm({ ...form, teacherCode: e.target.value })} /></div>}
        </div>
        <div className="actions"><button className="primary-btn">{mode === 'edit' ? 'Шинэчлэх' : 'Хадгалах'}</button></div>
      </form>
    </section>
  );
}
