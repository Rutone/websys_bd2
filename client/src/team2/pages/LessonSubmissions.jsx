import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiClipboard, FiPlus } from "react-icons/fi";
import { getLessonSubmissions, updateSubmission } from "../api";
import SubmissionTable from "../components/SubmissionTable";

export default function LessonSubmissions() {
  const { course_id, lesson_id } = useParams();
  const [rows, setRows] = useState([]);
  const [source, setSource] = useState("api");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const result = await getLessonSubmissions(lesson_id);
    setRows(result.rows);
    setSource(result.source);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [lesson_id]);

  const waiting = useMemo(
    () => rows.filter((row) => row.grade_point === null || row.grade_point === undefined || row.grade_point === "").length,
    [rows]
  );

  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <div className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
              <FiClipboard size={18} />
              Сэдэв #{lesson_id}
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-950">Сэдвийн даалгаврууд</h1>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-500">
              Багш энэ хуудсаар даалгаврыг шалгаж оноо, тайлбар оруулна.
            </p>
          </div>
          <Link
            to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/create`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
          >
            <FiPlus className="h-4 w-4" />
            Даалгавар илгээх
          </Link>
        </div>
      </div>

      {source === "demo" && (
        <div className="rounded-[22px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-bold text-amber-800">
          API эсвэл token олдсонгүй тул туршилтын өгөгдлөөр ажиллаж байна.
        </div>
      )}

      <div className="rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm">
        <p className="text-sm font-black text-slate-900">Шалгах хүлээгдэж буй: {waiting}</p>
      </div>

      {loading ? (
        <div className="rounded-[26px] bg-white p-8 font-bold text-slate-500">Ачааллаж байна...</div>
      ) : (
        <>
          <SubmissionTable rows={rows} courseId={course_id} showLesson={false} />
          <div className="grid gap-4 lg:grid-cols-2">
            {rows.map((row) => (
              <GradeBox key={row.id} row={row} onSaved={load} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function GradeBox({ row, onSaved }) {
  const [grade, setGrade] = useState(row.grade_point ?? "");
  const [feedback, setFeedback] = useState(row.feedback || row.comment || "");
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    await updateSubmission(row.id, { grade_point: grade === "" ? null : Number(grade), feedback });
    await onSaved();
    setBusy(false);
  }

  return (
    <div className="rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black text-slate-950">Даалгавар #{row.id}</p>
          <p className="mt-1 text-xs font-semibold text-slate-400">Оюутны ID: {row.user_id || "-"}</p>
        </div>
        <Link to={`/team2/submissions/${row.id}`} className="text-sm font-black text-blue-700 hover:underline">
          Харах
        </Link>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[120px_1fr]">
        <input
          type="number"
          min="0"
          value={grade}
          onChange={(event) => setGrade(event.target.value)}
          placeholder="Оноо"
          className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-blue-500"
        />
        <input
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Тайлбар"
          className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-blue-500"
        />
      </div>
      <button
        type="button"
        onClick={save}
        disabled={busy}
        className="mt-4 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? "Хадгалж байна..." : "Оноо хадгалах"}
      </button>
    </div>
  );
}
