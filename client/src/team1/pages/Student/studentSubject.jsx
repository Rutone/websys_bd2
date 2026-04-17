import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// API сервисүүдийг импортлох
import { courseAPI, lessonAPI, extractItem, extractItems } from '../../api';

const CoursePage = () => {
  const navigate = useNavigate();
  const { courseId } = useParams(); // URL-аас хичээлийн ID-г авна (Жишээ нь: /course/1)

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- ӨГӨГДӨЛ ТАТАХ ФУНКЦ ---
  const fetchCourseDetails = async () => {
    try {
      setLoading(true);
      // Хичээлийн мэдээлэл болон хичээлийн сэдвүүдийг зэрэг татах
      const [courseRes, lessonsRes] = await Promise.all([
        courseAPI.getOne(courseId),
        lessonAPI.getAll(courseId)
      ]);
      console.log("Нийт ирсэн параметрүүд:", params);
console.log("Бидний хайж буй ID:", params.courseId);
      setCourse(extractItem(courseRes));
      setLessons(extractItems(lessonsRes));
    } catch (err) {
      console.error("Алдаа:", err);
      setError("Хичээлийн мэдээллийг татахад алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
   if (courseId && courseId !== ":courseId") {
    fetchCourseDetails();
  } else {
    console.error("Буруу Course ID ирлээ:", courseId);
    setError("Хичээлийн ID тодорхойгүй байна.");
    setLoading(false);
  }
}, [courseId]);

  if (loading) return (
    <div className="h-screen w-full flex items-center justify-center bg-slate-50 font-black text-indigo-600 animate-pulse">
      УНШИЖ БАЙНА...
    </div>
  );

  if (error) return (
    <div className="h-screen w-full flex items-center justify-center bg-slate-50 text-rose-500 font-bold">
      {error}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      {/* SIDEBAR - Хэвээрээ */}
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
            <div key={idx} className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70">
              {item}
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER - Хэвээрээ */}
        <header className="h-16 bg-[#1e235a] flex items-center justify-end px-10 border-b border-white/10 z-10">
          <div className="flex items-center gap-3 pl-6">
            <span className="font-medium text-sm text-white/90">Хэрэглэгч</span>
            <div className="w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden">
              <img src="/team1/user.png" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-10 overflow-y-auto">
          <div className="mb-8 flex items-center gap-4">
             <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
             <h1 className="text-2xl font-black text-[#1e235a] tracking-tight">Хичээлийн мэдээлэл</h1>
          </div>

          {/* ХИЧЭЭЛИЙН БАННЕР (Backend-ээс ирсэн дата) */}
          <div className="bg-white rounded-3xl shadow-lg flex overflow-hidden mb-10 border border-slate-200/60">
            <div className="w-1/3 min-h-[220px] relative bg-[#1e235a] flex items-center overflow-hidden">
              <img 
                src={course?.picture || "/team1/web system.png"} 
                alt={course?.name} 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e235a]/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-[9px] text-white uppercase font-extrabold tracking-widest">
                {course?.id}
              </div>
            </div>

            <div className="w-2/3 p-10 flex flex-col justify-center bg-white">
              <h2 className="text-3xl font-black text-[#1e235a] mb-5 tracking-tighter">
                {course?.name || "Хичээлийн нэр"}
              </h2>
              
              <div className="space-y-3.5 text-sm text-slate-500 mb-9 font-medium">
                <p>Сургуулийн ID: <span className="font-bold text-slate-800 ml-2">{course?.school_id}</span></p>
                <div className="flex items-center gap-7">
                  <span className="flex items-center gap-2 font-bold text-slate-600"> 
                    📅 {course?.start_on ? new Date(course.start_on).toLocaleDateString() : "---"}
                  </span>
                  <span className="flex items-center gap-2 text-blue-600 font-bold"> 
                    🕒 Priority: {course?.priority}
                  </span>
                </div>
              </div>

              {/* Прогресс бар (Жишээ утга) */}
              <div className="w-full max-w-md">
                <div className="flex justify-between items-end mb-2">
                   <span className="text-[10px] font-black text-blue-600 uppercase">Суралцах явц</span>
                   <span className="text-xs font-black">40%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* ТОҮЧ АГУУЛГА */}
          <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/50 mb-10">
            <h3 className="text-lg font-bold text-[#1e235a] mb-4">📝 Товч агуулга</h3>
            <p className="text-slate-600 leading-relaxed text-sm font-medium">
              {course?.description || "Энэ хичээлийн тайлбар одоогоор байхгүй байна."}
            </p>
          </section>

          {/* СЭДВИЙН ЖАГСААЛТ (Backend-ээс ирсэн LESSONS) */}
          <section>
            <h3 className="text-xl font-bold text-[#1e235a] mb-6">Хичээлийн сэдвүүд ({lessons.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lessons.length > 0 ? lessons.map((lesson, i) => (
                <div 
                  key={lesson.id} 
                  className="bg-white border border-slate-200 p-5 rounded-2xl flex justify-between items-center shadow-sm cursor-pointer hover:border-blue-400 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black">
                      {i + 1}
                    </span>
                    <div>
                      <span className="text-xs font-black text-slate-700 block">{lesson.name}</span>
                      <span className="text-[10px] text-slate-400">Төрөл ID: {lesson.lesson_type_id}</span>
                    </div>
                  </div>
                  <span className="text-blue-400 opacity-0 group-hover:opacity-100 transition-all">→</span>
                </div>
              )) : (
                <p className="text-slate-400 italic">Энэ хичээлд одоогоор сэдэв ороогүй байна.</p>
              )}
            </div>
          </section>

          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => navigate(-1)}
              className="bg-white border border-slate-200 text-slate-500 px-10 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all"
            >
              Буцах
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CoursePage;