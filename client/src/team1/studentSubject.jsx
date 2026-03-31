import React from 'react';
import { Layout, Menu, Progress, Card, Collapse } from 'lucide-react'; // Жишээ дүрсүүд

const CoursePage = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      
      {/* Sidebar - Зүүн цэс */}
      <aside className="w-64 bg-[#1e1b4b] text-white p-6 flex flex-col space-y-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white rounded-full mb-4 flex items-center justify-center">
             {/* Logo орно */}
             <img src="/logo-must.png" alt="MUST Logo" className="w-12" />
          </div>
          <p className="text-center text-xs font-bold uppercase tracking-wider">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>

        <nav className="flex-1 space-y-4">
          <div className="bg-[#4338ca] p-3 rounded-lg flex justify-between items-center cursor-pointer">
            <span className="flex items-center gap-3">🎓 Хичээл</span>
            <span>▼</span>
          </div>
          <div className="p-3 hover:bg-[#312e81] rounded-lg cursor-pointer flex items-center gap-3">
            🏢 Ангилал
          </div>
          <div className="p-3 hover:bg-[#312e81] rounded-lg cursor-pointer flex items-center gap-3">
            🏛️ Сургууль
          </div>
          <div className="p-3 hover:bg-[#312e81] rounded-lg cursor-pointer flex items-center gap-3">
            👤 Профайл
          </div>
        </nav>
      </aside>

      {/* Main Content - Үндсэн хэсэг */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* Header - Толгой хэсэг */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#1e1b4b]">Хичээлийн мэдээлэл</h1>
          <div className="flex items-center gap-4">
            <div className="relative">🔔</div>
            <div className="flex items-center gap-2">
              <span className="font-medium">Ануужин Гантулга</span>
              <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </header>

        {/* Course Banner - Хичээлийн карт */}
        <div className="bg-white rounded-3xl shadow-sm flex overflow-hidden mb-8 border border-gray-100">
          <div className="w-1/3 bg-gradient-to-r from-blue-900 to-blue-600 p-0 relative">
            <img src="/banner-image.png" alt="Banner" className="object-cover w-full h-full opacity-80" />
          </div>
          <div className="w-2/3 p-8">
            <h2 className="text-3xl font-extrabold text-[#1e1b4b] mb-4">Веб систем ба технологи</h2>
            <div className="space-y-2 text-gray-600 mb-6">
              <p>Багшийн нэр: <span className="font-semibold text-gray-800 ml-2">Золбоо Төмөрболд</span></p>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">📅 01.26 - 05.30</span>
                <span className="flex items-center gap-2">☀️ 16 долоо хоног</span>
              </div>
            </div>
            
            <div className="w-full">
              <div className="flex justify-between mb-2">
                <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[40%]"></div>
                </div>
                <span className="ml-4 font-bold text-gray-700">40%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Section - Товч агуулга */}
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
          <h3 className="text-xl font-bold flex items-center gap-3 mb-4 underline decoration-blue-500 underline-offset-8">
            📝 Хичээлийн товч агуулга
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Веб системийн технологи нь интернетээр дамжуулан компьютерууд хоорондоо харилцаж, өгөгдөл солилцох боломжийг бүрдүүлдэг...
          </p>
        </section>

        {/* Topics Grid - Сэдвийн жагсаалт */}
        <section>
          <h3 className="text-3xl font-bold text-[#1e1b4b] mb-6 text-center">Сэдвийн жагсаалт</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 p-4 rounded-xl flex justify-between items-center shadow-sm cursor-pointer hover:border-blue-400 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="bg-gray-100 text-gray-500 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <span className="text-sm font-semibold">долоо хоног</span>
                </div>
                <span className="text-gray-400 text-xs">▼</span>
              </div>
            ))}
          </div>
        </section>

        {/* Back Button */}
        <button className="mt-12 bg-[#4338ca] text-white px-10 py-3 rounded-xl font-bold hover:bg-[#3730a3] transition-all">
          Буцах
        </button>
      </main>
    </div>
  );
};

export default CoursePage;