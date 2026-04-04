import { useApp } from '../../context/AppContext';
import './AdminReports.css';

function MiniStat({ label, value, hint, tone = 'blue' }) {
  return (
    <div className={`report-mini-stat tone-${tone}`}>
      <div className="report-mini-stat__dot" />
      <div className="report-mini-stat__label">{label}</div>
      <div className="report-mini-stat__value">{value}</div>
      <div className="report-mini-stat__hint">{hint}</div>
    </div>
  );
}

function Bars({ items }) {
  const max = Math.max(...items.map((x) => x.value), 1);
  return (
    <div className="bars-box">
      {items.map((item) => (
        <div className="bars-item" key={item.label}>
          <div className="bars-item__col" style={{ height: `${(item.value / max) * 170}px` }} />
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function RingLegend({ items }) {
  const total = items.reduce((sum, item) => sum + item.value, 0) || 1;
  const style = {
    background: `conic-gradient(#2d5bdb 0 ${items[0] ? (items[0].value / total) * 360 : 0}deg, #7b4de4 ${(items[0] ? (items[0].value / total) * 360 : 0)}deg ${(items[0] && items[1] ? ((items[0].value + items[1].value) / total) * 360 : 0)}deg, #18a773 ${(items[0] && items[1] ? ((items[0].value + items[1].value) / total) * 360 : 0)}deg 360deg)`,
  };
  return (
    <div className="ring-legend-wrap">
      <div className="ring-chart" style={style}><div>{total}</div></div>
      <div className="ring-legend">{items.map((item, index) => <div key={item.label}><span className={`legend-dot dot-${index + 1}`} />{item.label} ({item.value})</div>)}</div>
    </div>
  );
}

function Heatmap({ matrix }) {
  return (
    <div className="heatmap-grid">
      {matrix.flat().map((value, index) => <div key={index} className={`heatmap-cell level-${value}`} />)}
    </div>
  );
}

function TrendLine({ data }) {
  const max = Math.max(...data, 1);
  const points = data.map((value, index) => `${(index / (data.length - 1 || 1)) * 100},${100 - ((value / max) * 80 + 10)}`).join(' ');
  return (
    <svg viewBox="0 0 100 100" className="trend-svg" preserveAspectRatio="none">
      <polyline fill="rgba(64, 184, 141, 0.15)" stroke="none" points={`0,100 ${points} 100,100`} />
      <polyline fill="none" stroke="#37b58d" strokeWidth="2" points={points} />
    </svg>
  );
}

export default function AdminReports() {
  const { reports } = useApp();

  return (
    <div className="admin-report-grid">
      <section className="card report-card">
        <div className="split-header"><h2 className="card-title">Хэрэглэгчийн тайлан</h2><span className="report-date">2024 оны хэрэглэгчийн статистик</span></div>
        <div className="grid-4 report-stat-grid">
          <MiniStat label="Нийт хэрэглэгч" value={reports.user.totalUsers} hint="+ 5 өдөр" tone="blue" />
          <MiniStat label="Идэвхтэй хэрэглэгч" value={reports.user.students + reports.user.teachers} hint="+ 3 өдөр" tone="green" />
          <MiniStat label="Шинэ багш" value={reports.user.teachers} hint="+ 3 өдөр" tone="purple" />
          <MiniStat label="Сүүлд бүртгүүлсэн" value={reports.user.admins + reports.user.students} hint="+ 2 өдөр" tone="yellow" />
        </div>
        <div className="report-lower-grid">
          <div className="report-panel"><div className="report-panel-title">Сарын бүртгэл — Шинэ хэрэглэгчид (2024)</div><TrendLine data={reports.user.trend} /></div>
          <div className="report-panel"><div className="report-panel-title">Үүргээр хуваарилалт</div><RingLegend items={reports.user.distribution} /></div>
          <div className="report-panel"><div className="report-panel-title">Салбаруудаар оюутан тоо</div><Bars items={reports.user.departments} /></div>
        </div>
      </section>

      <section className="card report-card">
        <div className="split-header"><h2 className="card-title">Хичээлийн тайлан</h2><span className="report-date">24 цаг / 1-р улирал</span></div>
        <div className="grid-4 report-stat-grid">
          <MiniStat label="Нийт хичээл" value={reports.course.totalCourses} hint="+ 5 өдөр" tone="blue" />
          <MiniStat label="Дундаж оюутан" value={reports.course.averageStudents} hint="+ Гүйцэтгэл" tone="green" />
          <MiniStat label="Баг үүссэн" value={reports.course.totalTeams} hint="+ 1 өдөр" tone="purple" />
          <MiniStat label="Нийт шалгалт" value={reports.course.totalExams} hint="Бүх хичээл" tone="yellow" />
        </div>
        <div className="report-lower-grid report-lower-grid--two">
          <div className="report-panel"><div className="report-panel-title">Хичээлийн түвшнээр оруулсан тоо — Bar Chart</div><Bars items={reports.course.byCredit} /></div>
          <div className="report-panel"><div className="report-panel-title">Хичээлийн хэлбэрийн хуваарилалт</div><RingLegend items={reports.course.byForm} /></div>
        </div>
      </section>

      <section className="card report-card">
        <div className="split-header"><h2 className="card-title">Идэвхийн тайлан</h2><span className="report-date">Сүүлийн 24 цагийн идэвхийн статистик</span></div>
        <div className="grid-4 report-stat-grid">
          <MiniStat label="Нийт оролдлого" value={reports.activity.attempts} hint="+ 12 өдөр" tone="blue" />
          <MiniStat label="Системд нэвтэрсэн" value={reports.activity.activeStudents} hint="+ 6 өдөр" tone="green" />
          <MiniStat label="Дундаж гүйцэтгэл" value={reports.activity.averageScore} hint="Хувь" tone="purple" />
          <MiniStat label="Дундаж идэвх" value={`${reports.activity.completionRate} мин`} hint="+ 2 минут" tone="yellow" />
        </div>
        <div className="report-lower-grid report-lower-grid--two">
          <div className="report-panel"><div className="report-panel-title">Нэвтрэлтийн Heat Map — 7 хоног × 24 цаг</div><Heatmap matrix={reports.activity.heatmap} /></div>
          <div className="report-panel"><div className="report-panel-title">Онооны чиг хандлага</div><TrendLine data={reports.activity.scoreTrend} /></div>
        </div>
      </section>
    </div>
  );
}
