import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Menu, X, ChevronDown } from 'lucide-react';

const Header = ({ adminData, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header style={{
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(255, 255, 255, 0.75)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(77, 138, 255, 0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div>
        <h1 style={{
          fontSize: '1.3rem',
          fontWeight: '800',
          color: 'var(--text-main)',
          letterSpacing: '-0.5px',
          lineHeight: 1.2
        }}>
          Admin Dashboard
        </h1>
        <p style={{
          fontSize: '0.7rem',
          color: 'var(--accent-blue)',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginTop: '2px'
        }}>
          Secure Wallet
        </p>
      </div>

      <div ref={menuRef} style={{ position: 'relative' }}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            padding: '8px 14px',
            borderRadius: '16px',
            background: isMenuOpen ? 'var(--accent-blue)' : 'white',
            color: isMenuOpen ? 'white' : 'var(--text-main)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: isMenuOpen
              ? '0 4px 16px rgba(77, 138, 255, 0.35)'
              : '6px 6px 12px rgba(0, 0, 0, 0.06), -6px -6px 12px rgba(255, 255, 255, 0.9)',
            transition: 'all 0.3s ease',
            fontFamily: 'inherit',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}
        >
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '10px',
            background: isMenuOpen ? 'rgba(255,255,255,0.2)' : 'var(--accent-blue-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}>
            {isMenuOpen
              ? <X size={16} color="white" />
              : <Menu size={16} color="var(--accent-blue)" />
            }
          </div>
          <ChevronDown
            size={14}
            style={{
              transform: isMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease'
            }}
          />
        </button>

        {isMenuOpen && (
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 14px)',
            right: 0,
            width: '250px',
            padding: '1.5rem',
            zIndex: 101,
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04), inset 6px 6px 12px rgba(255, 255, 255, 0.8), inset -6px -6px 12px rgba(0, 0, 0, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            animation: 'slideIn 0.25s ease-out forwards'
          }}>
            {/* Profile Info */}
            <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, var(--accent-blue-light), #d0e2ff)',
                margin: '0 auto 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '4px 4px 10px rgba(0, 0, 0, 0.04), inset 2px 2px 4px rgba(255, 255, 255, 0.9)'
              }}>
                <User size={26} color="var(--accent-blue)" />
              </div>
              <p style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-main)' }}>
                {adminData.name}
              </p>
              <p style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                marginTop: '2px',
                background: 'var(--accent-blue-light)',
                display: 'inline-block',
                padding: '2px 10px',
                borderRadius: '8px'
              }}>
                ID: {adminData.id}
              </p>
            </div>

            {/* Divider */}
            <div style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)',
              margin: '1rem 0'
            }}></div>

            {/* Logout button */}
            <button
              onClick={onLogout}
              style={{
                width: '100%',
                padding: '10px 16px',
                borderRadius: '14px',
                border: 'none',
                cursor: 'pointer',
                background: '#fff0f0',
                color: '#e53e3e',
                fontWeight: '600',
                fontSize: '0.85rem',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: 'inset 2px 2px 4px rgba(255,255,255,0.8), inset -2px -2px 4px rgba(0,0,0,0.02)'
              }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(8px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </header>
  );
};

export default Header;
