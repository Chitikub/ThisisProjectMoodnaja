'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  return (
    <div style={{
      position: 'fixed',
      top: '25px',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '0 20px'
    }}>
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px 40px',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        borderRadius: '60px',
        border: '1px solid rgba(109, 40, 217, 0.15)',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.06)',
        width: '100%',
        maxWidth: '1200px',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}>
        
        {/* Logo Section */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ 
              color: '#6D28D9', 
              fontWeight: '900', 
              fontSize: '1.4rem', 
              letterSpacing: '-0.5px',
              transition: 'color 0.3s'
            }}
            onMouseOver={(e) => e.target.style.color = '#A78BFA'}
            onMouseOut={(e) => e.target.style.color = '#6D28D9'}
            >
              MoodLocation V.Demo
            </span>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          {/* ลิงก์ไปยังหน้าคู่มือ (/guide) และหน้าติดต่อ (/contact) */}
          <Link 
            href="/guide" 
            style={{ 
              color: hoveredLink === 'guide' ? '#6D28D9' : '#4B5563', 
              textDecoration: 'none', 
              fontSize: '1rem', 
              fontWeight: '600', 
              transition: '0.3s' 
            }}
            onMouseOver={() => setHoveredLink('guide')}
            onMouseOut={() => setHoveredLink(null)}
          >
            คู่มือใช้งาน
          </Link>

          <Link 
            href="/contact" 
            style={{ 
              color: hoveredLink === 'contact' ? '#6D28D9' : '#4B5563', 
              textDecoration: 'none', 
              fontSize: '1rem', 
              fontWeight: '600', 
              transition: '0.3s' 
            }}
            onMouseOver={() => setHoveredLink('contact')}
            onMouseOut={() => setHoveredLink(null)}
          >
            ติดต่อ
          </Link>
          
          <div style={{ height: '20px', width: '1px', backgroundColor: '#E5E7EB' }}></div>
          
          {/* ปุ่ม Login และ Get Started */}
          <Link 
            href="/login" 
            style={{ 
              color: hoveredButton === 'login' ? '#A78BFA' : '#6D28D9', 
              textDecoration: 'none', 
              fontSize: '1rem', 
              fontWeight: '600', 
              transition: '0.3s' 
            }}
            onMouseOver={() => setHoveredButton('login')}
            onMouseOut={() => setHoveredButton(null)}
          >
            Login
          </Link>

          <Link 
            href="/signup" 
            style={{ 
              color: 'white', 
              backgroundColor: hoveredButton === 'signup' ? '#8B5CF6' : '#6D28D9',
              padding: '12px 30px', 
              borderRadius: '30px', 
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              boxShadow: hoveredButton === 'signup' ? '0 6px 20px rgba(109, 40, 217, 0.4)' : '0 4px 15px rgba(109, 40, 217, 0.25)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={() => setHoveredButton('signup')}
            onMouseOut={() => setHoveredButton(null)}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </div>
  );
}