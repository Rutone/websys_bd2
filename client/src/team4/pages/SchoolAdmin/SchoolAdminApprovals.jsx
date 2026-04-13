import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const roleLabel = { teacher: 'Багш', student: 'Оюутан', 'system-user': 'Шинэ хэрэглэгч' };

export default function SchoolAdminApprovals() {
  const {
    schoolAdminPendingUsers,
    schoolAdminUsers,
    users,
    currentUser,
    assignPendingUser,
    assignUserDirect,
    rejectPendingUser,
  } = useApp();

  const [search, setSearch] = useState('');
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');

  const filteredRequests = useMemo(
    () =>
      schoolAdminPendingUsers.filter((item) => {
        const key = search.trim().toLowerCase();
        if (!key) return true;
        return (
          (item.email || '').toLowerCase().includes(key) ||
          (item.name || '').toLowerCase().includes(key) ||
          (item.userCode || '').toLowerCase().includes(key)
        );
      }),
    [schoolAdminPendingUsers, search]
  );

  const directCandidates = useMemo(
    () =>
      users.filter((item) => {
        const key = search.trim().toLowerCase();
        if (item.role !== 'system-user') return false;
        if (item.school && item.school !== currentUser.school) return false;
        if (!key) return true;
        return (
          (item.email || '').toLowerCase().includes(key) ||
          (item.name || '').toLowerCase().includes(key) ||
          (item.userCode || '').toLowerCase().includes(key)
        );
      }),
    [users, currentUser, search]
  );

  const onApprove = (item) => {
    const result = assignPendingUser({
      requestId: item.id,
      role: item.targetRole,
      school: currentUser.school,
    });
    setMessage(result.message || (result.ok ? 'Эрх амжилттай олголоо.' : 'Алдаа гарлаа.'));
  };

  const onDirectApprove = (user) => {
    const draft = drafts[user.id] || {};
    const result = assignUserDirect({
      userId: user.id,
      role: draft.role || 'student',
      school: currentUser.school,
    });
    setMessage(result.message || (result.ok ? 'Эрх амжилттай олголоо.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Сургуулийн админ — багш, оюутны эрх олгох</h2>
        <input
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="gmail, нэр, кодоор хайх"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {message && <div className="success-box">{message}</div>}

      <h3 style={{ marginBottom: 12 }}>Ирсэн хүсэлтүүд</h3>
      {!filteredRequests.length ? (
        <div className="empty-box">Танай сургуульд ирсэн хүсэлт алга.</div>
      ) : (
        <div className="table-wrap" style={{ marginBottom: 24 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Нэр</th>
                <th>Gmail</th>
                <th>Утас</th>
                <th>Код</th>
                <th>Хүссэн эрх</th>
                <th>Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.userCode || '-'}</td>
                  <td>{roleLabel[item.targetRole] || item.targetRole}</td>
                  <td>
                    <div className="actions">
                      <button className="primary-btn" onClick={() => onApprove(item)}>
                        Зөвшөөрөх
                      </button>
                      <button className="danger-btn" onClick={() => rejectPendingUser(item.id)}>
                        Татгалзах
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginBottom: 12 }}>Gmail-ээр хайж шууд эрх өгөх</h3>
      {!directCandidates.length ? (
        <div className="empty-box">Танай сургуулийн шинэ хэрэглэгч одоогоор алга.</div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Нэр</th>
                <th>Gmail</th>
                <th>Утас</th>
                <th>Код</th>
                <th>Олгох эрх</th>
                <th>Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {directCandidates.map((user) => {
                const draft = drafts[user.id] || {};
                return (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.userCode || '-'}</td>
                    <td>
                      <select
                        className="select"
                        value={draft.role || 'student'}
                        onChange={(e) =>
                          setDrafts({
                            ...drafts,
                            [user.id]: { ...draft, role: e.target.value },
                          })
                        }
                      >
                        <option value="teacher">Багш</option>
                        <option value="student">Оюутан</option>
                      </select>
                    </td>
                    <td>
                      <button className="primary-btn" onClick={() => onDirectApprove(user)}>
                        Gmail-ээр эрх олгох
                      </button>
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
