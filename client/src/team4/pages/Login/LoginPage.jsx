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
      'system-admin': '/system-admin',
      'school-admin': '/school-admin',
      teacher: '/teacher',
      student: '/student',
      'system-user': '/system-user',
    };

    navigate(`/team4${rolePath[result.user.role] || '/system-user'}`);
  };

  return (
    <div className="auth-page login-page">
      <div className="auth-panel auth-panel--form">
        <div className="auth-badge">Сургуулийн хэрэглэгчийн систем</div>
        <h1 className="auth-title">Нэвтрэх</h1>
       

        <form onSubmit={handleSubmit} className="auth-form card">
          {error && <div className="auth-error">{error}</div>}

          <div className="form-row">
            <label className="label">Gmail</label>
            <input
              className="input"
              value={form.identifier}
              onChange={(e) => setForm({ ...form, identifier: e.target.value })}
              placeholder="example@gmail.com "
            />
          </div>

          <div className="form-row">
            <label className="label">Нууц үг</label>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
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
