import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './LoginPage.css';
import schoolImage from '../../assets/school-illustration.svg';

export default function LoginPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = loginUser(form.identifier, form.password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    const rolePath = {
      'system-admin': '/team4/system-admin',
      'school-admin': '/team4/school-admin',
      teacher: '/team4/teacher',
      student: '/team4/student',
      'system-user': '/team4/system-user',
    };

    navigate(rolePath[result.user.role] || '/team4');
  };

  return (
    <div className="auth-page login-page">
      <div className="auth-panel auth-panel--form">
        <div className="auth-badge">Сургуулийн хэрэглэгчийн систем</div>
        <h1 className="auth-title">Нэвтрэх</h1>
        <p className="auth-subtitle">
          Системийн админ анхнаасаа бүртгэлтэй байна. Сургуулийн админ Gmail + нууц
          үгээр, багш оюутан код + нууц үгээр эрхээ тодорхойлуулсны дараа нэвтэрнэ.
        </p>

        <form onSubmit={handleSubmit} className="auth-form card">
          {error && <div className="auth-error">{error}</div>}

          <div className="form-row">
            <label className="label">Gmail эсвэл код</label>
            <input
              className="input"
              value={form.identifier}
              onChange={(e) =>
                setForm({ ...form, identifier: e.target.value })
              }
              placeholder="example@edu.mn / T1001 / S1001"
            />
          </div>

          <div className="form-row">
            <label className="label">Нууц үг</label>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="••••••••"
            />
          </div>

          <button className="primary-btn auth-submit" type="submit">
            Нэвтрэх
          </button>
        </form>

        <div className="auth-footer-link">
          Эхлээд <Link to="/team4/register">бүртгүүлнэ үү</Link>
        </div>
      </div>

      <div className="auth-panel auth-panel--image">
        <img src={schoolImage} alt="School" className="auth-image" />
      </div>
    </div>
  );
}