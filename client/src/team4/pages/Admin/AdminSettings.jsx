import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './AdminSettings.css';

export default function AdminSettings() {
  const { settings, saveSettings } = useApp();
  const [state, setState] = useState(settings);
  const [message, setMessage] = useState('');

  const toggle = (key) => setState((prev) => ({ ...prev, [key]: !prev[key] }));

  const submit = (event) => {
    event.preventDefault();
    saveSettings(state);
    setMessage('Тохиргоо амжилттай хадгалагдлаа.');
  };

  return (
    <section className="admin-settings-wrap">
      <div className="settings-header">Системийн тохиргоо</div>
      <form className="settings-page" onSubmit={submit}>
        {message ? <div className="success-box">{message}</div> : null}
        <div className="settings-block">
          <div className="settings-block__title">🏫 Сургуулийн мэдээлэл</div>
          <div className="form-row"><label className="label">Сургуулийн нэр</label><input className="input" value={state.schoolName} onChange={(e) => setState({ ...state, schoolName: e.target.value })} /></div>
          <div className="grid-2">
            <div className="form-row"><label className="label">Хичээлийн жил</label><select className="select" value={state.academicYear} onChange={(e) => setState({ ...state, academicYear: e.target.value })}><option>2024-2025</option><option>2025-2026</option></select></div>
            <div className="form-row"><label className="label">Улирал</label><select className="select" value={state.semester} onChange={(e) => setState({ ...state, semester: e.target.value })}><option>1-р улирал</option><option>2-р улирал</option><option>Зуны улирал</option></select></div>
          </div>
          <div className="grid-2">
            <div className="form-row"><label className="label">Улирал эхлэх</label><input className="input" type="date" value={state.semesterStart} onChange={(e) => setState({ ...state, semesterStart: e.target.value })} /></div>
            <div className="form-row"><label className="label">Дуусах</label><input className="input" type="date" value={state.semesterEnd} onChange={(e) => setState({ ...state, semesterEnd: e.target.value })} /></div>
          </div>
        </div>

        <div className="settings-block">
          <div className="settings-block__title">⚙️ Системийн тохиргоо</div>
          <div className="settings-toggle-row"><div><strong>И-мэйл мэдэгдэл</strong><span>Шинэ бүртгэлийн мэдэгдэл илгээх</span></div><button type="button" className={`toggle-switch ${state.emailNotification ? 'on' : ''}`} onClick={() => toggle('emailNotification')}><span /></button></div>
          <div className="settings-toggle-row"><div><strong>Оюутан өөрөө бүртгүүлэх</strong><span>Зөвшөөрөл шаардахгүйгээр</span></div><button type="button" className={`toggle-switch ${state.studentSelfRegister ? 'on' : ''}`} onClick={() => toggle('studentSelfRegister')}><span /></button></div>
          <div className="settings-toggle-row"><div><strong>2FA баталгаажуулалт</strong><span>Нэмэлт аюулгүй байдал</span></div><button type="button" className={`toggle-switch ${state.twoFactorAuth ? 'on' : ''}`} onClick={() => toggle('twoFactorAuth')}><span /></button></div>
        </div>

        <button className="primary-btn settings-save-btn">Тохиргоо хадгалах</button>
      </form>
    </section>
  );
}
