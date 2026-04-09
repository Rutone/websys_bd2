import { useApp } from '../../context/AppContext';

export default function SystemUserHome() {
  const { currentUser, logout } = useApp();

  return (
    <div className="page-shell" style={{ padding: 32 }}>
      <div className="card" style={{ maxWidth: 900, margin: '0 auto' }}>
        <div className="split-header">
          <div>
            <h1 className="card-title" style={{ marginBottom: 8 }}>Вебийн танилцуулга хэсэг</h1>
            <div style={{ color: '#6b7791' }}>{currentUser?.name} систем рүү амжилттай нэвтэрлээ.</div>
          </div>
          <button className="secondary-btn" onClick={logout}>Гарах</button>
        </div>
        <p>Энэ эрхтэй хэрэглэгч зөвхөн вебийн ерөнхий мэдээлэл, нүүр хуудас, танилцуулга хэсгийг үзнэ.</p>
        <div className="grid-3">
          <div className="stat-card"><div className="stat-label">Хандах боломж</div><div className="stat-value">Web View</div></div>
          <div className="stat-card"><div className="stat-label">Эрх</div><div className="stat-value">Read Only</div></div>
          <div className="stat-card"><div className="stat-label">Төлөв</div><div className="stat-value">Идэвхтэй</div></div>
        </div>
      </div>
    </div>
  );
}
