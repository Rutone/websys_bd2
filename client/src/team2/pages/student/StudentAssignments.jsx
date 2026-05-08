import { Link, useParams } from "react-router-dom";
import { FiAlertCircle, FiArrowLeft, FiBookOpen, FiCheckCircle, FiCircle, FiClock, FiFileText } from "react-icons/fi";
import { getAssignments, getCourse } from "./studentData";

const statusMap = {
  empty: {
    label: "Хоосон",
    className: "bg-slate-50 text-slate-600",
    icon: FiCircle,
  },
  submitted: {
    label: "Илгээсэн",
    className: "bg-blue-50 text-blue-700",
    icon: FiClock,
  },
  graded: {
    label: "Шалгагдсан",
    className: "bg-emerald-50 text-emerald-700",
    icon: FiCheckCircle,
  },
  late: {
    label: "Хоцорсон",
    className: "bg-red-50 text-red-700",
    icon: FiAlertCircle,
  },
};

function formatDate(value) {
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

export default function StudentAssignments() {
  const { course_id } = useParams();
  const course = getCourse(course_id);
  const assignments = getAssignments(course_id);

  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <Link
        to="/team2/student/courses"
        className="inline-flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-5 py-3 text-sm font-black text-blue-700 shadow-sm transition hover:bg-blue-50"
      >
        <FiArrowLeft className="h-4 w-4" />
        Хичээлүүд рүү буцах
      </Link>

      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] lg:p-10">
        <div className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          <FiBookOpen size={18} />
          {course?.code || "Хичээл"}
        </div>
        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 lg:text-[34px]">
          {course?.name || "Хичээлийн даалгаврууд"}
        </h1>
        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500">
          Нийт {assignments.length} даалгавар. Сүүлд үүссэн даалгавар жагсаалтын дээр харагдана.
        </p>
      </section>

      <div className="space-y-3">
        {assignments.map((assignment, index) => (
          <AssignmentRow
            key={assignment.id}
            number={assignments.length - index}
            assignment={assignment}
            courseId={course_id}
          />
        ))}
      </div>
    </section>
  );
}

function AssignmentRow({ assignment, courseId, number }) {
  const status = statusMap[assignment.status] || statusMap.empty;
  const StatusIcon = status.icon;
  const gradeText = assignment.grade
    ? `${assignment.grade.point}/${assignment.grade.total}`
    : status.label;

  return (
    <Link
      to={`/team2/student/courses/${courseId}/lessons/${assignment.id}/submissions/create`}
      className="flex flex-col gap-4 rounded-[24px] border border-blue-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl md:flex-row md:items-center"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <FiFileText size={24} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-black uppercase text-blue-500">Даалгавар #{number} / Үүссэн: {formatDate(assignment.createdAt)}</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950">{assignment.title}</h2>
        <p className="mt-1 text-sm font-medium text-slate-500">{assignment.description}</p>
      </div>

      <div className="grid shrink-0 gap-3 sm:grid-cols-3 md:w-[460px]">
        <div className="rounded-2xl bg-blue-50 px-4 py-3">
          <p className="text-xs font-black uppercase text-blue-500">Дуусах</p>
          <p className="mt-1 text-sm font-black text-slate-950">{formatDate(assignment.dueAt)}</p>
        </div>
        <div className="rounded-2xl bg-blue-50 px-4 py-3">
          <p className="text-xs font-black uppercase text-blue-500">Үлдсэн</p>
          <p className="mt-1 text-sm font-black text-slate-950">{getRemainingTime(assignment.dueAt)}</p>
        </div>
        <div className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-black ${status.className}`}>
          <StatusIcon className="h-4 w-4" />
          {assignment.status === "graded" ? gradeText : status.label}
        </div>
      </div>
    </Link>
  );
}
