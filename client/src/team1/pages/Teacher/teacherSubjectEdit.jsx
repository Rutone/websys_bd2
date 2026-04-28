import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Editor } from '@tinymce/tinymce-react';
import { courseAPI, lessonAPI, userAPI, extractItem, extractItems } from '../../connections/api';

const TeacherSubjectEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // --- States ---
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [lessons, setLessons] = useState([]);
  const [user, setUser] = useState(null); // Хэрэглэгчийн мэдээлэл

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    start_on: '',
    end_on: '',
    picture: '', 
    category_id: 1,
    school_id: 2,
    priority: 1,
    max_semester_point: 70
  });

  const DEFAULT_IMAGE = "/team1/bigdata-image.png";

  useEffect(() => {
    const fetchData = async () => {
      if (!id || id.startsWith(':')) return;
      try {
        setInitialLoading(true);
        // Хэрэглэгчийн мэдээллийг хамт татах
        const [courseRes, lessonsRes, userRes] = await Promise.all([
          courseAPI.getOne(id),
          lessonAPI.getAll(id),
          userAPI.getMe()
        ]);

        const courseData = extractItem(courseRes);
        const userData = extractItem(userRes);
        
        setUser(userData);

        if (courseData) {
          setFormData({
            name: courseData.name || '',
            description: courseData.description || '',
            start_on: courseData.start_on ? courseData.start_on.split('T')[0] : '',
            end_on: courseData.end_on ? courseData.end_on.split('T')[0] : '',
            picture: courseData.picture || '',
            category_id: Number(courseData.category_id) || 1,
            school_id: Number(courseData.school_id) || 2,
            priority: Number(courseData.priority) || 1,
            max_semester_point: Number(courseData.max_semester_point) || 70
          });
        }
        setLessons(extractItems(lessonsRes));
      } catch (err) {
        console.error("Дата татахад алдаа гарлаа:", err);
      } finally {
        setInitialLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const payload = {
        ...formData,
        start_on: formData.start_on ? `${formData.start_on}T00:00:00Z` : null,
        end_on: formData.end_on ? `${formData.end_on}T00:00:00Z` : null,
        category_id: Number(formData.category_id),
        school_id: Number(formData.school_id),
        priority: Number(formData.priority),
        max_semester_point: Number(formData.max_semester_point),
      };

      await courseAPI.put(id, payload);
      setShowModal(true);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || "Серверт хадгалж чадсангүй";
      alert(`Алдаа: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#f8fafc]">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans text-slate-800">
      
      {/* SIDEBAR - ШИНЭЧЛЭГДСЭН */}
      <aside className="w-64 bg-[#1e235a] text-white p-6 flex flex-col shrink-0 shadow-2xl z-20 sticky top-0 h-screen">
        <div className="flex flex-col items-center mb-10 cursor-pointer transition-transform active:scale-95" onClick={() => navigate('/team1/home')}>
          <div className="w-14 h-14 bg-white rounded-2xl mb-3 flex items-center justify-center p-2 shadow-lg">
             <img src="/team1/logo-must.png" alt="MUST" className="w-full object-contain" />
          </div>
          <p className="text-center text-[9px] font-bold uppercase tracking-widest leading-tight opacity-70">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {/* Миний хичээлүүд */}
          <div onClick={() => navigate('/team1/teacher/courses')} className="bg-blue-600/20 border-l-4 border-blue-400 p-3.5 rounded-r-xl flex items-center gap-3 cursor-pointer text-xs font-bold text-blue-50 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-blue-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174L10.72 12.156a3.375 3.375 0 002.56 0l6.46-1.982m-16.5 0a22.5 22.5 0 0116.5 0m-16.5 0v3.447c0 1.25.717 2.38 1.84 2.871l6.932 3.037a3.375 3.375 0 002.56 0l6.932-3.037a3.375 3.375 0 001.84-2.871V10.174" />
            </svg>
            Миний хичээлүүд
          </div>

          {/* Ангилал */}
          <div onClick={() => navigate('/team1/category')} className="p-3.5 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-xs text-blue-200/60 font-bold transition-all hover:text-white group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:text-white transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6z" />
            </svg>
            Ангилал
          </div>

          {/* Сургууль */}
          <div className="p-3.5 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-xs text-blue-200/60 font-bold transition-all hover:text-white group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:text-white transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
            </svg>
            Сургууль
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-[#1e235a] flex items-center justify-end px-10 shadow-md border-b border-white/10 z-10 sticky top-0">
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:scale-110 transition-transform p-1">
              <img src="/team1/notification.png" alt="notification" className="w-5 h-5 brightness-0 invert opacity-80 hover:opacity-100" />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right text-white">
                <p className="font-bold text-xs">
                    {user ? `${user.last_name} ${user.first_name}` : "Ачаалж байна..."}
                </p>
                <p className="text-[10px] opacity-60">Багш</p>
              </div>
              <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden bg-slate-400 shadow-md">
                <img src={user?.picture || "/team1/user.png"} alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 py-10 px-10 overflow-y-auto">
          <div className="w-full max-w-5xl mx-auto">
            <div className="mb-10 flex items-center gap-4">
              <div className="w-1.5 h-8 bg-blue-600 rounded-full shadow-sm shadow-blue-200"></div>
              <h1 className="text-2xl font-black text-[#1e235a] uppercase tracking-tight italic">Мэдээлэл засах</h1>
            </div>

            <div className="bg-white rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-10 mb-10 border border-slate-100/50">
              
              {/* IMAGE SECTION */}
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 mb-12 pb-12 border-b border-slate-50">
                <div className="relative group">
                  <div className="w-full sm:w-96 aspect-video rounded-[2rem] overflow-hidden bg-slate-100 border border-slate-200 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]">
                    <img 
                      src={formData.picture || DEFAULT_IMAGE} 
                      className="w-full h-full object-cover" 
                      alt="Course" 
                      onError={(e) => { e.target.src = DEFAULT_IMAGE; }}
                    />
                  </div>
                </div>
                <div className="flex-1 pt-4 text-center lg:text-left w-full">
                  <h3 className="text-lg font-bold text-[#1e235a] mb-2 uppercase tracking-tighter">Хичээлийн зураг</h3>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 max-w-xs leading-relaxed">Шинэ зургийн URL хаягийг доорх талбарт оруулна уу.</p>
                  
                  <div className="space-y-3">
                    <label className="block font-black text-blue-600 text-[10px] uppercase tracking-widest opacity-70 ml-1 italic">Зургийн URL хаяг</label>
                    <input 
                      type="text" 
                      value={formData.picture}
                      onChange={(e) => setFormData({...formData, picture: e.target.value})}
                      className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-2xl px-6 py-4 outline-none focus:border-blue-500/30 focus:bg-white font-medium text-slate-600 text-sm shadow-sm transition-all"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-10">
                <div className="space-y-3">
                  <label className="block font-black text-[#1e235a] text-[11px] uppercase tracking-[0.2em] opacity-50 ml-1 italic">Хичээлийн нэр</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-2xl px-8 py-5 outline-none focus:border-blue-500/30 focus:bg-white font-bold text-slate-700 transition-all shadow-sm" 
                  />
                </div>

                <div className="space-y-3">
                  <label className="block font-black text-[#1e235a] text-[11px] uppercase tracking-[0.2em] opacity-50 ml-1 italic">Дэлгэрэнгүй тайлбар</label>
                  <div className="rounded-[2rem] overflow-hidden border-2 border-slate-50 shadow-sm">
                    <Editor
                      apiKey='no-api-key'
                      init={{ height: 400, menubar: false, branding: false, statusbar: false, plugins: 'lists link image', toolbar: 'undo redo | bold italic | alignleft aligncenter alignright | bullist numlist' }}
                      value={formData.description}
                      onEditorChange={(content) => setFormData(p => ({...p, description: content}))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="block font-black text-[#1e235a] text-[11px] uppercase tracking-[0.2em] opacity-50 ml-1 italic">Эхлэх огноо</label>
                    <input 
                      type="date" 
                      value={formData.start_on} 
                      onChange={(e) => setFormData({...formData, start_on: e.target.value})} 
                      className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-2xl px-8 py-5 font-bold text-slate-600 outline-none focus:bg-white transition-all shadow-sm" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block font-black text-[#1e235a] text-[11px] uppercase tracking-[0.2em] opacity-50 ml-1 italic">Дуусах огноо</label>
                    <input 
                      type="date" 
                      value={formData.end_on} 
                      onChange={(e) => setFormData({...formData, end_on: e.target.value})} 
                      className="w-full border-2 border-slate-50 bg-[#f8fafc] rounded-2xl px-8 py-5 font-bold text-slate-600 outline-none focus:bg-white transition-all shadow-sm" 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-24 pt-10 border-t border-slate-200/60">
                <button 
                    type="button" 
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-3 bg-white text-[#1e235a] border border-slate-200 px-10 py-4 rounded-2xl font-black shadow-sm hover:bg-slate-50 transition-all active:scale-95"
                >
                    <span className="text-lg group-hover:-translate-x-1 transition-transform duration-300">←</span>
                    <span className="text-[11px] uppercase tracking-[0.2em]">Буцах</span>
                </button>
                <button 
                    type="button"
                    onClick={handleUpdate} 
                    disabled={loading}
                    className="bg-[#3b18e3] text-white px-16 py-5 rounded-[1.5rem] font-black text-xs shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest active:scale-95"
                >
                    {loading ? "Түр хүлээнэ үү..." : "Өөрчлөлтийг хадгалах"}
                </button>
            </div>
          </div>
        </main>
      </div>

      {/* SUCCESS MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-[#1e235a]/40 backdrop-blur-xl z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] p-12 text-center max-w-sm w-full shadow-2xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-8 text-white text-4xl mx-auto shadow-lg shadow-green-100">✓</div>
            <h3 className="text-2xl font-black text-[#1e235a] mb-3 uppercase tracking-tight">Амжилттай!</h3>
            <p className="text-slate-400 text-[10px] font-bold mb-10 uppercase tracking-widest leading-relaxed">Хичээлийн мэдээлэл <br /> амжилттай шинэчлэгдлээ.</p>
            <button 
              onClick={() => { setShowModal(false); navigate(`/team1/teacher/courses/${id}`); }} 
              className="w-full py-5 bg-[#1e235a] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-900 transition-all active:scale-95"
            >Ойлголоо</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherSubjectEdit;