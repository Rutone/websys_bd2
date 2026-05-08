import { Link } from "react-router-dom";
import { FiBookOpen, FiClipboard, FiEdit3, FiUsers } from "react-icons/fi";

const teacherActions = [
  {
    title: "Хичээлийн бүх даалгавар",
    text: "Тухайн хичээл дээр ирсэн бүх оюутны даалгаврыг нэг жагсаалтаар харна.",
    to: "/team2/teacher/courses/101/submissions",
    icon: FiBookOpen,
  },
  {
    title: "Сэдвийн даалгаврууд",
    text: "Нэг сэдэв дээр ирсэн даалгавруудыг шалгаж, оноо болон тайлбар оруулна.",
    to: "/team2/teacher/courses/101/lessons/1001/submissions",
    icon: FiClipboard,
  },
  {
    title: "Даалгавар шалгах",
    text: "Оюутны илгээсэн ажлын дэлгэрэнгүйг нээж, шалгах төлөвтэй ажиллана.",
    to: "/team2/teacher/submissions/2001/review",
    icon: FiEdit3,
  },
];

export default function TeacherDashboard() {
  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] lg:p-10">
        <div className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          <FiUsers size={18} />
          Багшийн хэсэг
        </div>
        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 lg:text-[34px]">
          Багш даалгавар шалгах урсгал
        </h1>
        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500">
          Багш хичээл болон сэдвийн даалгавруудыг жагсааж, оюутны ажлыг шалган оноо, тайлбар хадгална.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        {teacherActions.map((action) => (
          <ActionCard key={action.to} {...action} />
        ))}
      </div>
    </section>
  );
}

function ActionCard({ title, text, to, icon: Icon }) {
  return (
    <Link
      to={to}
      className="group rounded-[26px] border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={24} />
      </div>
      <h2 className="text-xl font-black text-slate-950">{title}</h2>
      <p className="mt-3 text-sm font-medium leading-7 text-slate-500">{text}</p>
    </Link>
  );
}
