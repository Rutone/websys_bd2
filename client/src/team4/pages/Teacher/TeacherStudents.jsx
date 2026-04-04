import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './TeacherStudents.css';

export default function TeacherStudents() {
  const { teacherStudents, teacherCourses, addStudentToCourse, removeStudentFromCourse } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [message, setMessage] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teacherStudents;
    return teacherStudents.filter((student) =>
      (student.name || '').toLowerCase().includes(q) ||
      (student.studentCode || '').toLowerCase().includes(q) ||
      (student.email || '').toLowerCase().includes(q)
    );
  }, [teacherStudents, query]);

  const courseCountByStudent = useMemo(() => {
    const map = {};
    teacherCourses.forEach((course) => {
      course.students.forEach((studentId) => {
        map[studentId] = (map[studentId] || 0) + 1;
      });
    });
    return map;
  }, [teacherCourses]);

  const selectedCourse = teacherCourses.find((course) => course.id === selectedCourseId);

  const handleAssign = (studentId) => {
    if (!selectedCourseId) {
      setMessage('Эхлээд хичээлээ сонгоно уу.');
      return;
    }
    const result = addStudentToCourse(selectedCourseId, studentId);
    setMessage(result.message);
  };

  const handleRemove = (courseId, studentId) => {
    removeStudentFromCourse(courseId, studentId);
    setMessage('Оюутан хичээлээс хасагдлаа.');
  };

  return (
    <div className="grid-2 teacher-students-grid">
      <section className="card">
        <div className="split-header">
          <div>
            <h2 className="card-title">Оюутанг хичээлд нэмэх</h2>
          </div>
          <span className="badge badge-blue">{teacherStudents.length}</span>
        </div>
        {message && <div className="success-box">{message}</div>}
        <div className="form-row">
          <label className="label">Хичээл сонгох</label>
          <select className="select" value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)}>
            <option value="">Сонгох</option>
            {teacherCourses.map((course) => <option key={course.id} value={course.id}>{course.code} - {course.title}</option>)}
          </select>
        </div>
        {selectedCourse ? (
          <div className="course-mini-box student-course-selected-box">
            <strong>{selectedCourse.title}</strong>
            <span>{selectedCourse.day || '-'} • {selectedCourse.time || '-'} • {selectedCourse.students.length} оюутан</span>
          </div>
        ) : null}
        <div className="form-row">
          <label className="label">Хайх</label>
          <input
            className="input"
            placeholder="Оюутны код, нэр, и-мэйл"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="teacher-student-search-list">
          {filtered.length ? filtered.map((student) => {
            const joined = selectedCourse ? selectedCourse.students.includes(student.id) : false;
            return (
              <div className="teacher-student-search-item" key={student.id}>
                <strong>{student.name}</strong>
                <span>{student.studentCode || '-'} • {student.email}</span>
                <small>{student.department || 'Салбар оруулаагүй'} • {courseCountByStudent[student.id] || 0} хичээлд нэмэгдсэн</small>
                <div className="actions">
                  {joined
                    ? <button type="button" className="danger-btn" onClick={() => handleRemove(selectedCourse.id, student.id)}>Хичээлээс хасах</button>
                    : <button type="button" className="secondary-btn" onClick={() => handleAssign(student.id)}>Хичээлд нэмэх</button>}
                </div>
              </div>
            );
          }) : <div className="empty-box">Тохирох оюутан олдсонгүй.</div>}
        </div>
      </section>

      <section className="card">
        <div className="split-header">
          <h2 className="card-title">Хичээл тус бүрийн оюутан</h2>
          <span className="badge badge-blue">{teacherCourses.length}</span>
        </div>
        <div className="teacher-course-student-list">
          {teacherCourses.length ? teacherCourses.map((course) => {
            const members = teacherStudents.filter((student) => course.students.includes(student.id));
            return (
              <div className="teacher-course-student-item" key={course.id}>
                <div className="teacher-course-student-header">
                  <strong>{course.code} • {course.title}</strong>
                  <span>{members.length} оюутан бүртгэлтэй</span>
                </div>

                {members.length ? (
                  <div className="teacher-course-members">
                    <div className="teacher-course-tags">
                      {members.map((student) => (
                        <div className="teacher-course-tag" key={student.id}>
                          <span>{student.studentCode || student.name}</span>
                          <button
                            type="button"
                            aria-label={`${student.name} хасах`}
                            onClick={() => handleRemove(course.id, student.id)}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="empty-box">Энэ хичээлд оюутан бүртгэгдээгүй байна.</div>
                )}
              </div>
            );
          }) : <div className="empty-box">Хичээл бүртгэгдээгүй байна.</div>}
        </div>
      </section>
    </div>
  );
}
