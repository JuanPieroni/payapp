import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';

const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN });

export const createPreference = async (email) => {
  const preference = new Preference(client);
  const response = await preference.create({
    body: {
      items: [{ title: 'Acceso al evento', quantity: 1, unit_price: 1 }],
      payer: { email },
      back_urls: {
        success: `${process.env.FRONTEND_URL}/confirmacion`,
        failure: `${process.env.FRONTEND_URL}/confirmacion`,
        pending: `${process.env.FRONTEND_URL}/confirmacion`,
      },
      auto_return: 'approved',
      notification_url: `${process.env.BACKEND_URL}/api/webhook`,
    },
  });
  return response;
};

export const getPayment = async (paymentId) => {
  const payment = new Payment(client);
  return await payment.get({ id: paymentId });
};
