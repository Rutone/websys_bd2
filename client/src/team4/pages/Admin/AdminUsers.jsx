import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './AdminUsers.css';

const roleLabel = {
  'system-admin': 'Системийн админ',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export default function AdminUsers() {
  const { users, systemAdminPendingUsers, approveSchoolRequest, rejectSchoolRequest, deleteUser } = useApp();
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const key = search.trim().toLowerCase();
  const filteredPending = useMemo(() => systemAdminPendingUsers.filter((item) => {
    if (!key) return true;
    return (item.name || '').toLowerCase().includes(key)
      || (item.email || '').toLowerCase().includes(key)
      || (item.schoolName || '').toLowerCase().includes(key);
  }), [systemAdminPendingUsers, key]);

  const filteredUsers = useMemo(() => users.filter((item) => {
    if (!key) return true;
    return (item.name || '').toLowerCase().includes(key)
      || (item.email || '').toLowerCase().includes(key)
      || (item.school || '').toLowerCase().includes(key);
  }), [users, key]);

  const approve = async (item) => {
    const result = await approveSchoolRequest(item.schoolId, item.id);
    setMessage(result.message || (result.ok ? 'Амжилттай.' : 'Алдаа гарлаа.'));
  };

  const reject = async (item) => {
    const result = await rejectSchoolRequest(item.schoolId, item.id);
    setMessage(result.message || (result.ok ? 'Татгалзлаа.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Системийн админы хэрэглэгч ба эрхийн удирдлага</h2>
        <input className="input" style={{ maxWidth: 280 }} placeholder="gmail, нэр, сургууль" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {message && <div className="success-box">{message}</div>}

      <h3 style={{ marginBottom: 12 }}>Сургуулийн админы эрхийн хүсэлтүүд</h3>
      {!filteredPending.length ? <div className="empty-box">Хүлээгдэж буй хүсэлт алга.</div> : (
        <div className="table-wrap" style={{ marginBottom: 24 }}>
          <table className="table">
            <thead><tr><th>Нэр</th><th>Gmail</th><th>Сургууль</th><th>Тайлбар</th><th>Үйлдэл</th></tr></thead>
            <tbody>
              {filteredPending.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.email || '-'}</td>
                  <td>{item.schoolName || '-'}</td>
                  <td>{item.description || '-'}</td>
                  <td>
                    <div className="actions">
                      <button className="primary-btn admin-table-btn" onClick={() => approve(item)}>Сургуулийн админ болгох</button>
                      <button className="danger-btn admin-table-btn" onClick={() => reject(item)}>Татгалзах</button>
                    </div>
                  </td>
                </tr>
              ))}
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
                <td>{user.teacherCode || user.studentCode || user.username || '-'}</td>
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
