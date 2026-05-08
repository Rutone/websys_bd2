import { Link } from "react-router-dom";
import { FiBookOpen, FiCheckCircle, FiFileText, FiImage, FiPaperclip, FiSend, FiVideo } from "react-icons/fi";
import { courseAssignments } from "./studentData";

const formats = [
  { title: "Текст", text: "Даалгаврын тайлбар болон хийсэн ажлаа бичнэ.", icon: FiFileText },
  { title: "YouTube видео", text: "Зөвхөн YouTube link оруулж embed хэлбэрээр харуулна.", icon: FiVideo },
  { title: "Зураг файл", text: "Компьютерээсээ зураг сонгож хавсаргана.", icon: FiImage },
  { title: "PPT/PDF файл", text: "Файл сонгох товчоор материал хавсаргана.", icon: FiPaperclip },
];

function getStats() {
  const assignments = Object.values(courseAssignments).flat();
  const submitted = assignments.filter((assignment) =>
    ["submitted", "graded"].includes(assignment.status)
  ).length;

  return {
    total: assignments.length,
    submitted,
  };
}

export default function StudentDashboard() {
  const stats = getStats();

  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] lg:p-10">
        <div className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          <FiSend size={18} />
          Оюутны нүүр
        </div>
        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 lg:text-[34px]">
          Даалгаврын мэдээлэл
        </h1>
        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500">
          Оюутан өөрийн хичээлүүдийн нийт даалгавар болон илгээсэн даалгаврын тоог нэг дор харна.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <StatCard title="Нийт даалгавар" value={stats.total} icon={FiBookOpen} />
          <StatCard title="Илгээсэн даалгавар" value={stats.submitted} icon={FiCheckCircle} />
        </div>

        <Link
          to="/team2/student/courses"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
        >
          <FiBookOpen className="h-4 w-4" />
          Хичээлүүд харах
        </Link>
      </section>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {formats.map((item) => (
          <FormatCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Icon size={24} />
      </div>
      <p className="text-sm font-black uppercase leading-snug text-slate-500">{title}</p>
      <h3 className="mt-5 text-5xl font-black leading-none text-slate-950">{value}</h3>
    </div>
  );
}

function FormatCard({ title, text, icon: Icon }) {
  return (
    <div className="rounded-[24px] border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Icon size={24} />
      </div>
      <h2 className="text-xl font-black text-slate-950">{title}</h2>
      <p className="mt-3 text-sm font-medium leading-7 text-slate-500">{text}</p>
    </div>
  );
}
