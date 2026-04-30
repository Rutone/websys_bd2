import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Login from '../layout/Login.jsx';
import { UserContext } from "../contexts/UserContext"; 

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { user, logout } = useContext(UserContext);

  const handleAuthAction = () => {
    if (user && user.id !== 0) {
      logout();
      localStorage.removeItem("access_token");
      window.location.reload();
    } else {
      setIsLoginOpen(!isLoginOpen);
    }
  };
  {user?.role !== "student" && (
  <Link to="/team1/report">
    Тайлан
  </Link>
)}

  const getHeaderContent = () => {
    if (!user || user.id === 0) {
      return {
        title: "Цахим сургалтын систем",
        desc: "Системд нэвтэрч сургалтын мэдээллээ харна уу."
      };
    }

    if (user.role === 'admin' || user.role === 'system_admin') {
      return {
        title: "Хяналтын системд тавтай морил",
        desc: "Системийн өгөгдөл болон сургалтын явцыг удирдах хянах самбар."
      };
    }

    return {
      title: "Цахим сургалтын системд тавтай морил",
      desc: "Та өөрийн хичээл болон сургалтын явцын мэдээллийг эндээс харна уу."
    };
  };

  const content = getHeaderContent();

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* --- ВЕБИЙН ТОЛГОЙ ХЭСЭГ --- */}
        <header className="h-20 border-b border-slate-100 flex items-center justify-between px-11 shrink-0">
          <div className="relative w-1 hidden md:block">
            <span className="absolute inset-y-5 left-0 flex items-center pl-3">
              
            </span>
          </div>
          
          <div className="flex items-center gap-6 ml-auto">
            {user && user.id !== 0 && (
              <span className="text-sm font-medium text-slate-600">
                Сайн уу, <span className="text-indigo-600 font-black">{user.name || user.email}</span>
              </span>
            )}
            
            <button 
              onClick={handleAuthAction}
              className={`px-8 py-2.5 rounded-lg font-bold text-sm transition-all ${
                user && user.id !== 0 
                  ? "bg-rose-50 text-rose-600 hover:bg-rose-100 hover:shadow-sm" 
                  : "bg-[#0F172A] text-white hover:bg-slate-800 hover:shadow-md"
              }`}
            >
              {user && user.id !== 0 ? "Гарах" : isLoginOpen ? "Хаах" : "Нэвтрэх"}
            </button>
          </div>
        </header>

        {/* --- ҮНДСЭН АГУУЛГА --- */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-6xl mx-auto space-y-10">
            
            {/* HERO BANNER */}
            <section className="relative bg-gradient-to-r from-[#0F172A] to-indigo-900 rounded-3xl p-12 text-white overflow-hidden shadow-xl">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight tracking-tight">
                  {content.title}
                </h1>
                <p className="text-slate-300 text-lg leading-relaxed font-medium">
                  {content.desc}
                </p>
              </div>
              <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
            </section>

            {/* LOGIN БОЛОН ҮНДСЭН ЦЭСНҮҮД */}
            {isLoginOpen && (!user || user.id === 0) ? (
              <div className="max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300 mt-10">
                <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Системд нэвтрэх</h3>
                  </div>
                  <Login onSuccess={() => setIsLoginOpen(false)} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {user && user.id !== 0 ? (
                   <>
                    {/* КАРТ 1 */}
                    <Link to="/team1/sysAdmin" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group flex flex-col h-full">  
                       <div className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-6">
                          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg>
                       </div>
                       <h3 className="font-black text-slate-900 text-xl tracking-tight group-hover:text-indigo-600 transition-colors">Сургуулийн удирдлага</h3>
                       <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">Систем дээрх бүх сургуулийн мэдээлэл болон тохиргоог удирдах хэсэг.</p>
                    </Link>

                    {/* КАРТ 2 */}
                    {/* Анхаар: Замаа яг жагсаалт харуулдаг хуудасныхаа зам руу солиорой */}
                    <Link to="/team1/sysAdmin/schools/:id" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group flex flex-col h-full">
                       <div className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-6">
                          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                       </div>
                       <h3 className="font-black text-slate-900 text-xl tracking-tight group-hover:text-indigo-600 transition-colors">Сургуулийн жагсаалт</h3>
                       <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">Бүртгэлтэй байгаа бүх сургуулийн жагсаалт, ерөнхий мэдээллийг харах.</p>
                    </Link> 
                    {/* КАРТ 3 — REPORT */}
<Link to="/team1/report" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group flex flex-col h-full">
  <div className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-6">
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17v-6m4 6V7m4 10V11M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  </div>
  <h3 className="font-black text-slate-900 text-xl tracking-tight group-hover:text-indigo-600 transition-colors">
    Тайлан
  </h3>
  <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">
    Тайлангийн хэсэг.
  </p>
</Link>

<Link to="/team1/course-report" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group flex flex-col h-full">
  <div className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-6">
    📚
  </div>
  <h3 className="font-black text-slate-900 text-xl tracking-tight group-hover:text-indigo-600 transition-colors">
    Хичээлийн тайлан
  </h3>
  <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">
    Хичээл тус бүрийн дүн, ирц, сурагчийн тоо болон төлөвийн тайлан.
  </p>
</Link>
                   </>  
                   
                 ) : (
                  
                   <div className="col-span-full text-center py-20 px-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">Нэвтрэх шаардлагатай</h3>
                      <p className="text-slate-500 font-medium">Системийн цэсүүдийг үзэх болон үйлдэл хийхийн тулд нэвтэрч орно уу.</p>
                   </div>
                 )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}