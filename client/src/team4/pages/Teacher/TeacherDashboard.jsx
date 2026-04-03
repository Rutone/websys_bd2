import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import './TeacherDashboard.css';

const dayMap = {
  'Даваа': 1,
  'Мягмар': 2,
  'Лхагва': 3,
  'Пүрэв': 4,
  'Баасан': 5,
  'Бямба': 6,
  'Ням': 0,
};

const dayLabels = {
  0: 'Ням',
  1: 'Даваа',
  2: 'Мягмар',
  3: 'Лхагва',
  4: 'Пүрэв',
  5: 'Баасан',
  6: 'Бямба',
};

function parseTimeRange(value = '') {
  const raw = value.trim();
  if (!raw) return { start: '', end: '' };

  if (raw.includes('-')) {
    const [start, end] = raw.split('-').map((item) => item.trim());
    return { start: start || '', end: end || '' };
  }

  const startHour = Number(raw);
  if (!Number.isNaN(startHour) && raw !== '') {
    const endHour = Math.min(startHour + 1, 23);
    return {
      start: `${String(startHour).padStart(2, '0')}:00`,
      end: `${String(endHour).padStart(2, '0')}:30`,
    };
  }

  return { start: raw, end: '' };
}

function buildNextClassLabel(dayName, start) {
  const now = new Date();
  const targetDay = dayMap[dayName];
  if (targetDay === undefined) return 'Хуваарьгүй';

  const today = now.getDay();
  let diff = targetDay - today;
  if (diff < 0) diff += 7;

  if (diff === 0 && start) {
    const [hour = 0, minute = 0] = start.split(':').map(Number);
    const classMinutes = hour * 60 + minute;
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    if (classMinutes <= nowMinutes) diff = 7;
  }

  if (diff === 0) return `Өнөөдөр ${start || ''}`.trim();
  if (diff === 1) return `Маргааш ${start || ''}`.trim();
  return `${dayLabels[targetDay]} ${start || ''}`.trim();
}

function buildTodaySchedule(courses) {
  const colors = ['blue', 'green', 'yellow', 'purple'];

  return courses
    .filter((course) => course.day && course.time)
    .map((course, index) => {
      const { start, end } = parseTimeRange(course.time);
      return {
        id: course.id,
        title: course.title,
        day: course.day,
        courseCode: course.code,
        classType: course.classType || course.lessonType || 'Хичээл',
        classroom: course.classroom || '',
        studentCount: Array.isArray(course.students) ? course.students.length : 0,
        start,
        end,
        nextLabel: buildNextClassLabel(course.day, start),
        color: colors[index % colors.length],
      };
    })
    .sort((a, b) => {
      const aDay = dayMap[a.day] ?? 9;
      const bDay = dayMap[b.day] ?? 9;
      if (aDay !== bDay) return aDay - bDay;
      return a.start.localeCompare(b.start);
    });
}

export default function TeacherDashboard() {
  const { teacherStudents, teacherCourses, teacherTeams, teacherExams } = useApp();

  const courseSummary = useMemo(() => buildTodaySchedule(teacherCourses), [teacherCourses]);
  const leftCourses = courseSummary.slice(0, 4);
  const rightSchedule = courseSummary.slice(0, 3);

  return (
    <div className="teacher-dashboard-grid">
      <div className="grid-4">
        <div className="stat-card"><div className="stat-label">Сурагч</div><div className="stat-value">{teacherStudents.length}</div><div className="stat-meta">Тухайн сургууль</div></div>
        <div className="stat-card"><div className="stat-label">Хичээл</div><div className="stat-value">{teacherCourses.length}</div><div className="stat-meta">Багшийн хичээл</div></div>
        <div className="stat-card"><div className="stat-label">Баг</div><div className="stat-value">{teacherTeams.length}</div><div className="stat-meta">Үүсгэсэн баг</div></div>
        <div className="stat-card"><div className="stat-label">Шалгалт</div><div className="stat-value">{teacherExams.length}</div><div className="stat-meta">Нийт шалгалт</div></div>
      </div>

      <div className="dashboard-highlight-grid">
        <section className="card dashboard-panel">
          <div className="dashboard-panel-header">
            <h2 className="card-title">Миний хичээлүүд</h2>
          </div>

          {leftCourses.length ? (
            <div className="course-table-wrap">
              <div className="course-table-header">
                <span>Хичээл</span>
                <span>Оюутан</span>
                <span>Баг</span>
                <span>Дараагийн</span>
              </div>

              <div className="course-table-body">
                {leftCourses.map((course) => (
                  <div className="course-row" key={course.id}>
                    <div className="course-main">
                      <div className={`course-badge ${course.color}`}>{(course.title || 'Х').charAt(0).toUpperCase()}</div>
                      <div>
                        <div className="course-title">{course.title}</div>
                        <div className="course-subtitle">{course.courseCode || course.classroom || 'Хичээлийн кодгүй'}</div>
                      </div>
                    </div>
                    <div className="course-cell">{course.studentCount}</div>
                    <div className="course-cell">{teacherTeams.filter((team) => team.courseId === course.id).length}</div>
                    <div className="course-next">{course.nextLabel}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="dashboard-empty">Одоогоор хичээлийн мэдээлэл алга байна.</div>
          )}
        </section>

        <section className="card dashboard-panel schedule-panel">
          <div className="dashboard-panel-header">
            <h2 className="card-title">Хичээлийн хуваарь</h2>
          </div>

          {rightSchedule.length ? (
            <div className="schedule-list">
              {rightSchedule.map((item) => (
                <div className={`schedule-item ${item.color}`} key={item.id}>
                  <div className="schedule-time">{item.end ? `${item.start}-${item.end}` : item.start}</div>
                  <div className="schedule-title">{item.title}</div>
                  <div className="schedule-subtitle">{item.classroom || item.classType}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty">Хичээлийн хуваарь хараахан үүсээгүй байна.</div>
          )}
        </section>
      </div>
    </div>
  );
}
