import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiEdit3, FiFileText } from "react-icons/fi";
import { formatDate, getStatus, getSubmission, getUserName } from "../api";
import ContentPreview from "../components/ContentPreview";
import StatusBadge from "../components/StatusBadge";

export default function SubmissionDetail() {
  const { submission_id } = useParams();
  const [row, setRow] = useState(null);

  useEffect(() => {
    getSubmission(submission_id).then(setRow);
  }, [submission_id]);

  if (!row) {
    return <div className="rounded-[26px] bg-white p-8 font-bold text-slate-500">Ачааллаж байна...</div>;
  }

  const canEdit = row.grade_point === null || row.grade_point === undefined || row.grade_point === "";
  const courseId = row.course_id || "101";
  const lessonId = row.lesson_id || "1001";

  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <div className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div>
            <div className="mb-5 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
              <FiFileText size={18} />
              Даалгавар #{row.id}
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-950">{getUserName(row)}</h1>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-500">
              {row.lesson_name || `Сэдэв #${lessonId}`} / шинэчилсэн огноо {formatDate(row.updated_at || row.created_at)}
            </p>
          </div>
          <StatusBadge status={getStatus(row)} />
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <Info label="Хичээл" value={`#${courseId}`} />
          <Info label="Сэдэв" value={`#${lessonId}`} />
          <Info label="Оноо" value={`${row.grade_point ?? "-"}${row.point ? ` / ${row.point}` : ""}`} />
        </div>

        {row.feedback && (
          <div className="mt-6 rounded-[22px] border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-xs font-black uppercase text-emerald-700">Багшийн тайлбар</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-emerald-900">{row.feedback}</p>
          </div>
        )}
      </div>

      <div className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-8 w-1.5 rounded-full bg-blue-600" />
          <h2 className="text-2xl font-black tracking-tight text-slate-950">Агуулга</h2>
        </div>
        <ContentPreview content={row.content} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to={`/team2/courses/${courseId}/lessons/${lessonId}/submissions`}
          className="inline-flex items-center justify-center rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-50"
        >
          Жагсаалт руу буцах
        </Link>
        {canEdit && (
          <Link
            to={`/team2/courses/${courseId}/lessons/${lessonId}/submissions/${row.id}/edit`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
          >
            <FiEdit3 className="h-4 w-4" />
            Засах
          </Link>
        )}
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-[22px] bg-blue-50 p-4">
      <p className="text-xs font-black uppercase text-blue-500">{label}</p>
      <p className="mt-2 text-sm font-black text-slate-950">{value}</p>
    </div>
  );
}
