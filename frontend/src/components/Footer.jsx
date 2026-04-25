import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px'
      }}>
        <ShieldCheck size={14} color="var(--accent-blue)" />
        <span>&copy; {new Date().getFullYear()} Admin Portal</span>
        <span style={{ color: '#cbd5e1' }}>|</span>
        <span style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>Secure Vault v1.0</span>
      </div>
    </footer>
  );
};

export default Footer;
