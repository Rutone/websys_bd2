import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const roleNames = {
  10: 'Сургуулийн админ',
  20: 'Багш',
  30: 'Оюутан',
};

export default function SystemUserHome() {
  const { currentUser, logout, schools, roles, requestSchoolRole, pendingUsers } = useApp();
  const requestableRoles = useMemo(
    () => roles.filter((item) => [10, 20, 30].includes(Number(item.id))),
    [roles],
  );
  const [form, setForm] = useState({ schoolId: '', roleId: '', description: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    const result = await requestSchoolRole(form);
    if (result.ok) {
      setMessage(result.message);
      setError('');
      setForm({ ...form, description: '' });
      return;
    }
    setError(result.message);
    setMessage('');
  };

  return (
    <div className="page-shell" style={{ padding: 32 }}>
      <div className="card" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="split-header">
          <div>
            <h1 className="card-title" style={{ marginBottom: 8 }}>Вебийн танилцуулга хэсэг</h1>
            <div style={{ color: '#6b7791' }}>{currentUser?.name} систем рүү амжилттай нэвтэрлээ.</div>
          </div>
          <button className="secondary-btn" onClick={logout}>Гарах</button>
        </div>
        <p>Энэ хэрэглэгч ерөнхий мэдээлэл үзэхээс гадна сургууль, эрхээ сонгоод хүсэлт илгээх боломжтой.</p>

        <div className="grid-3" style={{ marginBottom: 24 }}>
          <div className="stat-card"><div className="stat-label">Хандах боломж</div><div className="stat-value">Web View</div></div>
          <div className="stat-card"><div className="stat-label">Эрх</div><div className="stat-value">Read Only</div></div>
          <div className="stat-card"><div className="stat-label">Төлөв</div><div className="stat-value">Идэвхтэй</div></div>
        </div>

        <section className="card" style={{ marginBottom: 24 }}>
          <h2 className="card-title">Сургууль руу эрхийн хүсэлт илгээх</h2>
          {message && <div className="success-box">{message}</div>}
          {error && <div className="auth-error">{error}</div>}
          <div className="grid-3">
            <div className="form-row">
              <label className="label">Сургууль</label>
              <select className="select" value={form.schoolId} onChange={(e) => setForm({ ...form, schoolId: e.target.value })}>
                <option value="">Сургууль сонгох</option>
                {schools.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="label">Хүсэх эрх</label>
              <select className="select" value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })}>
                <option value="">Эрх сонгох</option>
                {requestableRoles.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="label">Хүсэлт хаашаа очих вэ?</label>
              <input
                className="input"
                readOnly
                value={Number(form.roleId) === 10 ? 'Системийн админ' : form.schoolId ? 'Тухайн сургуулийн админ' : '-'}
              />
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 16 }}>
            <label className="label">Тайлбар</label>
            <textarea className="input" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Яагаад энэ эрх хэрэгтэйгээ товч бичнэ үү" />
          </div>
          <div className="actions" style={{ marginTop: 16 }}>
            <button className="primary-btn" onClick={submit}>Хүсэлт илгээх</button>
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">Миний илгээсэн хүсэлтүүд</h2>
          {!pendingUsers.length ? (
            <div className="empty-box">Одоогоор хүсэлт алга.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Сургууль</th><th>Хүссэн эрх</th><th>Тайлбар</th><th>Төлөв</th></tr>
                </thead>
                <tbody>
                  {pendingUsers.map((item) => (
                    <tr key={item.id}>
                      <td>{item.schoolName || '-'}</td>
                      <td>{item.roleName || roleNames[item.roleId] || item.roleId}</td>
                      <td>{item.description || '-'}</td>
                      <td>{item.statusName || 'Хүлээгдэж байна'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
