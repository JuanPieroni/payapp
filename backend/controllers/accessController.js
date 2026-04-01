import Payment from '../models/Payment.js';

export const getAccess = async (req, res) => {
  const { token } = req.params;

  try {
    const payment = await Payment.findOne({ token, accessGranted: true });
    if (!payment) return res.status(403).json({ error: 'Acceso no autorizado' });

    res.json({ zoomLink: process.env.ZOOM_LINK });
  } catch (err) {
    res.status(500).json({ error: 'Error al verificar acceso' });
  }
};
