import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import './StudentLayout.css';

export default function StudentLayout() {
  const { currentUser, logout } = useApp();
  const userName = currentUser?.name || 'Student';

  return (
    <div className="portal-shell student-shell">
      <aside className="portal-sidebar">
        <div className="portal-brand student-brand"><span className="brand-mark">S</span><span>StudentPortal</span></div>
        <nav className="sidebar-nav">
          <NavLink end to="/team4/student" className="sidebar-link">Нүүр хуудас</NavLink>
          <NavLink to="/team4/student/profile" className="sidebar-link">Оюутан</NavLink>
          <NavLink to="/team4/student/courses" className="sidebar-link">Хичээл</NavLink>
          <NavLink to="/team4/student/teams" className="sidebar-link">Баг</NavLink>
          <NavLink to="/team4/student/exams" className="sidebar-link">Шалгалт</NavLink>
        </nav>
      </aside>
      <div className="portal-main">
        <header className="portal-header">
          <div>
            <div className="portal-title">Сайн байна уу, {userName}</div>
            <div className="portal-subtitle">{currentUser?.school}</div>
          </div>
          <div className="portal-user-box">
            <div className="portal-avatar">{getInitials(userName)}</div>
            <button className="secondary-btn" onClick={logout}>Гарах</button>
          </div>
        </header>
        <main className="portal-content-scroll"><Outlet /></main>
      </div>
    </div>
  );
}
