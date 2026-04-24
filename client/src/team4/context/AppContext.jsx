import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  api,
  apiDelete,
  apiGet,
  apiPost,
  apiPut,
  getStoredRoleKey,
  getStoredSchool,
  getStoredUser,
  login as apiLogin,
  logout as apiLogout,
  parseField,
  register as apiRegister,
  roleKeyFromSchool,
  withCurrentUser,
} from '../utils/api';
import { ROLES, SESSION_EXPIRED_EVENT, STORAGE_KEYS } from '../utils/constants';
import { examScore } from '../utils/helpers';

const AppContext = createContext(null);

const read = (key, fallback) => {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

function toUser(raw = {}, fallbackRole = 'system-user', fallbackSchool = '') {
  const first = raw.first_name || '';
  const last = raw.last_name || '';
  const family = raw.family_name || '';
  const name = [first, last].filter(Boolean).join(' ').trim() || raw.username || raw.email || raw.name || 'Хэрэглэгч';
  const roleObj = parseField(raw, 'role');
  let role = fallbackRole;
  if (roleObj?.id === ROLES.ADMIN) role = Number(raw.school_id || raw.id) === 0 ? 'system-admin' : 'school-admin';
  if (roleObj?.id === ROLES.TEACHER) role = 'teacher';
  if (roleObj?.id === ROLES.STUDENT) role = 'student';

  return {
    id: String(raw.id),
    apiId: raw.id,
    name,
    firstName: first,
    lastName: last,
    fatherName: family,
    email: raw.email || '',
    phone: raw.phone || '',
    picture: raw.picture || '',
    status: Number(raw.is_active) === 0 ? 'Идэвхгүй' : 'Идэвхтэй',
    department: '',
    school: fallbackSchool || raw.school_name || '',
    role,
    username: raw.username || '',
    teacherCode: raw.username || '',
    studentCode: raw.username || '',
    raw,
  };
}

function toCourse(raw = {}, teacherName = '') {
  return {
    id: String(raw.id),
    apiId: raw.id,
    title: raw.name || 'Хичээл',
    description: raw.description || '',
    credits: Number(raw.credits || 0),
    teacherName,
    teacherId: raw.teacher_id ? String(raw.teacher_id) : '',
    code: raw.code || '',
    day: raw.day || '',
    time: raw.time || '',
    lessonType: raw.lesson_type || '',
    classType: raw.class_type || '',
    classroom: raw.classroom || '',
    examSchedule: raw.exam_schedule || '',
    examDescription: raw.exam_description || '',
    schoolId: raw.school_id || null,
    categoryId: raw.category_id || null,
    startOn: raw.start_on || '',
    endOn: raw.end_on || '',
    students: [],
    raw,
  };
}

function toExam(raw = {}, courseMap = {}) {
  const courseName = parseField(raw, 'course') || courseMap[String(raw.course_id)]?.title || 'Хичээл';
  return {
    id: String(raw.id),
    apiId: raw.id,
    courseId: String(raw.course_id || ''),
    courseTitle: typeof courseName === 'string' ? courseName : courseName?.name || 'Хичээл',
    title: raw.name || 'Шалгалт',
    description: raw.description || '',
    duration: Number(raw.duration || 20),
    totalPoint: Number(raw.total_point || 0),
    gradePoint: Number(raw.grade_point || 0),
    openOn: raw.open_on || '',
    endOn: raw.end_on || '',
    closeOn: raw.close_on || '',
    maxAttempt: Number(raw.max_attempt || 1),
    questions: Array.isArray(raw.questions) ? raw.questions : [],
    raw,
  };
}

function toGroup(raw = {}, courseMap = {}) {
  return {
    id: String(raw.id),
    apiId: raw.id,
    name: raw.name || 'Баг',
    courseId: String(raw.course_id || ''),
    courseTitle: courseMap[String(raw.course_id)]?.title || 'Хичээл',
    attendance: 90,
    members: [],
    raw,
  };
}

function toSchool(raw = {}) {
  const roleObj = parseField(raw, 'role');
  return {
    id: String(raw.id),
    apiId: raw.id,
    name: raw.name || 'Сургууль',
    roleId: roleObj?.id ? Number(roleObj.id) : null,
    roleName: roleObj?.name || '',
    raw,
  };
}

function toRole(raw = {}) {
  return {
    id: Number(raw.id),
    name: raw.name || '',
    raw,
  };
}

function toMembershipRequest(raw = {}, schoolMap = {}, roleMap = {}) {
  const userObj = parseField(raw, 'user') || {};
  const roleObj = parseField(raw, 'role') || roleMap[String(raw.role_id)] || {};
  const schoolObj = parseField(raw, 'school') || schoolMap[String(raw.school_id)] || {};
  const statusObj = parseField(raw, 'status') || {};
  const createdName = [userObj.first_name, userObj.last_name].filter(Boolean).join(' ').trim() || userObj.email || `User ${raw.created_by || raw.id}`;
  return {
    id: String(raw.id),
    apiId: raw.id,
    userId: String(userObj.id || raw.created_by || ''),
    name: createdName,
    email: userObj.email || '',
    phone: userObj.phone || '',
    description: raw.description || '',
    roleId: Number(raw.role_id || roleObj.id || 0),
    roleName: roleObj.name || '',
    schoolId: String(raw.school_id || schoolObj.id || ''),
    schoolName: schoolObj.name || '',
    statusId: Number(raw.status_id || statusObj.id || 0),
    statusName: statusObj.name || '',
    createdOn: raw.created_on || '',
    approvedOn: raw.approved_on || '',
    approvedBy: raw.approved_by || null,
    raw,
  };
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getStoredUser());
  const [currentSchool, setCurrentSchool] = useState(() => getStoredSchool());
  const [role, setRole] = useState(() => getStoredRoleKey());
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [teams, setTeams] = useState(() => read(STORAGE_KEYS.TEAMS, []));
  const [exams, setExams] = useState([]);
  const [attempts, setAttempts] = useState(() => read(STORAGE_KEYS.ATTEMPTS, []));
  const [localCourses, setLocalCourses] = useState(() => read(STORAGE_KEYS.LOCAL_COURSES, []));
  const [localExams, setLocalExams] = useState(() => read(STORAGE_KEYS.LOCAL_EXAMS, []));
  const [schoolRequests, setSchoolRequests] = useState([]);
  const [schools, setSchools] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [teacherDirectory, setTeacherDirectory] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
  }, [teams]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));
  }, [attempts]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOCAL_COURSES, JSON.stringify(localCourses));
  }, [localCourses]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOCAL_EXAMS, JSON.stringify(localExams));
  }, [localExams]);

  useEffect(() => {
    const handleExpired = () => {
      setCurrentUser(null);
      setCurrentSchool(null);
      setRole(null);
      setUsers([]);
      setCourses([]);
      setExams([]);
      setSchoolRequests([]);
      setSchools([]);
      setRoles([]);
      setTeacherDirectory([]);
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, []);

  async function loadReferenceData() {
    try {
      const [schoolsData, rolesData] = await Promise.all([
        api.schools.list().catch(() => ({ items: [] })),
        api.roles.list().catch(() => ({ items: [] })),
      ]);
      setSchools((schoolsData?.items ?? []).map(toSchool));
      setRoles((rolesData?.items ?? []).map(toRole));
    } catch {
      // ignore
    }
  }

  async function fetchTeacherStudents(courseList) {
    const merged = [];
    for (const course of courseList) {
      try {
        const data = await apiGet(`/courses/${course.apiId}/users`);
        const items = data?.items ?? [];
        for (const item of items) {
          const userObj = parseField(item, 'user');
          if (!userObj) continue;
          merged.push({
            id: String(userObj.id),
            apiId: userObj.id,
            name: userObj.name || userObj.email || `Оюутан ${userObj.id}`,
            studentCode: userObj.username || '',
            email: userObj.email || '',
            phone: userObj.phone || '',
            role: 'student',
            school: currentSchool?.name || '',
            department: '',
          });
        }
      } catch {
        // ignore per-course failure
      }
    }
    const uniq = new Map();
    merged.forEach((u) => uniq.set(u.id, u));
    setUsers([...uniq.values()]);
  }

  async function fetchTeacherTeachers(courseList, schoolName = '') {
    const merged = [];
    for (const course of courseList) {
      try {
        const data = await api.courses.getTeachers(course.apiId);
        const items = data?.items ?? [];
        items.forEach((item) => {
          merged.push({
            id: String(item.id),
            apiId: item.id,
            name: [item.first_name || item.firstName, item.last_name || item.lastName].filter(Boolean).join(' ').trim() || item.email || `Багш ${item.id}`,
            teacherCode: item.username || item.email || '',
            email: item.email || '',
            phone: item.phone || '',
            role: 'teacher',
            school: schoolName,
            department: '',
            picture: item.picture || '',
            raw: item,
          });
        });
      } catch {
        // ignore per-course failure
      }
    }
    const uniq = new Map();
    merged.forEach((u) => uniq.set(u.id, u));
    return [...uniq.values()];
  }

  async function fetchTeacherGroups(courseList, courseMap) {
    const all = [];
    for (const course of courseList) {
      try {
        const data = await api.courses.getGroups(course.apiId);
        const items = data?.items ?? [];
        items.forEach((g) => all.push(toGroup(g, courseMap)));
      } catch {
        // ignore
      }
    }
    setTeams(all);
  }

  async function fetchSchoolMembers(school) {
    if (!school?.apiId && !school?.id) return;
    try {
      const data = await api.schools.getUsers(school.apiId || school.id);
      const items = data?.items ?? [];
      const mapped = items.map((item) => toUser(item, roleKeyFromSchool(item), school.name));
      setUsers(mapped);
    } catch {
      setUsers([]);
    }
  }

  async function fetchSystemUsers() {
    try {
      const data = await api.users.list();
      const items = data?.items ?? [];
      setUsers(items.map((item) => toUser(item)));
    } catch {
      setUsers([]);
    }
  }

  async function fetchSchoolRequests(roleKey, school, me) {
    if (!me?.id) return;
    const schoolMap = Object.fromEntries(schools.map((item) => [String(item.id), item]));
    const roleMap = Object.fromEntries(roles.map((item) => [String(item.id), item]));

    try {
      if (roleKey === 'school-admin' && school?.id) {
        const data = await api.schools.getRequests(school.id);
        const items = (data?.items ?? [])
          .map((item) => toMembershipRequest(item, schoolMap, roleMap))
          .filter((item) => item.roleId !== ROLES.ADMIN);
        setSchoolRequests(items);
        return;
      }

      if (roleKey === 'system-admin') {
        const schoolList = schools.length ? schools : ((await api.schools.list().catch(() => ({ items: [] })))?.items ?? []).map(toSchool);
        const requests = [];
        for (const item of schoolList) {
          try {
            const data = await api.schools.getRequests(item.id);
            const mapped = (data?.items ?? [])
              .map((row) => toMembershipRequest(row, schoolMap, roleMap))
              .filter((row) => row.roleId === ROLES.ADMIN);
            requests.push(...mapped);
          } catch {
            // ignore per-school error
          }
        }
        setSchoolRequests(requests);
        return;
      }

      if (roleKey === 'system-user') {
        const mySchools = await api.users.getSchools(me.id).catch(() => ({ items: [] }));
        const mine = (mySchools?.items ?? []).map(toSchool);
        if (!mine.length) {
          setSchoolRequests([]);
          return;
        }

        const requests = [];
        for (const item of mine) {
          try {
            const data = await api.schools.getRequests(item.id);
            const mapped = (data?.items ?? [])
              .map((row) => toMembershipRequest(row, schoolMap, roleMap))
              .filter((row) => String(row.userId) === String(me.id));
            requests.push(...mapped);
          } catch {
            // ignore
          }
        }
        setSchoolRequests(requests);
        return;
      }

      setSchoolRequests([]);
    } catch {
      setSchoolRequests([]);
    }
  }

  async function loadAppData(user = currentUser, school = currentSchool, roleKey = role) {
    if (!user?.id) return;
    setLoading(true);
    try {
      await loadReferenceData();

      const meData = await api.users.getMe();
      const me = { ...toUser(meData), role: roleKey || 'system-user', school: school?.name || '' };
      setCurrentUser(me);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(me));

      if (!school) {
        try {
          const schoolsData = await api.users.getSchools(me.apiId);
          const mySchools = schoolsData?.items ?? [];
          if (mySchools[0]) {
            school = mySchools[0];
            roleKey = roleKeyFromSchool(mySchools[0]);
            setCurrentSchool(mySchools[0]);
            setRole(roleKey);
            localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(mySchools[0]));
            localStorage.setItem(STORAGE_KEYS.ROLE, roleKey);
          }
        } catch {
          // ignore
        }
      }

      let apiCourses = [];
      if (roleKey === 'teacher') {
        const data = await api.users.getTeachingCourses(me.apiId);
        apiCourses = (data?.items ?? []).map((c) => toCourse(c, me.name));
      } else if (roleKey === 'student') {
        const data = await api.users.getEnrolledCourses(me.apiId);
        apiCourses = (data?.items ?? []).map((c) => {
          const courseObj = parseField(c, 'course') || {};
          const groupObj = parseField(c, 'group') || {};
          return {
            ...toCourse({ ...courseObj, id: c.course_id || courseObj.id }),
            groupId: c.group_id || '',
            groupName: groupObj?.name || '',
            students: [String(me.id)],
          };
        });
      }

      const mergedCourses = [...apiCourses, ...localCourses];
      setCourses(mergedCourses);
      const courseMap = Object.fromEntries(mergedCourses.map((c) => [String(c.apiId || c.id), c]));

      try {
        const examData = await api.users.getExams(me.apiId);
        const apiExams = (examData?.items ?? []).map((exam) => toExam(exam, courseMap));
        setExams([...apiExams, ...localExams]);
      } catch {
        setExams([...localExams]);
      }

      if (roleKey === 'teacher') {
        await fetchTeacherStudents(apiCourses);
        const teacherList = await fetchTeacherTeachers(apiCourses, school?.name || '');
        setTeacherDirectory(teacherList);
        await fetchTeacherGroups(apiCourses, courseMap);
      } else if (roleKey === 'student') {
        const groups = [];
        for (const course of apiCourses) {
          try {
            const data = await api.courses.getGroups(course.apiId);
            (data?.items ?? []).forEach((g) => groups.push(toGroup(g, courseMap)));
          } catch {
            // ignore
          }
        }
        setTeams(groups.filter((g) => g.courseId));
      } else if (roleKey === 'school-admin') {
        await fetchSchoolMembers(school);
      } else if (roleKey === 'system-admin') {
        await fetchSystemUsers();
      } else {
        setUsers([]);
        setTeams([]);
        setTeacherDirectory([]);
      }

      await fetchSchoolRequests(roleKey, school, me);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (currentUser?.id) {
      loadAppData(currentUser, currentSchool, role);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const registerUser = async (payload) => {
    if (!payload.name || !payload.email || !payload.phone) {
      return { ok: false, message: 'Нэр, Gmail, утсаа бүрэн бөглөнө үү.' };
    }
    try {
      await apiRegister(payload);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message || 'Бүртгэл амжилтгүй боллоо.' };
    }
  };

  const loginUser = async (identifier, password) => {
    try {
      if (!identifier.includes('@')) {
        return { ok: false, message: 'API хувилбар дээр имэйлээр нэвтэрнэ.' };
      }
      const result = await apiLogin(identifier.trim(), password);
      const user = { ...toUser(result.me), role: result.role, school: result.school?.name || '' };
      setCurrentUser(user);
      setCurrentSchool(result.school);
      setRole(result.role);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      if (result.school) localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(result.school));
      if (result.role) localStorage.setItem(STORAGE_KEYS.ROLE, result.role);
      await loadAppData(user, result.school, result.role);
      return { ok: true, user };
    } catch (error) {
      return { ok: false, message: error.message || 'Нэвтрэх мэдээлэл буруу байна.' };
    }
  };

  const logout = async () => {
    await apiLogout();
    setCurrentUser(null);
    setCurrentSchool(null);
    setRole(null);
    setUsers([]);
    setCourses([]);
    setExams([]);
    setSchoolRequests([]);
  };

  const refreshCurrentUser = async () => {
    await loadAppData();
  };

  const updateUser = async (id, patch) => {
    try {
      const targetId = String(id) === String(currentUser?.id) ? 'me' : id;
      const body = withCurrentUser({
        first_name: patch.firstName || patch.name || currentUser?.firstName || currentUser?.name || '',
        last_name: patch.lastName || currentUser?.lastName || '',
        family_name: patch.fatherName || currentUser?.fatherName || '',
        email: patch.email || currentUser?.email || '',
        phone: patch.phone || currentUser?.phone || '',
        picture: patch.picture || currentUser?.picture || '',
      });
      await apiPut(`/users/${targetId}`, body);
      await loadAppData();
      return { ok: true };
    } catch {
      const updated = { ...currentUser, ...patch };
      setCurrentUser(updated);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      return { ok: true, localOnly: true };
    }
  };

  const deleteUser = async (id) => {
    try {
      await api.users.deleteById(id, withCurrentUser());
      setUsers((prev) => prev.filter((u) => u.id !== String(id)));
    } catch {
      setUsers((prev) => prev.filter((u) => u.id !== String(id)));
    }
  };

  const createCourse = async (payload) => {
    try {
      await api.courses.create(withCurrentUser({
        name: payload.title || payload.name || '',
        code: payload.code || '',
        credits: Number(payload.credits || 0),
        description: payload.description || '',
        day: payload.day || '',
        time: payload.time || '',
        class_type: payload.classType || '',
        classroom: payload.classroom || '',
        lesson_type: payload.lessonType || '',
        exam_schedule: payload.examSchedule || '',
        exam_description: payload.examDescription || '',
        school_id: currentSchool?.apiId || currentSchool?.id || null,
      }));
      await loadAppData();
      return { ok: true, message: 'Хичээл амжилттай нэмэгдлээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Хичээл нэмэхэд алдаа гарлаа.' };
    }
  };
  const createCourseForTeacher = createCourse;

  const updateCourse = async (courseId, patch) => {
    const found = courses.find((c) => c.id === String(courseId));
    if (!found) return;
    if (found.apiId) {
      try {
        await api.courses.updateById(found.apiId, withCurrentUser({
          name: patch.title || found.title,
          description: patch.description || found.description || '',
          credits: patch.credits ?? found.credits ?? 0,
          start_on: patch.startOn || found.startOn || null,
          end_on: patch.endOn || found.endOn || null,
        }));
        await loadAppData();
        return;
      } catch {
        // fall back to local merge
      }
    }
    setCourses((prev) => prev.map((c) => c.id === String(courseId) ? { ...c, ...patch } : c));
    setLocalCourses((prev) => prev.map((c) => c.id === String(courseId) ? { ...c, ...patch } : c));
  };

  const deleteCourse = async (courseId) => {
    const found = courses.find((c) => c.id === String(courseId));
    if (found?.apiId) {
      try {
        await api.courses.deleteById(found.apiId, withCurrentUser());
      } catch {
        // ignore
      }
    }
    setCourses((prev) => prev.filter((c) => c.id !== String(courseId)));
    setLocalCourses((prev) => prev.filter((c) => c.id !== String(courseId)));
  };

  const addStudentToCourseByCode = async (courseId, studentCode) => {
    const student = users.find((u) => (u.studentCode || '').toLowerCase() === (studentCode || '').toLowerCase());
    if (!student) return { ok: false, message: 'Оюутан олдсонгүй.' };
    return addStudentToCourse(courseId, student.id);
  };

  const addStudentToCourse = async (courseId, studentId) => {
    const course = courses.find((c) => c.id === String(courseId));
    if (!course?.apiId) {
      return { ok: false, message: 'API course биш байна.' };
    }
    try {
      await api.courses.addUser(course.apiId, withCurrentUser({ user_id: Number(studentId) }));
      await loadAppData();
      return { ok: true, message: 'Амжилттай нэмлээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Оюутан нэмэхэд алдаа гарлаа.' };
    }
  };

  const addTeacherToCourse = async (courseId, teacherId) => {
    const course = courses.find((c) => c.id === String(courseId));
    if (!course?.apiId) return { ok: false, message: 'API course биш байна.' };
    try {
      await api.courses.addTeacher(course.apiId, withCurrentUser({ teacher_id: Number(teacherId) }));
      await loadAppData();
      return { ok: true, message: 'Багшийг амжилттай нэмлээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Багш нэмэхэд алдаа гарлаа.' };
    }
  };

  const removeStudentFromCourse = async (courseId, studentId) => {
    const course = courses.find((c) => c.id === String(courseId));
    if (!course?.apiId) {
      return { ok: false, message: 'API course биш байна.' };
    }
    try {
      await api.courses.deleteUser(course.apiId, studentId, withCurrentUser());
      await loadAppData();
      return { ok: true, message: 'Оюутан хичээлээс хасагдлаа.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Оюутан хасахад алдаа гарлаа.' };
    }
  };

  const createTeam = async (payload) => {
    const course = courses.find((c) => c.id === String(payload.courseId));
    if (!course?.apiId) {
      return { ok: false, message: 'API course биш байна.' };
    }
    try {
      await api.courses.createGroup(course.apiId, withCurrentUser({ name: payload.name }));
      await loadAppData();
      return { ok: true, message: 'Баг амжилттай үүслээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Баг үүсгэхэд алдаа гарлаа.' };
    }
  };

  const updateTeam = async (teamId, patch) => {
    const team = teams.find((t) => t.id === String(teamId));
    if (team?.apiId) {
      try {
        await apiPut(`/groups/${team.apiId}`, withCurrentUser({ name: patch.name || team.name }));
        await loadAppData();
        return;
      } catch {
        // ignore and fall through
      }
    }
    setTeams((prev) => prev.map((t) => t.id === String(teamId) ? { ...t, ...patch } : t));
  };

  const removeMemberFromTeam = (teamId, memberId) => {
    setTeams((prev) => prev.map((t) => t.id === String(teamId) ? { ...t, members: (t.members || []).filter((m) => m !== String(memberId)) } : t));
  };

  const deleteTeam = async (teamId) => {
    const team = teams.find((t) => t.id === String(teamId));
    if (team?.apiId) {
      try {
        await apiDelete(`/groups/${team.apiId}`, withCurrentUser());
      } catch {
        // ignore
      }
    }
    setTeams((prev) => prev.filter((t) => t.id !== String(teamId)));
  };

  const createExam = async (payload) => {
    try {
      await api.users.createMyExam(withCurrentUser({
        course_id: Number(payload.courseId || 0),
        name: payload.title || payload.name || '',
        description: payload.description || '',
        duration: Number(payload.duration || 20),
        total_point: Number(payload.totalPoint || 0),
        grade_point: Number(payload.gradePoint || 0),
        open_on: payload.openOn || null,
        end_on: payload.endOn || null,
        close_on: payload.closeOn || null,
        max_attempt: Number(payload.maxAttempt || 1),
        questions: Array.isArray(payload.questions) ? payload.questions : [],
      }));
      await loadAppData();
      return { ok: true, message: 'Шалгалт амжилттай нэмэгдлээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Шалгалт нэмэхэд алдаа гарлаа.' };
    }
  };

  const updateExam = (examId, patch) => {
    setExams((prev) => prev.map((e) => e.id === String(examId) ? { ...e, ...patch } : e));
    setLocalExams((prev) => prev.map((e) => e.id === String(examId) ? { ...e, ...patch } : e));
  };

  const deleteExam = (examId) => {
    setExams((prev) => prev.filter((e) => e.id !== String(examId)));
    setLocalExams((prev) => prev.filter((e) => e.id !== String(examId)));
  };

  const submitExam = (examId, answers) => {
    const exam = exams.find((item) => item.id === examId);
    if (!exam || !currentUser) return { ok: false, message: 'Шалгалт олдсонгүй.' };
    const percent = exam.questions?.length ? examScore(exam.questions, answers) : 0;
    const attempt = {
      id: `attempt_${Date.now()}`,
      examId,
      studentId: currentUser.id,
      submittedAt: new Date().toISOString(),
      answers,
      percent,
    };
    setAttempts((prev) => [...prev.filter((a) => !(a.examId === examId && a.studentId === currentUser.id)), attempt]);
    return { ok: true, attempt };
  };

  const requestSchoolRole = async ({ schoolId, roleId, description }) => {
    try {
      if (!schoolId || !roleId) {
        return { ok: false, message: 'Сургууль болон эрхээ сонгоно уу.' };
      }
      await apiPost(`/schools/${schoolId}/requests`, withCurrentUser({ role_id: String(roleId), description: description || '' }));
      await loadAppData();
      return { ok: true, message: 'Хүсэлт амжилттай илгээгдлээ.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Хүсэлт илгээхэд алдаа гарлаа.' };
    }
  };

  const approveSchoolRequest = async (schoolId, requestId) => {
    try {
      await api.schools.approveRequest(schoolId, requestId, withCurrentUser());
      await loadAppData();
      return { ok: true, message: 'Хүсэлтийг зөвшөөрлөө.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Зөвшөөрөхөд алдаа гарлаа.' };
    }
  };

  const rejectSchoolRequest = async (schoolId, requestId) => {
    try {
      await api.schools.rejectRequest(schoolId, requestId, withCurrentUser());
      await loadAppData();
      return { ok: true, message: 'Хүсэлтийг татгалзлаа.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Татгалзахад алдаа гарлаа.' };
    }
  };


  const removeTeacherFromCourse = async (courseId, teacherId) => {
    const course = courses.find((c) => c.id === String(courseId));
    if (!course?.apiId) return { ok: false, message: 'API course биш байна.' };
    try {
      await api.courses.removeTeacher(course.apiId, teacherId, withCurrentUser());
      await loadAppData();
      return { ok: true, message: 'Багшийг хичээлээс хаслаа.' };
    } catch (error) {
      return { ok: false, message: error.message || 'Багш хасахад алдаа гарлаа.' };
    }
  };

  const getCourseTeachers = async (courseId) => {
    const course = courses.find((c) => c.id === String(courseId));
    const data = await api.courses.getTeachers(course?.apiId || courseId);
    return data?.items ?? [];
  };

  const getCourseUsers = async (courseId) => {
    const course = courses.find((c) => c.id === String(courseId));
    const data = await api.courses.getUsers(course?.apiId || courseId);
    return data?.items ?? [];
  };

  const getCourseUser = async (courseId, userId) => {
    const course = courses.find((c) => c.id === String(courseId));
    return api.courses.getUser(course?.apiId || courseId, userId);
  };

  const updateCourseUser = async (courseId, userId, payload) => {
    const course = courses.find((c) => c.id === String(courseId));
    return api.courses.updateUser(course?.apiId || courseId, userId, withCurrentUser(payload));
  };

  const getRoleById = (roleId) => api.roles.getById(roleId);
  const createRole = (payload) => api.roles.create(withCurrentUser(payload));
  const updateRole = (roleId, payload) => api.roles.update(roleId, withCurrentUser(payload));
  const deleteRole = (roleId) => api.roles.delete(roleId, withCurrentUser());

  const getUserById = (userId) => api.users.getById(userId);
  const getUserSchools = (userId) => api.users.getSchools(userId);
  const getUserEnrolledCourses = (userId) => api.users.getEnrolledCourses(userId);
  const getUserTeachingCourses = (userId) => api.users.getTeachingCourses(userId);
  const getUserExams = (userId) => api.users.getExams(userId);
  const getUserExamById = (userId, examId) => api.users.getExamById(userId, examId);
  const createUser = (payload) => api.users.create(withCurrentUser(payload));
  const updateCurrentUser = (payload) => api.users.updateMe(withCurrentUser(payload));
  const deleteCurrentUser = () => api.users.deleteMe(withCurrentUser());
  const updateMyPassword = (payload) => api.users.updateMyPassword(withCurrentUser(payload));
  const uploadMyPicture = (payload) => api.users.uploadMyPicture(withCurrentUser(payload));
  const getMyExams = () => api.users.getMyExams();
  const getMyExamById = (examId) => api.users.getMyExamById(examId);
  const submitMyExam = (examId, payload) => api.users.submitMyExam(examId, withCurrentUser(payload));
  const updateMyExam = (examId, payload) => api.users.updateMyExam(examId, withCurrentUser(payload));
  const getMyExamQuestions = (examId) => api.users.getMyExamQuestions(examId);
  const updateMyExamQuestions = (examId, payload) => api.users.updateMyExamQuestions(examId, withCurrentUser(payload));

  const saveSettings = () => ({ ok: true });
  const assignSchoolAdminFromPending = ({ pendingId, schoolId }) => approveSchoolRequest(schoolId, pendingId);
  const assignPendingUser = ({ pendingId, schoolId }) => approveSchoolRequest(schoolId, pendingId);
  const rejectPendingUser = (requestId, schoolId = currentSchool?.id) => rejectSchoolRequest(schoolId, requestId);
  const findStudentByCode = (code) => users.find((u) => (u.studentCode || '').toLowerCase() === (code || '').toLowerCase()) || null;

  const studentCourses = useMemo(() => role === 'student' ? courses : [], [courses, role]);
  const teacherCourses = useMemo(() => role === 'teacher' ? courses : [], [courses, role]);
  const teacherStudents = useMemo(() => role === 'teacher' ? users : [], [users, role]);
  const teacherTeachers = useMemo(() => role === 'teacher' ? teacherDirectory : [], [teacherDirectory, role]);
  const teacherTeams = useMemo(() => role === 'teacher' ? teams : [], [teams, role]);
  const studentTeams = useMemo(() => role === 'student' ? teams : [], [teams, role]);
  const teacherExams = useMemo(() => role === 'teacher' ? exams : [], [exams, role]);
  const studentExams = useMemo(() => role === 'student' ? exams : [], [exams, role]);
  const schoolAdminUsers = useMemo(() => role === 'school-admin' ? users : [], [users, role]);
  const schoolAdminPendingUsers = useMemo(() => schoolRequests.filter((item) => item.roleId !== ROLES.ADMIN), [schoolRequests]);
  const systemAdminPendingUsers = useMemo(() => schoolRequests.filter((item) => item.roleId === ROLES.ADMIN), [schoolRequests]);
  const schoolAdminCourses = useMemo(() => role === 'school-admin' ? courses : [], [courses, role]);

  const reports = useMemo(() => ({
    user: {
      totalUsers: users.length,
      students: users.filter((u) => u.role === 'student').length,
      teachers: users.filter((u) => u.role === 'teacher').length,
      admins: users.filter((u) => u.role?.includes('admin')).length,
      schools: schools.length,
      pending: schoolRequests.length,
      trend: [0, 0, 0, 0, 0, 0, 0],
      distribution: [
        { label: 'Оюутан', value: users.filter((u) => u.role === 'student').length },
        { label: 'Багш', value: users.filter((u) => u.role === 'teacher').length },
        { label: 'Админ', value: users.filter((u) => u.role?.includes('admin')).length },
      ],
      departments: [{ label: 'API', value: users.length }],
    },
    course: {
      totalCourses: courses.length,
      averageStudents: courses.length ? (courses.reduce((sum, c) => sum + (c.students?.length || 0), 0) / courses.length).toFixed(1) : '0.0',
      totalTeams: teams.length,
      totalExams: exams.length,
      byCredit: [2, 3, 4].map((credit) => ({ label: `${credit} кр`, value: courses.filter((c) => Number(c.credits) === credit).length })),
      byForm: ['Лекц', 'Семинар', 'Лаборатори', 'Хосолсон'].map((type) => ({ label: type, value: courses.filter((c) => c.classType === type || c.lessonType === type).length })),
    },
    activity: {
      attempts: attempts.length,
      averageScore: attempts.length ? Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / attempts.length) : 0,
      activeStudents: new Set(attempts.map((a) => a.studentId)).size,
      completionRate: exams.length ? Math.round((attempts.length / Math.max(1, exams.length)) * 100) : 0,
      heatmap: Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => 0)),
      scoreTrend: [0, 0, 0, 0, 0, 0, 0],
    },
  }), [users, schools, schoolRequests, courses, teams, exams, attempts]);

  const value = {
    users,
    currentUser,
    currentSchool,
    role,
    courses,
    teams,
    exams,
    attempts,
    settings: {},
    pendingUsers: schoolRequests,
    schoolRequests,
    systemAdminPendingUsers,
    schools,
    roles,
    loading,
    registerUser,
    loginUser,
    logout,
    updateUser,
    deleteUser,
    refreshCurrentUser,
    requestSchoolRole,
    approveSchoolRequest,
    rejectSchoolRequest,
    assignSchoolAdminFromPending,
    assignPendingUser,
    rejectPendingUser,
    findStudentByCode,
    getCourseTeachers,
    removeTeacherFromCourse,
    getCourseUsers,
    getCourseUser,
    updateCourseUser,
    getRoleById,
    createRole,
    updateRole,
    deleteRole,
    getUserById,
    getUserSchools,
    getUserEnrolledCourses,
    getUserTeachingCourses,
    getUserExams,
    getUserExamById,
    createUser,
    updateCurrentUser,
    deleteCurrentUser,
    updateMyPassword,
    uploadMyPicture,
    getMyExams,
    getMyExamById,
    submitMyExam,
    updateMyExam,
    getMyExamQuestions,
    updateMyExamQuestions,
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
