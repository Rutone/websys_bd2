import { Link } from "react-router-dom";
import { FiClipboard, FiSend, FiUserCheck, FiUsers } from "react-icons/fi";

const roles = [
  {
    title: "Оюутны хэсэг",
    text: "Оюутан даалгавраа текст, YouTube видео, зураг, PPT/PDF болон бусад файл хэлбэрээр илгээж, оноо тавигдаагүй үед засна.",
    to: "/team2/student",
    icon: FiUserCheck,
    action: "Оюутнаар орох",
  },
  {
    title: "Багшийн хэсэг",
    text: "Багш хичээл болон сэдвийн даалгавруудыг жагсааж, оюутны илгээсэн ажлыг шалган оноо, тайлбар өгнө.",
    to: "/team2/teacher",
    icon: FiUsers,
    action: "Багшаар орох",
  },
];

const Home = () => {
  return (
    <section className="mx-auto w-full max-w-[calc(100vw-96px)] space-y-5">
      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] lg:p-10">
        <div className="mb-8 flex w-fit items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-black text-blue-600">
          <FiClipboard size={18} />
          F.ITM301 цахим сургалтын систем
        </div>

        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 lg:text-[34px]">
          Баг 2: Даалгаврын хэсэг
        </h1>

        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500">
          Энэ хэсэгт оюутан даалгавар илгээх, багш даалгавар шалгах хоёр өөр хэрэглэгчийн урсгалыг тусад нь харуулна.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {roles.map((role) => (
          <RoleCard key={role.to} {...role} />
        ))}
      </div>

      <section className="rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)]">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-8 w-1.5 rounded-full bg-blue-600" />
          <h2 className="text-2xl font-black tracking-tight text-slate-950">Багшийн шаардсан үндсэн route-ууд</h2>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <RouteLink to="/team2/courses/101/submissions" label="/courses/:course_id/submissions" />
          <RouteLink to="/team2/courses/101/lessons/1001/submissions" label="/courses/:course_id/lessons/:lesson_id/submissions" />
          <RouteLink to="/team2/courses/101/lessons/1001/submissions/create" label="/courses/:course_id/lessons/:lesson_id/submissions/create" />
          <RouteLink to="/team2/submissions/2001" label="/submissions/:submission_id" />
        </div>
      </section>
    </section>
  );
};

function RoleCard({ title, text, to, icon: Icon, action }) {
  return (
    <Link
      to={to}
      className="group rounded-[26px] border border-blue-100 bg-white p-8 shadow-[0_12px_35px_rgba(37,99,235,0.10)] transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:shadow-xl"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={24} />
      </div>
      <h2 className="text-2xl font-black tracking-tight text-slate-950">{title}</h2>
      <p className="mt-3 min-h-[72px] text-sm font-medium leading-7 text-slate-500">{text}</p>
      <span className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-100">
        <FiSend className="h-4 w-4" />
        {action}
      </span>
    </Link>
  );
}

function RouteLink({ to, label }) {
  return (
    <Link
      to={to}
      className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-100"
    >
      {label}
    </Link>
  );
}

export default Home;
