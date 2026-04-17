import React from "react";
import { useNavigate } from "react-router-dom";

const SchoolInfo = () => {
  const navigate = useNavigate();

  // Сургуулийн өгөгдөл
  const school = {
    name: "Геологи уул уурхайн сургууль",
    totalCourses: 14,
    studentCount: 2690,
    description: `Шинжлэх Ухаан Технологийн Их Сургууль-ийн харьяа Геологи, уул уурхайн сургууль нь Монгол Улсын уул уурхай, геологи, ашигт малтмалын салбарт мэргэжилтэн бэлтгэдэг тэргүүлэх сургуулиудын нэг юм.

Тус сургууль нь геологи, уул уурхайн ашиглалт, ашигт малтмалын баяжуулалт, газрын тос, геофизик, гидрогеологи зэрэг чиглэлээр бакалавр, магистр, докторын түвшний боловсрол олгодог. Оюутнууд онолын мэдлэгээс гадна талбайн судалгаа, лабораторийн шинжилгээ, үйлдвэрлэлийн дадлага хийж практик ур чадвар эзэмшдэг. Монгол орны ашигт малтмалын нөөц судлах, олборлох, боловсруулах технологийг хөгжүүлэх чиглэлээр эрдэм шинжилгээ, судалгааны ажил идэвхтэй явуулдаг бөгөөд уул уурхайн салбарын олон байгууллагатай хамтран ажилладаг.`,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F3F4F6", fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* Sidebar */}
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
          <div className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70 transition-all duration-300 hover:text-white">
            <span>🎓 Миний хичээлүүд</span>
          </div>
          <div className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70 transition-all duration-300 hover:text-white">
            <span>🏢 Ангилал</span>
          </div>
          {/* Active State */}
          <div className="bg-blue-600/20 border-l-4 border-blue-400 p-4 rounded-r-xl flex justify-between items-center cursor-pointer text-sm font-bold">
            <span className="flex items-center gap-3 text-blue-50">🏛️ Сургууль</span>
          </div>
          <div className="p-4 hover:bg-white/10 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-blue-200/70 transition-all duration-300 hover:text-white">
            <span>👤 Профайл</span>
          </div>
        </nav>
      </aside>

      {/* Main Section */}
      <main style={{ flex: 1, overflowY: "auto" }}>
        
        {/* Header */}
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

        {/* Content Area */}
        <div style={{ padding: "40px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            
            {/* Title & Edit Button */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1A1C4B", margin: 0 }}>Сургуулийн мэдээлэл</h1>
              <button
                onClick={() => navigate(`/team1/school/${school.id}/edit`)} // Засах дэлгэц рүү шилжих
                className="flex gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 shadow-sm hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all active:scale-95 group"
              >
                ✏️ Засах
              </button>
            </div>

            {/* School Main Card */}
            <div style={{ background: "white", borderRadius: 16, border: "1px solid #E5E7EB", padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>
                {/* School Image */}
                <div style={{ flexShrink: 0 }}>
                  <div style={{
                    width: 240, height: 180, borderRadius: 12, overflow: "hidden",
                    background: "linear-gradient(135deg, #B0BEC5 0%, #78909C 100%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}>
                    <img 
                      src="/team1/school.jpg" 
                      alt="School" 
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </div>

                {/* Info Rows */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, justifyContent: "center", paddingTop: 8 }}>
                  <InfoRow label="Сургуулийн нэр :" value={school.name} />
                  <InfoRow label="Нийт хичээл:" value={school.totalCourses} />
                  <InfoRow label="Сурагчдын тоо:" value={school.studentCount} />
                </div>
              </div>
            </div>

            {/* Description Card */}
            <div style={{ background: "white", borderRadius: 16, border: "1px solid #E5E7EB", padding: 28, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <span style={{ fontSize: 24 }}>🏫</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1A1C4B", margin: 0 }}>Сургуулийн товч танилцуулга</h3>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: "#374151", margin: 0, textAlign: "justify", whiteSpace: "pre-line" }}>
                {school.description}
              </p>
            </div>

            {/* Back Button */}
            <div className="mt-12 flex justify-left">
              <button 
                onClick={() => navigate(-1)} // Өмнөх хуудас руу буцах
                className="flex items-center gap-2 bg-[#003594] text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-900 transition-all shadow-lg"
              >
                Буцах
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

// Row Component
const InfoRow = ({ label, value }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <span style={{ fontSize: 14, color: "#6B7280", minWidth: 140, fontWeight: 500 }}>{label}</span>
    <span style={{ fontSize: 14, color: "#111827", fontWeight: 600 }}>{value}</span>
  </div>
);

export default SchoolInfo;