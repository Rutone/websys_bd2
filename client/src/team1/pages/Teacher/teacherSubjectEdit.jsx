import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherSubjectEdit = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // Шинэ сэдвийн мэдээллийг хадгалах State
  const [newTopic, setNewTopic] = useState({
    week: "",
    type: "",
    name: ""
  });

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e235a] text-white p-6 flex flex-col shrink-0 shadow-2xl z-20 h-[calc(180vh-32px)] ">    
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl mb-4 flex items-center justify-center p-2 shadow-lg">
             <img src="/team1/logo-must.png" alt="MUST" className="w-full object-contain" />
          </div>
          <p className="text-center text-[10px] font-bold uppercase tracking-widest leading-tight opacity-80">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>

        <nav className="flex-1 space-y-3">
          <div className="bg-blue-600/20 border-l-4 border-blue-300 p-4 rounded-r-xl flex justify-between items-center cursor-pointer text-sm font-bold">
            <span className="flex items-center gap-3 text-blue-50">🎓 Миний хичээлүүд</span>
          </div>
          {['🏢 Ангилал', '🏛️ Сургууль', '👤 Профайл'].map((item, idx) => (
            <div key={idx} className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70 transition-all duration-300 hover:text-white">
              {item}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-16 bg-[#1e235a] flex items-center justify-end px-10 shadow-md border-b border-white/10 z-10 shrink-0">
          <div className="flex items-center gap-8">
            <div className="relative cursor-pointer hover:scale-110 transition-transform">
              <img src="/team1/notification.png" alt="notification" className="w-5 h-5 brightness-0 invert opacity-100" />
            </div>
            
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <span className="font-medium text-sm text-white/90">Золбоо Төмөрболд</span>
              <div className="w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden shadow-sm">
                <img src="/team1/user.png" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-12 overflow-y-auto">
          <h1 className="text-3xl font-black text-[#1e235a] mb-2 tracking-tight">
            Хичээлийн мэдээлэл засах
          </h1>

          <div className="bg-white rounded-[40px] shadow-sm p-10 max-w-5xl mx-auto mb-10 border border-slate-100">
            <div className="flex items-start gap-8 mb-8 pb-8 border-b border-slate-50">
              <div className="w-64">
                <div className="rounded-3xl overflow-hidden shadow-md border border-slate-100 mb-3">
                  <img src="/team1/web system.png" className="w-full h-44 object-cover" alt="Course" />
                </div>
              </div>
              
              <div className="flex flex-col gap-3 pt-2"> 
                <p className="font-black text-[#1e235a] text-xs uppercase tracking-widest opacity-60">
                  Хичээлийн зураг
                </p>
                <button className="bg-[#f1f5f9] text-slate-700 px-9 py-3.5 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all flex items-center shadow-sm active:scale-95 w-fit">
                   <img src="/team1/camera.png" alt="" className='w-6 h-6 mr-2' /> Зураг өөрчлөх
                </button>
              </div>
            </div>

            <div className="space-y-6"> 
              <div>
                <label className="block font-black text-[#1e235a] mb-2 text-lg tracking-tight">Хичээлийн нэр</label>
                <input 
                  type="text" 
                  defaultValue="Веб систем ба технологи"
                  className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-[24px] px-8 py-4 outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700 shadow-sm"
                />
              </div>

              <div>
                <label className="block font-black text-[#1e235a] mb-2 text-lg tracking-tight">Хичээлийн товч агуулга</label>
                <textarea 
                  rows="4"
                  className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-[24px] px-8 py-4 text-sm leading-relaxed outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-600 font-bold shadow-sm"
                  defaultValue="Веб системийн технологи нь интернетээр дамжуулан компьютерууд хоорондоо харилцаж, өгөгдөл солилцох боломжийг бүрдүүлдэг. Энэ хичээлээр орчин үеийн веб хөгжүүлэлтийн чиг хандлага, фрэймворкуудыг судална."
                ></textarea>
              </div>

              <div>
                <label className="block font-black text-[#1e235a] mb-2 text-lg tracking-tight">Хичээлийн хуваарь</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <img src="/team1/calendar.png" alt="" className='absolute left-6 top-1/2 -translate-y-1/2 text-xl opacity-40 group-focus-within:opacity-100 transition-opacity w-8 h-8' />
                    <input type="text" defaultValue="2026-01-26" className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-[24px] pl-16 pr-8 py-4 font-black text-slate-600 focus:bg-white transition-all outline-none focus:border-blue-500" />
                  </div>
                  <div className="relative group">
                    <img src="/team1/calendar.png" alt="" className='absolute left-6 top-1/2 -translate-y-1/2 text-xl opacity-40 group-focus-within:opacity-10 transition-opacity w-8 h-8' />
                    <input type="text" defaultValue="2026-05-30" className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-[24px] pl-16 pr-8 py-4 font-black text-slate-600 focus:bg-white transition-all outline-none focus:border-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Сэдвийн жагсаалт */}
          <div className="max-w-5xl mx-auto mb-10 px-2">
            <div className="flex justify-between items-center mb-6 px-4">
              <h2 className="text-3xl font-black text-[#1e235a] tracking-tighter">Сэдвийн жагсаалт</h2>
              <button 
                onClick={() => setIsModalOpen(true)} // IsModalOpen -> setIsModalOpen болгож зассан
                className="bg-[#6366F1] text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-indigo-700 transition-all"
              >
                Сэдэв бүртгэх
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(16)].map((_, i) => (
                <div 
                  key={i} 
                  className="bg-white border border-slate-200 p-5 rounded-2xl flex justify-between items-center shadow-sm cursor-pointer hover:border-blue-400 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-bold text-slate-700">Долоо хоног</span>
                  </div>
                  <span className="text-slate-300 group-hover:text-blue-400 transition-colors"><img src="/team1/back.png" alt="" className='w-6 h-6' /></span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="max-w-5xl mx-auto flex justify-end gap-6 mt-12 mb-20">
            <button 
              onClick={() => navigate(-1)}
              className="bg-slate-200 text-slate-600 px-12 py-3.5 rounded-2xl font-black text-sm hover:bg-slate-300 transition-all shadow-md"
            >
              Цуцлах
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-[#3b18e3] text-white px-12 py-3.5 rounded-2xl font-black text-sm shadow-2xl hover:-translate-y-1 transition-all active:translate-y-0"
            >
              Өөрчлөлт хадгалах
            </button>
          </div>
        </main>
      </div>

      {/* Шинэ сэдэв нэмэх Модал - Бүтэн болгож шинэчилсэн */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[32px] shadow-2xl p-10 animate-in fade-in zoom-in duration-200">
            
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-[#1e235a] tracking-tight">Сэдэв нэмэх</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 text-2xl transition-colors">×</button>
            </div>

            <div className="space-y-6">
              {/* Долоо хоног */}
              <div>
                <label className="block text-sm font-bold text-[#1e235a] mb-2  tracking-widest opacity-80">Долоо хоног</label>
                <input 
                  type="text" 
                  placeholder="1-р долоо хоног"
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-[#f8fafc] focus:border-blue-500 focus:bg-white outline-none font-bold text-slate-700 transition-all"
                  onChange={(e) => setNewTopic({...newTopic, week: e.target.value})}
                />
              </div>

              {/* Хичээлийн төрөл - Select */}
              <div>
                <label className="block text-sm font-bold text-[#1e235a] mb-2 tracking-widest opacity-80">Хичээлийн төрөл</label>
                <div className="relative">
                  <select 
                    className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-[#f8fafc] focus:border-blue-500 focus:bg-white outline-none font-bold text-slate-700 transition-all appearance-none cursor-pointer"
                    onChange={(e) => setNewTopic({...newTopic, type: e.target.value})}
                  >
                    <option value="" disabled selected>Хичээлийн төрлийг сонгоно уу</option>
                    <option value="Лекц">Лекц</option>
                    <option value="Семинар">Семинар</option>
                    <option value="Лаборатори">Лаборатори</option>
                    <option value="Бие даалт">Бие даалт</option>
                  </select>
                  {/* Dropdown сум */}
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Сэдвийн нэр */}
              <div>
                <label className="block text-sm font-bold text-[#1e235a] mb-2 tracking-widest opacity-80">Сэдвийн нэр</label>
                <input 
                  type="text" 
                  placeholder="Сэдвийн нэрээ оруулна уу"
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-[#f8fafc] focus:border-blue-500 focus:bg-white outline-none font-bold text-slate-700 transition-all"
                  onChange={(e) => setNewTopic({...newTopic, name: e.target.value})}
                />
              </div>
            </div>

            {/* Хадгалах / Цуцлах товчнууд */}
            <div className="flex gap-4 mt-10">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all"
              >
                Цуцлах
              </button>
              <button 
                onClick={() => {
                  console.log("Шинэ сэдэв:", newTopic);
                  setIsModalOpen(false);
                  // Энд API руу илгээх логик нэмж болно
                }}
                className="flex-1 py-4 bg-[#3b18e3] text-white rounded-2xl font-black text-sm shadow-xl hover:-translate-y-1 hover:shadow-2xl active:translate-y-0 transition-all"
              >
                
                Хадгалах
                
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Амжилттай хадгаллаа Модал */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200">
            <div className="p-16 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-[#4caf50] rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-100">
                 <span className="text-white text-4xl font-bold">✓</span>
              </div>
              <h3 className="text-3xl font-black text-[#1e235a] mb-2 tracking-tighter">
                Амжилттай хадгалагдлаа!
              </h3>
              <p className="text-slate-500 text-lg mb-10 font-bold opacity-80">Хичээл амжилттай бүртгэгдлээ.</p>
              <button 
                onClick={() => setShowModal(false)}
                className="w-full bg-[#3b18e3] text-white py-4 rounded-3xl font-black text-lg shadow-2xl hover:scale-105 transition-all"
              >
                Ойлголоо
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
};

export default TeacherSubjectEdit;