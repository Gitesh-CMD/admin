import React from 'react';
import { Database, Activity, Shield } from 'lucide-react';

const DashboardPage = () => {
  return (
    <div style={{ padding: '1.5rem 0' }}>
      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="clay-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            padding: '14px',
            background: 'var(--accent-blue-light)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Database color="var(--accent-blue)" size={22} />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '2px' }}>Active Vaults</p>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800' }}>0</h3>
          </div>
        </div>

        <div className="clay-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            padding: '14px',
            background: '#e8faf0',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Shield color="#22c55e" size={22} />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '2px' }}>Security Status</p>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#22c55e' }}>Optimal</h3>
          </div>
        </div>

        <div className="clay-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            padding: '14px',
            background: '#fff8e6',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Activity color="#f59e0b" size={22} />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '2px' }}>System Health</p>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800' }}>100%</h3>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="clay-card" style={{
        minHeight: '380px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '24px',
          background: 'var(--bg-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
          boxShadow: 'inset 4px 4px 8px rgba(0, 0, 0, 0.04), inset -4px -4px 8px rgba(255, 255, 255, 0.9)'
        }}>
          <Shield size={36} color="var(--accent-blue)" style={{ opacity: 0.4 }} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
          Waiting for System Integration
        </h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', lineHeight: '1.6', fontSize: '0.9rem' }}>
          The dashboard is initialized and secured. Connect your Express API to begin managing vault data.
        </p>
        <button className="clay-btn" style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
          Configure API
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
