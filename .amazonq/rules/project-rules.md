# Reglas del Proyecto — Plataforma de Acceso a Evento por Pago (Zoom)

## Contexto del Proyecto
Aplicación web para vender acceso a un evento Zoom mediante pago con Mercado Pago.
Stack: React + Vite (frontend), Node.js + Express (backend), MongoDB + Mongoose, Mercado Pago SDK.
Workspace: `c:\Projects\pay-app`

## Estado y Continuidad
- Siempre leer `TRACKER.md` al inicio de cada sesión para saber en qué fase estamos
- Actualizar `TRACKER.md` al final de cada sesión: tabla de progreso, log y próximo paso
- Marcar fases completadas con ✅ en la tabla del tracker

## Estructura de Carpetas
```
pay-app/
├── backend/   → Node.js + Express
├── frontend/  → React + Vite
└── TRACKER.md
```

## Reglas de Código

### General
- Código mínimo y modular, sin verbosidad innecesaria
- Sin comentarios obvios, el código debe ser autoexplicativo
- Sin datos hardcodeados — todo en variables de entorno (.env)
- Manejo de errores en todos los endpoints
- Separar lógica de negocio en `/services`, no en controllers ni routes

### Backend (Node.js + Express)
- Estructura: `routes → controllers → services → models`
- Validar SIEMPRE el pago desde el backend, nunca confiar en el frontend
- Usar `async/await` con try/catch, no callbacks
- Webhook de Mercado Pago: verificar `status === "approved"` consultando la API de MP, no solo el payload
- Usar `paymentId` como campo único para evitar duplicados en webhook
- Tokens de acceso: generar con `crypto.randomUUID()`, guardar en DB asociado al email
- Variables de entorno requeridas: `PORT`, `MONGODB_URI`, `MP_ACCESS_TOKEN`, `ZOOM_LINK`, `FRONTEND_URL`

### Frontend (React + Vite)
- Llamadas a API centralizadas en `src/services/api.js` usando axios
- Rutas con `react-router-dom`: `/`, `/confirmacion`, `/acceso/:token`
- No almacenar el link de Zoom en el frontend, siempre pedirlo al backend con el token
- Sin lógica de validación de pagos en el frontend

### Base de Datos (MongoDB)
- Modelo único: `Payment` con campos: `email`, `paymentId`, `status`, `token`, `accessGranted`, `createdAt`
- Índice único en `paymentId` para evitar duplicados
- Índice único en `token`

### Seguridad
- El link de Zoom NUNCA se expone públicamente
- Tokens únicos por usuario, sin reutilización
- CORS configurado solo para `FRONTEND_URL`
- No loguear datos sensibles (tokens, links)

## Flujo Principal (referencia)
```
email → POST /create-payment → URL MP → pago → webhook
→ verifica con API MP → guarda en DB → genera token
→ GET /access/:token → devuelve link Zoom
```

## Métodos de Pago
- Principal: Mercado Pago (tarjetas, dinero en cuenta, Rapipago)
- Secundario: transferencia/alias → validación manual desde panel admin

## Testing
- Usar ngrok para exponer localhost al webhook de Mercado Pago
- Usar credenciales sandbox de Mercado Pago para pruebas
- Comando ngrok: `ngrok http 3000`

## Lo que NO hacer
- No generar código de deploy hasta que todas las fases estén completas
- No implementar Zoom API avanzada (solo link estático por ahora)
- No agregar autenticación JWT compleja — el token UUID es suficiente
- No usar `var`, solo `const` y `let`
- No instalar dependencias innecesarias
