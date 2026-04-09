import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function SchoolAdminApprovals() {
  const { schoolAdminPendingUsers, currentUser, assignPendingUser, rejectPendingUser } = useApp();
  const [search, setSearch] = useState('');
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');

  const filtered = useMemo(() => schoolAdminPendingUsers.filter((item) => {
    const key = search.trim().toLowerCase();
    if (!key) return true;
    return item.email.toLowerCase().includes(key) || item.name.toLowerCase().includes(key);
  }), [schoolAdminPendingUsers, search]);

  const onApprove = (item) => {
    const draft = drafts[item.id] || {};
    const result = assignPendingUser({
      pendingId: item.id,
      role: draft.role || 'student',
      password: draft.password || '',
      code: draft.code || '',
      school: currentUser.school,
    });
    setMessage(result.message || (result.ok ? 'Эрх амжилттай олголоо.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Бүртгүүлсэн хэрэглэгчдээс багш, оюутны эрх олгох</h2>
        <input className="input" style={{ maxWidth: 280 }} placeholder="gmail-ээр хайх" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {message && <div className="success-box">{message}</div>}
      {!filtered.length ? <div className="empty-box">Хүлээгдэж буй бүртгэл алга.</div> : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Нэр</th><th>Gmail</th><th>Утас</th><th>Олгох эрх</th><th>Олгох мэдээлэл</th><th>Үйлдэл</th></tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const draft = drafts[item.id] || {};
                const role = draft.role || 'student';
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>
                      <select className="select" value={role} onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, role: e.target.value } })}>
                        <option value="teacher">Багш</option>
                        <option value="student">Оюутан</option>
                      </select>
                    </td>
                    <td>
                      <div className="grid-3">
                        <input className="input" placeholder="Нууц үг" value={draft.password || ''} onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, password: e.target.value } })} />
                        <input className="input" placeholder={role === 'teacher' ? 'Багшийн код' : 'Оюутны код'} value={draft.code || ''} onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, code: e.target.value } })} />
                        <input className="input" value={currentUser.school} readOnly />
                      </div>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="primary-btn" onClick={() => onApprove(item)}>Эрх олгох</button>
                        <button className="danger-btn" onClick={() => rejectPendingUser(item.id)}>Хасах</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
