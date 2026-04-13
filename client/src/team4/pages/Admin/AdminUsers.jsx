import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './AdminUsers.css';

const roleLabel = {
  'system-admin': 'Системийн админ',
  'system-user': 'Шинэ хэрэглэгч',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export default function AdminUsers() {
  const {
    users,
    systemAdminRequests,
    availableSchools,
    assignSchoolAdminFromPending,
    assignSchoolAdminToUser,
    rejectPendingUser,
    deleteUser,
  } = useApp();

  const [search, setSearch] = useState('');
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');

  const key = search.trim().toLowerCase();

  const filteredRequests = useMemo(
    () =>
      systemAdminRequests.filter((item) => {
        if (!key) return true;
        return (
          (item.name || '').toLowerCase().includes(key) ||
          (item.email || '').toLowerCase().includes(key) ||
          (item.school || '').toLowerCase().includes(key)
        );
      }),
    [systemAdminRequests, key]
  );

  const filteredUsers = useMemo(
    () =>
      users.filter((item) => {
        if (!key) return true;
        return (
          (item.name || '').toLowerCase().includes(key) ||
          (item.email || '').toLowerCase().includes(key) ||
          (item.school || '').toLowerCase().includes(key) ||
          (item.userCode || '').toLowerCase().includes(key)
        );
      }),
    [users, key]
  );

  const approveRequest = (item) => {
    const draft = drafts[item.id] || {};
    const result = assignSchoolAdminFromPending({
      requestId: item.id,
      school: draft.school || item.school || availableSchools[0],
    });
    setMessage(result.message || (result.ok ? 'Амжилттай.' : 'Алдаа гарлаа.'));
  };

  const approveDirect = (user) => {
    const draft = drafts[user.id] || {};
    const result = assignSchoolAdminToUser({
      userId: user.id,
      school: draft.school || user.school || availableSchools[0],
    });
    setMessage(result.message || (result.ok ? 'Амжилттай.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Системийн админ — сургуулийн админ эрх олгох</h2>
        <input
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="gmail, нэр, сургууль, код"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {message && <div className="success-box">{message}</div>}

      <h3 style={{ marginBottom: 12 }}>Ирсэн хүсэлтүүд</h3>
      {!filteredRequests.length ? (
        <div className="empty-box">Сургуулийн админ болох хүлээгдэж буй хүсэлт алга.</div>
      ) : (
        <div className="table-wrap" style={{ marginBottom: 24 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Нэр</th>
                <th>Gmail</th>
                <th>Утас</th>
                <th>Код</th>
                <th>Сургууль</th>
                <th>Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((item) => {
                const draft = drafts[item.id] || {};
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.userCode || '-'}</td>
                    <td>
                      <select
                        className="select"
                        value={draft.school || item.school || availableSchools[0]}
                        onChange={(e) =>
                          setDrafts({
                            ...drafts,
                            [item.id]: { ...draft, school: e.target.value },
                          })
                        }
                      >
                        {availableSchools.map((school) => (
                          <option key={school} value={school}>
                            {school}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="actions">
                        <button
                          className="primary-btn admin-table-btn"
                          onClick={() => approveRequest(item)}
                        >
                          Зөвшөөрөх
                        </button>
                        <button
                          className="danger-btn admin-table-btn"
                          onClick={() => rejectPendingUser(item.id)}
                        >
                          Татгалзах
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginBottom: 12 }}>Бүх хэрэглэгч</h3>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Нэр</th>
              <th>И-мэйл</th>
              <th>Одоогийн эрх</th>
              <th>Код</th>
              <th>Сургууль</th>
              <th>Үйлдэл</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => {
              const draft = drafts[user.id] || {};
              return (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{roleLabel[user.role] || user.role}</td>
                  <td>{user.userCode || user.teacherCode || user.studentCode || '-'}</td>
                  <td>
                    {user.role === 'system-user' ? (
                      <select
                        className="select"
                        value={draft.school || user.school || availableSchools[0]}
                        onChange={(e) =>
                          setDrafts({
                            ...drafts,
                            [user.id]: { ...draft, school: e.target.value },
                          })
                        }
                      >
                        {availableSchools.map((school) => (
                          <option key={school} value={school}>
                            {school}
                          </option>
                        ))}
                      </select>
                    ) : (
                      user.school || '-'
                    )}
                  </td>
                  <td>
                    <div className="actions">
                      {user.role === 'system-admin' ? (
                        'Үндсэн бүртгэл'
                      ) : user.role === 'system-user' ? (
                        <button
                          className="primary-btn admin-table-btn"
                          onClick={() => approveDirect(user)}
                        >
                          Gmail-ээр админ болгох
                        </button>
                      ) : null}
                      {user.role !== 'system-admin' && (
                        <button
                          className="danger-btn admin-table-btn"
                          onClick={() => deleteUser(user.id)}
                        >
                          Устгах
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
