import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdLogin } from 'react-icons/md';
import api from '../services/api';
import Button from '../components/Button';
import '../styles/Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post('/auth/login', { email, senha });
      localStorage.setItem('token', res.data.token);
      navigate('/Index');
    } catch {
      setErro('Email ou senha inválidos.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">
          <h1>📚 Sistema de Notas</h1>
          <p>Acesse com suas credenciais</p>
        </div>
        <div className="login-field">
          <label>Email</label>
          <input type="email" placeholder="seu@email.com"
            value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="login-field">
          <label>Senha</label>
          <input type="password" placeholder="********"
            value={senha} onChange={e => setSenha(e.target.value)} />
        </div>
        {erro && <div className="login-error">{erro}</div>}
        <Button label="Entrar" onClick={handleLogin}
          variant="primary" fullWidth icon={MdLogin} />
        <p className="login-footer">Sistema Escolar © {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}