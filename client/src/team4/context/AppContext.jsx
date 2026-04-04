import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { uid, examScore } from '../utils/helpers';

const AppContext = createContext(null);

const storageKeys = {
  users: 'lms_users',
  currentUser: 'lms_current_user',
  courses: 'lms_courses',
  teams: 'lms_teams',
  exams: 'lms_exams',
  attempts: 'lms_attempts',
  settings: 'lms_settings',
};

const read = (key, fallback) => {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
};

const defaultSettings = {
  schoolName: 'Монгол Улсын Их Сургууль',
  academicYear: '2024-2025',
  semester: '1-р улирал',
  semesterStart: '2024-09-01',
  semesterEnd: '2024-12-31',
  emailNotification: true,
  studentSelfRegister: false,
  twoFactorAuth: true,
};

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => read(storageKeys.users, []));
  const [currentUser, setCurrentUser] = useState(() => read(storageKeys.currentUser, null));
  const [courses, setCourses] = useState(() => read(storageKeys.courses, []));
  const [teams, setTeams] = useState(() => read(storageKeys.teams, []));
  const [exams, setExams] = useState(() => read(storageKeys.exams, []));
  const [attempts, setAttempts] = useState(() => read(storageKeys.attempts, []));
  const [settings, setSettings] = useState(() => read(storageKeys.settings, defaultSettings));

  useEffect(() => localStorage.setItem(storageKeys.users, JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem(storageKeys.currentUser, JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem(storageKeys.courses, JSON.stringify(courses)), [courses]);
  useEffect(() => localStorage.setItem(storageKeys.teams, JSON.stringify(teams)), [teams]);
  useEffect(() => localStorage.setItem(storageKeys.exams, JSON.stringify(exams)), [exams]);
  useEffect(() => localStorage.setItem(storageKeys.attempts, JSON.stringify(attempts)), [attempts]);
  useEffect(() => localStorage.setItem(storageKeys.settings, JSON.stringify(settings)), [settings]);

  const registerUser = (payload) => {
    const exists = users.some((user) => user.email.toLowerCase() === payload.email.toLowerCase());
    if (exists) return { ok: false, message: 'И-мэйл бүртгэлтэй байна.' };
    const role = payload.role || 'student';
    const user = {
      id: uid('user'),
      name: payload.name,
      phone: payload.phone || '',
      email: payload.email,
      password: payload.password,
      role,
      school: payload.school,
      department: payload.department || '',
      studentCode: role === 'student' ? payload.studentCode || `B${Date.now().toString().slice(-9)}` : '',
      teacherCode: role === 'teacher' ? payload.teacherCode || `T${Date.now().toString().slice(-8)}` : '',
      createdAt: new Date().toISOString(),
      status: 'Идэвхтэй',
    };
    setUsers((prev) => [...prev, user]);
    return { ok: true, user };
  };

  const loginUser = (email, password) => {
    const found = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!found) return { ok: false, message: 'И-мэйл эсвэл нууц үг буруу байна.' };
    setCurrentUser(found);
    return { ok: true, user: found };
  };

  const logout = () => setCurrentUser(null);
  const refreshCurrentUser = (nextUser) => setCurrentUser(nextUser || null);

  const updateUser = (id, patch) => {
    let updatedUser = null;
    setUsers((prev) => prev.map((user) => {
      if (user.id !== id) return user;
      updatedUser = { ...user, ...patch };
      return updatedUser;
    }));
    if (currentUser?.id === id && updatedUser) setCurrentUser(updatedUser);
    return updatedUser;
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    setCourses((prev) => prev.map((course) => ({ ...course, students: course.students.filter((studentId) => studentId !== id) })));
    setTeams((prev) => prev.map((team) => ({ ...team, members: team.members.filter((memberId) => memberId !== id) })));
    setAttempts((prev) => prev.filter((attempt) => attempt.studentId !== id));
    if (currentUser?.id === id) setCurrentUser(null);
  };

  const adminCreateUser = (payload) => registerUser(payload);

  const findStudentByCode = (code) => {
    const normalized = code.trim().toLowerCase();
    return users.find((user) => user.role === 'student' && (user.studentCode || '').toLowerCase() === normalized);
  };

  const createCourse = (payload) => {
    const course = {
      id: uid('course'),
      title: payload.title,
      code: payload.code,
      credits: Number(payload.credits) || 0,
      description: payload.description || '',
      day: payload.day || '',
      time: payload.time || '',
      classType: payload.classType || '',
      classroom: payload.classroom || '',
      lessonType: payload.lessonType || '',
      examSchedule: payload.examSchedule || '',
      examDescription: payload.examDescription || '',
      teacherId: currentUser.id,
      teacherName: currentUser.name,
      school: currentUser.school,
      students: payload.students || [],
      createdAt: new Date().toISOString(),
    };
    setCourses((prev) => [...prev, course]);
    return course;
  };

  const updateCourse = (courseId, patch) => {
    let updated = null;
    setCourses((prev) => prev.map((course) => {
      if (course.id !== courseId) return course;
      updated = { ...course, ...patch };
      return updated;
    }));
    return updated;
  };

  const deleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
    setTeams((prev) => prev.filter((team) => team.courseId !== courseId));
    setExams((prev) => prev.filter((exam) => exam.courseId !== courseId));
    setAttempts((prev) => prev.filter((attempt) => {
      const exam = exams.find((item) => item.id === attempt.examId);
      return exam?.courseId !== courseId;
    }));
  };

  const addStudentToCourseByCode = (courseId, studentCode) => {
    const found = findStudentByCode(studentCode);
    if (!found) return { ok: false, message: 'Системд бүртгэлтэй оюутан олдсонгүй.' };
    let message = 'Оюутан хичээлд нэмэгдлээ.';
    setCourses((prev) => prev.map((course) => {
      if (course.id !== courseId) return course;
      if (course.students.includes(found.id)) {
        message = 'Энэ оюутан өмнө нь нэмэгдсэн байна.';
        return course;
      }
      return { ...course, students: [...course.students, found.id] };
    }));
    return { ok: true, student: found, message };
  };

  const addStudentToCourse = (courseId, studentId) => {
    const found = users.find((user) => user.id === studentId && user.role === 'student');
    if (!found) return { ok: false, message: 'Оюутан олдсонгүй.' };
    let added = false;
    setCourses((prev) => prev.map((course) => {
      if (course.id !== courseId) return course;
      if (course.students.includes(studentId)) return course;
      added = true;
      return { ...course, students: [...course.students, studentId] };
    }));
    return { ok: true, message: added ? 'Оюутан хичээлд нэмэгдлээ.' : 'Энэ оюутан өмнө нь нэмэгдсэн байна.' };
  };

  const removeStudentFromCourse = (courseId, studentId) => {
    setCourses((prev) => prev.map((course) => course.id === courseId ? { ...course, students: course.students.filter((id) => id !== studentId) } : course));
    setTeams((prev) => prev.map((team) => team.courseId === courseId ? { ...team, members: team.members.filter((id) => id !== studentId) } : team));
  };

  const createTeam = (payload) => {
    const team = {
      id: uid('team'),
      name: payload.name,
      courseId: payload.courseId,
      courseTitle: payload.courseTitle,
      school: currentUser.school,
      members: payload.members || [],
      attendance: payload.attendance || 90,
      teacherId: currentUser.id,
      createdAt: new Date().toISOString(),
    };
    setTeams((prev) => [...prev, team]);
    return team;
  };

  const updateTeam = (teamId, patch) => {
    let updated = null;
    setTeams((prev) => prev.map((team) => {
      if (team.id !== teamId) return team;
      updated = { ...team, ...patch };
      return updated;
    }));
    return updated;
  };

  const removeMemberFromTeam = (teamId, memberId) => {
    setTeams((prev) => prev.map((team) => team.id === teamId ? { ...team, members: team.members.filter((id) => id !== memberId) } : team));
  };

  const deleteTeam = (teamId) => setTeams((prev) => prev.filter((team) => team.id !== teamId));

  const createExam = (payload) => {
    const exam = {
      id: uid('exam'),
      title: payload.title,
      courseId: payload.courseId,
      courseTitle: payload.courseTitle,
      duration: Number(payload.duration) || 20,
      description: payload.description || '',
      teacherId: currentUser.id,
      school: currentUser.school,
      questions: payload.questions || [],
      createdAt: new Date().toISOString(),
      published: true,
    };
    setExams((prev) => [...prev, exam]);
    return exam;
  };

  const updateExam = (examId, patch) => {
    let updated = null;
    setExams((prev) => prev.map((exam) => {
      if (exam.id !== examId) return exam;
      updated = { ...exam, ...patch };
      return updated;
    }));
    return updated;
  };

  const deleteExam = (examId) => {
    setExams((prev) => prev.filter((exam) => exam.id !== examId));
    setAttempts((prev) => prev.filter((attempt) => attempt.examId !== examId));
  };

  const submitExam = (examId, answers) => {
    const exam = exams.find((item) => item.id === examId);
    const result = examScore(exam, answers);
    const attempt = {
      id: uid('attempt'),
      examId,
      studentId: currentUser.id,
      answers,
      score: result.score,
      total: result.total,
      percent: result.percent,
      submittedAt: new Date().toISOString(),
    };
    setAttempts((prev) => {
      const filtered = prev.filter((item) => !(item.examId === examId && item.studentId === currentUser.id));
      return [...filtered, attempt];
    });
    return attempt;
  };

  const saveSettings = (next) => setSettings(next);

  const studentCourses = useMemo(() => currentUser?.role === 'student' ? courses.filter((course) => course.students.includes(currentUser.id)) : [], [courses, currentUser]);
  const studentTeams = useMemo(() => currentUser?.role === 'student' ? teams.filter((team) => team.members.includes(currentUser.id)) : [], [teams, currentUser]);
  const studentExams = useMemo(() => currentUser?.role === 'student' ? exams.filter((exam) => studentCourses.some((course) => course.id === exam.courseId)) : [], [exams, studentCourses, currentUser]);
  const teacherStudents = useMemo(() => currentUser?.role === 'teacher' ? users.filter((user) => user.role === 'student' && user.school === currentUser.school) : [], [users, currentUser]);
  const teacherCourses = useMemo(() => currentUser?.role === 'teacher' ? courses.filter((course) => course.teacherId === currentUser.id) : [], [courses, currentUser]);
  const teacherTeams = useMemo(() => currentUser?.role === 'teacher' ? teams.filter((team) => team.teacherId === currentUser.id) : [], [teams, currentUser]);
  const teacherExams = useMemo(() => currentUser?.role === 'teacher' ? exams.filter((exam) => exam.teacherId === currentUser.id) : [], [exams, currentUser]);

  const reports = useMemo(() => {
    const students = users.filter((user) => user.role === 'student').length;
    const teachers = users.filter((user) => user.role === 'teacher').length;
    const admins = users.filter((user) => user.role === 'admin').length;
    const schools = [...new Set(users.map((user) => user.school).filter(Boolean))].length;
    const perDay = [12, 18, 22, 19, 28, 25, 31, 35, 29, 38, 44, 37];
    const heatmap = Array.from({ length: 7 }, (_, row) => Array.from({ length: 24 }, (_, col) => ((row * 24 + col + attempts.length + courses.length) % 5)));
    const majors = users.filter((u) => u.role === 'student').reduce((acc, user) => {
      const key = user.department || 'Тодорхойгүй';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    const majorBreakdown = Object.entries(majors).slice(0, 4).map(([label, value]) => ({ label, value }));
    return {
      user: {
        totalUsers: users.length,
        students,
        teachers,
        admins,
        schools,
        trend: perDay,
        distribution: [
          { label: 'Оюутан', value: students },
          { label: 'Багш', value: teachers },
          { label: 'Админ', value: admins },
        ],
        departments: majorBreakdown.length ? majorBreakdown : [{ label: 'Илгээгдээгүй', value: 0 }],
      },
      course: {
        totalCourses: courses.length,
        averageStudents: courses.length ? (courses.reduce((sum, course) => sum + course.students.length, 0) / courses.length).toFixed(1) : '0.0',
        totalTeams: teams.length,
        totalExams: exams.length,
        byCredit: [2, 3, 4].map((credit) => ({ label: `${credit} кр`, value: courses.filter((c) => Number(c.credits) === credit).length })),
        byForm: ['Лекц', 'Семинар', 'Лаборатори', 'Хосолсон'].map((type) => ({ label: type, value: courses.filter((c) => c.classType === type || c.lessonType === type).length })),
      },
      activity: {
        attempts: attempts.length,
        averageScore: attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.percent, 0) / attempts.length) : 0,
        activeStudents: [...new Set(attempts.map((attempt) => attempt.studentId))].length,
        completionRate: exams.length ? Math.min(100, Math.round((attempts.length / Math.max(1, exams.length)) * 100)) : 0,
        heatmap,
        scoreTrend: [48, 52, 61, 57, 68, 74, 79],
      },
    };
  }, [users, courses, teams, exams, attempts]);

  const value = {
    users,
    currentUser,
    courses,
    teams,
    exams,
    attempts,
    settings,
    registerUser,
    loginUser,
    logout,
    updateUser,
    deleteUser,
    refreshCurrentUser,
    adminCreateUser,
    findStudentByCode,
    createCourse,
    updateCourse,
    deleteCourse,
    addStudentToCourseByCode,
    addStudentToCourse,
    removeStudentFromCourse,
    createTeam,
    updateTeam,
    removeMemberFromTeam,
    deleteTeam,
    createExam,
    updateExam,
    deleteExam,
    submitExam,
    saveSettings,
    studentCourses,
    studentTeams,
    studentExams,
    teacherStudents,
    teacherCourses,
    teacherTeams,
    teacherExams,
    reports,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
