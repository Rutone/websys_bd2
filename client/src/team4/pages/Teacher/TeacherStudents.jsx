import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import './TeacherStudents.css';

export default function TeacherStudents() {
  const { teacherStudents, teacherTeachers, teacherCourses, addStudentToCourse, addTeacherToCourse, removeStudentFromCourse } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [userType, setUserType] = useState('student');
  const [message, setMessage] = useState('');

  const filtered = useMemo(() => {
    const source = userType === 'teacher' ? teacherTeachers : teacherStudents;
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter((item) =>
      (item.name || '').toLowerCase().includes(q) ||
      (item.studentCode || item.teacherCode || '').toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q)
    );
  }, [teacherStudents, teacherTeachers, query, userType]);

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

  const handleAssign = async (userId) => {
    if (!selectedCourseId) {
      setMessage('Эхлээд хичээлээ сонгоно уу.');
      return;
    }
    const result = userType === 'teacher'
      ? await addTeacherToCourse(selectedCourseId, userId)
      : await addStudentToCourse(selectedCourseId, userId);
    setMessage(result?.message || (result?.ok ? 'Амжилттай нэмлээ.' : 'Алдаа гарлаа.'));
  };

  const handleRemove = async (courseId, studentId) => {
    await removeStudentFromCourse(courseId, studentId);
    setMessage('Оюутан хичээлээс хасагдлаа.');
  };

  return (
    <div className="grid-2 teacher-students-grid">
      <section className="card">
        <div className="split-header">
          <div>
            <h2 className="card-title">Хичээлд хэрэглэгч нэмэх</h2>
          </div>
          <span className="badge badge-blue">{teacherCourses.length}</span>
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
          <label className="label">Нэмэх төрөл</label>
          <select className="select" value={userType} onChange={(e) => setUserType(e.target.value)}>
            <option value="student">Оюутан</option>
            <option value="teacher">Багш</option>
          </select>
        </div>
        <div className="form-row">
          <label className="label">Хайх</label>
          <input
            className="input"
            placeholder={userType === 'teacher' ? 'Багшийн код, нэр, и-мэйл' : 'Оюутны код, нэр, и-мэйл'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="teacher-student-search-list">
          {filtered.length ? filtered.map((item) => {
            const joined = selectedCourse ? (userType === 'teacher'
              ? selectedCourse.teacherId === item.id || (selectedCourse.coTeacherIds || []).includes(item.id)
              : selectedCourse.students.includes(item.id)) : false;
            return (
              <div className="teacher-student-search-item" key={item.id}>
                <strong>{item.name}</strong>
                <span>{item.studentCode || item.teacherCode || '-'} • {item.email}</span>
                <small>
                  {item.department || 'Салбар оруулаагүй'} • {userType === 'teacher' ? 'Багш' : `${courseCountByStudent[item.id] || 0} хичээлд нэмэгдсэн`}
                </small>
                <div className="actions">
                  {userType === 'student' && joined ? (
                    <button type="button" className="danger-btn" onClick={() => handleRemove(selectedCourse.id, item.id)}>Хичээлээс хасах</button>
                  ) : joined ? (
                    <span className="badge badge-blue">Хичээлд байна</span>
                  ) : (
                    <button type="button" className="secondary-btn" onClick={() => handleAssign(item.id)}>{userType === 'teacher' ? 'Багш нэмэх' : 'Хичээлд нэмэх'}</button>
                  )}
                </div>
              </div>
            );
          }) : <div className="empty-box">Тохирох хэрэглэгч олдсонгүй.</div>}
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
            const teacherMembers = teacherTeachers.filter((teacher) => course.teacherId === teacher.id || (course.coTeacherIds || []).includes(teacher.id));
            return (
              <div className="teacher-course-student-item" key={course.id}>
                <div className="teacher-course-student-header">
                  <strong>{course.code} • {course.title}</strong>
                  <span>{members.length} оюутан бүртгэлтэй</span>
                </div>

                <div className="teacher-course-members" style={{ marginBottom: 12 }}>
                  <div className="teacher-course-tags">
                    {teacherMembers.map((teacher) => (
                      <div className="teacher-course-tag" key={teacher.id}>
                        <span>{teacher.teacherCode || teacher.name}</span>
                      </div>
                    ))}
                  </div>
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
