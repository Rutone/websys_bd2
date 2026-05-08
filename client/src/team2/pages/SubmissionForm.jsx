import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiEdit3,
  FiFileText,
  FiImage,
  FiPaperclip,
  FiSend,
  FiUploadCloud,
  FiVideo,
  FiX,
} from "react-icons/fi";
import { createSubmission, getCurrentUserId, getSubmission, updateSubmission } from "../api";
import { getAssignment, getCourse } from "./student/studentData";

const emptyForm = {
  text: "",
  youtubeUrl: "",
  imageFile: null,
  attachmentFile: null,
};

function parseSubmissionContent(content) {
  try {
    const parsed = JSON.parse(content);
    if (parsed && parsed.kind === "team2-submission") {
      return {
        text: parsed.text || "",
        youtubeUrl: parsed.youtubeUrl || "",
        imageFile: parsed.imageFile || parsed.image || null,
        attachmentFile: parsed.attachmentFile || parsed.file || null,
      };
    }
  } catch {
    // Legacy content is plain text.
  }
  return { ...emptyForm, text: content || "" };
}

function submissionSummaryToForm(submission) {
  if (!submission) return emptyForm;

  return {
    text: submission.text || "",
    youtubeUrl: submission.youtubeUrl || "",
    imageFile: submission.imageName
      ? {
          name: submission.imageName,
          type: "image/*",
          size: 0,
          dataUrl: "",
        }
      : null,
    attachmentFile: submission.fileName
      ? {
          name: submission.fileName,
          type: "application/octet-stream",
          size: 0,
          dataUrl: "",
        }
      : null,
  };
}

function buildSubmissionContent(form) {
  return JSON.stringify({
    kind: "team2-submission",
    version: 2,
    text: form.text.trim(),
    youtubeUrl: form.youtubeUrl.trim(),
    imageFile: form.imageFile,
    attachmentFile: form.attachmentFile,
  });
}

function hasSubmissionContent(form) {
  return [form.text, form.youtubeUrl].some((value) => value.trim()) || form.imageFile || form.attachmentFile;
}

function isYoutubeUrl(value) {
  if (!value.trim()) return true;
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(value.trim());
}

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("mn-MN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getRemainingTime(value) {
  const diff = new Date(value).getTime() - Date.now();
  if (diff <= 0) return "Дууссан";

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes - days * 60 * 24) / 60);
  const minutes = totalMinutes % 60;

  return `${days} өдөр ${hours} цаг ${minutes} мин`;
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        dataUrl: reader.result,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function SubmissionForm() {
  const { course_id, lesson_id, submission_id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const editing = Boolean(submission_id);
  const imageInputRef = useRef(null);
  const attachmentInputRef = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [submission, setSubmission] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const course = getCourse(course_id);
  const assignment = getAssignment(course_id, lesson_id);

  useEffect(() => {
    if (!editing) return;
    getSubmission(submission_id).then((row) => {
      setSubmission(row);
      setForm(parseSubmissionContent(row?.content || ""));
    });
  }, [editing, submission_id]);

  const content = useMemo(() => buildSubmissionContent(form), [form]);
  const locked = editing && submission && submission.grade_point !== null && submission.grade_point !== undefined && submission.grade_point !== "";
  const isSubmitted = assignment?.status === "submitted";
  const isGraded = assignment?.status === "graded";

  useEffect(() => {
    if (editing) return;
    if (isSubmitted && assignment?.submission) {
      setForm(submissionSummaryToForm(assignment.submission));
    } else {
      setForm(emptyForm);
    }
  }, [editing, isSubmitted, assignment?.id]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleFileSelect(field, file) {
    if (!file) return;
    setError("");

    if (file.size > 8 * 1024 * 1024) {
      setError("8MB-аас их хэмжээтэй файл сонгох боломжгүй. Жижиг файл сонгоно уу.");
      return;
    }

    const fileData = await readFile(file);
    updateField(field, fileData);
  }

  async function submit(event) {
    event.preventDefault();
    if (!hasSubmissionContent(form)) {
      setError("Текст, YouTube видео, зураг эсвэл файл аль нэгийг оруулна уу.");
      return;
    }
    if (!isYoutubeUrl(form.youtubeUrl)) {
      setError("Видео холбоос хэсэгт зөвхөн YouTube link оруулна уу.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      if (editing) {
        await updateSubmission(submission_id, { content, lesson_id, course_id, user_id: getCurrentUserId() });
      } else {
        await createSubmission(lesson_id, { content, lesson_id, course_id, user_id: getCurrentUserId() });
      }

      const target = location.pathname.startsWith("/team2/student")
        ? `/team2/student/courses/${course_id}/assignments`
        : `/team2/courses/${course_id}/lessons/${lesson_id}/submissions`;
      navigate(target);
    } catch (err) {
      setError(err.message || "Хадгалахад алдаа гарлаа.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto grid w-full max-w-[calc(100vw-96px)] gap-5 xl:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)]">
      <div className="xl:col-span-2">
        <Link
          to={`/team2/student/courses/${course_id}/assignments`}
          className="inline-flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-blue-700 shadow-sm transition hover:bg-blue-50"
        >
          <FiArrowLeft className="h-4 w-4" />
          Даалгаврууд руу буцах
        </Link>
      </div>

      {!isGraded && (
      <form onSubmit={submit} className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="mb-6 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          {editing || isSubmitted ? <FiEdit3 size={18} /> : <FiSend size={18} />}
          Даалгавар илгээх
        </div>

        <h1 className="text-3xl font-black tracking-tight text-slate-950">
          {editing || isSubmitted ? "Илгээсэн ажлаа засах" : "Хариу илгээх"}
        </h1>
        <p className="mt-3 text-sm font-medium leading-7 text-slate-500">
          YouTube link оруулах эсвэл компьютерээсээ зураг, PPT/PDF болон бусад файл сонгож илгээнэ.
        </p>

        {locked && (
          <div className="mt-5 rounded-[22px] border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
            Энэ даалгаварт оноо тавигдсан тул оюутан засах боломжгүй.
          </div>
        )}
        {error && <div className="mt-5 rounded-[22px] bg-red-50 p-4 text-sm font-bold text-red-700">{error}</div>}

        <div className="mt-7 grid gap-5">
          <FieldHeader icon={FiFileText} title="Текст хариулт" />
          <textarea
            value={form.text}
            onChange={(event) => updateField("text", event.target.value)}
            disabled={locked}
            rows={6}
            className="w-full rounded-[22px] border border-blue-100 bg-white p-4 text-sm font-medium leading-7 outline-none transition focus:border-blue-500 disabled:bg-slate-100"
            placeholder="Даалгаврын хариу, хийсэн зүйлс, тайлбар зэргийг бичнэ үү."
          />

          <FieldHeader icon={FiVideo} title="YouTube видео embed" />
          <input
            value={form.youtubeUrl}
            onChange={(event) => updateField("youtubeUrl", event.target.value)}
            disabled={locked}
            className="w-full rounded-[22px] border border-blue-100 bg-white px-4 py-3 text-sm font-bold outline-none transition focus:border-blue-500 disabled:bg-slate-100"
            placeholder="Зөвхөн YouTube link: https://www.youtube.com/watch?v=..."
          />

          <FieldHeader icon={FiImage} title="Зураг файл" />
          <FilePicker
            inputRef={imageInputRef}
            accept="image/*"
            disabled={locked}
            file={form.imageFile}
            buttonLabel="Зураг сонгох"
            onPick={(file) => handleFileSelect("imageFile", file)}
            onClear={() => updateField("imageFile", null)}
          />

          <FieldHeader icon={FiPaperclip} title="PPT/PDF/бусад файл" />
          <FilePicker
            inputRef={attachmentInputRef}
            accept=".ppt,.pptx,.pdf,.doc,.docx,.xls,.xlsx,.zip,.rar,.txt"
            disabled={locked}
            file={form.attachmentFile}
            buttonLabel="Файл сонгох"
            onPick={(file) => handleFileSelect("attachmentFile", file)}
            onClear={() => updateField("attachmentFile", null)}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={busy || locked}
            className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? "Хадгалж байна..." : editing || isSubmitted ? "Шинэчлэх" : "Илгээх"}
          </button>
          <Link
            to={`/team2/student/courses/${course_id}/assignments`}
            className="inline-flex items-center justify-center rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-50"
          >
            Буцах
          </Link>
        </div>
      </form>
      )}

      <AssignmentDetail
        course={course}
        assignment={assignment}
        lessonId={lesson_id}
        className={isGraded ? "xl:col-span-2" : ""}
      />
    </section>
  );
}

function AssignmentDetail({ course, assignment, lessonId, className = "" }) {
  return (
    <aside className={`rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] ${className}`}>
      <div className="mb-6 flex items-center gap-3">
        <span className="h-8 w-1.5 rounded-full bg-blue-600" />
        <h2 className="text-2xl font-black tracking-tight text-slate-950">Даалгаврын дэлгэрэнгүй</h2>
      </div>

      <div className="mb-6 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
        <FiFileText size={18} />
        {course?.code || "Хичээл"} / Даалгавар #{lessonId}
      </div>

      <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-950">
        {assignment?.title || "Даалгаврын нэр"}
      </h1>
      <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
        {assignment?.description || "Энэ хэсэгт тухайн даалгаврын дэлгэрэнгүй тайлбар харагдана."}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Info icon={FiCalendar} label="Үүссэн" value={formatDate(assignment?.createdAt)} />
        <Info icon={FiClock} label="Дуусах" value={formatDate(assignment?.dueAt)} />
        <Info icon={FiAlertCircle} label="Үлдсэн" value={assignment?.dueAt ? getRemainingTime(assignment.dueAt) : "-"} />
      </div>

      <SubmittedMaterial submission={assignment?.submission} />
      <TeacherEvaluation grade={assignment?.grade} />

      <div className="mt-8 rounded-[22px] bg-blue-50 p-5">
        <h3 className="text-sm font-black uppercase text-blue-600">Хийх зүйл</h3>
        <ul className="mt-4 space-y-3 text-sm font-semibold leading-7 text-slate-600">
          <li>1. Даалгаврын шаардлагыг уншиж ойлгоно.</li>
          <li>2. Хариугаа текстээр тайлбарлаж бичнэ.</li>
          <li>3. Шаардлагатай бол YouTube видео, зураг, PPT/PDF файл хавсаргана.</li>
          <li>4. Илгээх товч дарж багшид илгээнэ.</li>
        </ul>
      </div>
    </aside>
  );
}

function TeacherEvaluation({ grade }) {
  if (!grade) return null;

  return (
    <div className="mt-8 rounded-[22px] border border-emerald-100 bg-emerald-50 p-5">
      <h3 className="text-sm font-black uppercase text-emerald-700">Багшийн үнэлгээ</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-[160px_1fr]">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs font-black uppercase text-emerald-600">Оноо</p>
          <p className="mt-2 text-3xl font-black text-slate-950">{grade.point}/{grade.total}</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs font-black uppercase text-emerald-600">Багшийн comment</p>
          <p className="mt-2 text-sm font-semibold leading-7 text-slate-700">
            {grade.comment?.trim() || "Багш comment үлдээгээгүй."}
          </p>
        </div>
      </div>
    </div>
  );
}

function SubmittedMaterial({ submission }) {
  if (!submission) return null;

  return (
    <div className="mt-8 rounded-[22px] border border-blue-100 bg-blue-50 p-5">
      <h3 className="text-sm font-black uppercase text-blue-600">Илгээсэн материал</h3>

      {submission.text && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white p-4 text-sm font-semibold leading-7 text-slate-700">
          <FiFileText className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
          <span>{submission.text}</span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        {submission.youtubeUrl && <MaterialPill icon={FiVideo} label="YouTube видео" />}
        {submission.imageName && <MaterialPill icon={FiImage} label={submission.imageName} />}
        {submission.fileName && <MaterialPill icon={FiPaperclip} label={submission.fileName} />}
      </div>
    </div>
  );
}

function MaterialPill({ icon: Icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black text-blue-700">
      <Icon className="h-4 w-4" />
      {label}
    </span>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-blue-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase text-blue-500">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <p className="text-sm font-black text-slate-950">{value}</p>
    </div>
  );
}

function FieldHeader({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-2 text-sm font-black text-slate-800">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon className="h-4 w-4" />
      </span>
      {title}
    </div>
  );
}

function FilePicker({ inputRef, accept, disabled, file, buttonLabel, onPick, onClear }) {
  return (
    <div className="rounded-[22px] border border-blue-100 bg-blue-50 p-4">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={disabled}
        className="hidden"
        onChange={(event) => onPick(event.target.files?.[0])}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
        >
          <FiUploadCloud className="h-4 w-4" />
          {buttonLabel}
        </button>

        {file ? (
          <button
            type="button"
            disabled={disabled}
            onClick={onClear}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-black text-red-600 transition hover:bg-red-50 disabled:opacity-60"
          >
            <FiX className="h-4 w-4" />
            Устгах
          </button>
        ) : null}
      </div>

      <div className="mt-3 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-600">
        {file ? `${file.name} (${formatBytes(file.size)})` : "Файл сонгоогүй байна."}
      </div>
    </div>
  );
}
