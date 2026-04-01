# 🎯 TRACKER — Plataforma de Acceso a Evento por Pago (Zoom)

> Última actualización: 2025-07-14
> Estado general: 🟡 AUTH COMPLETO — PENDIENTE CONFIGURAR .ENV Y PROBAR

---

## 📍 ¿Dónde estamos ahora?

**Fase actual:** `9 — Pendiente: configurar variables de entorno y probar flujo completo`

Todo el código está escrito. Backend completo (auth, pagos, webhook, acceso). Frontend completo (register, login, dashboard, confirmación, acceso).
El siguiente paso es completar el `.env` del backend con las credenciales reales y probar el flujo de punta a punta.

---

## ✅ Progreso por Fase

| Fase | Descripción | Estado |
|------|-------------|--------|
| 0 | Definición del proyecto y tracker | ✅ Hecho |
| 1 | Estructura de carpetas y archivos base | ✅ Hecho |
| 2 | Backend: servidor Express + MongoDB | ✅ Hecho |
| 3 | Backend: integración Mercado Pago | ✅ Hecho |
| 4 | Backend: webhook + validación de pago | ✅ Hecho |
| 5 | Backend: endpoint de acceso con token | ✅ Hecho |
| 6 | Frontend: landing page + formulario email | ✅ Hecho |
| 7 | Frontend: redirección a pago | ✅ Hecho |
| 8 | Frontend: página de confirmación y acceso | ✅ Hecho |
| 9 | Testing con ngrok + sandbox Mercado Pago | ⬜ Pendiente |
| 10 | (Opcional) Panel admin para pagos manuales | ⬜ Pendiente |
| 11 | (Opcional) Envío de email con Nodemailer | ⬜ Pendiente |
| 12 | Deploy a producción | ⬜ Pendiente |

---

## 🗂️ Estructura Objetivo del Proyecto

```
pay-app/
├── backend/
│   ├── controllers/
│   │   ├── paymentController.js
│   │   └── accessController.js
│   ├── routes/
│   │   ├── paymentRoutes.js
│   │   └── accessRoutes.js
│   ├── services/
│   │   ├── mercadoPagoService.js
│   │   └── tokenService.js
│   ├── models/
│   │   └── Payment.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── ConfirmationPage.jsx
│   │   │   └── AccessPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
│
└── TRACKER.md
```

---

## 🔄 Flujo Principal (referencia rápida)

```
Usuario → email → /create-payment → URL Mercado Pago
→ Pago → Webhook → backend verifica → guarda en DB
→ genera token → usuario accede a /access/:token → link Zoom
```

---

## 🧩 Endpoints Backend

| Método | Ruta | Descripción | Estado |
|--------|------|-------------|--------|
| POST | `/create-payment` | Crea preferencia MP, devuelve URL | ⬜ |
| POST | `/webhook` | Recibe notif MP, valida, guarda token | ⬜ |
| GET | `/access/:token` | Valida token, devuelve link Zoom | ⬜ |
| GET | `/admin/payments` | Lista pagos (opcional) | ⬜ |
| POST | `/admin/approve/:id` | Aprueba pago manual (opcional) | ⬜ |

---

## 🗃️ Modelo de Datos (MongoDB)

```js
// Payment.js
{
  email: String,
  paymentId: String,          // ID de Mercado Pago
  status: "pending" | "approved" | "rejected",
  token: String,              // UUID único para acceso
  accessGranted: Boolean,
  createdAt: Date
}
```

---

## 🔑 Variables de Entorno (.env)

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pay-app
MP_ACCESS_TOKEN=<tu_access_token_mercado_pago>
MP_WEBHOOK_SECRET=<tu_webhook_secret>
ZOOM_LINK=<link_privado_zoom>
TOKEN_SECRET=<string_random_seguro>
FRONTEND_URL=http://localhost:5173
```

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Base de datos | MongoDB + Mongoose |
| Pagos | Mercado Pago SDK |
| Tokens | UUID (crypto) |
| Email (opcional) | Nodemailer |
| Testing local | ngrok |

---

## 📋 Próximo Paso Inmediato

### ▶️ FASE 9 — Testing con ngrok + sandbox Mercado Pago

**Acciones a realizar:**

1. Completar el `.env` del backend con tus credenciales reales de sandbox MP
2. Levantar MongoDB local o configurar MongoDB Atlas
3. Correr el backend: `npm run dev` en `/backend`
4. Correr el frontend: `npm run dev` en `/frontend`
5. Exponer el backend con ngrok: `ngrok http 3000`
6. Pegar la URL de ngrok en MP como webhook: `https://xxxx.ngrok.io/api/webhook`
7. Hacer un pago de prueba con tarjeta sandbox de MP

**Credenciales sandbox MP:** https://www.mercadopago.com.ar/developers/es/docs/your-integrations/test/accounts

---

## 🐛 Problemas Conocidos / Decisiones Pendientes

| # | Tema | Decisión |
|---|------|----------|
| 1 | ¿MongoDB Atlas o local? | ⬜ Decidir |
| 2 | ¿Expiración de tokens? | ⬜ Decidir (recomendado: 24-48h) |
| 3 | ¿Validación manual de transferencias? | ✅ Sí: el usuario declara que transfirió, queda pendiente hasta validación manual desde panel admin |
| 4 | ¿Envío de email automático? | ⬜ Decidir |
| 5 | ¿Deploy en Railway, Render, o VPS? | ⬜ Decidir |

---

## 📝 Log de Sesiones

| Fecha | Qué se hizo | Próximo paso |
|-------|-------------|--------------|
| 2025-07-14 | Definición completa del proyecto, creación del TRACKER | Fase 1: estructura base |
| 2025-07-14 | Fase 1-8 completadas: estructura, backend completo (server, modelo, rutas, controllers, services), frontend completo (App, páginas, api.js), .env ambos lados | Fase 9: testing con ngrok + sandbox MP |
| 2025-07-14 | Rediseño visual páginas. Métodos de pago: MP y tarjeta. | - |
| 2025-07-14 | Auth completo: registro, verificación email, login, logout, Google OAuth, JWT httpOnly cookie. Modelos User+Payment, controllers, routes, middleware, passport, emailService, Dashboard, RegisterPage, LoginPage. | Configurar .env y probar flujo completo |

---

## 💡 Cómo usar este tracker

1. Al empezar una sesión: leer **"¿Dónde estamos ahora?"** y **"Próximo Paso Inmediato"**
2. Al terminar una sesión: actualizar la tabla de progreso, el log y el próximo paso
3. Marcar fases completadas con ✅ en la tabla de progreso
4. Anotar decisiones tomadas en "Problemas Conocidos"
