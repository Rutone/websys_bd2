import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './LoginPage.css';
import schoolImage from '../../assets/school-illustration.svg';

export default function LoginPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = loginUser(form.email, form.password);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate(`/${result.user.role}`);
  };

  return (
    <div className="auth-page login-page">
      <div className="auth-panel auth-panel--form">
        <div className="auth-badge">Цахим сургалтын систем</div>
        <h1 className="auth-title">Нэвтрэх</h1>
        <p className="auth-subtitle">И-мэйл болон нууц үгээрээ нэвтэрнэ үү.</p>
        <form onSubmit={handleSubmit} className="auth-form card">
          {error && <div className="auth-error">{error}</div>}
          <div className="form-row">
            <label className="label">И-мэйл</label>
            <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="example@edu.mn" />
          </div>
          <div className="form-row">
            <label className="label">Нууц үг</label>
            <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
          </div>
          <button className="primary-btn auth-submit">Нэвтрэх</button>
        </form>
        <div className="auth-footer-link">
          Бүртгэл байхгүй юу? <Link to="/register">Бүртгүүлэх</Link>
        </div>
      </div>
      <div className="auth-panel auth-panel--image">
        <img src={schoolImage} alt="School" className="auth-image" />
      </div>
    </div>
  );
}
