<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="frontend/public/logo-horizontal-dark.svg">
  <img src="frontend/public/logo-horizontal.svg" alt="Recurrent" width="280">
</picture>

<h3>Controla todas tus suscripciones en un solo sitio.</h3>

<p>Apunta lo que pagas cada mes o cada año y mira cuánto se te va de verdad,<br>sin conectar tu banco ni dar datos de pago.</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5">
  <img src="https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white" alt="Prisma 7">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
</p>

<p>
  <a href="#qué-es"><strong>Qué es</strong></a> ·
  <a href="#puesta-en-marcha">Instalar en local</a> ·
  <a href="#hoja-de-ruta">Hoja de ruta</a>
</p>

</div>

---

> [!NOTE]
> Recurrent es un **proyecto de portfolio** en desarrollo activo. Funciona de verdad, con registro y cuentas reales, pero no es un producto comercial.

## Índice

- [Qué es](#qué-es)
- [Stack](#stack)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Puesta en marcha](#puesta-en-marcha)
- [API](#api)
- [Seguridad](#seguridad)
- [Hoja de ruta](#hoja-de-ruta)
- [Autor](#autor)

## Qué es

Netflix, Spotify, iCloud, una licencia anual que ya ni recuerdas… Las suscripciones se acumulan y es fácil perder la cuenta de cuánto suman. Recurrent las reúne en un solo panel:

- **Mensuales y anuales juntas.** Los pagos anuales se reparten entre los 12 meses para que el total al mes sea real.
- **Gasto por categoría.** Qué parte del total se lleva el streaming, el software, la música…
- **Próximos cobros.** La fecha de cada renovación, calculada a partir del día en que empezaste a pagar.
- **Sin datos bancarios.** Solo guarda lo que tú apuntas. Nada se vende y todo se borra con tu cuenta.

## Stack

| Parte             | Tecnologías                                                               |
| ----------------- | ------------------------------------------------------------------------- |
| **Frontend**      | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Zustand, Lucide |
| **Backend**       | Node.js 22, Express 5, TypeScript                                         |
| **Base de datos** | PostgreSQL (Neon) con Prisma 7                                            |
| **Autenticación** | JWT en cookie `httpOnly`, contraseñas con bcrypt                          |
| **Despliegue**    | VPS Debian con Caddy · dominio en Cloudflare                              |

## Estructura del proyecto

```text
recurrent/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # Modelos User y Subscriptions
│   │   └── migrations/
│   └── src/
│       ├── index.ts             # Servidor Express y rutas
│       ├── lib/                 # Cliente de Prisma
│       ├── middlewares/         # Protección de rutas (JWT)
│       ├── routes/              # Login, registro y sesión
│       └── services/            # Generación de tokens
└── frontend/
    ├── public/                  # Logos e ilustraciones
    └── src/
        ├── components/          # Header, Hero, ComoFunciona, Caracteristicas, Footer…
        ├── pages/               # Home, auth (Login, Register) y dashboard
        ├── services/            # Llamadas a la API
        └── store.ts             # Estado global del usuario (Zustand)
```

## Puesta en marcha

### Requisitos

- [Node.js](https://nodejs.org) 22 (la versión está en `.node-version`)
- [pnpm](https://pnpm.io)
- Una base de datos PostgreSQL (en local o gratis en [Neon](https://neon.tech))

### 1. Clonar el repositorio

```bash
git clone https://github.com/ismaelmartinn/recurrent.git
cd recurrent
```

### 2. Backend

```bash
cd backend
pnpm install
```

Crea un archivo `.env` en `backend/`:

```env
DATABASE_URL="postgresql://usuario:contraseña@host/recurrent?sslmode=require"
JWT_SECRET="una-cadena-larga-y-aleatoria"
PORT=3000
```

> [!TIP]
> Puedes generar un `JWT_SECRET` seguro con `openssl rand -base64 48`.

Aplica las migraciones y arranca el servidor:

```bash
pnpm exec prisma migrate dev --config prisma7.config.ts
pnpm dev
```

La API queda en `http://localhost:3000`.

### 3. Frontend

En otra terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

La web queda en `http://localhost:5173`.

## API

Todas las respuestas son JSON. La sesión viaja en una cookie `httpOnly` llamada `recurrent`, así que las peticiones del frontend usan `credentials: "include"`.

| Método | Ruta             | Descripción                              | Sesión |
| ------ | ---------------- | ---------------------------------------- | :----: |
| `POST` | `/auth/register` | Crea una cuenta e inicia sesión          |   —    |
| `POST` | `/auth/login`    | Inicia sesión con email y contraseña     |   —    |
| `POST` | `/auth/logout`   | Cierra la sesión                         |   —    |
| `GET`  | `/auth/me`       | Datos del usuario con la sesión iniciada |   ✅   |

## Seguridad

Es un proyecto personal, pero está hecho como si no lo fuera:

- **Contraseñas con bcrypt.** Nunca se guardan ni se devuelven en texto plano.
- **Sesión en cookie `httpOnly`.** El JavaScript de la página no puede leer el token, lo que limita el daño de un posible XSS.
- **Login sin pistas.** El mismo mensaje y el mismo tiempo de respuesta tanto si el email no existe como si la contraseña es incorrecta (se compara contra un hash falso), para que no se pueda averiguar qué emails están registrados.
- **CORS restringido** al origen del frontend.
- **Datos mínimos.** Solo email, nombre de usuario y contraseña cifrada. Sin nombre real ni datos de pago.

## Hoja de ruta

- [x] Landing page
- [x] Registro, login y sesión con JWT
- [x] Menú de cuenta en el header
- [x] Cuenta demo
- [ ] API de suscripciones (crear, editar, borrar y pausar)
- [ ] Estadísticas: gasto mensual y anual, por categoría y próximos cobros
- [ ] Dashboard
- [ ] Ajustes de la cuenta y borrado de cuenta
- [ ] Avatares predefinidos
- [ ] Avisos por email antes de cada cobro
- [ ] Despliegue en `recurrent.ismartin.com`
- [ ] App de escritorio nativa y app móvil

## Autor

Hecho por **Ismael Martín**, estudiante de Desarrollo de Aplicaciones Web.

[![Portfolio](https://img.shields.io/badge/Portfolio-ismartin.com-0a0a0a)](https://ismartin.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ismaelmartinn-0A66C2?logo=linkedin&logoColor=white)](https://linkedin.com/in/ismaelmartinn)
[![GitHub](https://img.shields.io/badge/GitHub-ismaelmartinn-181717?logo=github&logoColor=white)](https://github.com/ismaelmartinn)

¿Dudas o sugerencias? Escríbeme a [recurrent@ismartin.com](mailto:recurrent@ismartin.com).
