import { useApp } from '../../context/AppContext';

export default function SchoolAdminDashboard() {
  const { schoolAdminPendingUsers, schoolAdminUsers, currentUser } = useApp();
  const teachers = schoolAdminUsers.filter((user) => user.role === 'teacher');
  const students = schoolAdminUsers.filter((user) => user.role === 'student');
  const freshUsers = schoolAdminUsers.filter((user) => user.role === 'system-user');

  return (
    <div className="grid-2">
      <section className="card">
        <h2 className="card-title">{currentUser?.school} сургуулийн мэдээлэл</h2>
        <div className="grid-4">
          <div className="stat-card">
            <div className="stat-label">Ирсэн хүсэлт</div>
            <div className="stat-value">{schoolAdminPendingUsers.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Шинэ хэрэглэгч</div>
            <div className="stat-value">{freshUsers.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Багш</div>
            <div className="stat-value">{teachers.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Оюутан</div>
            <div className="stat-value">{students.length}</div>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Үндсэн үүрэг</h2>
        <div className="admin-task-grid">
          <div>Шинэ хэрэглэгчийн хүсэлтийг шалгах</div>
          <div>Gmail-ээр хайж шууд эрх өгөх</div>
          <div>Багш, оюутныг кодоор нь удирдах</div>
          <div>Хичээлүүдийг сургууль дээрээс хуваарилах</div>
        </div>
      </section>
    </div>
  );
}
