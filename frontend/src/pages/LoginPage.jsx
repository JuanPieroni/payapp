import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';

const s = {
  page: { minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 400, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  title: { margin: '0 0 4px', fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  sub: { margin: '0 0 24px', color: '#888', fontSize: 13 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 5 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, boxSizing: 'border-box', marginBottom: 14 },
  btn: (disabled) => ({ width: '100%', padding: 13, borderRadius: 8, border: 'none', background: disabled ? '#ccc' : '#6c63ff', color: '#fff', fontSize: 15, fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer' }),
  google: { width: '100%', padding: 12, borderRadius: 8, border: '1px solid #ddd', background: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  divider: { textAlign: 'center', color: '#bbb', fontSize: 12, margin: '16px 0' },
  link: { textAlign: 'center', fontSize: 13, color: '#888', marginTop: 16 },
  error: { color: '#e53e3e', fontSize: 13, marginBottom: 12 },
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    }
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>Iniciar sesión</h1>
        <p style={s.sub}>Accedé a tu cuenta para ver el evento</p>

        {error && <p style={s.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Email</label>
          <input style={s.input} type="email" placeholder="ejemplo@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label style={s.label}>Contraseña</label>
          <input style={s.input} type="password" placeholder="Tu contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button style={s.btn(loading || !email || !password)} type="submit" disabled={loading || !email || !password}>
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div style={s.divider}>o</div>

        <a href={`${import.meta.env.VITE_API_URL}/auth/google`}>
          <button style={s.google}>
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={18} />
            Continuar con Google
          </button>
        </a>

        <p style={s.link}>¿No tenés cuenta? <Link to="/register">Registrate</Link></p>
      </div>
    </div>
  );
}
