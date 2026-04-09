import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './StudentTeams.css';

export default function StudentTeams() {
  const { studentTeams } = useApp();
  return (
    <section className="card">
      <div className="split-header"><h2 className="card-title">Миний багууд</h2><span className="badge badge-purple">{studentTeams.length} баг</span></div>
      <div className="team-list-grid">
        {studentTeams.length ? studentTeams.map((team) => (
          <Link key={team.id} to={`/team4/student/teams/${team.id}`} className="team-list-card">
            <div className="team-list-name">{team.name}</div>
            <div className="team-list-course">{team.courseTitle}</div>
            <div className="team-list-meta">{team.members.length} гишүүн • Дундаж ирц {team.attendance}%</div>
          </Link>
        )) : <div className="empty-box">Таны багууд одоогоор хоосон байна.</div>}
      </div>
    </section>
  );
}
