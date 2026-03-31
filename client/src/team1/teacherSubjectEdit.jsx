import React from 'react';
import { 
  Camera, 
  Calendar, 
  ChevronDown,
  GraduationCap, 
  LayoutGrid, 
  Library, 
  UserCircle 
} from 'lucide-react';

const EditCoursePage = () => {
  return (
    <div className="flex min-h-screen bg-[#f3f4f6] font-sans text-slate-900">
      
      {/* --- Sidebar (Өмнөхтэй ижил) --- */}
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
            <div className="flex items-center gap-3"><GraduationCap size={18} /><span>Хичээл</span></div>
            <ChevronDown size={16} />
          </button>
          <div className="px-4 py-3 text-sm text-slate-300 flex items-center gap-3"><LayoutGrid size={18} /><span>Ангилал</span></div>
          <div className="px-4 py-3 text-sm text-slate-300 flex items-center gap-3"><Library size={18} /><span>Сургууль</span></div>
          <div className="px-4 py-3 text-sm text-slate-300 flex items-center gap-3"><UserCircle size={18} /><span>Профайл</span></div>
        </nav>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* Header */}
        <header className="flex justify-end items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-sm">Золбоо Төмөрболд</span>
            <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white shadow-sm overflow-hidden">
                <img src="/avatar.jpg" alt="User" />
            </div>
          </div>
        </header>

        <h1 className="text-3xl font-bold text-[#1e235a] text-center mb-8">Хичээлийн мэдээлэл засах</h1>

        {/* Edit Form Card */}
        <div className="bg-white rounded-2xl shadow-sm p-10 max-w-5xl mx-auto mb-8 border border-slate-100">
          <div className="flex gap-10">
            {/* Image Upload Section */}
            <div className="w-1/3">
              <p className="font-bold text-slate-700 mb-3">Хичээлийн зураг</p>
              <div className="relative group">
                <img 
                  src="/coding-illustration.png" 
                  className="rounded-xl w-full h-40 object-cover brightness-75" 
                  alt="Current" 
                />
                <button className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-md hover:bg-white transition-all">
                    <Camera size={18} />
                    Зураг өөрчлөх
                  </div>
                </button>
              </div>
            </div>

            {/* Inputs Section */}
            <div className="flex-1 space-y-6">
              <div>
                <label className="block font-bold text-slate-700 mb-2">Хичээлийн нэр</label>
                <input 
                  type="text" 
                  defaultValue="Веб систем ба технологи"
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-2">Хичээлийн товч агуулга</label>
                <textarea 
                  rows="5"
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  defaultValue="Веб системийн технологи нь интернетээр дамжуулан компьютерууд хоорондоо харилцаж..."
                ></textarea>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-2">Хичээлийн хуваарь</label>
                <div className="flex gap-8">
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                    <input type="text" defaultValue="2026-01-26" className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2" />
                  </div>
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                    <input type="text" defaultValue="2026-05-30" className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Topics Section (Өмнөхтэй ижил) */}
        <div className="max-w-5xl mx-auto mb-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-[#1e235a]">Сэдвийн жагсаалт</h2>
            <button className="bg-[#3b448e] text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-800 transition-colors">
              Сэдэв бүртгэх
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-sm">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-white border border-slate-200 p-3 rounded-lg flex justify-between items-center hover:border-blue-300 cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-400">{i + 1}</span>
                  <span className="text-[11px] font-bold text-slate-600">долоо хоног</span>
                </div>
                <ChevronDown size={14} className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="max-w-5xl mx-auto flex justify-end gap-4 mt-8">
          <button className="bg-slate-200 text-slate-700 px-8 py-2.5 rounded-lg font-bold hover:bg-slate-300 transition-all">
            Цуцлах
          </button>
          <button className="bg-[#3b448e] text-white px-8 py-2.5 rounded-lg font-bold shadow-lg shadow-blue-900/20 hover:scale-105 transition-all active:scale-95">
            Өөрчлөлт хадгалах
          </button>
        </div>

      </main>
    </div>
  );
};

export default EditCoursePage;