import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAccess } from '../services/api';

const styles = {
  page: { minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', textAlign: 'center' },
  icon: { fontSize: 52, marginBottom: 16 },
  title: { margin: '0 0 12px', fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  text: { color: '#666', fontSize: 14, marginBottom: 24 },
  btn: { display: 'inline-block', padding: '14px 32px', borderRadius: 8, background: '#6c63ff', color: '#fff', fontWeight: 700, fontSize: 16, textDecoration: 'none' },
  error: { color: '#e53e3e', fontSize: 14 },
};

export default function AccessPage() {
  const { token } = useParams();
  const [zoomLink, setZoomLink] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getAccess(token)
      .then(({ data }) => setZoomLink(data.zoomLink))
      .catch(() => setError('Acceso no válido o no autorizado.'));
  }, [token]);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {!zoomLink && !error && (
          <>
            <div style={styles.icon}>🔄</div>
            <p style={styles.text}>Verificando acceso...</p>
          </>
        )}
        {error && (
          <>
            <div style={styles.icon}>🚫</div>
            <p style={styles.error}>{error}</p>
          </>
        )}
        {zoomLink && (
          <>
            <div style={styles.icon}>🎉</div>
            <h1 style={styles.title}>¡Acceso confirmado!</h1>
            <p style={styles.text}>Tu pago fue verificado. Hacé click para ingresar al evento.</p>
            <a href={zoomLink} target="_blank" rel="noreferrer" style={styles.btn}>
              Ingresar al evento →
            </a>
          </>
        )}
      </div>
    </div>
  );
}
