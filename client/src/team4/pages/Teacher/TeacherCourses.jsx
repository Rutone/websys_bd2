import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TeacherCourses.css';

export default function TeacherCourses() {
  const { teacherCourses, teacherStudents, teacherTeachers, currentUser, deleteCourse, removeStudentFromCourse } = useApp();

  const handleRemove = (courseId, studentId) => {
    removeStudentFromCourse(courseId, studentId);
  };

  return (
    <div className="grid-2 teacher-courses-grid">
      <section className="card">
        <div className="split-header">
          <div>
            <h2 className="card-title">Хичээлийн жагсаалт</h2>
          </div>
          <Link className="primary-btn teacher-link-btn" to="/team4/teacher/courses/new">Хичээл нэмэх</Link>
        </div>

        <div className="teacher-course-list">
          {teacherCourses.length ? teacherCourses.map((course) => (
            <div className="teacher-course-item" key={course.id}>
              <div className="teacher-course-main">
                <strong>{course.code} • {course.title}</strong>
                <span>{course.day || '-'} • {course.time || '-'} • {course.classType || '-'} • {course.students.length} оюутан</span>
                <small>Үндсэн багш: {course.teacherName}{course.teacherId !== currentUser?.id ? ' (хамт орж буй хичээл)' : ''}</small>
                <small>{course.classroom || '-'} • {course.examSchedule || 'Шалгалтын хуваарьгүй'}</small>
              </div>
              <div className="actions">
                <Link to={`/team4/teacher/courses/${course.id}/edit`} className="secondary-btn teacher-link-btn">Засах</Link>
                <button type="button" className="danger-btn" onClick={() => deleteCourse(course.id)}>Устгах</button>
              </div>
            </div>
          )) : <div className="empty-box">Хичээл оруулаагүй байна.</div>}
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

                {(() => { const teacherMembers = teacherTeachers.filter((teacher) => course.teacherId === teacher.id || (course.coTeacherIds || []).includes(teacher.id)); return (<>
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
                </>); })()}
              </div>
            );
          }) : <div className="empty-box">Хичээл бүртгэгдээгүй байна.</div>}
        </div>
      </section>
    </div>
  );
}
