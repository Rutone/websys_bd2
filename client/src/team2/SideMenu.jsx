import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FiBookOpen, FiClipboard, FiEdit3, FiHome, FiSend, FiShield, FiUserCheck, FiUsers } from "react-icons/fi";
import { getNearestDueAssignment } from "./pages/student/studentData";

const homeLinks = [
  { to: "/team2/", label: "Хяналтын самбар", icon: FiShield, end: true },
  { to: "/team2/student", label: "Оюутны хэсэг", icon: FiUserCheck, end: true },
  { to: "/team2/teacher", label: "Багшийн хэсэг", icon: FiUsers, end: true },
];

function getStudentLinks() {
  const nearest = getNearestDueAssignment();
  const submitTo = nearest
    ? `/team2/student/courses/${nearest.courseId}/lessons/${nearest.id}/submissions/create`
    : "/team2/student/courses";

  return [
    { to: "/team2/student", label: "Нүүр", icon: FiHome, end: true },
    { to: "/team2/student/courses", label: "Хичээлүүд", icon: FiBookOpen, end: true },
    { to: submitTo, label: "Даалгавар илгээх", icon: FiSend, end: true },
  ];
}

const teacherLinks = [
  { to: "/team2/teacher/courses/101/submissions", label: "Хичээлийн даалгаврууд", icon: FiBookOpen, end: true },
  { to: "/team2/teacher/courses/101/lessons/1001/submissions", label: "Сэдвийн даалгаврууд", icon: FiClipboard, end: true },
  { to: "/team2/teacher/submissions/2001/review", label: "Даалгавар шалгах", icon: FiEdit3, end: true },
];

function getMode(pathname) {
  if (pathname.startsWith("/team2/teacher")) return "teacher";
  if (pathname.startsWith("/team2/student")) return "student";
  return "home";
}

const SideMenu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const mode = getMode(location.pathname);
  const links = mode === "teacher" ? teacherLinks : mode === "student" ? getStudentLinks() : homeLinks;
  const title = mode === "teacher" ? "Багшийн хэсэг" : mode === "student" ? "Оюутны хэсэг" : "Даалгаврын хэсэг";
  const TitleIcon = mode === "teacher" ? FiUsers : mode === "student" ? FiUserCheck : FiClipboard;

  return (
    <aside className="mb-4 w-full shrink-0 md:mb-0 md:w-64">
      <div className="flex h-full min-h-[420px] flex-col rounded-[28px] border border-blue-100 bg-white/90 text-slate-700 shadow-lg backdrop-blur">
        <div className="px-6 py-7">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <TitleIcon className="h-6 w-6" />
          </div>
          <p className="text-xs font-black uppercase text-blue-500">Баг 2</p>
          <h2 className="mt-1 text-2xl font-black text-slate-950">{title}</h2>
        </div>

        <nav className="flex-1 space-y-2 px-4 pb-5">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all",
                    isActive
                      ? "bg-blue-50 text-blue-700 shadow-sm"
                      : "text-slate-500 hover:bg-blue-50 hover:text-blue-700",
                  ].join(" ")
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-blue-50 p-4">
          <p className="mb-3 text-xs font-black uppercase text-slate-400">Харагдац солих</p>
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-blue-50 p-2">
            <button
              type="button"
              onClick={() => navigate("/team2/student")}
              className={[
                "rounded-xl px-3 py-2 text-xs font-black transition",
                mode === "student" ? "bg-blue-600 text-white shadow-sm" : "text-blue-700 hover:bg-white",
              ].join(" ")}
            >
              Оюутан
            </button>
            <button
              type="button"
              onClick={() => navigate("/team2/teacher")}
              className={[
                "rounded-xl px-3 py-2 text-xs font-black transition",
                mode === "teacher" ? "bg-blue-600 text-white shadow-sm" : "text-blue-700 hover:bg-white",
              ].join(" ")}
            >
              Багш
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideMenu;
