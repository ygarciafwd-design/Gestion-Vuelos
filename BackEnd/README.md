# ✈️  Airline Backend — API REST con Sequelize + Express

## Estructura del proyecto
```
airline-backend/
├── config/
│   ├── database.js        # Configuración por entorno (dev/test/prod)
│   └── sequelize.js       # Instancia de Sequelize
├── models/
│   ├── index.js           # Carga modelos y define TODAS las asociaciones
│   ├── Roles.js
│   ├── Usuarios.js
│   ├── AuthTokens.js
│   ├── Aviones.js
│   ├── Aeropuertos.js
│   ├── EstadosVuelo.js
│   ├── Vuelos.js
│   ├── EstadosReserva.js
│   ├── Reservas.js
│   ├── EstadosPago.js
│   ├── Pagos.js
│   └── Tickets.js
├── controllers/
│   ├── auth.controller.js
│   ├── vuelos.controller.js
│   ├── reservas.controller.js
│   ├── pagos.controller.js
│   └── crud.controller.js  # Factory CRUD genérico
├── routes/
│   ├── auth.routes.js
│   ├── vuelos.routes.js
│   ├── reservas.routes.js
│   ├── pagos.routes.js
│   ├── tickets.routes.js
│   ├── usuarios.routes.js
│   └── catalogs.routes.js
├── middlewares/
│   ├── auth.middleware.js   # JWT + control de roles
│   └── errorHandler.js
├── seeders/
│   └── initial.js           # Datos iniciales
├── .env.example
├── index.js                 # Punto de entrada
└── package.json
```

---

## 🚀  Instalación y puesta en marcha

### 1. Copiar variables de entorno
```bash
cp .env.example .env
```

### 2. Editar `.env` con tus datos de BD
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=airline_db
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_DIALECT=mysql        # o postgres
JWT_SECRET=un_secreto_muy_largo_y_seguro
```

### 3. Instalar dependencias
```bash
npm install
```

### 4. Crear la base de datos (solo si no existe)
```sql
CREATE DATABASE airline_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Cargar datos iniciales (crea tablas + roles + admin)
```bash
npm run seed
```
> ⚠️  Esto usa `force: true` — borra y recrea todas las tablas.

### 6. Iniciar el servidor
```bash
# Desarrollo con hot-reload
npm run dev

# Producción
npm start
```

---

## 📡  Endpoints disponibles

### Auth
| Método | Ruta               | Descripción              |
|--------|--------------------|--------------------------|
| POST   | /api/auth/register | Registrar usuario        |
| POST   | /api/auth/login    | Iniciar sesión → JWT     |
| POST   | /api/auth/logout   | Invalidar token (🔒)     |
| GET    | /api/auth/me       | Datos del usuario (🔒)   |

### Vuelos
| Método | Ruta             | Descripción                    |
|--------|------------------|--------------------------------|
| GET    | /api/vuelos      | Listar (query: fecha, precio_max) |
| GET    | /api/vuelos/:id  | Detalle con avión y aeropuerto |
| POST   | /api/vuelos      | Crear (🔒 admin)               |
| PUT    | /api/vuelos/:id  | Actualizar (🔒 admin)          |
| DELETE | /api/vuelos/:id  | Eliminar (🔒 admin)            |

### Reservas
| Método | Ruta                       | Descripción               |
|--------|----------------------------|---------------------------|
| GET    | /api/reservas              | Mis reservas (🔒)         |
| GET    | /api/reservas/admin/all    | Todas (🔒 admin)          |
| GET    | /api/reservas/:id          | Detalle (🔒)              |
| POST   | /api/reservas              | Crear reserva (🔒)        |
| PUT    | /api/reservas/:id/cancelar | Cancelar (🔒)             |

### Pagos
| Método | Ruta                    | Descripción                       |
|--------|-------------------------|-----------------------------------|
| POST   | /api/pagos              | Procesar pago → genera tickets (🔒) |
| GET    | /api/pagos/reserva/:id  | Pagos de una reserva (🔒)         |

### Tickets
| Método | Ruta                        | Descripción          |
|--------|-----------------------------|----------------------|
| GET    | /api/tickets/reserva/:id    | Tickets de reserva (🔒) |
| GET    | /api/tickets/:id            | Detalle ticket (🔒)  |

### Catálogos
```
GET/POST/PUT/DELETE  /api/aeropuertos
GET/POST/PUT/DELETE  /api/aviones
GET                  /api/estados-vuelo
GET                  /api/estados-reserva
GET                  /api/estados-pago
GET/POST/PUT         /api/roles          (🔒 admin)
GET/PUT/DELETE       /api/usuarios       (🔒 admin)
```

---

## 🔐  Autenticación

Todos los endpoints marcados con 🔒 requieren header:
```
Authorization: Bearer <token>
```

---

## 🛠  Dialectos soportados

Cambia `DB_DIALECT` en `.env`:
- `mysql`
- `postgres`
- `sqlite`
- `mssql`

Para SQLite no necesitas servidor, solo pon:
```env
DB_DIALECT=sqlite
DB_NAME=./airline.sqlite
```
Y agrega el driver: `npm install sqlite3`

---

## 👤  Credenciales admin iniciales
```
Email:     admin@airline.com
Contraseña: Admin123!
```
