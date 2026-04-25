import React, { useState } from 'react';
import { Lock, User as UserIcon, ShieldCheck } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const envId = import.meta.env.VITE_ADMIN_ID;
    const envPass = import.meta.env.VITE_ADMIN_PASSWORD;

    if (userId === envId && password === envPass) {
      onLogin({ name: 'Super Admin', id: userId });
    } else {
      setError('Invalid Access Credentials');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem'
    }}>
      {/* Parallax Blobs */}
      <div className="parallax-container">
        <div className="parallax-blob blob-1"></div>
        <div className="parallax-blob blob-2"></div>
        <div className="parallax-blob blob-3"></div>
      </div>

      {/* Header Section */}
      <div style={{
        textAlign: 'center',
        marginBottom: '2.5rem',
        animation: 'fadeInDown 0.6s ease-out'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '0.75rem',
          color: 'var(--accent-blue)'
        }}>
          <ShieldCheck size={38} strokeWidth={2.2} />
          <h1 style={{
            fontSize: '2.2rem',
            fontWeight: '800',
            letterSpacing: '-1px',
            background: 'linear-gradient(135deg, var(--accent-blue), #2563eb)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Secure Vault
          </h1>
        </div>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.95rem',
          fontWeight: '400'
        }}>
          Authorized Admin Access Only
        </p>
      </div>

      {/* Login Card */}
      <div className="clay-card" style={{
        width: '100%',
        maxWidth: '420px',
        animation: 'fadeInUp 0.6s ease-out 0.15s both'
      }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h2 style={{
            fontSize: '1.4rem',
            fontWeight: '700',
            color: 'var(--text-main)'
          }}>
            Sign In
          </h2>
          <div style={{
            width: '40px',
            height: '4px',
            background: 'linear-gradient(90deg, var(--accent-blue), #60a5fa)',
            margin: '10px auto 0',
            borderRadius: '2px'
          }}></div>
        </div>

        <form onSubmit={handleSubmit} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          {/* Admin ID */}
          <div style={{ position: 'relative' }}>
            <UserIcon
              size={18}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--accent-blue)'
              }}
            />
            <input
              type="text"
              placeholder="Admin Identity"
              className="clay-input"
              style={{ paddingLeft: '46px' }}
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div style={{ position: 'relative' }}>
            <Lock
              size={18}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--accent-blue)'
              }}
            />
            <input
              type="password"
              placeholder="Access Token"
              className="clay-input"
              style={{ paddingLeft: '46px' }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Error */}
          {error && (
            <p style={{
              color: '#e53e3e',
              fontSize: '0.85rem',
              textAlign: 'center',
              background: '#fff5f5',
              padding: '10px 14px',
              borderRadius: '12px',
              border: '1px solid #fed7d7'
            }}>
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="clay-btn"
            style={{
              marginTop: '0.5rem',
              width: '100%',
              padding: '14px',
              fontSize: '1rem'
            }}
          >
            Unlock Vault
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
