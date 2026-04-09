import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import '../Admin/AdminLayout.css';

export default function SchoolAdminLayout() {
  const { currentUser, logout } = useApp();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span className="admin-brand-icon">S</span><span>SchoolAdmin</span></div>
        <nav className="admin-nav">
          <NavLink end to="/team4/school-admin" className="admin-link">Хяналтын самбар</NavLink>
          <NavLink to="/team4/school-admin/approvals" className="admin-link">Бүртгэл батлах</NavLink>
          <NavLink to="/team4/school-admin/users" className="admin-link">Багш / Оюутан</NavLink>
          <NavLink to="/team4/school-admin/courses" className="admin-link">Хичээл олгох</NavLink>
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <div className="admin-header-title">Сургуулийн админы хэсэг</div>
            <div className="admin-header-subtitle">{currentUser?.school} • {currentUser?.name}</div>
          </div>
          <div className="admin-user-box"><div className="admin-avatar">{getInitials(currentUser?.name)}</div><button className="secondary-btn" onClick={logout}>Гарах</button></div>
        </header>
        <main className="admin-scroll"><Outlet /></main>
      </div>
    </div>
  );
}
