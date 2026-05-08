import { Link } from "react-router-dom";
import { FiEye } from "react-icons/fi";
import StatusBadge from "./StatusBadge";
import { formatDate, getStatus, getUserName } from "../api";

export default function SubmissionTable({ rows, courseId, showLesson = true }) {
  if (!rows.length) {
    return (
      <div className="rounded-[26px] border border-dashed border-blue-200 bg-white p-10 text-center shadow-sm">
        <p className="text-base font-black text-slate-900">Даалгавар олдсонгүй.</p>
        <p className="mt-2 text-sm font-medium text-slate-500">Даалгавар илгээх хуудсаар шинэ илгээлт нэмэх боломжтой.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[26px] border border-blue-100 bg-white shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
      <table className="min-w-full divide-y divide-blue-100">
        <thead className="bg-blue-50">
          <tr>
            <th className="px-5 py-4 text-left text-xs font-black uppercase text-blue-500">Оюутан</th>
            {showLesson && <th className="px-5 py-4 text-left text-xs font-black uppercase text-blue-500">Сэдэв</th>}
            <th className="px-5 py-4 text-left text-xs font-black uppercase text-blue-500">Төлөв</th>
            <th className="px-5 py-4 text-left text-xs font-black uppercase text-blue-500">Оноо</th>
            <th className="px-5 py-4 text-left text-xs font-black uppercase text-blue-500">Огноо</th>
            <th className="px-5 py-4 text-right text-xs font-black uppercase text-blue-500">Үйлдэл</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-50">
          {rows.map((row) => (
            <tr key={row.id} className="transition hover:bg-blue-50/60">
              <td className="px-5 py-4">
                <p className="text-sm font-black text-slate-950">{getUserName(row)}</p>
                <p className="mt-1 text-xs font-semibold text-slate-400">ID: {row.user_id || "-"}</p>
              </td>
              {showLesson && (
                <td className="px-5 py-4 text-sm text-slate-700">
                  <Link
                    to={`/team2/courses/${row.course_id || courseId}/lessons/${row.lesson_id}/submissions`}
                    className="font-black text-blue-700 hover:text-blue-800 hover:underline"
                  >
                    {row.lesson_name || `Сэдэв #${row.lesson_id}`}
                  </Link>
                </td>
              )}
              <td className="px-5 py-4"><StatusBadge status={getStatus(row)} /></td>
              <td className="px-5 py-4 text-sm font-black text-slate-900">
                {row.grade_point ?? "-"}{row.point ? ` / ${row.point}` : ""}
              </td>
              <td className="px-5 py-4 text-sm font-semibold text-slate-500">{formatDate(row.updated_at || row.created_at)}</td>
              <td className="px-5 py-4 text-right">
                <Link
                  to={`/team2/submissions/${row.id}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-2 text-xs font-black text-white shadow-md shadow-blue-100 transition hover:bg-blue-700"
                >
                  <FiEye className="h-4 w-4" />
                  Дэлгэрэнгүй
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
