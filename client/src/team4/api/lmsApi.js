const BASE_URL = 'https://todu.mn/bs/lms/v1';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_KEY);

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const saveTokens = (data) => {
  if (data?.access_token) localStorage.setItem(ACCESS_TOKEN_KEY, data.access_token);
  if (data?.refresh_token) localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh_token);
};

const safeJson = async (response) => {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return text || null;
  }
};

const buildError = (response, data) => {
  const message =
    data?.message ||
    data?.error ||
    data?.detail ||
    data?.title ||
    response.statusText ||
    `HTTP ${response.status}`;
  return new Error(message);
};

const refreshAccessToken = async () => {
  const refresh_token = getRefreshToken();
  if (!refresh_token) throw new Error('refresh token олдсонгүй');

  const response = await fetch(`${BASE_URL}/token/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token }),
  });

  const data = await safeJson(response);
  if (!response.ok) throw buildError(response, data);
  saveTokens(data);
  return data;
};

export const apiRequest = async (path, { method = 'GET', data, auth = false, isText = false, retry = true } = {}) => {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const init = { method, headers };
  if (data !== undefined) init.body = typeof data === 'string' ? data : JSON.stringify(data);

  const response = await fetch(`${BASE_URL}${path}`, init);
  const payload = isText ? await response.text() : await safeJson(response);

  if (response.ok) return payload;

  if (auth && retry && [401, 403].includes(response.status) && getRefreshToken()) {
    await refreshAccessToken();
    return apiRequest(path, { method, data, auth, isText, retry: false });
  }

  throw buildError(response, payload);
};

export const mapRole = (roleValue) => {
  const raw = String(roleValue || '').trim().toLowerCase();

  const entries = [
    ['system-admin', 'system-admin'],
    ['system_admin', 'system-admin'],
    ['system admin', 'system-admin'],
    ['системийн админ', 'system-admin'],
    ['root', 'system-admin'],
    ['school-admin', 'school-admin'],
    ['school_admin', 'school-admin'],
    ['school admin', 'school-admin'],
    ['сургуулийн админ', 'school-admin'],
    ['teacher', 'teacher'],
    ['lecturer', 'teacher'],
    ['instructor', 'teacher'],
    ['багш', 'teacher'],
    ['student', 'student'],
    ['оюутан', 'student'],
    ['system-user', 'system-user'],
    ['system_user', 'system-user'],
    ['system user', 'system-user'],
    ['хэрэглэгч', 'system-user'],
    ['user', 'system-user'],
  ];

  for (const [key, value] of entries) {
    if (raw === key || raw.includes(key)) return value;
  }

  return 'system-user';
};

export const splitName = (fullName = '') => {
  const cleaned = String(fullName).trim().replace(/\s+/g, ' ');
  if (!cleaned) return { first_name: '', last_name: '' };
  const parts = cleaned.split(' ');
  if (parts.length === 1) return { first_name: parts[0], last_name: '' };
  return {
    first_name: parts.slice(1).join(' '),
    last_name: parts[0],
  };
};

export const generateTempPassword = (phone = '') => {
  const digits = String(phone || '').replace(/\D/g, '');
  const tail = digits.slice(-4) || '1234';
  return `Tmp@${tail}Aa`;
};

export const normalizeSchool = (raw = {}) => ({
  id: raw.id ?? raw.school_id ?? '',
  name: raw.name || raw.school_name || '',
  picture: raw.picture || '',
  raw,
});

export const normalizeUser = (raw = {}) => {
  const firstName = raw.first_name || raw.firstName || '';
  const lastName = raw.last_name || raw.lastName || raw.family_name || raw.familyName || '';
  const displayName =
    raw.name ||
    [lastName, firstName].filter(Boolean).join(' ') ||
    [firstName, lastName].filter(Boolean).join(' ') ||
    raw.username ||
    raw.email ||
    'Хэрэглэгч';

  return {
    id: String(raw.id ?? raw.user_id ?? raw.userId ?? raw.username ?? raw.email ?? `u_${Date.now()}`),
    name: displayName,
    firstName,
    lastName,
    email: raw.email || '',
    username: raw.username || raw.email || '',
    phone: raw.phone || '',
    role: mapRole(raw.role || raw.role_name || raw.roleName || raw['{}role']),
    school: raw.school || raw.school_name || '',
    schoolId: raw.school_id ? String(raw.school_id) : '',
    department: raw.department || '',
    studentCode: raw.student_code || raw.studentCode || '',
    teacherCode: raw.teacher_code || raw.teacherCode || '',
    description: raw.description || raw['{}role'] || '',
    status: raw.status || (raw.is_active === 0 ? 'Идэвхгүй' : 'Идэвхтэй'),
    createdAt: raw.created_on || raw.createdAt || new Date().toISOString(),
    picture: raw.picture || '',
    memberships: Array.isArray(raw.memberships) ? raw.memberships : [],
    source: raw.source || 'api',
    raw,
  };
};

export const normalizeCourse = (raw = {}) => ({
  id: String(raw.id ?? raw.course_id ?? `course_${Date.now()}`),
  title: raw.name || raw.title || raw['{}course'] || 'Хичээл',
  code: raw.code || raw.course_code || '',
  credits: Number(raw.credits || 0),
  description: raw.description || '',
  day: raw.day || '',
  time: raw.time || raw.start_time || '',
  classType: raw.classType || raw.class_type || '',
  classroom: raw.classroom || raw.room || '',
  lessonType: raw.lessonType || raw.lesson_type || '',
  examSchedule: raw.examSchedule || raw.exam_schedule || '',
  examDescription: raw.examDescription || raw.exam_description || '',
  teacherId: raw.teacherId ? String(raw.teacherId) : '',
  teacherName: raw.teacherName || '',
  school: raw.school || raw.school_name || '',
  schoolId: raw.school_id ? String(raw.school_id) : '',
  students: Array.isArray(raw.students) ? raw.students.map(String) : [],
  coTeacherIds: Array.isArray(raw.coTeacherIds) ? raw.coTeacherIds.map(String) : [],
  createdAt: raw.created_on || raw.createdAt || new Date().toISOString(),
  picture: raw.picture || '',
  raw,
  source: raw.source || 'api',
});

export const normalizeGroup = (raw = {}) => ({
  id: String(raw.id ?? raw.group_id ?? `group_${Date.now()}`),
  name: raw.name || raw['{}group'] || 'Баг',
  courseId: String(raw.course_id ?? raw.courseId ?? ''),
  courseTitle: raw.courseTitle || raw['{}course'] || '',
  members: Array.isArray(raw.members) ? raw.members.map(String) : [],
  attendance: Number(raw.attendance || 0),
  raw,
  source: raw.source || 'api',
});

export const normalizeExam = (raw = {}) => ({
  id: String(raw.id ?? raw.exam_id ?? `exam_${Date.now()}`),
  title: raw.name || raw.title || 'Шалгалт',
  courseId: String(raw.course_id ?? raw.courseId ?? ''),
  courseTitle: raw.courseTitle || raw['{}course'] || '',
  duration: Number(raw.duration || 0),
  description: raw.description || '',
  total: Number(raw.total_point || raw.total || 0),
  gradePoint: Number(raw.grade_point || 0),
  maxAttempt: Number(raw.max_attempt || 0),
  openOn: raw.open_on || '',
  closeOn: raw.close_on || '',
  endOn: raw.end_on || '',
  questions: Array.isArray(raw.questions) ? raw.questions : [],
  teacherId: raw.teacherId ? String(raw.teacherId) : '',
  raw,
  source: raw.source || 'api',
});

export const normalizeQuestion = (raw = {}) => {
  const typeId = String(raw.type_id ?? raw.typeId ?? '').toLowerCase();
  const options = Array.isArray(raw.option)
    ? raw.option
    : typeof raw.option === 'string'
      ? (() => {
          try {
            const parsed = JSON.parse(raw.option);
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return raw.option ? [raw.option] : [];
          }
        })()
      : [];

  return {
    id: String(raw.id ?? `q_${Date.now()}`),
    text: raw.question || raw.text || '',
    type: options.length > 0 || ['mcq', 'choice', 'single'].includes(typeId) ? 'mcq' : 'tf',
    options: options.length > 0 ? options : ['Үнэн', 'Худал'],
    answer: raw.answer,
    point: Number(raw.point || 0),
    raw,
    source: raw.source || 'api',
  };
};

export const loginWithServer = async (identifier, password) => {
  const data = await apiRequest('/token/email', {
    method: 'POST',
    data: { email: identifier, password, push_token: '' },
  });
  saveTokens(data);
  return data;
};

export const fetchMyProfile = async () => {
  const me = await apiRequest('/users/me', { auth: true });
  const user = normalizeUser(me);

  try {
    const memberships = await fetchUserSchools(user.id);
    if (memberships.length) {
      const primary = memberships[0];
      user.school = primary.name || user.school;
      user.schoolId = primary.id || user.schoolId;
      user.role = primary.role || user.role;
      user.memberships = memberships;
    }
  } catch {
    // leave base profile as-is
  }

  return user;
};

export const registerWithServer = async (payload) => {
  const nameParts = splitName(payload.name);
  const email = String(payload.email || '').trim().toLowerCase();
  const tempPassword = generateTempPassword(payload.phone);
  const registerPayload = {
    email,
    first_name: nameParts.first_name || payload.name?.trim() || '',
    last_name: nameParts.last_name || '',
    password: tempPassword,
    phone: String(payload.phone || '').trim(),
    username: email,
    facebook_id: '',
  };

  await apiRequest('/auth/register', {
    method: 'POST',
    data: registerPayload,
  });

  return {
    ok: true,
    tempPassword,
    username: email,
  };
};

export const updateMyProfileOnServer = (payload) =>
  apiRequest('/users/me', {
    method: 'PUT',
    data: payload,
    auth: true,
  });

export const updateMyPasswordOnServer = (oldPassword, newPassword) =>
  apiRequest('/users/me/password', {
    method: 'PUT',
    data: { password: oldPassword, new_password: newPassword },
    auth: true,
  });

export const fetchRoles = async () => {
  const data = await apiRequest('/roles', { auth: true });
  return (data?.items || []).map((item) => ({
    id: String(item.id),
    name: item.name || '',
    role: mapRole(item.name || ''),
    raw: item,
  }));
};

export const fetchSchools = async () => {
  const data = await apiRequest('/schools');
  return (data?.items || []).map(normalizeSchool);
};

export const fetchUserSchools = async (userId) => {
  const data = await apiRequest(`/users/${userId}/schools`, { auth: true });
  return (data?.items || []).map((item) => ({
    id: String(item.id),
    name: item.name || '',
    role: mapRole(item['{}role'] || ''),
    raw: item,
  }));
};

export const fetchAllUsers = async () => {
  const data = await apiRequest('/users', { auth: true });
  const baseUsers = (data?.items || []).map((item) => normalizeUser({ ...item, source: 'api' }));

  const enriched = await Promise.all(
    baseUsers.map(async (user) => {
      try {
        const memberships = await fetchUserSchools(user.id);
        if (memberships.length) {
          const primary = memberships[0];
          return {
            ...user,
            schoolId: primary.id,
            school: primary.name,
            role: primary.role || user.role,
            memberships,
          };
        }
      } catch {
        // ignore membership failure per user
      }
      return user;
    })
  );

  return enriched;
};

export const fetchSchoolUsers = async (schoolId) => {
  const data = await apiRequest(`/schools/${schoolId}/users`, { auth: true });
  return (data?.items || []).map((item) => normalizeUser({ ...item, school_id: schoolId, source: 'api' }));
};

export const fetchSchoolCourses = async (schoolId) => {
  const data = await apiRequest(`/schools/${schoolId}/courses`, { auth: true });
  return (data?.items || []).map((item) => normalizeCourse({ ...item, school_id: schoolId, source: 'api' }));
};

export const fetchSchoolRequests = async (schoolId) => {
  const data = await apiRequest(`/schools/${schoolId}/requests`, { auth: true });
  return (data?.items || []).map((item) => ({
    id: String(item.id),
    userId: String(item.user_id || ''),
    email: item['{}user'] || '',
    name: item['{}user'] || '',
    phone: '',
    roleName: item['{}role'] || '',
    roleId: String(item.role_id || ''),
    description: item.description || '',
    statusId: String(item.status_id || ''),
    raw: item,
    source: 'api',
  }));
};

export const resolveRoleId = async (roleName) => {
  const roles = await fetchRoles();
  const wanted = mapRole(roleName);
  const found = roles.find((item) => item.role === wanted);
  if (!found) throw new Error('Эрхийн ID олдсонгүй.');
  return found.id;
};

export const assignUserToSchool = async ({ schoolId, username, roleName }) => {
  const roleId = await resolveRoleId(roleName);
  return apiRequest(`/schools/${schoolId}/users`, {
    method: 'POST',
    auth: true,
    data: {
      username,
      role_id: String(roleId),
    },
  });
};

export const rejectSchoolRequest = async ({ schoolId, requestId }) =>
  apiRequest(`/schools/${schoolId}/requests/${requestId}`, {
    method: 'DELETE',
    auth: true,
    data: {},
  });

export const approveSchoolRequest = async ({ schoolId, requestId }) =>
  apiRequest(`/schools/${schoolId}/requests/${requestId}`, {
    method: 'POST',
    auth: true,
    data: {},
  });

export const fetchTeachingCourses = async (userId) => {
  const data = await apiRequest(`/users/${userId}/courses/teaching`, { auth: true });
  return (data?.items || []).map((item) => normalizeCourse({ ...item, source: 'api' }));
};

export const fetchEnrolledCourses = async (userId) => {
  const data = await apiRequest(`/users/${userId}/courses/enrolled`, { auth: true });
  return (data?.items || []).map((item) => ({
    id: String(item.course_id || item.id),
    enrollmentId: String(item.id || ''),
    groupId: String(item.group_id || ''),
    groupName: item['{}group'] || '',
    courseTitle: item['{}course'] || '',
    raw: item,
  }));
};

export const fetchCourseUsers = async (courseId) => {
  const data = await apiRequest(`/courses/${courseId}/users`, { auth: true });
  return (data?.items || []).map((item) => ({
    id: String(item.user_id || item.id),
    enrollmentId: String(item.id || ''),
    groupId: String(item.group_id || ''),
    groupName: item['{}group'] || '',
    userName: item['{}user'] || '',
    raw: item,
  }));
};

export const addUserToCourse = (courseId, { userId, groupId = '' }) =>
  apiRequest(`/courses/${courseId}/users`, {
    method: 'POST',
    auth: true,
    data: { user_id: String(userId), group_id: groupId ? String(groupId) : '' },
  });

export const removeUserFromCourse = (courseId, userId) =>
  apiRequest(`/courses/${courseId}/users/${userId}`, {
    method: 'DELETE',
    auth: true,
    data: {},
  });

export const fetchCourseTeachers = async (courseId) => {
  const data = await apiRequest(`/courses/${courseId}/teachers`, { auth: true });
  return (data?.items || []).map((item) => normalizeUser({ ...item, role: 'teacher', source: 'api' }));
};

export const addTeacherToCourseOnServer = (courseId, username) =>
  apiRequest(`/courses/${courseId}/teachers`, {
    method: 'POST',
    auth: true,
    data: { username },
  });

export const fetchCourseGroups = async (courseId) => {
  const data = await apiRequest(`/courses/${courseId}/groups`, { auth: true });
  return (data?.items || []).map((item) => normalizeGroup({ ...item, course_id: courseId, source: 'api' }));
};

export const createCourseGroup = (courseId, payload) =>
  apiRequest(`/courses/${courseId}/groups`, {
    method: 'POST',
    auth: true,
    data: payload,
  });

export const updateCourseGroup = (groupId, payload) =>
  apiRequest(`/groups/${groupId}`, {
    method: 'PUT',
    auth: true,
    data: payload,
  });

export const deleteCourseGroup = (groupId) =>
  apiRequest(`/groups/${groupId}`, {
    method: 'DELETE',
    auth: true,
  });

export const fetchCourseExams = async (courseId) => {
  const data = await apiRequest(`/courses/${courseId}/exams`, { auth: true });
  return (data?.items || []).map((item) => normalizeExam({ ...item, course_id: courseId, source: 'api' }));
};

export const createCourseExam = (courseId, payload) =>
  apiRequest(`/courses/${courseId}/exams`, {
    method: 'POST',
    auth: true,
    data: payload,
  });

export const fetchCourseQuestions = async (courseId) => {
  const data = await apiRequest(`/courses/${courseId}/questions`, { auth: true });
  return (data?.items || []).map((item) => normalizeQuestion({ ...item, source: 'api' }));
};

export const createCourseQuestion = (courseId, payload) =>
  apiRequest(`/courses/${courseId}/questions`, {
    method: 'POST',
    auth: true,
    data: payload,
  });

export const fetchMyExams = async () => {
  const data = await apiRequest('/users/me/exams', { auth: true });
  return (data?.items || []).map((item) => normalizeExam({ ...item, source: 'api' }));
};

export const startMyExam = (examId) =>
  apiRequest(`/users/me/exams/${examId}`, {
    method: 'POST',
    auth: true,
    data: {},
  });

export const fetchMyExamAttempt = (examId) =>
  apiRequest(`/users/me/exams/${examId}`, { auth: true });

export const fetchMyExamQuestions = async (examId) => {
  const data = await apiRequest(`/users/me/exams/${examId}/questions`, { auth: true });
  return (data?.items || []).map((item) => normalizeQuestion({ ...item, source: 'api' }));
};

export const answerMyExamQuestion = (examId, payload) =>
  apiRequest(`/users/me/exams/${examId}/questions`, {
    method: 'PUT',
    auth: true,
    data: payload,
  });

export const finishMyExam = (examId, body_text = '') =>
  apiRequest(`/users/me/exams/${examId}`, {
    method: 'PUT',
    auth: true,
    data: { body_text },
  });

export const createSchoolCourse = (schoolId, payload) =>
  apiRequest(`/schools/${schoolId}/courses`, {
    method: 'POST',
    auth: true,
    data: payload,
  });

export const fetchUserDetail = async (userId) => {
  const data = await apiRequest(`/users/${userId}`, { auth: true });
  return normalizeUser({ ...data, source: 'api' });
};

export const fetchSchoolExams = async (schoolId) => {
  const data = await apiRequest(`/schools/${schoolId}/exams`, { auth: true });
  return (data?.items || []).map((item) => normalizeExam({ ...item, source: 'api' }));
};

export { BASE_URL };