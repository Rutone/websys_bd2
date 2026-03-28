import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  School, 
  User, 
  Plus, 
  UploadCloud, 
  PlayCircle, 
  FileText, 
  Presentation,
  ChevronDown
} from 'lucide-react';

const AddCourseForm = () => {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6] font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1C4B] text-white flex flex-col">
        <div className="p-6 flex flex-col items-center border-b border-gray-700">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2">
             <div className="text-[#1A1C4B] font-bold text-xl">MUST</div>
          </div>
          <p className="text-[10px] text-center uppercase tracking-wider opacity-80">
            Шинжлэх Ухаан Технологийн Их Сургууль
          </p>
        </div>

        <nav className="mt-6 flex-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Хичээл" active />
          <NavItem icon={<Layers size={20} />} label="Ангилал" />
          <NavItem icon={<School size={20} />} label="Сургууль" />
          <NavItem icon={<User size={20} />} label="Профайл" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="h-16 bg-white flex items-center justify-end px-8 gap-4 border-b">
          <span className="text-gray-700 font-medium">Золбоо Төмөрболд</span>
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <User size={24} />
          </div>
        </header>

        {/* Form Area */}
        <div className="p-10">
          <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-[#1A1C4B] mb-8">Шинэ хичээл бүртгэх</h1>

            <div className="grid grid-cols-12 gap-8">
              {/* Image Upload Block */}
              <div className="col-span-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 aspect-square text-center">
                  <Plus className="text-gray-400 mb-2" size={32} />
                  <span className="font-semibold text-gray-700">Зураг хуулах</span>
                  <span className="text-[10px] text-gray-400 mt-2 leading-tight">
                    Зураг оруулна уу PNG эсвэл JPG (max 5MB)
                  </span>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="col-span-8 grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Хичээлийн нэр</label>
                  <input type="text" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Эхлэх огноо</label>
                  <input type="text" placeholder="YYYY-MM-DD" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Дуусах огноо</label>
                  <input type="text" placeholder="YYYY-MM-DD" className="w-full border rounded-md p-2 outline-none focus:ring-1 ring-blue-500" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold mb-1 text-gray-600">Хичээлийн ангилал</label>
                  <div className="relative">
                    <select className="w-full border rounded-md p-2 appearance-none outline-none focus:ring-1 ring-blue-500 bg-white">
                      <option>Сонгох</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-2.5 text-gray-400" size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Хичээлийн товч агуулга</h3>
              
              {/* Tab Buttons */}
              <div className="flex gap-2 mb-4">
                <button className="flex items-center gap-2 bg-[#4A148C] text-white px-4 py-1.5 rounded text-sm">
                  <PlayCircle size={16} /> Видео
                </button>
                <button className="flex items-center gap-2 border text-gray-500 px-4 py-1.5 rounded text-sm hover:bg-gray-50">
                  <FileText size={16} /> Текст
                </button>
                <button className="flex items-center gap-2 border text-gray-500 px-4 py-1.5 rounded text-sm hover:bg-gray-50">
                  <Presentation size={16} /> PPT
                </button>
              </div>

              {/* Upload Dropzone */}
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center text-center">
                <UploadCloud size={48} className="text-gray-400 mb-2" />
                <h4 className="text-xl font-bold text-gray-800">Материал нэмэх</h4>
                <p className="text-sm text-gray-500">Файл чирж оруулах эсвэл дээр дарж оруулна уу.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex justify-end gap-3">
              <button className="px-8 py-2 bg-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-400 transition">
                Цуцлах
              </button>
              <button className="px-8 py-2 bg-[#4A148C] text-white rounded-md font-medium hover:bg-opacity-90 transition">
                Бүртгэх
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Sidebar Item Component
const NavItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-4 px-6 py-4 cursor-pointer transition ${active ? 'bg-blue-600 bg-opacity-20 border-l-4 border-blue-500' : 'hover:bg-white hover:bg-opacity-5'}`}>
    <span className={active ? 'text-blue-400' : 'text-gray-400'}>{icon}</span>
    <span className="font-medium">{label}</span>
    {active && <ChevronDown size={16} className="ml-auto" />}
  </div>
);

export default AddCourseForm;