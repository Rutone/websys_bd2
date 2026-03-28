import React from 'react';
import { 
  Bell, 
  ChevronDown, 
  Pencil, 
  GraduationCap, 
  LayoutGrid, 
  Library, 
  UserCircle,
  ClipboardList
} from 'lucide-react';

const CourseDashboard = () => {
  return (
    <div className="flex min-h-screen bg-[#f3f4f6] font-sans text-slate-900">
      
      {/* --- Sidebar --- */}
      <aside className="w-64 bg-[#1e235a] text-white flex flex-col shrink-0">
        <div className="p-6 flex flex-col items-center border-b border-blue-900/30">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-3 p-1">
            <img src="/must-logo.png" alt="MUST" className="w-full object-contain" />
          </div>
          <span className="text-[10px] text-center font-bold leading-tight uppercase tracking-widest opacity-90">
            Шинжлэх Ухаан <br/> Технологийн Их Сургууль
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <button className="w-full flex items-center justify-between bg-[#3b448e] px-4 py-3 rounded-md text-sm">
            <div className="flex items-center gap-3">
              <GraduationCap size={18} />
              <span>Хичээл</span>
            </div>
            <ChevronDown size={16} />
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-blue-900/20 rounded-md transition-colors">
            <LayoutGrid size={18} />
            <span>Ангилал</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-blue-900/20 rounded-md transition-colors">
            <Library size={18} />
            <span>Сургууль</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-blue-900/20 rounded-md transition-colors">
            <UserCircle size={18} />
            <span>Профайл</span>
          </button>
        </nav>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* Header Section */}
        <header className="flex justify-end items-center mb-8 gap-6">
          <button className="text-slate-500 hover:text-blue-600 transition-colors">
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-sm text-slate-700">Золбоо Төмөрболд</span>
            <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white shadow-sm overflow-hidden">
                <img src="/avatar.jpg" alt="User" />
            </div>
          </div>
        </header>

        {/* Title & Edit Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#1e235a]">Хичээлийн мэдээлэл</h1>
          <button className="flex items-center gap-2 bg-slate-200/70 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-slate-300 transition-colors">
            <Pencil size={14} />
            Засах
          </button>
        </div>

        {/* Course Main Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8 flex">
          <div className="w-[45%] bg-[#0052cc] p-0 overflow-hidden relative">
            <img 
              src="/coding-illustration.png" 
              alt="Course Illustration" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 p-8">
            <h2 className="text-2xl font-extrabold text-[#1e235a] mb-3">Веб систем ба технология</h2>
            <p className="text-slate-500 text-sm mb-4">
              Багшийн нэр : <span className="text-slate-800 font-semibold ml-2">Золбоо Төмөрболд</span>
            </p>
            
            <div className="flex items-center gap-8 mb-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-slate-100 rounded-md">📅</span>
                <span className="font-medium">01.26 - 05.30</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">☀️</span>
                <span className="font-medium">16 долоо хоног</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#34d399] w-[40%] rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
              </div>
              <span className="text-sm font-bold text-slate-700">40%</span>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-4 border-b-2 border-blue-500 w-fit pb-1">
            <ClipboardList className="text-blue-600" size={20} />
            <h3 className="font-bold text-slate-800">Хичээлийн товч агуулга</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed max-w-5xl">
            Веб системийн технологи нь интернетээр дамжуулан компьютерууд хоорондоо харилцаж, өгөгдөл солилцох боломжийг бүрдүүлдэг. Энэ хичээлээр HTTP/HTTPS протокол, HTML, CSS, JavaScript зэрэг веб хөгжүүлэлтийн үндсэн технологиудыг судална. Мөн веб системийн front-end болон back-end хэсгүүд хэрхэн ажилладаг талаар ойлголт олгоно.
          </p>
        </div>

        {/* Topics Section */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-6 px-10">
            <h3 className="text-2xl font-bold text-[#1e235a] flex-1 text-center translate-x-12">Сэдвийн жагсаалт</h3>
            <button className="bg-[#3b448e] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800 transition-all">
              Сэдэв бүртгэх
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center hover:shadow-md transition-shadow cursor-pointer group">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600">
                    {i + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-700">долоо хоног</span>
                </div>
                <ChevronDown size={14} className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <button className="bg-[#3b448e] text-white px-10 py-2.5 rounded-md font-bold text-sm shadow-lg shadow-blue-900/20 hover:scale-105 transition-transform active:scale-95">
          Буцах
        </button>

      </main>
    </div>
  );
};

export default CourseDashboard;