import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Login from '../layout/Login.jsx';
import { UserContext } from "../contexts/UserContext"; 
import { courseAPI, extractItems } from './api';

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
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="relative w-96">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input 
              type="text" 
              className="w-full bg-slate-100 border-none rounded-2xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 transition-all text-sm" 
              placeholder="Хайх..." 
            />
          </div>
          
          <div className="flex items-center gap-4">
            {user && user.id !== 0 && (
              <span className="text-sm font-medium text-slate-600">
                Сайн уу, <span className="text-indigo-600 font-bold">{user.name || user.email}</span>
              </span>
            )}
            
            <button 
              onClick={handleAuthAction}
              className={`px-6 py-2.5 rounded-2xl font-bold text-sm hover:shadow-lg active:scale-95 transition-all ${
                user && user.id !== 0 ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-slate-900 text-white"
              }`}
            >
              {user && user.id !== 0 ? "Гарах" : isLoginOpen ? "Хаах" : "Нэвтрэх"}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            
            <section className="relative bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-10 text-white overflow-hidden shadow-2xl shadow-indigo-200">
              <div className="relative z-10 max-w-lg">
                <h1 className="text-4xl font-black mb-4 leading-tight">
                  {content.title}
                </h1>
                <p className="text-indigo-100 mb-8 leading-relaxed">
                  {content.desc}
                </p>
              </div>
              <div className="absolute top-[-20%] right-[-5%] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            </section>

            {isLoginOpen && (!user || user.id === 0) ? (
              <div className="max-w-md mx-auto animate-in fade-in zoom-in duration-300">
                <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-slate-800">Нэвтрэх</h3>
                  </div>
                  <Login onSuccess={() => setIsLoginOpen(false)} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {user && user.id !== 0 ? (
                   <>
                    {/* <Link to="/team1/schools" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"> */}
                    
                    <Link to="/team1/admin-test" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">  
                       <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg>
                       </div>
                       <h3 className="font-bold text-slate-800 text-lg">Сургууль</h3>
                    </Link>

                    <Link to="/team1/courses/:course_id" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                       <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                       </div>
                       <h3 className="font-bold text-slate-800 text-lg">Хичээл</h3>
                    </Link>
                   </>
                 ) : (
                   <div className="col-span-full text-center p-12 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                      <p className="text-slate-500">Цэсүүдийг үзэхийн тулд нэвтэрнэ үү.</p>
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