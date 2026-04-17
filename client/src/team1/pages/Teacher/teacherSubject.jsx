import { useNavigate } from 'react-router-dom';

const TeacherPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      <aside className="w-64 bg-[#1e235a] text-white p-6 flex flex-col shrink-0 shadow-2xl z-20">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl mb-4 flex items-center justify-center p-2 shadow-lg">
             <img src="/team1/logo-must.png" alt="MUST" className="w-full object-contain" />
          </div>
          <p className="text-center text-[10px] font-bold uppercase tracking-widest leading-tight opacity-80">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>

        <nav className="flex-1 space-y-3">
          <div className="bg-blue-600/20 border-l-4 border-blue-400 p-4 rounded-r-xl flex justify-between items-center cursor-pointer text-sm font-bold">
            <span className="flex items-center gap-3 text-blue-50">🎓 Миний хичээлүүд</span>
          </div>
          {['🏢 Ангилал', '🏛️ Сургууль', '👤 Профайл'].map((item, idx) => (
            <div key={idx} className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70 transition-all duration-300 hover:text-white">
              {item}
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-[#1e235a] flex items-center justify-end px-10 shadow-md border-b border-white/10 z-10">
          <div className="flex items-center gap-8">

            <div className="relative cursor-pointer hover:scale-110 transition-transform">
              <span className="absolute -top-1 -right-1 border-[#fffff]"></span>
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
        <main className="flex-1 p-10 overflow-y-auto">
          
          <div className="mb-8 flex flex-wrap items-center gap-4 ">
             <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
             <h1 className="text-2xl font-black text-[#1e235a] tracking-tight">Хичээлийн мэдээлэл</h1>
             <div className="flex gap-3 ml-auto">
               <button 
                 onClick={() => navigate('content')} 
                 className="flex gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-sm hover:bg-blue-700 transition-all active:scale-95"
               >
                 Агуулга харах
               </button>
               <button 
                 onClick={() => navigate('edit')} 
                 className="flex gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 shadow-sm hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all active:scale-95 group"
               >
                 <img src="/team1/edit.png" alt="edit" className="w-4 h-4 group-hover:rotate-12 transition-transform " />
                 Засах
               </button>
             </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg flex overflow-hidden mb-10 border border-slate-200/60">
            <div className="w-1/3 min-h-[220px] relative bg-[#1e235a] flex items-center ">
              <img 
                src="/team1/web system.png" 
                alt="Course Banner" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e235a]/20 via-[#1e235a]/60 to-[#1e235a] z-10"></div>
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-[9px] text-white uppercase font-extrabold tracking-widest z-20">
                ICT-301
              </div>
            </div>
            <div className="w-2/3 p-10 flex flex-col justify-center relative bg-white">
              <div className="absolute top-0 bottom-0 -left-6 w-12 bg-white rounded-l-3xl z-0"></div>

              <div className="relative z-10">
                <h2 className="text-3xl font-black text-[#1e235a] mb-5 tracking-tighter leading-tight">
                  Веб систем ба технологи
                </h2>
                
                <div className="space-y-3.5 text-sm text-slate-500 mb-9 font-medium">
                  <p>Багшийн нэр: <span className="font-bold text-slate-800 ml-2">Золбоо Төмөрболд</span></p>
                  <div className="flex items-center gap-7">
                    <span className="flex items-center gap-2 font-bold text-slate-600"> 
                      <img src="/team1/calendar.png" alt="calendar" className="w-5 h-5 object-contain"/>
                      01.26 - 05.30</span>
                    <span className="flex items-center gap-2 text-blue-600 font-bold tracking-tight"> 
                      <img src="/team1/sunny-day.png" alt="" className="w-5 h-5 object-contain"/> 
                      16 долоо хоног</span>
                  </div>
                </div>

                <div className="w-full">
                  <div className="flex justify-between items-end mb-2.5">
                     <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Суралцах явц</span>
                     <span className="text-xs font-black text-slate-700">40%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full p-[2px]">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-400 rounded-full shadow-sm transition-all duration-700" 
                      style={{ width: '40%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/50 mb-10">
            <h3 className="text-lg font-bold text-[#1e235a] mb-4 flex items-center gap-2">
              📝 Товч агуулга
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm font-medium">
              Веб системийн технологи нь интернетээр дамжуулан компьютерууд хоорондоо харилцаж, өгөгдөл солилцох боломжийг бүрдүүлдэг. Энэ хичээлээр орчин үеийн веб хөгжүүлэлтийн чиг хандлага, фрэймворкуудыг судална.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-[#1e235a] mb-6">Сэдвийн жагсаалт</h3>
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
                    <span className="text-xs font-bold text-slate-700">долоо хоног</span>
                  </div>
                  <span className="text-slate-300 group-hover:text-blue-400 transition-colors"><img src="/team1/back.png" alt="" className='w-6 h-6' /></span>
                </div>
              ))}
            </div>
          </section>
          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => navigate(-1)}
              className="bg-white border border-slate-200 text-slate-500 px-10 py-3 rounded-xl font-bold hover:bg-slate-50 hover:text-[#1e235a] transition-all shadow-sm"
            >
              Буцах
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
export default TeacherPage;