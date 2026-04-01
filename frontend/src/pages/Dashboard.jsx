import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe, createPayment, logout } from '../services/api';
const s = {
  page: { minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', textAlign: 'center' },
  title: { margin: '0 0 8px', fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  sub: { color: '#888', fontSize: 13, marginBottom: 28 },
  btn: { width: '100%', padding: 13, borderRadius: 8, border: 'none', background: '#6c63ff', color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 },
  logoutBtn: { background: 'none', border: 'none', color: '#aaa', fontSize: 13, cursor: 'pointer', marginTop: 20 },
  methodGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, margin: '20px 0' },
  method: (active) => ({ padding: '14px 8px', borderRadius: 8, border: `2px solid ${active ? '#6c63ff' : '#e0e0e0'}`, background: active ? '#f3f0ff' : '#fafafa', cursor: 'pointer', textAlign: 'center', fontSize: 13, fontWeight: 600, color: active ? '#6c63ff' : '#555' }),
  methodIcon: { fontSize: 24, display: 'block', marginBottom: 4 },
  hint: { fontSize: 12, color: '#aaa', marginTop: 12 },
  error: { color: '#e53e3e', fontSize: 13, marginTop: 10 },
};

const METHODS = [
  { id: 'mp', label: 'Mercado Pago', icon: '💳' },
  { id: 'card', label: 'Tarjeta de crédito', icon: '🏦' },
];

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [method, setMethod] = useState('mp');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getMe()
      .then(({ data }) => setUser(data))
      .catch(() => navigate('/login'));
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePay = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await createPayment(user.email);
      window.location.href = data.url;
    } catch {
      setError('Error al iniciar el pago. Intentá de nuevo.');
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>Hola 👋</h1>
        <p style={s.sub}>{user.email}</p>

        <p style={{ color: '#444', fontSize: 14, marginBottom: 8 }}>
          Para acceder al evento, completá tu pago.
        </p>

        <div style={s.methodGrid}>
          {METHODS.map((m) => (
            <div key={m.id} style={s.method(method === m.id)} onClick={() => setMethod(m.id)}>
              <span style={s.methodIcon}>{m.icon}</span>
              {m.label}
            </div>
          ))}
        </div>

        <button style={s.btn} onClick={handlePay} disabled={loading}>
          {loading ? 'Redirigiendo...' : 'Ir a pagar →'}
        </button>

        {error && <p style={s.error}>{error}</p>}
        <p style={s.hint}>🔒 Pago seguro procesado por Mercado Pago</p>

        <button style={s.logoutBtn} onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </div>
  );
}
