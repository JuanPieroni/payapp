import { useState } from 'react';
import { Link } from 'react-router-dom';
import { register } from '../services/api';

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
  success: { background: '#f0fff4', border: '1px solid #9ae6b4', borderRadius: 8, padding: '12px 16px', color: '#276749', fontSize: 13, marginBottom: 16 },
  error: { color: '#e53e3e', fontSize: 13, marginBottom: 12 },
};

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await register(email, password);
      setSuccess(data.message);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrarse');
    }
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>Crear cuenta</h1>
        <p style={s.sub}>Registrate para acceder al evento</p>

        {success && <div style={s.success}>✅ {success}</div>}
        {error && <p style={s.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Email</label>
          <input style={s.input} type="email" placeholder="ejemplo@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label style={s.label}>Contraseña</label>
          <input style={s.input} type="password" placeholder="Mínimo 6 caracteres" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
          <button style={s.btn(loading || !email || !password)} type="submit" disabled={loading || !email || !password}>
            {loading ? 'Registrando...' : 'Crear cuenta'}
          </button>
        </form>

        <div style={s.divider}>o</div>

        <a href={`${import.meta.env.VITE_API_URL}/auth/google`}>
          <button style={s.google}>
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={18} />
            Continuar con Google
          </button>
        </a>

        <p style={s.link}>¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link></p>
      </div>
    </div>
  );
}
