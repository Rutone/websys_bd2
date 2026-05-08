const BASE_URL = "https://todu.mn/bs/lms/v1";
const LOCAL_KEY = "team2_submissions";

const demoSubmissions = [
  {
    id: 2001,
    course_id: "101",
    lesson_id: "1001",
    lesson_name: "Лаб 1: HTML форм",
    user_id: 31,
    user: { first_name: "Anu", last_name: "Bold" },
    content: JSON.stringify({
      kind: "team2-submission",
      version: 2,
      text: "Формын байрлалыг хийсэн. Код болон тайлбарыг хавсаргав.",
      youtubeUrl: "https://youtu.be/dQw4w9WgXcQ",
      imageFile: {
        name: "assignment-preview.png",
        type: "image/png",
        size: 0,
        dataUrl: "https://placehold.co/900x500?text=Team+2+Assignment",
      },
      attachmentFile: {
        name: "lab1.pptx",
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        size: 245760,
        dataUrl: "https://example.com/team2/lab1.pptx",
      },
    }),
    grade_point: null,
    feedback: "",
    point: 10,
    created_at: "2026-04-20T09:30:00Z",
    updated_at: "2026-04-20T09:30:00Z",
  },
  {
    id: 2002,
    course_id: "101",
    lesson_id: "1001",
    lesson_name: "Лаб 1: HTML форм",
    user_id: 32,
    user: { first_name: "Temuulen", last_name: "Bataa" },
    content: "PPT тайлбар: https://example.com/team2/lab1.pdf",
    grade_point: 8,
    feedback: "Формын шалгалт нэмбэл сайн.",
    point: 10,
    created_at: "2026-04-21T11:00:00Z",
    updated_at: "2026-04-22T08:10:00Z",
  },
  {
    id: 2003,
    course_id: "101",
    lesson_id: "1002",
    lesson_name: "Лаб 2: React төлөв",
    user_id: 33,
    user: { first_name: "Sarnai", last_name: "Ganbaatar" },
    content: "React state ашиглан хийх зүйлсийн апп хийсэн. Код: https://github.com/example/todo",
    grade_point: null,
    feedback: "",
    point: 15,
    created_at: "2026-04-24T13:20:00Z",
    updated_at: "2026-04-24T13:20:00Z",
  },
];

function token() {
  return (
    localStorage.getItem("t4_access_token") ||
    localStorage.getItem("access_token") ||
    ""
  );
}

async function request(method, path, body) {
  const headers = {};
  const accessToken = token();
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 204) return null;

  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!response.ok) {
    throw new Error(data.message || data.error || `HTTP ${response.status}`);
  }

  return data;
}

function items(payload) {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.results)) return payload.results;
  return [];
}

function readLocal() {
  try {
    const stored = JSON.parse(localStorage.getItem(LOCAL_KEY));
    return Array.isArray(stored) ? stored : demoSubmissions;
  } catch {
    return demoSubmissions;
  }
}

function writeLocal(next) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
}

function localCreate(lessonId, body) {
  const rows = readLocal();
  const now = new Date().toISOString();
  const row = {
    id: Date.now(),
    course_id: String(body.course_id || "101"),
    lesson_id: String(lessonId),
    lesson_name: body.lesson_name || `Сэдэв #${lessonId}`,
    user_id: body.user_id || getCurrentUserId(),
    user: body.user || { first_name: "Одоогийн", last_name: "Хэрэглэгч" },
    content: body.content,
    grade_point: null,
    feedback: "",
    point: body.point || 10,
    created_at: now,
    updated_at: now,
  };
  writeLocal([row, ...rows]);
  return row;
}

function localUpdate(submissionId, body) {
  const rows = readLocal();
  const next = rows.map((row) =>
    String(row.id) === String(submissionId)
      ? { ...row, ...body, updated_at: new Date().toISOString() }
      : row
  );
  writeLocal(next);
  return next.find((row) => String(row.id) === String(submissionId));
}

export function getCurrentUserId() {
  for (const key of ["t4_user", "user"]) {
    try {
      const user = JSON.parse(localStorage.getItem(key));
      if (user?.id || user?.user_id) return user.id || user.user_id;
    } catch {
      // Ignore invalid stored user values.
    }
  }
  return 31;
}

export async function getCourseSubmissions(courseId) {
  try {
    const data = await request("GET", `/courses/${courseId}/gradebook/submissions`);
    return { rows: items(data), source: "api" };
  } catch {
    const rows = readLocal().filter((row) => String(row.course_id) === String(courseId));
    return { rows, source: "demo" };
  }
}

export async function getLessonSubmissions(lessonId) {
  try {
    const data = await request("GET", `/lessons/${lessonId}/submissions`);
    return { rows: items(data), source: "api" };
  } catch {
    const rows = readLocal().filter((row) => String(row.lesson_id) === String(lessonId));
    return { rows, source: "demo" };
  }
}

export async function getSubmission(submissionId) {
  try {
    const data = await request("GET", `/submissions/${submissionId}`);
    return data.item || data.data || data;
  } catch {
    return readLocal().find((row) => String(row.id) === String(submissionId));
  }
}

export async function createSubmission(lessonId, body) {
  try {
    return await request("POST", `/lessons/${lessonId}/submissions`, body);
  } catch {
    return localCreate(lessonId, body);
  }
}

export async function updateSubmission(submissionId, body) {
  try {
    return await request("PUT", `/submissions/${submissionId}`, body);
  } catch {
    return localUpdate(submissionId, body);
  }
}

export function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("mn-MN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

export function getUserName(row) {
  const user = row?.user || {};
  return [user.last_name, user.first_name].filter(Boolean).join(" ") || row?.user_name || `Хэрэглэгч #${row?.user_id || "-"}`;
}

export function getStatus(row) {
  if (row?.grade_point !== null && row?.grade_point !== undefined && row?.grade_point !== "") {
    return "graded";
  }
  return "submitted";
}
