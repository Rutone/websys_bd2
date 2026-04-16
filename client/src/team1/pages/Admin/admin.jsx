import React, { useState, useEffect } from 'react';
import { schoolAPI, userAPI, extractItems } from  "../../connections/api"; 

const SystemAdminDashboard = () => { 
  const [activeTab, setActiveTab] = useState('schools'); // 'schools' эсвэл 'users'
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Модал болон засварлах өгөгдөл
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // --- 1. ӨГӨГДӨЛ ТАТАХ ---
  const loadData = async () => {
    setLoading(true);
    try {
      let res;
      if (activeTab === 'schools') {
        res = await schoolAPI.getAll();
      } else {
        res = await userAPI.getAll();
      }
      setData(extractItems(res));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [activeTab]);

 // --- 2. УСТГАХ ҮЙЛДЭЛ (Сайжруулсан хувилбар) ---
const handleDelete = async (id) => {
  // 1. Устгахын өмнө баталгаажуулалт авах
  const message = activeTab === 'schools' 
    ? "Энэ сургуулийг устгахдаа итгэлтэй байна уу?" 
    : "Энэ хэрэглэгчийг системээс хасахдаа итгэлтэй байна уу?";

  if (!window.confirm(message)) return;

  try {
    if (activeTab === 'schools') {
      // Сургууль устгах
      await schoolAPI.delete(id);
      alert("Сургуулийн мэдээлэл амжилттай устгагдлаа.");
    } else {
      // 2. АЮУЛГҮЙ БАЙДАЛ: Өөрийгөө устгахаас сэргийлэх
      // Нэвтэрсэн хэрэглэгчийн ID-г localStorage эсвэл Context-оос шалгаж болно
      const currentUser = JSON.parse(localStorage.getItem("user_info")); // Хэрэв user_info хадгалсан бол
      if (currentUser && currentUser.id === id) {
        alert("Та өөрийнхөө бүртгэлийг устгах боломжгүй!");
        return;
      }

      // Хэрэглэгч устгах [/users/:user_id] 
      await userAPI.delete(id);
      alert("Хэрэглэгчийн бүртгэл амжилттай устгагдлаа.");
    }

    // 3. Өгөгдлийг шинэчлэх
    loadData();
  } catch (err) {
    // 4. Алдааг илүү тодорхой харуулах
    const errorMsg = err.message.includes("403") 
      ? "Танд энэ үйлдлийг хийх эрх байхгүй байна."
      : "Устгахад алдаа гарлаа: " + err.message;
      
    alert(errorMsg);
  }
};

 // --- 3. ХАДГАЛАХ ҮЙЛДЭЛ (Зассан хэсэг) ---
const handleSave = async (e) => {
  e.preventDefault();
  // ... (өмнөх логик)
  try {
    let newItem; // Шинээр ирсэн өгөгдлийг барих
    if (activeTab === 'schools') {
      if (editingItem) await schoolAPI.update(editingItem.id, payload);
      else newItem = await schoolAPI.create(payload); 
    } else {
      if (editingItem) await userAPI.update(editingItem.id, payload);
      else newItem = await userAPI.create(payload);
    }

    setModalOpen(false);
    setEditingItem(null);
    
    // loadData-г await хийж, өгөгдөл иртэл хүлээх
    await loadData(); 
    
    alert("Амжилттай хадгалагдлаа!");
  } catch (err) {
    alert("Алдаа гарлаа: " + err.message);
  }
};
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-10 font-sans text-slate-900">
      {/* HEADER SECTION */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <span className="text-indigo-600 font-black tracking-[0.2em] text-xs uppercase">System Controller</span>
          <h1 className="text-5xl font-black tracking-tighter mt-2">LMS.<span className="text-indigo-600">ADMIN</span></h1>
        </div>
        
        <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
          <TabBtn active={activeTab === 'schools'} onClick={() => setActiveTab('schools')}>Сургууль</TabBtn>
          <TabBtn active={activeTab === 'users'} onClick={() => setActiveTab('users')}>Хэрэглэгч</TabBtn>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* ACTION BAR */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold capitalize">{activeTab === 'schools' ? 'Сургуулийн жагсаалт' : 'Хэрэглэгчийн жагсаалт'}</h2>
          <button 
            onClick={() => { setEditingItem(null); setModalOpen(true); }}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
          >
            <span className="text-xl">+</span> {activeTab === 'schools' ? 'Сургууль нэмэх' : 'Хэрэглэгч нэмэх'}
          </button>
        </div>

        {/* DATA TABLE */}
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
          {loading ? (
            <div className="p-20 text-center font-bold text-slate-400 animate-pulse">Мэдээллийг шинэчилж байна...</div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr className="text-left text-[11px] uppercase font-black text-slate-400 tracking-widest">
                  <th className="px-8 py-5">Мэдээлэл</th>
                  <th className="px-8 py-5">Нэмэлт</th>
                  <th className="px-8 py-5 text-right">Үйлдэл</th>
                </tr>
              </thead>

              
              <tbody className="divide-y divide-slate-50">
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="font-bold text-slate-800">{item.name || `${item.first_name} ${item.last_name}`}</div>
                      <div className="text-xs text-slate-400 font-mono mt-1">{item.id}</div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-sm text-slate-500">{item.email || `Эрэмбэ: ${item.priority}`}</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => { setEditingItem(item); setModalOpen(true); }}
                          className="p-2 hover:bg-white rounded-lg text-indigo-600 shadow-sm border border-transparent hover:border-slate-100"
                        >
                          ✎ Засах
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 hover:bg-rose-50 rounded-lg text-rose-500"
                        >
                          🗑 Устгах
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* DYNAMIC MODAL (For both School and User) */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] p-10 w-full max-w-lg shadow-2xl relative">
            <h2 className="text-3xl font-black mb-8 tracking-tighter">
              {editingItem ? 'Мэдээлэл засах' : 'Шинээр бүртгэх'}
            </h2>
            
            <form onSubmit={handleSave} className="space-y-5">
              {activeTab === 'schools' ? (
                <>
                  <InputField label="Сургуулийн нэр" name="name" defaultValue={editingItem?.name} required />
                  <InputField label="Лого URL" name="picture" defaultValue={editingItem?.picture} />
                  <InputField label="Эрэмбэ" name="priority" type="number" defaultValue={editingItem?.priority || 0} />
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Овог" name="last_name" defaultValue={editingItem?.last_name} required />
                    <InputField label="Нэр" name="first_name" defaultValue={editingItem?.first_name} required />
                  </div>
                  <InputField label="Имэйл" name="email" type="email" defaultValue={editingItem?.email} required />
                  <InputField label="Нууц үг" name="password" type="password" placeholder={editingItem ? "****" : "Нууц үг"} required={!editingItem} />
                </>
              )}

              <div className="flex gap-4 mt-8">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600">Болих</button>
                <button type="submit" className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-200">
                  ХАДГАЛАХ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- КОМПОНЕНТУУД ---
const TabBtn = ({ active, children, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${active ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
  >
    {children}
  </button>
);

const InputField = ({ label, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <input {...props} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium" />
  </div>
);

export default SystemAdminDashboard;