import React, { useState } from 'react';
import { Editor } from '@tinymce/tinymce-react'; 

const TeacherCreate = () => {
  const [activeTab, setActiveTab] = useState('video');
  const [textContent, setTextContent] = useState('');
  const [showModal, setShowModal] = useState(false);
  const tinymceOptions = {
    height: 300,
    menubar: false,
    plugins: [
      'advlist autolink lists link image charmap print preview anchor',
      'searchreplace visualblocks code fullscreen',
      'insertdatetime media table paste code help wordcount'
    ],
    toolbar:
      'undo redo | formatselect | bold italic backcolor | \
      alignleft aligncenter alignright alignjustify | \
      bullist numlist outdent indent | removeformat | help',
    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
  };

  return (
    <div className="flex min-h-screen bg-[#F3F4F6] font-sans">

      <aside className="w-64 bg-[#1A1C4B] text-white flex flex-col shrink-0">
        <div className="p-6 flex flex-col items-center border-b border-gray-700">
          <div className="w-16 h-16 bg-white rounded-2xl mb-4 flex items-center justify-center p-2 shadow-lg">
            <img src="/team1/logo-must.png" alt="MUST" className="w-full object-contain" />
          </div>
          <p className="text-[10px] text-center uppercase tracking-wider opacity-80">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>
        <nav className="flex-1 space-y-3 p-4">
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

      <main className="flex-1 overflow-y-auto">

        <header className="h-16 bg-[#1e235a] flex items-center justify-end px-10 shadow-md border-b border-white/10 sticky top-0 z-20">
          <div className="flex items-center gap-8">
            <div className="relative cursor-pointer hover:scale-110 transition-transform">
              <img src="/team1/notification.png" alt="notification" className="w-5 h-5 brightness-0 invert" />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10 text-white">
              <span className="font-medium text-sm">Золбоо Төмөрболд</span>
              <div className="w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden shadow-sm">
                <img src="/team1/user.png" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-10">
          <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-[#1A1C4B] mb-8">Шинэ хичээл бүртгэх</h1>

            <div className="grid grid-cols-12 gap-8 mb-8">

              <div className="col-span-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 aspect-square text-center cursor-pointer hover:bg-gray-100 transition">
                  <span className="text-2xl mb-2 text-gray-400">➕</span>
                  <span className="font-semibold text-gray-700">Зураг хуулах</span>
                  <span className="text-[10px] text-gray-400 mt-2 leading-tight">PNG эсвэл JPG (max 5MB)</span>
                </div>
              </div>

  
              <div className="col-span-8 grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Хичээлийн нэр</label>
                  <input type="text" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500 bg-gray-50 focus:bg-white transition" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Эхлэх огноо</label>
                  <input type="date" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500 bg-gray-50 focus:bg-white transition" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Дуусах огноо</label>
                  <input type="date" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500 bg-gray-50 focus:bg-grey transition" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Ангилал</label>
                  <div className="relative">
                    <select className="w-full border rounded-md p-2 appearance-none outline-none focus:ring-1 ring-blue-500 bg-gray-20 cursor-pointer">
                      <option>Сонгох</option>
                    </select>
                    <img src="/team1/down.png" alt='' className="absolute right-2 top-3 w-4 h-4 pointer-events-none opacity-50" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Хичээлийн товч агуулга</h3>
              
              {/* Tab Navigation */}
              <div className="flex gap-2 mb-6">
                <TabButton 
                  active={activeTab === 'video'} 
                  onClick={() => setActiveTab('video')} 
                  icon="/team1/youtube.png" 
                  label="Видео" 
                />
                <TabButton 
                  active={activeTab === 'text'} 
                  onClick={() => setActiveTab('text')} 
                  icon="/team1/text.png" 
                  label="Текст" 
                />
                <TabButton 
                  active={activeTab === 'ppt'} 
                  onClick={() => setActiveTab('ppt')} 
                  icon="/team1/ppt.png" 
                  label="PPT" 
                />
              </div>
              
              <div className="min-h-[300px] border border-gray-100 rounded-xl overflow-hidden shadow-inner">
                {activeTab === 'text' ? (
                  <div className="p-1 animate-fadeIn">
                    <Editor
                      apiKey='YOUR_TINYMCE_API_KEY' 
                      init={tinymceOptions}
                      value={textContent}
                      onEditorChange={(content) => setTextContent(content)}
                    />
                  </div>
                ) : (
                  <div className="p-12 flex flex-col items-center justify-center text-center animate-fadeIn">
                    <img src="/team1/computing.png" alt='' className="w-16 h-16 mb-4 opacity-80" />
                    <h4 className="text-xl font-bold text-gray-800">
                      {activeTab === 'video' ? 'Видео файл нэмэх' : 'PPT файл нэмэх'}
                    </h4>
                    <p className="text-sm text-gray-500 mt-2">Файл чирж оруулах эсвэл дээр дарж оруулна уу.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex justify-end gap-4 border-t pt-6">
              <button className="px-10 py-2.5 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-gray-200 transition">
                Цуцлах
              </button>
              <button onClick={() => setShowModal(true)} className="px-10 py-2.5 bg-[#4A148C] text-white rounded-lg font-bold hover:shadow-lg hover:opacity-90 transition">
                Бүртгэх
              </button>
            </div>
          </div>
        </div>
      </main>
    {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn">
    <div 
      className="absolute inset-0 bg-white/40 backdrop-blur-md"
      onClick={() => setShowModal(false)} 
    ></div>
    <div className="relative bg-white rounded-[40px] p-12 max-w-lg w-[90%] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] text-center border border-gray-100 transition-all scale-100">
      <div className="w-24 h-24 bg-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100">
         <span className="text-white text-5xl font-light">✓</span>
      </div>
      <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Амжилттай хадгалагдлаа!
      </h2>
      <p className="text-gray-500 text-lg mb-10 font-medium">
        Хичээл амжилттай бүртгэгдлээ.
      </p>
      <button 
        onClick={() => setShowModal(false)}
        className="w-full py-4 bg-[#4318FF] text-white rounded-2xl font-bold text-xl hover:bg-[#3311db] transition-all shadow-lg shadow-indigo-100 active:scale-95">
        Ойлголоо
      </button>
    </div>
  </div>
)}
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
      active ? 'bg-[#4A148C] text-white shadow-md' : 'bg-gray-50 text-gray-500 border border-gray-200 hover:bg-white'
    }`}>
    <img src={icon} alt='' className={`w-5 h-5 ${active ? 'brightness-0 invert' : ''}`} />
    {label}
  </button>
);

export default TeacherCreate;