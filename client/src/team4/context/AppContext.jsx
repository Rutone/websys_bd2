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
  pendingUsers: 'lms_pending_users',
};

const read = (key, fallback) => {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const SYSTEM_ADMIN = {
  id: 'seed_system_admin',
  email: 'admin@must.edu.mn',
  password: '123',
  role: 'system-admin',
  name: 'Системийн админ',
  fatherName: 'A',
  lastName: 'A',
  school: '',
  description: 'Системийн админ',
  phone: '',
  status: 'Идэвхтэй',
  createdAt: '2026-04-01T09:00:00.000Z',
};

const defaultSettings = {
  schoolName: 'Монгол Улсын Их Сургууль',
  academicYear: '2024-2025',
  semester: '1-р улирал',
  semesterStart: '2024-09-01',
  semesterEnd: '2024-12-31',
  emailNotification: true,
  studentSelfRegister: true,
  twoFactorAuth: false,
};

const roleLabels = {
  'system-admin': 'Системийн админ',
  'system-user': 'Системийн хэрэглэгч',
  'school-admin': 'Сургуулийн админ',
  teacher: 'Багш',
  student: 'Оюутан',
};

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const storedUsers = read(storageKeys.users, []);
    const hasSystemAdmin = storedUsers.some(
      (user) =>
        user.email?.toLowerCase() === 'admin@must.edu.mn' &&
        user.role === 'system-admin'
    );

    return hasSystemAdmin ? storedUsers : [SYSTEM_ADMIN, ...storedUsers];
  });

  const [currentUser, setCurrentUser] = useState(() =>
    read(storageKeys.currentUser, null)
  );
  const [courses, setCourses] = useState(() =>
    read(storageKeys.courses, [])
  );
  const [teams, setTeams] = useState(() =>
    read(storageKeys.teams, [])
  );
  const [exams, setExams] = useState(() =>
    read(storageKeys.exams, [])
  );
  const [attempts, setAttempts] = useState(() =>
    read(storageKeys.attempts, [])
  );
  const [settings, setSettings] = useState(() =>
    read(storageKeys.settings, defaultSettings)
  );
  const [pendingUsers, setPendingUsers] = useState(() =>
    read(storageKeys.pendingUsers, [])
  );

  useEffect(() => {
    localStorage.setItem(storageKeys.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(storageKeys.currentUser, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(storageKeys.currentUser);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(storageKeys.courses, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(storageKeys.teams, JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem(storageKeys.exams, JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem(storageKeys.attempts, JSON.stringify(attempts));
  }, [attempts]);

  useEffect(() => {
    localStorage.setItem(storageKeys.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(storageKeys.pendingUsers, JSON.stringify(pendingUsers));
  }, [pendingUsers]);

  const registerUser = (payload) => {
    const email = payload.email?.trim();

    if (!payload.name || !email || !payload.phone) {
      return { ok: false, message: 'Нэр, Gmail, утсаа бүрэн бөглөнө үү.' };
    }

    const existsInUsers = users.some(
      (user) => user.email?.toLowerCase() === email.toLowerCase()
    );
    const existsInPending = pendingUsers.some(
      (user) => user.email?.toLowerCase() === email.toLowerCase()
    );

    if (existsInUsers || existsInPending) {
      return { ok: false, message: 'Энэ и-мэйл системд бүртгэлтэй байна.' };
    }

    const pending = {
      id: uid('pending'),
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email,
      school: '',
      requestedRole: '',
      status: 'Хүлээгдэж байна',
      createdAt: new Date().toISOString(),
    };

    setPendingUsers((prev) => [...prev, pending]);
    return { ok: true, user: pending };
  };

  const loginUser = (identifier, password) => {
    const key = identifier.trim().toLowerCase();

    const found = users.find((item) => {
      const emailMatch = item.email?.toLowerCase() === key;
      const studentCodeMatch = item.studentCode?.toLowerCase() === key;
      const teacherCodeMatch = item.teacherCode?.toLowerCase() === key;

      return (emailMatch || studentCodeMatch || teacherCodeMatch) && item.password === password;
    });

    if (!found) {
      return { ok: false, message: 'Нэвтрэх мэдээлэл буруу байна.' };
    }

    setCurrentUser(found);
    return { ok: true, user: found };
  };

  const logout = () => setCurrentUser(null);

  const refreshCurrentUser = (nextUser) => {
    setCurrentUser(nextUser || null);
  };

  const updateUser = (id, patch) => {
    let updatedUser = null;

    setUsers((prev) =>
      prev.map((user) => {
        if (user.id !== id) return user;
        updatedUser = { ...user, ...patch };
        return updatedUser;
      })
    );

    if (currentUser?.id === id && updatedUser) {
      setCurrentUser(updatedUser);
    }

    return updatedUser;
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    setCourses((prev) =>
      prev.map((course) => ({
        ...course,
        students: course.students.filter((studentId) => studentId !== id),
      }))
    );
    setTeams((prev) =>
      prev.map((team) => ({
        ...team,
        members: team.members.filter((memberId) => memberId !== id),
      }))
    );
    setAttempts((prev) =>
      prev.filter((attempt) => attempt.studentId !== id)
    );

    if (currentUser?.id === id) {
      setCurrentUser(null);
    }
  };

  const assignSchoolAdminFromPending = ({ pendingId, password, school }) => {
    const pending = pendingUsers.find((item) => item.id === pendingId);

    if (!pending) {
      return { ok: false, message: 'Хүлээгдэж буй бүртгэл олдсонгүй.' };
    }

    if (!password || !school) {
      return { ok: false, message: 'Нууц үг болон сургууль шаардлагатай.' };
    }

    const duplicate = users.some(
      (user) => user.email?.toLowerCase() === pending.email.toLowerCase()
    );

    if (duplicate) {
      return { ok: false, message: 'Энэ Gmail аль хэдийн эрхтэй болсон байна.' };
    }

    const user = {
      id: uid('user'),
      name: pending.name,
      phone: pending.phone,
      email: pending.email,
      password,
      role: 'school-admin',
      school,
      department: '',
      studentCode: '',
      teacherCode: '',
      fatherName: '',
      lastName: '',
      description: roleLabels['school-admin'],
      createdAt: new Date().toISOString(),
      status: 'Идэвхтэй',
      approvedBySystemAdmin: true,
      assignedBy: currentUser?.email || '',
    };

    setUsers((prev) => [...prev, user]);
    setPendingUsers((prev) => prev.filter((item) => item.id !== pendingId));

    return { ok: true, user, message: 'Сургуулийн админы эрх олголоо.' };
  };

  const assignPendingUser = ({ pendingId, role, password, code, school }) => {
    const pending = pendingUsers.find((item) => item.id === pendingId);

    if (!pending) {
      return { ok: false, message: 'Хүлээгдэж буй бүртгэл олдсонгүй.' };
    }

    if (!password || !code || !school) {
      return { ok: false, message: 'Нууц үг, код, сургууль шаардлагатай.' };
    }

    if (
      role === 'teacher' &&
      users.some(
        (user) => user.teacherCode?.toLowerCase() === code.toLowerCase()
      )
    ) {
      return { ok: false, message: 'Энэ багшийн код давхардсан байна.' };
    }

    if (
      role === 'student' &&
      users.some(
        (user) => user.studentCode?.toLowerCase() === code.toLowerCase()
      )
    ) {
      return { ok: false, message: 'Энэ оюутны код давхардсан байна.' };
    }

    const user = {
      id: uid('user'),
      name: pending.name,
      phone: pending.phone,
      email: pending.email,
      password,
      role,
      school,
      department: '',
      studentCode: role === 'student' ? code : '',
      teacherCode: role === 'teacher' ? code : '',
      fatherName: '',
      lastName: '',
      description: roleLabels[role] || '',
      createdAt: new Date().toISOString(),
      status: 'Идэвхтэй',
      approvedBySchoolAdmin: true,
      assignedBy: currentUser?.email || '',
    };

    setUsers((prev) => [...prev, user]);
    setPendingUsers((prev) => prev.filter((item) => item.id !== pendingId));

    return { ok: true, user, message: 'Эрх амжилттай олголоо.' };
  };

  const rejectPendingUser = (pendingId) => {
    setPendingUsers((prev) => prev.filter((item) => item.id !== pendingId));
  };

  const findStudentByCode = (code) => {
    const normalized = code.trim().toLowerCase();

    return users.find(
      (user) =>
        user.role === 'student' &&
        (user.studentCode || '').toLowerCase() === normalized
    );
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
      coTeacherIds: payload.coTeacherIds || [],
      createdAt: new Date().toISOString(),
    };

    setCourses((prev) => [...prev, course]);
    return course;
  };

  const createCourseForTeacher = (payload) => {
    const teacher = users.find(
      (user) =>
        user.id === payload.teacherId &&
        user.role === 'teacher' &&
        user.school === currentUser?.school
    );

    if (!teacher) {
      return { ok: false, message: 'Багш олдсонгүй.' };
    }

    if (!payload.title || !payload.code) {
      return { ok: false, message: 'Хичээлийн нэр болон код шаардлагатай.' };
    }

    const duplicate = courses.some(
      (course) =>
        course.teacherId === teacher.id &&
        course.code?.toLowerCase() === payload.code.toLowerCase()
    );

    if (duplicate) {
      return { ok: false, message: 'Энэ багш дээр ижил кодтой хичээл байна.' };
    }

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
      teacherId: teacher.id,
      teacherName: teacher.name,
      school: teacher.school,
      students: [],
      coTeacherIds: [],
      createdAt: new Date().toISOString(),
      createdBySchoolAdmin: currentUser?.email || '',
    };

    setCourses((prev) => [...prev, course]);
    return { ok: true, course, message: 'Багш дээр хичээл амжилттай нэмэгдлээ.' };
  };

  const addTeacherToCourse = (courseId, teacherId) => {
    const found = users.find(
      (user) => user.id === teacherId && user.role === 'teacher'
    );

    if (!found) {
      return { ok: false, message: 'Багш олдсонгүй.' };
    }

    let message = 'Багш хичээлд нэмэгдлээ.';

    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;

        if (
          course.teacherId !== currentUser?.id &&
          !(course.coTeacherIds || []).includes(currentUser?.id)
        ) {
          return course;
        }

        if (course.school !== found.school) {
          message = 'Өөр сургуулийн багш нэмэх боломжгүй.';
          return course;
        }

        if (
          course.teacherId === teacherId ||
          (course.coTeacherIds || []).includes(teacherId)
        ) {
          message = 'Энэ багш өмнө нь нэмэгдсэн байна.';
          return course;
        }

        return {
          ...course,
          coTeacherIds: [...(course.coTeacherIds || []), teacherId],
        };
      })
    );

    return { ok: true, message };
  };

  const updateCourse = (courseId, patch) => {
    let updated = null;

    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        updated = { ...course, ...patch };
        return updated;
      })
    );

    return updated;
  };

  const deleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
    setTeams((prev) => prev.filter((team) => team.courseId !== courseId));
    setExams((prev) => prev.filter((exam) => exam.courseId !== courseId));
    setAttempts((prev) =>
      prev.filter((attempt) => {
        const exam = exams.find((item) => item.id === attempt.examId);
        return exam?.courseId !== courseId;
      })
    );
  };

  const addStudentToCourseByCode = (courseId, studentCode) => {
    const found = findStudentByCode(studentCode);

    if (!found) {
      return { ok: false, message: 'Системд бүртгэлтэй оюутан олдсонгүй.' };
    }

    let message = 'Оюутан хичээлд нэмэгдлээ.';

    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;

        if (course.students.includes(found.id)) {
          message = 'Энэ оюутан өмнө нь нэмэгдсэн байна.';
          return course;
        }

        return {
          ...course,
          students: [...course.students, found.id],
        };
      })
    );

    return { ok: true, student: found, message };
  };

  const addStudentToCourse = (courseId, studentId) => {
    const found = users.find(
      (user) => user.id === studentId && user.role === 'student'
    );

    if (!found) {
      return { ok: false, message: 'Оюутан олдсонгүй.' };
    }

    let added = false;

    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        if (course.students.includes(studentId)) return course;

        added = true;
        return {
          ...course,
          students: [...course.students, studentId],
        };
      })
    );

    return {
      ok: true,
      message: added
        ? 'Оюутан хичээлд нэмэгдлээ.'
        : 'Энэ оюутан өмнө нь нэмэгдсэн байна.',
    };
  };

  const removeStudentFromCourse = (courseId, studentId) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? {
              ...course,
              students: course.students.filter((id) => id !== studentId),
            }
          : course
      )
    );

    setTeams((prev) =>
      prev.map((team) =>
        team.courseId === courseId
          ? {
              ...team,
              members: team.members.filter((id) => id !== studentId),
            }
          : team
      )
    );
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

    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        updated = { ...team, ...patch };
        return updated;
      })
    );

    return updated;
  };

  const removeMemberFromTeam = (teamId, memberId) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              members: team.members.filter((id) => id !== memberId),
            }
          : team
      )
    );
  };

  const deleteTeam = (teamId) => {
    setTeams((prev) => prev.filter((team) => team.id !== teamId));
  };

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

    setExams((prev) =>
      prev.map((exam) => {
        if (exam.id !== examId) return exam;
        updated = { ...exam, ...patch };
        return updated;
      })
    );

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
      const filtered = prev.filter(
        (item) => !(item.examId === examId && item.studentId === currentUser.id)
      );
      return [...filtered, attempt];
    });

    return attempt;
  };

  const saveSettings = (next) => setSettings(next);

  const studentCourses = useMemo(
    () =>
      currentUser?.role === 'student'
        ? courses.filter((course) => course.students.includes(currentUser.id))
        : [],
    [courses, currentUser]
  );

  const studentTeams = useMemo(
    () =>
      currentUser?.role === 'student'
        ? teams.filter((team) => team.members.includes(currentUser.id))
        : [],
    [teams, currentUser]
  );

  const studentExams = useMemo(
    () =>
      currentUser?.role === 'student'
        ? exams.filter((exam) =>
            studentCourses.some((course) => course.id === exam.courseId)
          )
        : [],
    [exams, studentCourses, currentUser]
  );

  const teacherStudents = useMemo(
    () =>
      currentUser?.role === 'teacher'
        ? users.filter(
            (user) =>
              user.role === 'student' && user.school === currentUser.school
          )
        : [],
    [users, currentUser]
  );

  const teacherTeachers = useMemo(
    () =>
      currentUser?.role === 'teacher'
        ? users.filter(
            (user) =>
              user.role === 'teacher' && user.school === currentUser.school
          )
        : [],
    [users, currentUser]
  );

  const teacherCourses = useMemo(
    () =>
      currentUser?.role === 'teacher'
        ? courses.filter(
            (course) =>
              course.teacherId === currentUser.id ||
              (course.coTeacherIds || []).includes(currentUser.id)
          )
        : [],
    [courses, currentUser]
  );

  const teacherTeams = useMemo(
    () =>
      currentUser?.role === 'teacher'
        ? teams.filter((team) => team.teacherId === currentUser.id)
        : [],
    [teams, currentUser]
  );

  const teacherExams = useMemo(
    () =>
      currentUser?.role === 'teacher'
        ? exams.filter((exam) => exam.teacherId === currentUser.id)
        : [],
    [exams, currentUser]
  );

  const schoolAdminUsers = useMemo(
    () =>
      currentUser?.role === 'school-admin'
        ? users.filter(
            (user) =>
              user.school === currentUser.school && user.id !== currentUser.id
          )
        : [],
    [users, currentUser]
  );

  const schoolAdminCourses = useMemo(
    () =>
      currentUser?.role === 'school-admin'
        ? courses.filter((course) => course.school === currentUser.school)
        : [],
    [courses, currentUser]
  );

  const schoolAdminPendingUsers = useMemo(
    () =>
      currentUser?.role === 'school-admin'
        ? pendingUsers.filter(
            (item) =>
              item.email.toLowerCase() !== currentUser.email.toLowerCase()
          )
        : [],
    [pendingUsers, currentUser]
  );

  const reports = useMemo(() => {
    const students = users.filter((user) => user.role === 'student').length;
    const teachers = users.filter((user) => user.role === 'teacher').length;
    const admins = users.filter((user) =>
      ['system-admin', 'school-admin'].includes(user.role)
    ).length;
    const schools = [...new Set(users.map((user) => user.school).filter(Boolean))].length;
    const perDay = [12, 18, 22, 19, 28, 25, 31, 35, 29, 38, 44, 37];

    const heatmap = Array.from({ length: 7 }, (_, row) =>
      Array.from(
        { length: 24 },
        (_, col) => ((row * 24 + col + attempts.length + courses.length) % 5)
      )
    );

    const majors = users
      .filter((u) => u.role === 'student')
      .reduce((acc, user) => {
        const key = user.department || 'Тодорхойгүй';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});

    const majorBreakdown = Object.entries(majors)
      .slice(0, 4)
      .map(([label, value]) => ({ label, value }));

    return {
      user: {
        totalUsers: users.length,
        students,
        teachers,
        admins,
        schools,
        pending: pendingUsers.length,
        trend: perDay,
        distribution: [
          { label: 'Оюутан', value: students },
          { label: 'Багш', value: teachers },
          { label: 'Админ', value: admins },
        ],
        departments: majorBreakdown.length
          ? majorBreakdown
          : [{ label: 'Илгээгдээгүй', value: 0 }],
      },
      course: {
        totalCourses: courses.length,
        averageStudents: courses.length
          ? (
              courses.reduce((sum, course) => sum + course.students.length, 0) /
              courses.length
            ).toFixed(1)
          : '0.0',
        totalTeams: teams.length,
        totalExams: exams.length,
        byCredit: [2, 3, 4].map((credit) => ({
          label: `${credit} кр`,
          value: courses.filter((c) => Number(c.credits) === credit).length,
        })),
        byForm: ['Лекц', 'Семинар', 'Лаборатори', 'Хосолсон'].map((type) => ({
          label: type,
          value: courses.filter(
            (c) => c.classType === type || c.lessonType === type
          ).length,
        })),
      },
      activity: {
        attempts: attempts.length,
        averageScore: attempts.length
          ? Math.round(
              attempts.reduce((sum, attempt) => sum + attempt.percent, 0) /
                attempts.length
            )
          : 0,
        activeStudents: [...new Set(attempts.map((attempt) => attempt.studentId))].length,
        completionRate: exams.length
          ? Math.min(
              100,
              Math.round((attempts.length / Math.max(1, exams.length)) * 100)
            )
          : 0,
        heatmap,
        scoreTrend: [48, 52, 61, 57, 68, 74, 79],
      },
    };
  }, [users, courses, teams, exams, attempts, pendingUsers]);

  const value = {
    users,
    currentUser,
    courses,
    teams,
    exams,
    attempts,
    settings,
    pendingUsers,
    registerUser,
    loginUser,
    logout,
    updateUser,
    deleteUser,
    refreshCurrentUser,
    assignSchoolAdminFromPending,
    assignPendingUser,
    rejectPendingUser,
    findStudentByCode,
    createCourse,
    createCourseForTeacher,
    updateCourse,
    deleteCourse,
    addStudentToCourseByCode,
    addStudentToCourse,
    addTeacherToCourse,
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
    teacherTeachers,
    teacherCourses,
    teacherTeams,
    teacherExams,
    schoolAdminUsers,
    schoolAdminPendingUsers,
    schoolAdminCourses,
    reports,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);