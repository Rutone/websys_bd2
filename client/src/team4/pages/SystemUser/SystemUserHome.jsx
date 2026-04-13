import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const requestRoleLabel = {
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

const statusLabel = {
  pending: 'Хүлээгдэж байна',
  approved: 'Зөвшөөрөгдсөн',
  rejected: 'Татгалзсан',
  cancelled: 'Цуцалсан',
};

export default function SystemUserHome() {
  const {
    currentUser,
    logout,
    availableSchools,
    myRoleRequests,
    submitRoleRequest,
    cancelRoleRequest,
    roleLabels,
  } = useApp();

  const [form, setForm] = useState({
    targetRole: 'teacher',
    school: currentUser?.school || availableSchools[0] || '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!form.school && availableSchools.length) {
      setForm((prev) => ({ ...prev, school: availableSchools[0] }));
    }
  }, [availableSchools, form.school]);

  const pendingCount = useMemo(
    () => myRoleRequests.filter((item) => item.status === 'pending').length,
    [myRoleRequests]
  );

  const onSubmit = (event) => {
    event.preventDefault();
    const result = submitRoleRequest(form);

    if (!result.ok) {
      setError(result.message);
      setMessage('');
      return;
    }

    setError('');
    setMessage(result.message);
  };

  const onCancel = (requestId) => {
    const result = cancelRoleRequest(requestId);
    setError('');
    setMessage(result.message || '');
  };

  return (
    <div className="page-shell" style={{ padding: 32 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gap: 18 }}>
        <section className="card">
          <div className="split-header">
            <div>
              <h1 className="card-title" style={{ marginBottom: 8 }}>
                Шинэ хэрэглэгчийн нүүр хуудас
              </h1>
              <div style={{ color: '#6b7791' }}>
                Бүртгүүлсний дараа эндээсээ шууд эрхийн хүсэлт илгээнэ.
              </div>
            </div>
            <button className="secondary-btn" onClick={logout}>
              Гарах
            </button>
          </div>

          <div className="grid-4">
            <div className="stat-card">
              <div className="stat-label">Одоогийн эрх</div>
              <div className="stat-value" style={{ fontSize: 24 }}>
                {roleLabels[currentUser?.role] || currentUser?.role}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Өөрийн код</div>
              <div className="stat-value" style={{ fontSize: 24 }}>
                {currentUser?.userCode || '-'}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Сонгосон сургууль</div>
              <div className="stat-value" style={{ fontSize: 24 }}>
                {currentUser?.school || '-'}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Хүлээгдэж буй хүсэлт</div>
              <div className="stat-value" style={{ fontSize: 24 }}>
                {pendingCount}
              </div>
            </div>
          </div>
        </section>

        <div className="grid-2">
          <section className="card">
            <h2 className="card-title">Миний мэдээлэл</h2>
            <div className="grid-2">
              <div className="form-row">
                <label className="label">Нэр</label>
                <input className="input" value={currentUser?.name || ''} readOnly />
              </div>
              <div className="form-row">
                <label className="label">Gmail</label>
                <input className="input" value={currentUser?.email || ''} readOnly />
              </div>
              <div className="form-row">
                <label className="label">Утас</label>
                <input className="input" value={currentUser?.phone || ''} readOnly />
              </div>
              <div className="form-row">
                <label className="label">Одоогийн төлөв</label>
                <input
                  className="input"
                  value={currentUser?.requestStatus || 'Хүсэлт илгээгээгүй'}
                  readOnly
                />
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">Эрхийн хүсэлт илгээх</h2>
            {error && <div className="auth-error">{error}</div>}
            {message && <div className="success-box">{message}</div>}

            {currentUser?.role !== 'system-user' ? (
              <div className="empty-box">
                Та аль хэдийн {roleLabels[currentUser?.role] || currentUser?.role} эрхтэй болсон байна.
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="form-row">
                  <label className="label">Сургууль</label>
                  <select
                    className="select"
                    value={form.school}
                    onChange={(e) => setForm({ ...form, school: e.target.value })}
                  >
                    {availableSchools.map((school) => (
                      <option key={school} value={school}>
                        {school}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <label className="label">Хүсэж буй эрх</label>
                  <select
                    className="select"
                    value={form.targetRole}
                    onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
                  >
                    <option value="school-admin">Сургуулийн админ</option>
                    <option value="teacher">Багш</option>
                    <option value="student">Оюутан</option>
                  </select>
                </div>

                <div className="empty-box" style={{ marginBottom: 14, textAlign: 'left' }}>
                  {form.targetRole === 'school-admin'
                    ? 'Энэ хүсэлт зөвхөн системийн админ руу очно.'
                    : 'Энэ хүсэлт зөвхөн таны сонгосон сургуулийн админ руу очно.'}
                </div>

                <button className="primary-btn" type="submit">
                  Хүсэлт илгээх
                </button>
              </form>
            )}
          </section>
        </div>

        <section className="card">
          <h2 className="card-title">Миний хүсэлтийн түүх</h2>
          {!myRoleRequests.length ? (
            <div className="empty-box">Одоогоор хүсэлт илгээгээгүй байна.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Хүссэн эрх</th>
                    <th>Сургууль</th>
                    <th>Хаашаа очих</th>
                    <th>Төлөв</th>
                    <th>Үйлдэл</th>
                  </tr>
                </thead>
                <tbody>
                  {myRoleRequests.map((request) => (
                    <tr key={request.id}>
                      <td>{requestRoleLabel[request.targetRole] || request.targetRole}</td>
                      <td>{request.school || '-'}</td>
                      <td>
                        {request.targetAdmin === 'system-admin'
                          ? 'Системийн админ'
                          : 'Сургуулийн админ'}
                      </td>
                      <td>{statusLabel[request.status] || request.status}</td>
                      <td>
                        {request.status === 'pending' ? (
                          <button
                            className="danger-btn"
                            onClick={() => onCancel(request.id)}
                          >
                            Цуцлах
                          </button>
                        ) : (
                          '-'
                        )}
                      </td>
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
