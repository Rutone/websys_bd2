import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import './AdminLayout.css';

export default function AdminLayout() {
  const { currentUser, logout } = useApp();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span className="admin-brand-icon">A</span><span>SystemAdmin</span></div>
        <nav className="admin-nav">
          <NavLink end to="/team4/system-admin" className="admin-link">Хяналтын самбар</NavLink>
          <NavLink to="/team4/system-admin/users" className="admin-link">Хэрэглэгч ба эрх</NavLink>
          <NavLink to="/team4/system-admin/reports" className="admin-link">Тайлан</NavLink>
          <NavLink to="/team4/system-admin/settings" className="admin-link">Тохиргоо</NavLink>
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <div className="admin-header-title">Системийн админы хэсэг</div>
            <div className="admin-header-subtitle">{currentUser?.name}</div>
          </div>
          <div className="admin-user-box"><div className="admin-avatar">{getInitials(currentUser?.name)}</div><button className="secondary-btn" onClick={logout}>Гарах</button></div>
        </header>
        <main className="admin-scroll"><Outlet /></main>
      </div>
    </div>
  );
}
