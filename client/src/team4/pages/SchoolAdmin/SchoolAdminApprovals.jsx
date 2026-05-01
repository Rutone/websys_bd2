import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function SchoolAdminApprovals() {
  const { schoolAdminPendingUsers, approveSchoolRequest, rejectSchoolRequest } = useApp();
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const filtered = useMemo(() => schoolAdminPendingUsers.filter((item) => {
    const key = search.trim().toLowerCase();
    if (!key) return true;
    return (item.email || '').toLowerCase().includes(key) || (item.name || '').toLowerCase().includes(key);
  }), [schoolAdminPendingUsers, search]);

  const onApprove = async (item) => {
    const result = await approveSchoolRequest(item.schoolId, item.id);
    setMessage(result.message || (result.ok ? 'Хүсэлт зөвшөөрлөө.' : 'Алдаа гарлаа.'));
  };

  const onReject = async (item) => {
    const result = await rejectSchoolRequest(item.schoolId, item.id);
    setMessage(result.message || (result.ok ? 'Хүсэлт татгалзлаа.' : 'Алдаа гарлаа.'));
  };

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Багш, оюутны эрхийн хүсэлтүүд</h2>
        <input className="input" style={{ maxWidth: 280 }} placeholder="gmail-ээр хайх" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {message && <div className="success-box">{message}</div>}
      {!filtered.length ? <div className="empty-box">Хүлээгдэж буй хүсэлт алга.</div> : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Нэр</th><th>Gmail</th><th>Эрх</th><th>Тайлбар</th><th>Үйлдэл</th></tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.email || '-'}</td>
                  <td>{item.roleName || '-'}</td>
                  <td>{item.description || '-'}</td>
                  <td>
                    <div className="actions">
                      <button className="primary-btn" onClick={() => onApprove(item)}>Зөвшөөрөх</button>
                      <button className="danger-btn" onClick={() => onReject(item)}>Татгалзах</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
