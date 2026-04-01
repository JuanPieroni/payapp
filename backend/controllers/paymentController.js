import Payment from '../models/Payment.js';
import { createPreference, getPayment } from '../services/mercadoPagoService.js';
import { generateToken } from '../services/tokenService.js';

export const initPayment = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email requerido' });

  try {
    const preference = await createPreference(email);
    await Payment.findOneAndUpdate(
      { email },
      { email, status: 'pending', accessGranted: false },
      { upsert: true, new: true }
    );
    res.json({ url: preference.init_point });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear preferencia de pago' });
  }
};

export const handleWebhook = async (req, res) => {
  const { type, data } = req.body;
  if (type !== 'payment') return res.sendStatus(200);

  try {
    const mpPayment = await getPayment(data.id);
    if (mpPayment.status !== 'approved') return res.sendStatus(200);

    const email = mpPayment.payer?.email;
    const paymentId = String(mpPayment.id);

    const existing = await Payment.findOne({ paymentId });
    if (existing) return res.sendStatus(200);

    const token = generateToken();
    await Payment.findOneAndUpdate(
      { email },
      { paymentId, status: 'approved', token, accessGranted: true },
      { upsert: true, new: true }
    );

    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: 'Error procesando webhook' });
  }
};
