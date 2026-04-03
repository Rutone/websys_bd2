import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './TeacherProfile.css';

export default function TeacherProfile() {
  const { currentUser, updateUser } = useApp();
  const [form, setForm] = useState({ name: currentUser.name, phone: currentUser.phone, department: currentUser.department, email: currentUser.email });
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');

  return (
    <div className="grid-2 teacher-profile-grid">
      <section className="card">
        <h2 className="card-title">Профайл</h2>
        {message && <div className="success-box">{message}</div>}
        <form onSubmit={(e) => { e.preventDefault(); updateUser(currentUser.id, form); setMessage('Профайл шинэчлэгдлээ.'); }}>
          <div className="form-row"><label className="label">Нэр</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-row"><label className="label">И-мэйл</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="form-row"><label className="label">Утас</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="form-row"><label className="label">Тэнхим</label><input className="input" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
          <button className="primary-btn">Хадгалах</button>
        </form>
      </section>
      <section className="card">
        <h2 className="card-title">Нууц үг солих</h2>
        <form onSubmit={(e) => { e.preventDefault(); if (passwords.oldPassword === currentUser.password) { updateUser(currentUser.id, { password: passwords.newPassword }); setMessage('Нууц үг шинэчлэгдлээ.'); setPasswords({ oldPassword: '', newPassword: '' }); } }}>
          <div className="form-row"><label className="label">Одоогийн нууц үг</label><input type="password" className="input" value={passwords.oldPassword} onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })} /></div>
          <div className="form-row"><label className="label">Шинэ нууц үг</label><input type="password" className="input" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} /></div>
          <button className="primary-btn">Нууц үг хадгалах</button>
        </form>
      </section>
    </div>
  );
}
