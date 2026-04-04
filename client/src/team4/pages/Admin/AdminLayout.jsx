import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import './AdminLayout.css';

export default function AdminLayout() {
  const { currentUser, logout } = useApp();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span className="admin-brand-icon">A</span><span>AdminPortal</span></div>
        <nav className="admin-nav">
          <NavLink end to="/admin" className="admin-link">Хяналтын самбар</NavLink>
          <NavLink to="/admin/users" className="admin-link">Хэрэглэгч</NavLink>
          <NavLink to="/admin/users/new" className="admin-link">Шинэ хэрэглэгч</NavLink>
          <NavLink to="/admin/reports" className="admin-link">Тайлан</NavLink>
          <NavLink to="/admin/settings" className="admin-link">Тохиргоо</NavLink>
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <div className="admin-header-title">Админы хэсэг</div>
            <div className="admin-header-subtitle">{currentUser?.name}</div>
          </div>
          <div className="admin-user-box"><div className="admin-avatar">{getInitials(currentUser?.name)}</div><button className="secondary-btn" onClick={logout}>Гарах</button></div>
        </header>
        <main className="admin-scroll"><Outlet /></main>
      </div>
    </div>
  );
}
