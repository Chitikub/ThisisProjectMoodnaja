// src/app/page.js
'use client';
import { useState } from 'react';

const fadeInAnimation = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [clickedMood, setClickedMood] = useState(null);

  const moods = [
    { name: 'สดใส', emoji: '😊', color: '#FCD34D' },
    { name: 'หัวร้อน', emoji: '🔥', color: '#F87171' }, // เปลี่ยนจากโกรธเป็นหัวร้อนให้ดูวัยรุ่น
    { name: 'เบื่อๆ', emoji: '😴', color: '#9CA3AF' },
    { name: 'เหงา', emoji: '💜', color: '#A78BFA' },
    { name: 'เศร้า', emoji: '😢', color: '#60A5FA' }
  ];

  const handleMoodClick = (moodName) => {
    setSearchTerm(moodName);
    setClickedMood(moodName);
    setTimeout(() => setClickedMood(null), 200);
  };

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px',
      minHeight: '100vh',
      backgroundColor: '#FFFFFF',
      background: 'radial-gradient(circle at top, #F5F3FF 0%, #FFFFFF 60%)',
      fontFamily: "'Inter', sans-serif"
    }}>
      <style>{fadeInAnimation}</style>
      
      {/* 1. Header & Intro */}
      <section style={{ textAlign: 'center', padding: '0 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          color: '#1F2937', 
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          marginBottom: '15px',
          fontWeight: '900',
          letterSpacing: '-1px',
          animation: 'fadeIn 0.8s ease-out forwards',
          opacity: 0 
        }}>
          เลือกอารมณ์ของคุณ
        </h1>
        <p style={{ 
          color: '#6B7280', 
          fontSize: '1.2rem', 
          marginBottom: '50px',
          animation: 'fadeIn 0.8s ease-out forwards 0.2s',
          opacity: 0
        }}>
          บอกเราว่าตอนนี้คุณรู้สึกอย่างไร แล้วเราจะพาสถานที่ที่ใช่มาให้คุณ
        </p>

        {/* 2. Mood Grid - พัฒนาให้การ์ดดูพรีเมียมขึ้น */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', 
          gap: '25px',
          maxWidth: '900px',
          margin: '0 auto 60px',
          animation: 'fadeIn 0.8s ease-out forwards 0.4s',
          opacity: 0 
        }}>
          {moods.map((m) => (
            <button 
              key={m.name}
              onClick={() => handleMoodClick(m.name)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '25px 15px',
                border: '1px solid #F3E8FF',
                borderRadius: '30px',
                backgroundColor: 'white',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(109, 40, 217, 0.04)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: clickedMood === m.name ? 'scale(0.92)' : 'scale(1)',
                borderColor: clickedMood === m.name ? '#6D28D9' : '#F3E8FF',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.borderColor = '#6D28D9';
                e.currentTarget.style.boxShadow = `0 15px 30px ${m.color}22`;
              }}
              onMouseOut={(e) => {
                if (clickedMood !== m.name) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#F3E8FF';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(109, 40, 217, 0.04)';
                }
              }}
            >
              <span style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{m.emoji}</span>
              <span style={{ color: '#374151', fontWeight: '700', fontSize: '1.1rem' }}>{m.name}</span>
            </button>
          ))}
        </div>

        {/* 3. Search Bar - ปรับปรุงสีปุ่มให้สวยและตรงตามธีม */}
        <div style={{ 
          position: 'relative', 
          width: '100%',
          maxWidth: '650px', 
          margin: '0 auto',
          animation: 'fadeIn 0.8s ease-out forwards 0.6s',
          opacity: 0 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to left, #6D28D9, transparent)' }}></div>
            <span style={{ margin: '0 15px', color: '#9CA3AF', fontWeight: '500' }}>หรือพิมพ์บอกเรา</span>
            <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, #6D28D9, transparent)' }}></div>
          </div>

          <div style={{ position: 'relative' }}>
            <input 
              type="text" 
              placeholder="เช่น อยากไปนั่งเงียบๆ คนเดียว..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '22px 35px',
                paddingRight: '80px',
                borderRadius: '60px',
                border: '2px solid #F3E8FF',
                fontSize: '1.1rem',
                outline: 'none',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 10px 40px rgba(109, 40, 217, 0.07)',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#6D28D9'}
              onBlur={(e) => e.target.style.borderColor = '#F3E8FF'}
            />
            
            <button 
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '54px',
                height: '54px',
                backgroundColor: '#6D28D9',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 5px 15px rgba(109, 40, 217, 0.3)',
                fontSize: '1.4rem'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#4C1D95';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1) rotate(10deg)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#6D28D9';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1) rotate(0deg)';
              }}
            >
              🔍
            </button>
          </div>
        </div>
      </section>

      {/* 4. Results Section - ตกแต่งให้น่าใช้งานขึ้น */}
      <section style={{ 
        padding: '80px 10%', 
        animation: 'fadeIn 0.8s ease-out forwards 0.8s', 
        opacity: 0,
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{ 
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: '40px',
          border: '2px dashed #E9D5FF',
          transition: 'all 0.5s ease'
        }}>
          {searchTerm ? (
            <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
              <span style={{ fontSize: '3rem' }}>📍</span>
              <h2 style={{ color: '#1F2937', marginTop: '15px' }}>
                กำลังค้นหาสถานที่ที่เหมาะสำหรับอารมณ์ "{searchTerm}"...
              </h2>
              <p style={{ color: '#6B7280' }}>รอสักครู่ เรากำลังคัดเลือกสิ่งที่ดีที่สุดให้คุณ</p>
            </div>
          ) : (
            <div>
              <p style={{ color: '#9CA3AF', fontSize: '1.2rem' }}>
                เลือกอารมณ์ด้านบนเพื่อเริ่มต้นการเดินทางของคุณ
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}