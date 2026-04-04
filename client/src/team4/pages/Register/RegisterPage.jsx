import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './RegisterPage.css';
import schoolImage from '../../assets/school-illustration.svg';

const schools = ['ШУТИС', 'МУИС', 'СЭЗИС', 'ХААИС', 'МУБИС'];
const roles = [
  { value: 'student', label: 'Оюутан' },
  { value: 'teacher', label: 'Багш' },
  { value: 'admin', label: 'Админ' },
];

export default function RegisterPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', role: 'student', school: schools[0], department: '', studentCode: '', teacherCode: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password || !form.school) {
      setError('Бүх шаардлагатай талбарыг бөглөнө үү.');
      return;
    }
    const result = registerUser(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError('');
    setSuccess('Бүртгэл амжилттай үүслээ. Одоо нэвтэрнэ үү.');
    setTimeout(() => navigate('/login'), 800);
  };

  return (
    <div className="auth-page register-page">
      <div className="auth-panel auth-panel--form register-form-side">
        <h1 className="register-title">Бүртгүүлэх</h1>
        <form onSubmit={handleSubmit} className="card register-card">
          {error && <div className="auth-error">{error}</div>}
          {success && <div className="success-box">{success}</div>}
          <div className="grid-2">
            <div className="form-row"><label className="label">Нэр</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-row"><label className="label">Утас</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="form-row"><label className="label">И-мэйл</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="form-row"><label className="label">Нууц үг</label><input type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
            <div className="form-row"><label className="label">Эрх</label><select className="select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>{roles.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
            <div className="form-row"><label className="label">Сургууль</label><select className="select" value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })}>{schools.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
            <div className="form-row"><label className="label">Салбар / тэнхим</label><input className="input" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
            {form.role === 'student' && <div className="form-row"><label className="label">Оюутны код</label><input className="input" value={form.studentCode} onChange={(e) => setForm({ ...form, studentCode: e.target.value })} placeholder="B232270114" /></div>}
            {form.role === 'teacher' && <div className="form-row"><label className="label">Багшийн код</label><input className="input" value={form.teacherCode} onChange={(e) => setForm({ ...form, teacherCode: e.target.value })} placeholder="T1001" /></div>}
          </div>
          <div className="actions register-actions">
            <button className="primary-btn">Бүртгүүлэх</button>
            <Link to="/login" className="secondary-btn register-link-btn">Нэвтрэх</Link>
          </div>
        </form>
      </div>
      <div className="auth-panel auth-panel--image">
        <img src={schoolImage} alt="School" className="auth-image" />
      </div>
    </div>
  );
}
