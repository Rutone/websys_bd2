import { ROLES, SESSION_EXPIRED_EVENT, STORAGE_KEYS } from './constants';

const BASE_URL = 'https://todu.mn/bs/lms/v1';

export function getToken() {
  return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
  } catch {
    return null;
  }
}

export function getStoredUserId() {
  return getStoredUser()?.id ?? null;
}

export function getStoredSchool() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SCHOOL));
  } catch {
    return null;
  }
}

export function getStoredRoleKey() {
  return localStorage.getItem(STORAGE_KEYS.ROLE) || null;
}

function clearSession() {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

export function parseField(obj, key) {
  const raw = obj?.[`{}${key}`] ?? obj?.[key];
  if (raw == null) return null;
  try {
    return typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return raw;
  }
}

export function roleKeyFromSchool(school) {
  const roleObj = parseField(school, 'role');
  if (!roleObj?.id) return 'system-user';
  if (roleObj.id === ROLES.ADMIN) {
    return Number(school?.id) === 0 ? 'system-admin' : 'school-admin';
  }
  if (roleObj.id === ROLES.TEACHER) return 'teacher';
  if (roleObj.id === ROLES.STUDENT) return 'student';
  return 'system-user';
}

let refreshing = null;

async function refreshToken() {
  const rt = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  if (!rt) return false;

  try {
    const res = await fetch(`${BASE_URL}/token/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: rt }),
    });

    if (!res.ok) return false;
    const data = await res.json();
    if (!data.access_token) return false;

    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.access_token);
    if (data.refresh_token) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refresh_token);
    }
    return true;
  } catch {
    return false;
  }
}

async function request(method, path, body, isRetry = false) {
  const token = getToken();
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && !isRetry) {
    if (!refreshing) refreshing = refreshToken();
    const ok = await refreshing;
    refreshing = null;

    if (ok) return request(method, path, body, true);

    clearSession();
    throw new Error('Сесс дууссан. Дахин нэвтэрнэ үү.');
  }

  if (res.status === 204) return null;

  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || text || `HTTP ${res.status}`);
  }

  return data;
}

export const apiGet = (path) => request('GET', path);
export const apiPost = (path, body) => request('POST', path, body);
export const apiPut = (path, body) => request('PUT', path, body);
export const apiDelete = (path, body) => request('DELETE', path, body);
function addLimit(path, limit = 100) {
  if (/([?&])limit=/.test(path)) return path;
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}limit=${limit}`;
}

function hrefToPath(href) {
  if (!href) return null;
  try {
    const url = new URL(href, BASE_URL);
    return `${url.pathname.replace('/bs/lms/v1', '')}${url.search}`;
  } catch {
    return href.startsWith('/') ? href : null;
  }
}

function nextPathFrom(data) {
  const links = Array.isArray(data?.links) ? data.links : [];
  const next = links.find((item) => item.rel === 'next' || item.rel === 'nextPage');
  return next?.href ? hrefToPath(next.href) : null;
}

async function requestAllItems(path, limit = 100) {
  let nextPath = addLimit(path, limit);
  const items = [];
  let lastData = null;
  const seen = new Set();

  while (nextPath && !seen.has(nextPath)) {
    seen.add(nextPath);
    const data = await apiGet(nextPath);
    lastData = data;
    items.push(...(data?.items ?? []));

    const linkedNext = nextPathFrom(data);
    if (linkedNext) {
      nextPath = linkedNext;
      continue;
    }

    if (data?.hasMore && Number.isFinite(Number(data.offset)) && Number.isFinite(Number(data.limit))) {
      const url = new URL(nextPath, BASE_URL);
      url.searchParams.set('limit', String(Number(data.limit)));
      url.searchParams.set('offset', String(Number(data.offset) + Number(data.limit)));
      nextPath = `${url.pathname.replace('/bs/lms/v1', '')}${url.search}`;
    } else {
      nextPath = null;
    }
  }

  return { ...(lastData || {}), items, count: items.length, hasMore: false };
}


export function withCurrentUser(body = {}) {
  const currentUser = getStoredUserId();
  return currentUser ? { ...body, current_user: currentUser } : body;
}

export const api = {
  auth: {
    loginByEmail: (email, password) => apiPost('/token/email', { email, password, push_token: '' }),
    logoutToken: (currentUser) => apiDelete('/token', { current_user: currentUser }),
  },

  schools: {
    list: () => apiGet('/schools'),
    getUsers: (schoolId) => requestAllItems(`/schools/${schoolId}/users`),
    removeUser: (schoolId, userId, body = withCurrentUser()) => apiDelete(`/schools/${schoolId}/users/${userId}`, body),
    getRequests: (schoolId) => apiGet(`/schools/${schoolId}/requests`),
    createRequest: (schoolId, body) => apiPost(`/schools/${schoolId}/requests`, body),
    approveRequest: (schoolId, requestId, body = withCurrentUser()) => apiPost(`/schools/${schoolId}/requests/${requestId}`, body),
    rejectRequest: (schoolId, requestId, body = withCurrentUser()) => apiDelete(`/schools/${schoolId}/requests/${requestId}`, body),
    delete: (schoolId, body = withCurrentUser()) => apiDelete(`/schools/${schoolId}`, body),
  },

  roles: {
    list: () => apiGet('/roles'),
    create: (body) => apiPost('/roles', body),
    getById: (roleId) => apiGet(`/roles/${roleId}`),
    update: (roleId, body) => apiPut(`/roles/${roleId}`, body),
    delete: (roleId, body = withCurrentUser()) => apiDelete(`/roles/${roleId}`, body),
  },

  users: {
    list: () => requestAllItems('/users'),
    create: (body) => apiPost('/users', body),
    getMe: () => apiGet('/users/me'),
    updateMe: (body) => apiPut('/users/me', body),
    deleteMe: (body = withCurrentUser()) => apiDelete('/users/me', body),
    updateMyPassword: (body) => apiPut('/users/me/password', body),
    uploadMyPicture: (body) => apiPost('/users/me/picture', body),
    getMyExams: () => apiGet('/users/me/exams'),
    createMyExam: (body) => apiPost('/users/me/exams', body),
    getMyExamById: (examId) => apiGet(`/users/me/exams/${examId}`),
    submitMyExam: (examId, body) => apiPost(`/users/me/exams/${examId}`, body),
    updateMyExam: (examId, body) => apiPut(`/users/me/exams/${examId}`, body),
    getMyExamQuestions: (examId) => apiGet(`/users/me/exams/${examId}/questions`),
    updateMyExamQuestions: (examId, body) => apiPut(`/users/me/exams/${examId}/questions`, body),
    getById: (userId) => apiGet(`/users/${userId}`),
    updateById: (userId, body) => apiPut(`/users/${userId}`, body),
    deleteById: (userId, body = withCurrentUser()) => apiDelete(`/users/${userId}`, body),
    getSchools: (userId) => apiGet(`/users/${userId}/schools`),
    getEnrolledCourses: (userId) => apiGet(`/users/${userId}/courses/enrolled`),
    getTeachingCourses: (userId) => apiGet(`/users/${userId}/courses/teaching`),
    getExams: (userId) => apiGet(`/users/${userId}/exams`),
    getExamById: (userId, examId) => apiGet(`/users/${userId}/exams/${examId}`),
  },

  courses: {
    create: (body) => apiPost('/courses', body),
    getById: (courseId) => apiGet(`/courses/${courseId}`),
    cloneById: (courseId, body) => apiPost(`/courses/${courseId}`, body),
    updateById: (courseId, body) => apiPut(`/courses/${courseId}`, body),
    deleteById: (courseId, body = withCurrentUser()) => apiDelete(`/courses/${courseId}`, body),
    getUsers: (courseId) => requestAllItems(`/courses/${courseId}/users`),
    addUser: (courseId, body) => apiPost(`/courses/${courseId}/users`, body),
    getUser: (courseId, userId) => apiGet(`/courses/${courseId}/users/${userId}`),
    updateUser: (courseId, userId, body) => apiPut(`/courses/${courseId}/users/${userId}`, body),
    deleteUser: (courseId, userId, body = withCurrentUser()) => apiDelete(`/courses/${courseId}/users/${userId}`, body),
    getGroups: (courseId) => apiGet(`/courses/${courseId}/groups`),
    createGroup: (courseId, body) => apiPost(`/courses/${courseId}/groups`, body),
    getTeachers: (courseId) => apiGet(`/courses/${courseId}/teachers`),
    addTeacher: (courseId, body) => apiPost(`/courses/${courseId}/teachers`, body),
    removeTeacher: (courseId, teacherId, body = withCurrentUser()) => apiDelete(`/courses/${courseId}/teachers/${teacherId}`, body),
  },
};

export async function login(email, password) {
  const data = await api.auth.loginByEmail(email, password);
  const token = data.token ?? data.access_token ?? data.access ?? null;
  if (!token) throw new Error('Token олдсонгүй');

  localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  if (data.refresh_token) {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refresh_token);
  }

  const me = await api.users.getMe();
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(me));

  let chosenSchool = null;
  try {
    const schoolsData = await api.users.getSchools(me.id);
    const schools = schoolsData?.items ?? [];
    chosenSchool = schools[0] ?? null;
    if (chosenSchool) {
      localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(chosenSchool));
      localStorage.setItem(STORAGE_KEYS.ROLE, roleKeyFromSchool(chosenSchool));
    }
  } catch {
    // ignore school fetch failure on login
  }

  return { me, school: chosenSchool, role: chosenSchool ? roleKeyFromSchool(chosenSchool) : 'system-user' };
}

export async function register(payload) {
  const firstName = (payload.name || '').trim();
  const username = (payload.email || '')
    .trim()
    .toLowerCase()
    .split('@')[0]
    .replace(/[^a-z0-9_.-]/g, '') || `user${Date.now()}`;

  return api.users.create({
    first_name: firstName,
    last_name: '',
    email: (payload.email || '').trim(),
    username,
    phone: (payload.phone || '').trim(),
    password: payload.password || '123456',
  });
}

export async function logout() {
  const currentUser = getStoredUserId();
  try {
    if (currentUser) {
      await api.auth.logoutToken(currentUser);
    }
  } catch {
    // ignore logout API failure
  }
  clearSession();
}
