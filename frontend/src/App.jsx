import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('admin_session');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('admin_session', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('admin_session');
  };

  if (loading) return null;

  return (
    <div className="layout-container">
      {/* Global Parallax Background */}
      <div className="parallax-container">
        <div className="parallax-blob blob-1"></div>
        <div className="parallax-blob blob-2"></div>
        <div className="parallax-blob blob-3"></div>
      </div>

      {user ? (
        <>
          <Header adminData={user} onLogout={handleLogout} />
          <main>
            <DashboardPage />
          </main>
          <Footer />
        </>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
