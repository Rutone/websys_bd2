import { useApp } from '../../context/AppContext';

export default function SchoolAdminDashboard() {
  const { schoolAdminPendingUsers, schoolAdminUsers, currentUser } = useApp();
  const teachers = schoolAdminUsers.filter((user) => user.role === 'teacher');
  const students = schoolAdminUsers.filter((user) => user.role === 'student');

  return (
    <div className="grid-2">
      <section className="card">
        <h2 className="card-title">{currentUser?.school} сургуулийн мэдээлэл</h2>
        <div className="grid-3">
          <div className="stat-card"><div className="stat-label">Хүлээгдэж буй бүртгэл</div><div className="stat-value">{schoolAdminPendingUsers.length}</div></div>
          <div className="stat-card"><div className="stat-label">Багш</div><div className="stat-value">{teachers.length}</div></div>
          <div className="stat-card"><div className="stat-label">Оюутан</div><div className="stat-value">{students.length}</div></div>
        </div>
      </section>
      <section className="card">
        <h2 className="card-title">Үндсэн үүрэг</h2>
        <div className="admin-task-grid">
          <div>Бүртгүүлсэн хүмүүсээс хайх</div>
          <div>Багшийн эрх өгөх</div>
          <div>Оюутны эрх өгөх</div>
          <div>Код, нууц үг олгох</div>
        </div>
      </section>
    </div>
  );
}
