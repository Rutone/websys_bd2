import { Link } from "react-router-dom";
import { FiBookOpen, FiCalendar } from "react-icons/fi";
import { getAssignments, studentCourses } from "./studentData";

export default function StudentCourses() {
  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] lg:p-10">
        <div className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          <FiBookOpen size={18} />
          Оюутны хичээлүүд
        </div>
        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 lg:text-[34px]">
          Миний хичээлүүд
        </h1>
        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500">
          Хичээл дээр дарахад тухайн хичээлтэй холбоотой даалгаврууд шинээр үүссэн дарааллаар харагдана.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        {studentCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

function CourseCard({ course }) {
  const assignments = getAssignments(course.id);
  const submittedCount = assignments.filter((assignment) => assignment.status === "submitted" || assignment.status === "graded").length;

  return (
    <Link
      to={`/team2/student/courses/${course.id}/assignments`}
      className="block rounded-[26px] border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase text-blue-600">{course.code}</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{course.name}</h2>
          <p className="mt-2 text-sm font-semibold text-slate-500">Багш: {course.teacher}</p>
        </div>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <FiBookOpen size={24} />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Stat label="Нийт даалгавар" value={assignments.length} />
        <Stat label="Илгээсэн даалгавар" value={submittedCount} />
      </div>

      <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-blue-700">
        <FiCalendar className="h-4 w-4" />
        2025 - 2026 оны хавар
      </div>
    </Link>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-blue-50 p-4">
      <p className="text-xs font-black uppercase text-blue-500">{label}</p>
      <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
    </div>
  );
}
