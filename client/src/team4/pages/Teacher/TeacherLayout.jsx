import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/helpers';
import './TeacherLayout.css';

export default function TeacherLayout() {
  const { currentUser, logout } = useApp();
  return (
    <div className="teacher-shell">
      <aside className="teacher-sidebar">
        <div className="teacher-brand"><span className="teacher-brand-icon">T</span><span>TeacherPortal</span></div>
        <nav className="teacher-nav">
          <NavLink end to="/team4/teacher" className="teacher-link">Хяналтын самбар</NavLink>
          <NavLink to="/team4/teacher/students" className="teacher-link">Оюутан</NavLink>
          <NavLink to="/team4/teacher/courses" className="teacher-link">Хичээл</NavLink>
          <NavLink to="/team4/teacher/teams" className="teacher-link">Баг</NavLink>
          <NavLink to="/team4/teacher/exams" className="teacher-link">Шалгалт</NavLink>
          <NavLink to="/team4/teacher/profile" className="teacher-link">Профайл</NavLink>
        </nav>
      </aside>
      <div className="teacher-main">
        <header className="teacher-header">
          <div>
            <div className="teacher-header-title">Багшийн хэсэг</div>
            <div className="teacher-header-subtitle">{currentUser?.school}</div>
          </div>
          <div className="teacher-user-box"><div className="teacher-avatar">{getInitials(currentUser?.name)}</div><button className="secondary-btn" onClick={logout}>Гарах</button></div>
        </header>
        <main className="teacher-scroll"><Outlet /></main>
      </div>
    </div>
  );
}
