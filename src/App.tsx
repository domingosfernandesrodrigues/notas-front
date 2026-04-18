import React, { useState, useEffect } from 'react'; 
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Alunos from './pages/Alunos';
import Notas from './pages/Notas';
import Disciplinas from './pages/Disciplinas';

interface PrivateRouteProps {
  children: React.ReactNode;
}

function PrivateRoute({ children }: PrivateRouteProps) {
  const isAuthenticated = !!localStorage.getItem('token'); 
  return isAuthenticated ? <>{children}</> : <Navigate to="/" />;
}

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };

    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const logout = () => { 
    localStorage.removeItem('token'); 
    setToken(null);
    window.location.href = '/'; 
  };

  const showNav = !!token;

  return (
    <BrowserRouter>
      {showNav && (
        <nav style={{ background: '#1976d2', padding: '10px 20px', display: 'flex', gap: 16, alignItems: 'center' }}>
          <Link to="/index" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
          <Link to="/alunos" style={{ color: '#fff', textDecoration: 'none' }}>Alunos</Link>
          <Link to="/notas" style={{ color: '#fff', textDecoration: 'none' }}>Notas</Link>
          <Link to="/disciplinas" style={{ color: '#fff', textDecoration: 'none' }}>Disciplinas</Link>
          
          <button onClick={logout}
            style={{ marginLeft: 'auto', background: 'transparent', color: '#fff', border: '1px solid #fff', padding: '4px 12px', cursor: 'pointer', borderRadius: '4px' }}>
            Sair
          </button>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/index" element={
          <PrivateRoute>
             <div style={{ textAlign: 'center', marginTop: '80px', fontFamily: 'sans-serif' }}>
               <h1 style={{ color: '#1976d2', fontSize: '2.5rem' }}>Bem-vindo ao Sistema de Notas! 🎓</h1>
               <p style={{ fontSize: '1.3rem', color: '#333', marginTop: '20px' }}>
                 Sinta-se à vontade para <strong>fazer um aluno feliz ou nem tanto assim</strong>...
               </p>
               <div style={{ fontSize: '4rem', marginTop: '30px' }}>😊 | 😢</div>
             </div>
          </PrivateRoute>
        } />

        <Route path="/alunos" element={<PrivateRoute><Alunos /></PrivateRoute>} />
        <Route path="/notas" element={<PrivateRoute><Notas /></PrivateRoute>} />
        <Route path="/disciplinas" element={<PrivateRoute><Disciplinas /></PrivateRoute>} />
        
        <Route path="*" element={<Navigate to={showNav ? "/index" : "/"} />} />
      </Routes>
    </BrowserRouter>
  );
}