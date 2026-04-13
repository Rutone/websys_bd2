import { useApp } from '../../context/AppContext';
import './AdminDashboard.css';

const roleLabel = {
  'system-admin': 'Системийн админ',
  'system-user': 'Шинэ хэрэглэгч',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export default function AdminDashboard() {
  const { reports, users, systemAdminRequests } = useApp();
  const latestUsers = users.slice(-5).reverse();

  return (
    <div className="admin-dashboard-grid">
      <div className="grid-4">
        <div className="stat-card">
          <div className="stat-label">Нийт хэрэглэгч</div>
          <div className="stat-value">{reports.user.totalUsers}</div>
          <div className="stat-meta">Шууд бүртгүүлсэн болон эрх авсан</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Шинэ хэрэглэгч</div>
          <div className="stat-value">{reports.user.systemUsers}</div>
          <div className="stat-meta">Эрх хүсэх боломжтой</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Сургуулийн админ</div>
          <div className="stat-value">
            {users.filter((u) => u.role === 'school-admin').length}
          </div>
          <div className="stat-meta">Системийн админ баталсан</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Хүлээгдэж буй хүсэлт</div>
          <div className="stat-value">{systemAdminRequests.length}</div>
          <div className="stat-meta">Сургуулийн админ болох хүсэлт</div>
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 className="card-title">Сүүлийн хэрэглэгчид</h2>
          <div className="admin-latest-list">
            {latestUsers.length ? (
              latestUsers.map((user) => (
                <div className="admin-latest-item" key={user.id}>
                  <strong>{user.name}</strong>
                  <span>
                    {roleLabel[user.role] || user.role} • {user.email}
                  </span>
                </div>
              ))
            ) : (
              <div className="empty-box">Хэрэглэгч байхгүй байна.</div>
            )}
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">Шинэ урсгал</h2>
          <div className="admin-task-grid">
            <div>Шинэ хэрэглэгч шууд нэвтэрнэ</div>
            <div>Сургуулийн админы хүсэлт хүлээн авна</div>
            <div>Gmail-ээр хайж шууд админ болгоно</div>
            <div>Бүх хэрэглэгчийг нэг дор удирдана</div>
          </div>
        </section>
      </div>
    </div>
  );
}
