const styles = {
  page: { minHeight: '100vh', background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', textAlign: 'center' },
  icon: { fontSize: 52, marginBottom: 16 },
  title: { margin: '0 0 12px', fontSize: 22, fontWeight: 700, color: '#1a1a2e' },
  text: { color: '#666', fontSize: 14, lineHeight: 1.7 },
};

export default function ConfirmationPage() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.icon}>⏳</div>
        <h1 style={styles.title}>Verificando tu pago</h1>
        <p style={styles.text}>
          Recibimos tu solicitud. En cuanto se confirme el pago,
          recibirás el link de acceso al evento en tu email.
        </p>
        <p style={{ ...styles.text, marginTop: 16, color: '#aaa', fontSize: 12 }}>
          Podés cerrar esta ventana.
        </p>
      </div>
    </div>
  );
}
