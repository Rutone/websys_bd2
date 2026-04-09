import { useApp } from '../../context/AppContext';
import './AdminDashboard.css';

const roleLabel = {
  'system-admin': 'Системийн админ',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export default function AdminDashboard() {
  const { reports, users, pendingUsers } = useApp();
  const latestUsers = users.slice(-5).reverse();
  return (
    <div className="admin-dashboard-grid">
      <div className="grid-4">
        <div className="stat-card"><div className="stat-label">Нийт идэвхтэй хэрэглэгч</div><div className="stat-value">{reports.user.totalUsers}</div><div className="stat-meta">Системд нэвтрэх эрхтэй</div></div>
        <div className="stat-card"><div className="stat-label">Сургуулийн админ</div><div className="stat-value">{users.filter((u) => u.role === 'school-admin').length}</div><div className="stat-meta">Системийн админ өгсөн</div></div>
        <div className="stat-card"><div className="stat-label">Багш + Оюутан</div><div className="stat-value">{reports.user.teachers + reports.user.students}</div><div className="stat-meta">Сургуулийн админ өгсөн</div></div>
        <div className="stat-card"><div className="stat-label">Хүлээгдэж буй бүртгэл</div><div className="stat-value">{pendingUsers.length}</div><div className="stat-meta">Эрхгүй хэрэглэгч</div></div>
      </div>
      <div className="grid-2">
        <section className="card"><h2 className="card-title">Сүүлийн идэвхтэй хэрэглэгчид</h2><div className="admin-latest-list">{latestUsers.length ? latestUsers.map((user) => <div className="admin-latest-item" key={user.id}><strong>{user.name}</strong><span>{roleLabel[user.role] || user.role} • {user.email}</span></div>) : <div className="empty-box">Хэрэглэгч байхгүй байна.</div>}</div></section>
        <section className="card"><h2 className="card-title">Системийн админы боломжууд</h2><div className="admin-task-grid"><div>Бүртгүүлсэн хүмүүсээс хайх</div><div>Сургуулийн админ эрх өгөх</div><div>Бүх хэрэглэгч харах</div><div>Тайлан харах</div></div></section>
      </div>
    </div>
  );
}
