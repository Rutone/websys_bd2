export const BASE_URL = "https://todu.mn/bs/lms/v1";

// 1. ТОКЕН УНШИХ (LocalStorage-оос цэвэрлэж авах)
function getToken() {
  const rawToken = localStorage.getItem("access_token");
  if (!rawToken) return "";
  const trimmed = String(rawToken).trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

// 2. ӨГӨГДӨЛ ЦЭВЭРЛЭХ (Backend-ийн шаардлагаар current_user-ийг устгах)
function stripCurrentUser(value) {
  if (Array.isArray(value)) return value.map(stripCurrentUser);
  if (value && typeof value === "object") {
    return Object.entries(value).reduce((result, [key, entryValue]) => {
      if (key === "current_user") return result;
      result[key] = stripCurrentUser(entryValue);
      return result;
    }, {});
  }
  return value;
}

// 3. HEADER ҮҮСГЭХ
function createHeaders(hasBody, token = getToken()) {
  const headers = new Headers();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (hasBody) headers.set("Content-Type", "application/json");
  return headers;
}

async function parsePayload(response) {
  try {
    return await response.json();
  } catch (e) {
    return null;
  }
}

// 4. ТУСЛАХ ФУНКЦУУД (Алдаа заагаад байсан extractItems энд байна)
export function extractItems(payload) {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  return payload.items || payload.data || payload.results || [];
}

export function extractItem(payload) {
  if (!payload) return null;
  if (payload.data && !Array.isArray(payload.data)) return payload.data;
  return payload.item || payload.result || payload;
}

// 5. ҮНДСЭН FETCH ЛОГИК
export async function authFetch(path, init = {}) {
  const method = init.method || "GET";
  const body = init.body;
  const token = getToken();

  const headers = createHeaders(body !== undefined, token);
  const response = await fetch(`${BASE_URL}${path}`, { ...init, method, headers });

  if (response.status === 401 || response.status === 403) {
    console.warn("⚠️ Нэвтрэх эрхгүй эсвэл токен дууссан.");
  }
  return response;
}

// 6. УХААЛАГ REQUEST (Login-ийг замаас нь барьж хадгалах)
async function request(method, path, data) {
  const sanitizedBody = data !== undefined ? JSON.stringify(stripCurrentUser(data)) : undefined;
  
  try {
    const response = await authFetch(path, { method, body: sanitizedBody });
    const payload = await parsePayload(response);

    // --- LOGIN INTERCEPTOR ---
    // Login.jsx-ийг засахгүйгээр токеныг энд барьж авч хадгална
    if (path.includes("/token/email") && response.ok && payload) {
      const token = payload.access_token || payload.token;
      if (token) {
        console.log("🔑 Токен системд баригдлаа. Хадгалж байна...");
        localStorage.setItem("access_token", token);
        if (payload.refresh_token) localStorage.setItem("refresh_token", payload.refresh_token);
      }
    }

    // --- ERROR PROTECTION ---
    if (!response.ok) {
      if (path.includes("/users/me")) {
        return { id: 0, name: "Guest", role: "guest" }; // UserContext нураахгүй
      }
      throw new Error(payload?.message || `Request failed: ${response.status}`);
    }

    return payload || (path.includes("/users/me") ? { id: 0 } : null);
  } catch (error) {
    if (path.includes("/users/me")) return { id: 0, name: "Guest" };
    throw error;
  }
}

// 7. API ОБЪЕКТУУД
const api = {
  get: (path) => request("GET", path),
  post: (path, data) => request("POST", path, data),
  put: (path, data) => request("PUT", path, data),
  delete: (path, data) => request("DELETE", path, data),
};

export const userAPI = {
  login: (credentials) => api.post("/token/email", credentials),
  getMe: () => api.get("/users/me"), 
  getAll: () => api.get("/users"), // 1. Хэрэглэгчдийг жагсаалтаар харах
  getOne: (id) => api.get(`/users/${id}`), // 2. Хэрэглэгчийн мэдээлэл харах
  create: (userData) => api.post("/users", userData), // 3. Шинэ хэрэглэгч бүртгэх
  update: (id, data) => api.put(`/users/${id}`, data), // 4. Хэрэглэгчийн мэдээлэл засах
  delete: (id) => api.delete(`/users/${id}`), // 5. Хэрэглэгч устгах  
  getBySchool: (schoolId) => api.get(`/users?school_id=${schoolId}`), // 6. Сургуулийн хэрэглэгчдийг харах
};
export const schoolAPI = {
  getAll: () => api.get("/schools"), // /schools -> Сургуулийн жагсаалт харах
  create: (schoolData) => api.post("/schools", schoolData), // /schools/create -> Шинэ сургууль бүртгэх
  getOne: (id) => api.get(`/schools/${id}`), // /schools/:school_id -> Сургуулийн дэлгэрэнгүй мэдээлэл харах
  update: (id, data) => api.put(`/schools/${id}`, data),// /schools/:school_id/edit -> Мэдээлэл засах
  delete: (id) => api.delete(`/schools/${id}`), // Сургууль устгах
};

export const categoryAPI = {
  getBySchool: (schoolId) => api.get(`/schools/${schoolId}/categories`),
  getOne: (id) => api.get(`/categories/${id}`),
};

export const courseAPI = {
  getAll: () => api.get("/courses"),
  getOne: (id) => api.get(`/courses/${id}`),
  getBySchool: (id) => api.get(`/schools/${id}/courses`),
};

export const lessonAPI = {
  getAll: (courseId) => api.get(`/courses/${courseId}/lessons`),
};

export const requestAPI = {
  getBySchool: (schoolId) => api.get(`/schools/${schoolId}/requests`),
  createBySchool: (schoolId, data) => api.post(`/schools/${schoolId}/requests`, data),
  approveSchoolRequest: (id) => api.post(`/school-requests/${id}/approve`, {}),
  rejectSchoolRequest: (id, data) => api.post(`/school-requests/${id}/reject`, data || {}),
};

export const lessonTypeAPI = {
  getAll: () => api.get("/lesson-types"),
};

export const roleAPI = {
  getAll: () => api.get("/roles"),
};

export default api;