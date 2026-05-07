require('dotenv').config();
const express      = require('express');
const cors         = require('cors');
const helmet       = require('helmet');
const morgan       = require('morgan');

const { sequelize } = require('./models');
const errorHandler  = require('./middlewares/errorHandler');

// ── Rutas ──────────────────────────────────────────────────
const authRoutes     = require('./routes/auth.routes');
const vuelosRoutes   = require('./routes/vuelos.routes');
const reservasRoutes = require('./routes/reservas.routes');
const pagosRoutes    = require('./routes/pagos.routes');
const ticketsRoutes  = require('./routes/tickets.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const catalogRoutes  = require('./routes/catalogs.routes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares globales ───────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── API Routes ─────────────────────────────────────────────
app.use('/api/auth',      authRoutes);
app.use('/api/vuelos',    vuelosRoutes);
app.use('/api/reservas',  reservasRoutes);
app.use('/api/pagos',     pagosRoutes);
app.use('/api/tickets',   ticketsRoutes);
app.use('/api/usuarios',  usuariosRoutes);
app.use('/api',           catalogRoutes);   // /api/aeropuertos, /api/aviones, etc.

// ── Health check ───────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ── Error handler ──────────────────────────────────────────
app.use(errorHandler);

// ── Iniciar servidor ───────────────────────────────────────
async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅  Conexión a BD establecida');

    // Solo sincroniza sin force en producción (usa migraciones en prod)
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync({ alter: true });
      console.log('✅  Modelos sincronizados');
    }

    app.listen(PORT, () => {
      console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📋  Endpoints disponibles en http://localhost:${PORT}/api`);
    });
  } catch (err) {
    console.error('❌  Error al conectar la BD:', err.message);
    process.exit(1);
  }
}

start();
