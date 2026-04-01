import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

export const sendVerificationEmail = (email, token) =>
  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Verificá tu email',
    html: `<p>Hacé click para verificar tu cuenta:</p>
           <a href="${process.env.BACKEND_URL}/api/auth/verify/${token}">Verificar email</a>`,
  });

export const sendAccessEmail = (email, token) =>
  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: '¡Tu acceso al evento está listo!',
    html: `<p>Tu pago fue confirmado. Ingresá al evento:</p>
           <a href="${process.env.FRONTEND_URL}/acceso/${token}">Acceder al evento</a>`,
  });
