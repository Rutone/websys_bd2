import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const roleLabel = {
  'system-user': 'Шинэ хэрэглэгч',
  teacher: 'Багш',
  student: 'Оюутан',
  'school-admin': 'Сургуулийн админ',
};

export default function SchoolAdminUsers() {
  const { schoolAdminUsers } = useApp();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      schoolAdminUsers.filter((item) => {
        const key = search.trim().toLowerCase();
        if (!key) return true;
        return (
          (item.email || '').toLowerCase().includes(key) ||
          (item.name || '').toLowerCase().includes(key) ||
          (item.userCode || '').toLowerCase().includes(key)
        );
      }),
    [schoolAdminUsers, search]
  );

  return (
    <section className="card">
      <div className="split-header">
        <h2 className="card-title">Сургуулийн хэрэглэгчдийн мэдээлэл</h2>
        <input
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="gmail, нэр, кодоор хайх"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Нэр</th>
              <th>Gmail</th>
              <th>Эрх</th>
              <th>Код</th>
              <th>Сургууль</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{roleLabel[user.role] || user.role}</td>
                <td>{user.userCode || user.teacherCode || user.studentCode || '-'}</td>
                <td>{user.school}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
