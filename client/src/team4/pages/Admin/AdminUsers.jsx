import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './AdminUsers.css';

const schools = ['ШУТИС', 'МУИС', 'СЭЗИС', 'ХААИС', 'МУБИС'];
const roleLabel = {
  'system-admin': 'Системийн админ',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export default function AdminUsers() {
  const { users, pendingUsers, assignSchoolAdminFromPending, rejectPendingUser, deleteUser } = useApp();
  const [search, setSearch] = useState('');
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');

  const key = search.trim().toLowerCase();
  const filteredPending = useMemo(() => pendingUsers.filter((item) => {
    if (!key) return true;
    return item.name.toLowerCase().includes(key) || item.email.toLowerCase().includes(key);
  }), [pendingUsers, key]);

  const filteredUsers = useMemo(() => users.filter((item) => {
    if (!key) return true;
    return (item.name || '').toLowerCase().includes(key) || (item.email || '').toLowerCase().includes(key) || (item.school || '').toLowerCase().includes(key);
  }), [users, key]);

  const approve = (item) => {
    const draft = drafts[item.id] || {};
    const result = assignSchoolAdminFromPending({
      pendingId: item.id,
      password: draft.password || '',
      school: draft.school || schools[0],
    });
    setMessage(result.message || (result.ok ? 'Амжилттай.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Бүртгүүлсэн хэрэглэгчид ба эрх олголт</h2>
        <input className="input" style={{ maxWidth: 280 }} placeholder="gmail, нэр, сургууль" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {message && <div className="success-box">{message}</div>}

      <h3 style={{ marginBottom: 12 }}>Системийн админ эндээс зөвхөн сургуулийн админы эрх олгоно</h3>
      {!filteredPending.length ? <div className="empty-box">Хүлээгдэж буй бүртгэл алга.</div> : (
        <div className="table-wrap" style={{ marginBottom: 24 }}>
          <table className="table">
            <thead><tr><th>Нэр</th><th>Gmail</th><th>Утас</th><th>Нууц үг</th><th>Сургууль</th><th>Үйлдэл</th></tr></thead>
            <tbody>
              {filteredPending.map((item) => {
                const draft = drafts[item.id] || {};
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td><input className="input" placeholder="Нууц үг" value={draft.password || ''} onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, password: e.target.value } })} /></td>
                    <td><select className="select" value={draft.school || schools[0]} onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, school: e.target.value } })}>{schools.map((school) => <option key={school} value={school}>{school}</option>)}</select></td>
                    <td>
                      <div className="actions">
                        <button className="primary-btn admin-table-btn" onClick={() => approve(item)}>Сургуулийн админ болгох</button>
                        <button className="danger-btn admin-table-btn" onClick={() => rejectPendingUser(item.id)}>Хасах</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginBottom: 12 }}>Бүх идэвхтэй хэрэглэгч</h3>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Нэр</th><th>И-мэйл</th><th>Эрх</th><th>Код</th><th>Сургууль</th><th>Үйлдэл</th></tr></thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{roleLabel[user.role] || user.role}</td>
                <td>{user.teacherCode || user.studentCode || '-'}</td>
                <td>{user.school || '-'}</td>
                <td>
                  {user.role === 'system-admin' ? 'Үндсэн бүртгэл' : <button className="danger-btn admin-table-btn" onClick={() => deleteUser(user.id)}>Устгах</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
