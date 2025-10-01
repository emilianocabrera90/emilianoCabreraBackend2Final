# Ecommerce Backend + Frontend

Proyecto de Ecommerce completo con backend en **Node.js + Express + MongoDB** y frontend simple en la carpeta `public/`. Incluye autenticación con JWT, roles de usuario/admin, carrito de compras y tickets.

---

## Tecnologías

- **Backend:** Node.js, Express
- **Base de datos:** MongoDB
- **Autenticación:** Passport.js + JWT
- **Frontend:** HTML, CSS, JS (carpeta `public/`)
- **Plantillas:** Handlebars (solo para mails u otras vistas si se desean)
- **Correo:** Nodemailer para recuperación de contraseña

---

## Estructura de carpetas
 
proyecto-ecommerce-backend/
│
├─ src/
│ ├─ controllers/
│ ├─ dtos/
│ ├─ middlewares/
│ ├─ models/
│ ├─ repositories/
│ ├─ routes/
│ ├─ config/
│ └─ app.js
│ └─ server.js
│
├─ public/
│ ├─ index.html
│ ├─ cart.html
│ ├─ login.html
│ ├─ main.js
│ ├─ cart.js
│ ├─ login.js
│ └─ styles.css
│
├─ .env
├─ package.json
└─ README.md



---

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/emilianocabrera90/emilianoCabreraBackend2Final
cd proyecto-ecommerce-backend
