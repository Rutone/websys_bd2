import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import './StudentProfile.css';

export default function StudentProfile() {
  const { currentUser, updateUser } = useApp();
  const [profile, setProfile] = useState({ name: currentUser.name, email: currentUser.email, phone: currentUser.phone, department: currentUser.department });
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const saveProfile = (event) => {
    event.preventDefault();
    updateUser(currentUser.id, profile);
    setMessage('Мэдээлэл хадгалагдлаа.');
    setError('');
  };

  const savePassword = (event) => {
    event.preventDefault();
    if (passwords.oldPassword !== currentUser.password) {
      setError('Одоогийн нууц үг буруу байна.');
      return;
    }
    updateUser(currentUser.id, { password: passwords.newPassword });
    setPasswords({ oldPassword: '', newPassword: '' });
    setMessage('Нууц үг солигдлоо.');
    setError('');
  };

  return (
    <div className="grid-2 student-profile-grid">
      <section className="card student-profile-card">
        <div className="student-profile-avatar">{getInitials(currentUser.name)}</div>
        <h2>{currentUser.name}</h2>
        <p>{currentUser.studentCode || '-'} • {currentUser.school}</p>
        <div className="student-profile-stats">
          <div><strong>{currentUser.department || '-'}</strong><span>Салбар</span></div>
          <div><strong>{currentUser.status}</strong><span>Статус</span></div>
        </div>
      </section>
      <section className="card">
        <h2 className="card-title">Хувийн мэдээлэл</h2>
        {message && <div className="success-box">{message}</div>}
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={saveProfile}>
          <div className="form-row"><label className="label">Нэр</label><input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
          <div className="form-row"><label className="label">И-мэйл</label><input className="input" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
          <div className="form-row"><label className="label">Утас</label><input className="input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
          <button className="primary-btn">Мэдээлэл хадгалах</button>
        </form>
      </section>
      <section className="card student-password-card">
        <h2 className="card-title">Нууц үг солих</h2>
        <form onSubmit={savePassword}>
          <div className="form-row"><label className="label">Одоогийн нууц үг</label><input type="password" className="input" value={passwords.oldPassword} onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })} /></div>
          <div className="form-row"><label className="label">Шинэ нууц үг</label><input type="password" className="input" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} /></div>
          <button className="primary-btn">Нууц үг хадгалах</button>
        </form>
      </section>
    </div>
  );
}
