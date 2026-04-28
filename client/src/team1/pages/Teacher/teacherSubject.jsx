import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { courseAPI, lessonAPI, userAPI, extractItem, extractItems } from '../../api'; 

const TeacherPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [lessonForm, setLessonForm] = useState({
    name: '',
    content: '',
    priority: '',
    type_id: 10,
    point: 10,
    has_submission: 0
  });

  // Default зураг (URL ажиллахгүй эсвэл хоосон үед)
  const DEFAULT_BANNER = "/team1/bigdata-image.png";

  const fetchCourseData = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const [courseRes, lessonsRes, userRes] = await Promise.all([
        courseAPI.getOne(id),
        lessonAPI.getAll(id),
        userAPI.getMe()
      ]);
      
      const courseData = extractItem(courseRes);
      const userData = extractItem(userRes);
      let lessonsData = extractItems(lessonsRes);
      
      lessonsData.sort((a, b) => (Number(a.priority) || 0) - (Number(b.priority) || 0));

      setCourse(courseData);
      setLessons(lessonsData);
      setUser(userData);
      setLessonForm(prev => ({ ...prev, priority: lessonsData.length + 1 }));
    } catch (err) {
      console.error("Мэдээллийг ачаалж чадсангүй.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  const handleSaveLesson = async () => {
    if (!lessonForm.name || !lessonForm.priority) return alert("Нэр болон Дарааллыг оруулна уу!");
    try {
      const dataToSubmit = {
        name: String(lessonForm.name),
        content: String(lessonForm.content || ""),
        description: String(lessonForm.content || ""),
        priority: Number(lessonForm.priority),
        point: Number(lessonForm.point) || 10,
        has_submission: 0,
        type_id: 10,
        open_on: new Date().toISOString(),
        close_on: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString(),
        end_on: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString(),
        parent_id: null
      };

      await lessonAPI.create(id, dataToSubmit);
      alert("Шинэ агуулга амжилттай нэмэгдлээ!");
      setShowModal(false);
      fetchCourseData();
    } catch (err) {
      alert("Сервер дээр алдаа гарлаа.");
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center font-bold text-slate-400 italic animate-pulse text-xs uppercase tracking-widest">Ачаалж байна...</div>;
  if (!course) return <div className="flex h-screen items-center justify-center font-bold italic">Хичээл олдсонгүй.</div>;

  const progressPercent = course?.progress || 0;

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-800">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#1e235a] text-white p-6 flex flex-col shrink-0 shadow-2xl z-20 sticky top-0 h-screen">
        <div className="flex flex-col items-center mb-10 cursor-pointer transition-transform active:scale-95" onClick={() => navigate('/team1/home')}>
          <div className="w-14 h-14 bg-white rounded-2xl mb-3 flex items-center justify-center p-2 shadow-lg">
             <img src="/team1/logo-must.png" alt="MUST" className="w-full object-contain" />
          </div>
          <p className="text-center text-[9px] font-bold uppercase tracking-widest leading-tight opacity-70">Шинжлэх Ухаан Технологийн Их Сургууль</p>
        </div>
        <nav className="flex-1 space-y-2">
          <div onClick={() => navigate('/team1/teacher/courses')} className="bg-blue-600/20 border-l-4 border-blue-400 p-3.5 rounded-r-xl flex items-center gap-3 cursor-pointer text-xs font-bold text-blue-50 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-blue-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174L10.72 12.156a3.375 3.375 0 002.56 0l6.46-1.982m-16.5 0a22.5 22.5 0 0116.5 0m-16.5 0v3.447c0 1.25.717 2.38 1.84 2.871l6.932 3.037a3.375 3.375 0 002.56 0l6.932-3.037a3.375 3.375 0 001.84-2.871V10.174" />
            </svg>
            Миний хичээлүүд
          </div>
          <div onClick={() => navigate('/team1/category')} className="p-3.5 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-xs text-blue-200/60 font-bold transition-all hover:text-white group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:text-white transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6z" />
            </svg>
            Ангилал
          </div>
          <div className="p-3.5 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-xs text-blue-200/60 font-bold transition-all hover:text-white group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:text-white transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
            </svg>
            Сургууль
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-[#1e235a] flex items-center justify-end px-10 shadow-md border-b border-white/10 z-10 sticky top-0">
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:scale-110 transition-transform p-1">
              <img src="/team1/notification.png" alt="notification" className="w-5 h-5 brightness-0 invert opacity-80 hover:opacity-100" />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <span className="font-bold text-xs text-white/90 italic">
                {user ? `${user.last_name} ${user.first_name}` : "Ачаалж байна..."}
              </span>
              <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden bg-slate-400 shadow-md">
                <img src={user?.picture || "/team1/user.png"} alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Action Header */}
          <div className="mb-8 flex items-center justify-between">
             <div className="flex items-center gap-3">
                <div className="w-1.5 h-7 bg-blue-600 rounded-full"></div>
                <h1 className="text-2xl font-black text-[#1e235a] tracking-tight uppercase italic">Хичээлийн удирдлага</h1>
             </div>
             <div className="flex gap-3">
                <button onClick={() => setShowModal(true)} className="bg-[#3b18e3] text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase shadow-lg shadow-blue-200 hover:scale-105 transition-all active:scale-95 tracking-widest">+ Шинэ агуулга нэмэх</button>
                <button onClick={() => navigate(`/team1/teacher/courses/${id}/edit`)} className="bg-white border border-slate-200 px-6 py-3.5 rounded-2xl text-[10px] font-black text-slate-500 shadow-sm hover:bg-blue-50 transition-all uppercase tracking-widest flex items-center gap-2"><img src="/team1/edit.png" alt="edit" className="w-3.5 h-3.5" /> Засах</button>
             </div>
          </div>

          {/* COURSE BANNER CARD (URL BASED) */}
          <div className="bg-white rounded-[2rem] shadow-lg flex overflow-hidden mb-8 border border-slate-100 relative">
            <div className="w-1/3 min-h-[220px] relative bg-[#1e235a] flex items-center overflow-hidden">
              <img 
                // Энд API-аас ирсэн URL-г шууд ашиглаж байна
                src={course.picture || DEFAULT_BANNER} 
                alt={course.name} 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                onError={(e) => { 
                    e.target.onerror = null; 
                    e.target.src = DEFAULT_BANNER; 
                }} 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e235a]/50 to-transparent z-10"></div>
              <div className="absolute bottom-4 left-4 bg-blue-600/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[8px] text-white uppercase font-black tracking-widest z-20">ID: {course.id}</div>
            </div>

            <div className="w-2/3 p-10 flex flex-col justify-center bg-white relative">
              <h2 className="text-2xl font-black text-[#1e235a] mb-4 tracking-tighter leading-tight uppercase">{course.name}</h2>
              <div className="flex gap-8 text-[11px] text-slate-500 mb-8 font-bold uppercase tracking-wider">
                <div className="flex items-center gap-2"><img src="/team1/calendar.png" alt="cal" className="w-4 h-4 opacity-40"/><span>{new Date(course.start_on).toLocaleDateString()} - {new Date(course.end_on).toLocaleDateString()}</span></div>
                <div className="flex items-center gap-2 text-blue-600"><img src="/team1/sunny-day.png" alt="time" className="w-4 h-4"/><span>Кредит: {course.credits || 3}</span></div>
              </div>

              <div className="w-full bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between items-end mb-2">
                   <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Сургалтын явц</span>
                   <span className="text-xs font-black text-slate-700">{progressPercent}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-full p-[1.5px] shadow-inner">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* ТОҮЧ АГУУЛГА */}
          <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
            <h3 className="text-sm font-black text-[#1e235a] mb-4 uppercase tracking-wider flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-blue-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              Товч агуулга
            </h3>
            <div className="text-slate-600 leading-relaxed text-sm font-medium prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: course.description || "Агуулга байхгүй байна." }} />
          </section>

          {/* LESSONS LIST */}
          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-start">
              {lessons.map((lesson, index) => {
                const uniqueKey = lesson.id || `lesson-${index}`;
                const isExpanded = expandedId === uniqueKey;
                return (
                  <div key={uniqueKey} className={`group bg-white border transition-all duration-300 ${isExpanded ? 'rounded-[1.5rem] border-blue-200 shadow-lg' : 'rounded-[1.5rem] border-slate-100 shadow-sm hover:border-blue-100'}`}>
                    <div onClick={() => setExpandedId(isExpanded ? null : uniqueKey)} className="p-5 flex items-center gap-5 cursor-pointer relative">
                      <div className="shrink-0">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${isExpanded ? 'bg-[#1e235a] text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                          <span className="text-xl font-black italic">{lesson.priority}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.15em] mb-1">Долоо хоног</p>
                        <h4 className={`text-sm font-bold leading-tight transition-colors ${isExpanded ? 'text-[#1e235a]' : 'text-slate-600 group-hover:text-[#1e235a]'}`}>{lesson.name}</h4>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isExpanded ? 'bg-blue-50 text-blue-600 rotate-180' : 'bg-slate-50 text-slate-300'}`}><span className="text-[10px]">▼</span></div>
                    </div>
                    
                    <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="px-6 pb-8">
                        <div className="h-px bg-slate-50 mb-6"></div>
                        <div className="grid grid-cols-2 gap-3">
                          <button className="flex items-center gap-3 p-3.5 rounded-xl transition-colors border border-transparent bg-blue-50 text-blue-600 hover:border-blue-200">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
                            <span className="text-[10px] font-black uppercase tracking-wider">Лекц</span>
                          </button>
                          <button className="flex items-center gap-3 p-3.5 rounded-xl transition-colors border border-transparent bg-purple-50 text-purple-600 hover:border-purple-200">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
                            <span className="text-[10px] font-black uppercase tracking-wider">Семинар</span>
                          </button>
                          {/* Шинэчлэгдсэн Лаб Икон */}
                          <button className="flex items-center gap-3 p-3.5 rounded-xl transition-colors border border-transparent bg-emerald-50 text-emerald-600 hover:border-emerald-200">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
                            </svg>
                            <span className="text-[10px] font-black uppercase tracking-wider">Лаб</span>
                          </button>
                          {/* Шинэчлэгдсэн Даалгавар Икон */}
                          <button className="flex items-center gap-3 p-3.5 rounded-xl transition-colors border border-transparent bg-rose-50 text-rose-600 hover:border-rose-200">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .415.162.798.425 1.082.263.285.62.463 1.014.463h3.75c.393 0 .75-.178 1.013-.463.264-.284.426-.667.426-1.082 0-.231-.035-.454-.1-.664m-5.801 0A2.251 2.251 0 0113.5 2.25H15c1.03 0 1.9.732 2.112 1.704m-4.612 0a2.25 2.25 0 004.612 0M4.5 18a2.25 2.25 0 002.25 2.25h1.312m-1.312-1.312h1.312" />
                            </svg>
                            <span className="text-[10px] font-black uppercase tracking-wider">Даалгавар</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <button onClick={() => navigate(-1)} className="group flex items-center gap-4 bg-white border border-slate-200 px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] text-[#1e235a] shadow-sm hover:bg-slate-50 transition-all"><span className="group-hover:-translate-x-2 transition-transform">←</span> Буцах</button>
        </main>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#1e235a]/40 backdrop-blur-md p-6">
          <div className="bg-white rounded-[3.5rem] p-12 max-w-xl w-full shadow-2xl border border-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-400"></div>
            <h2 className="text-3xl font-black text-[#1e235a] mb-10 uppercase italic tracking-tighter text-center">Шинэ агуулга бүртгэх</h2>
            <div className="space-y-6">
              <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 mb-2 block italic">Хэддүгээр долоо хоног вэ?</label><input type="number" className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 outline-none font-bold text-sm shadow-inner transition-all" value={lessonForm.priority} onChange={(e) => setLessonForm({...lessonForm, priority: e.target.value})} /></div>
              <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 mb-2 block italic">Сэдвийн нэр</label><input className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 outline-none font-bold text-sm shadow-inner transition-all" placeholder="Жишээ: React Hooks" value={lessonForm.name} onChange={(e) => setLessonForm({...lessonForm, name: e.target.value})} /></div>
              <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 mb-2 block italic">Товч агуулга</label><textarea className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-blue-600 outline-none font-bold text-sm h-32 shadow-inner resize-none transition-all" placeholder="Үндсэн агуулга..." value={lessonForm.content} onChange={(e) => setLessonForm({...lessonForm, content: e.target.value})} /></div>
              <div className="flex gap-4 pt-8"><button onClick={() => setShowModal(false)} className="flex-1 py-5 bg-slate-100 text-slate-500 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">Цуцлах</button><button onClick={handleSaveLesson} className="flex-1 py-5 bg-[#3b18e3] text-white rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-200 hover:scale-105 transition-all">Хадгалах</button></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherPage;