import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiBookOpen, FiPlus } from "react-icons/fi";
import { getCourseSubmissions } from "../api";
import SubmissionTable from "../components/SubmissionTable";

export default function CourseSubmissions() {
  const { course_id } = useParams();
  const [state, setState] = useState({ loading: true, rows: [], source: "api", error: "" });

  useEffect(() => {
    let alive = true;
    setState((prev) => ({ ...prev, loading: true, error: "" }));
    getCourseSubmissions(course_id)
      .then((result) => alive && setState({ loading: false, rows: result.rows, source: result.source, error: "" }))
      .catch((error) => alive && setState({ loading: false, rows: [], source: "api", error: error.message }));
    return () => { alive = false; };
  }, [course_id]);

  const stats = useMemo(() => {
    const total = state.rows.length;
    const graded = state.rows.filter((row) => row.grade_point !== null && row.grade_point !== undefined && row.grade_point !== "").length;
    return { total, graded, waiting: total - graded };
  }, [state.rows]);

  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <div className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
              <FiBookOpen size={18} />
              Баг 2
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-950">Хичээлийн даалгаврууд</h1>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-500">
              Хичээл #{course_id}-д ирсэн бүх даалгаврыг сэдэв, оюутан, төлөвөөр нь харуулна.
            </p>
          </div>
          <Link
            to={`/team2/courses/${course_id}/lessons/1001/submissions/create`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
          >
            <FiPlus className="h-4 w-4" />
            Туршилтын даалгавар нэмэх
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Нийт" value={stats.total} />
        <Stat label="Шалгасан" value={stats.graded} />
        <Stat label="Хүлээгдэж буй" value={stats.waiting} />
      </div>

      {state.source === "demo" && (
        <div className="rounded-[22px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-bold text-amber-800">
          API эсвэл token олдсонгүй тул туршилтын өгөгдлөөр ажиллаж байна.
        </div>
      )}
      {state.error && <div className="rounded-[22px] bg-red-50 px-5 py-4 text-sm font-bold text-red-700">{state.error}</div>}
      {state.loading ? <div className="rounded-[26px] bg-white p-8 font-bold text-slate-500">Ачааллаж байна...</div> : <SubmissionTable rows={state.rows} courseId={course_id} />}
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="group rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl">
      <p className="text-sm font-black uppercase leading-snug text-slate-500">{label}</p>
      <p className="mt-6 text-5xl font-black leading-none text-slate-950">{value}</p>
    </div>
  );
}
