import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './RegisterPage.css';
import schoolImage from '../../assets/school-illustration.svg';

export default function RegisterPage() {
  const { registerUser } = useApp();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await registerUser(form);
    if (!result.ok) {
      setError(result.message);
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('Таны бүртгэл API дээр хадгалагдлаа. Одоо админ эрх олгосны дараа нэвтэрч ашиглана.');
    setForm({ name: '', email: '', phone: '', password: '' });
  };

  return (
    <div className="auth-page register-page">
      <div className="auth-panel auth-panel--form register-form-side">
        <h1 className="register-title">Хэрэглэгчийн бүртгэл</h1>
        <form onSubmit={handleSubmit} className="card register-card">
          {error && <div className="auth-error">{error}</div>}
          {success && <div className="success-box">{success}</div>}
          <div className="grid-2">
            <div className="form-row"><label className="label">Нэр</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-row"><label className="label">Утас</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="form-row"><label className="label">Gmail</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="form-row"><label className="label">Нууц үг</label><input type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          </div>
          <div className="actions register-actions">
            <button className="primary-btn">Бүртгүүлэх</button>
            <Link to="/team4/login" className="secondary-btn register-link-btn">Нэвтрэх</Link>
          </div>
        </form>
      </div>
      <div className="auth-panel auth-panel--image">
        <img src={schoolImage} alt="School" className="auth-image" />
      </div>
    </div>
  );
}
