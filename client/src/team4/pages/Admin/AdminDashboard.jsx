import { useApp } from '../../context/AppContext';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { reports, users } = useApp();
  const latestUsers = users.slice(-5).reverse();
  return (
    <div className="admin-dashboard-grid">
      <div className="grid-4">
        <div className="stat-card"><div className="stat-label">Нийт хэрэглэгч</div><div className="stat-value">{reports.user.totalUsers}</div><div className="stat-meta">Системийн бүртгэл</div></div>
        <div className="stat-card"><div className="stat-label">Нийт оюутан</div><div className="stat-value">{reports.user.students}</div><div className="stat-meta">Сурагчид</div></div>
        <div className="stat-card"><div className="stat-label">Нийт багш</div><div className="stat-value">{reports.user.teachers}</div><div className="stat-meta">Багш нар</div></div>
        <div className="stat-card"><div className="stat-label">Нийт сургууль</div><div className="stat-value">{reports.user.schools}</div><div className="stat-meta">Бүртгэлтэй сургууль</div></div>
      </div>
      <div className="grid-2">
        <section className="card"><h2 className="card-title">Сүүлийн хэрэглэгчид</h2><div className="admin-latest-list">{latestUsers.length ? latestUsers.map((user) => <div className="admin-latest-item" key={user.id}><strong>{user.name}</strong><span>{user.role} • {user.email}</span></div>) : <div className="empty-box">Хэрэглэгч байхгүй байна.</div>}</div></section>
        <section className="card"><h2 className="card-title">Удирдлагын боломжууд</h2><div className="admin-task-grid"><div>Хэрэглэгч нэмэх</div><div>Хэрэглэгч засах</div><div>Хэрэглэгч устгах</div><div>3 төрлийн тайлан</div></div></section>
      </div>
    </div>
  );
}
