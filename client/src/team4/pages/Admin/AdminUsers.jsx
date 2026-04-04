import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './AdminUsers.css';

export default function AdminUsers() {
  const { users, deleteUser } = useApp();
  return (
    <section className="card">
      <div className="split-header"><h2 className="card-title">Хэрэглэгчдийн жагсаалт</h2><Link className="primary-btn" to="/admin/users/new">Шинэ хэрэглэгч</Link></div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Нэр</th><th>И-мэйл</th><th>Эрх</th><th>Сургууль</th><th>Үйлдэл</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.school || '-'}</td>
                <td>
                  <div className="actions">
                    <Link className="secondary-btn admin-table-btn" to={`/admin/users/${user.id}/edit`}>Засах</Link>
                    <button className="danger-btn admin-table-btn" onClick={() => deleteUser(user.id)}>Устгах</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
