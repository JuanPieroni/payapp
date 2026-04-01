import { useState } from 'react';
import { createPayment } from '../services/api';

const styles = {
  page: { minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  title: { margin: '0 0 4px', fontSize: 24, fontWeight: 700, color: '#1a1a2e' },
  subtitle: { margin: '0 0 28px', color: '#666', fontSize: 14 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, boxSizing: 'border-box', outline: 'none' },
  methodGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, margin: '20px 0' },
  method: (active) => ({ padding: '14px 8px', borderRadius: 8, border: `2px solid ${active ? '#6c63ff' : '#e0e0e0'}`, background: active ? '#f3f0ff' : '#fafafa', cursor: 'pointer', textAlign: 'center', fontSize: 13, fontWeight: 600, color: active ? '#6c63ff' : '#555', transition: 'all .2s' }),
  methodIcon: { fontSize: 24, display: 'block', marginBottom: 4 },
  btn: (disabled) => ({ width: '100%', padding: '13px', borderRadius: 8, border: 'none', background: disabled ? '#ccc' : '#6c63ff', color: '#fff', fontSize: 16, fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer', marginTop: 4 }),
  error: { color: '#e53e3e', fontSize: 13, marginTop: 10 },
  hint: { fontSize: 12, color: '#aaa', textAlign: 'center', marginTop: 12 },
};

const METHODS = [
  { id: 'mp', label: 'Mercado Pago', icon: '💳' },
  { id: 'card', label: 'Tarjeta de crédito', icon: '🏦' },
];

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState('mp');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await createPayment(email);
      window.location.href = data.url;
    } catch {
      setError('Error al iniciar el pago. Intentá de nuevo.');
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Acceso al Evento</h1>
        <p style={styles.subtitle}>Completá tu pago para obtener el link privado de Zoom</p>

        <label style={styles.label}>Tu email</label>
        <input
          style={styles.input}
          type="email"
          placeholder="ejemplo@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label style={{ ...styles.label, marginTop: 20 }}>Método de pago</label>
        <div style={styles.methodGrid}>
          {METHODS.map((m) => (
            <div key={m.id} style={styles.method(method === m.id)} onClick={() => setMethod(m.id)}>
              <span style={styles.methodIcon}>{m.icon}</span>
              {m.label}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <button style={styles.btn(loading || !email)} type="submit" disabled={loading || !email}>
            {loading ? 'Redirigiendo...' : 'Ir a pagar →'}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}
        <p style={styles.hint}>🔒 Pago seguro procesado por Mercado Pago</p>
      </div>
    </div>
  );
}
