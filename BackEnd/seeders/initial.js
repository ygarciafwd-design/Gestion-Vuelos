// seeders/initial.js  –  Datos iniciales para arrancar el sistema
const bcrypt = require('bcryptjs');
const {
  sequelize, Roles, Usuarios, EstadosVuelo,
  EstadosReserva, EstadosPago,
} = require('../models');

async function seed() {
  await sequelize.sync({ force: true }); // ⚠️  Borra y recrea tablas

  // ── Roles ──────────────────────────────
  await Roles.bulkCreate([
    { nombre_rol: 'admin',    descripcion: 'Administrador del sistema' },
    { nombre_rol: 'cliente',  descripcion: 'Cliente regular' },
    { nombre_rol: 'agente',   descripcion: 'Agente de ventas' },
  ]);

  // ── Estados vuelo ──────────────────────
  await EstadosVuelo.bulkCreate([
    { nombre_estado: 'programado',  descripcion: 'Vuelo programado' },
    { nombre_estado: 'en_vuelo',    descripcion: 'Actualmente en vuelo' },
    { nombre_estado: 'aterrizado',  descripcion: 'Ha aterrizado' },
    { nombre_estado: 'cancelado',   descripcion: 'Vuelo cancelado' },
    { nombre_estado: 'demorado',    descripcion: 'Vuelo demorado' },
  ]);

  // ── Estados reserva ────────────────────
  await EstadosReserva.bulkCreate([
    { nombre_estado: 'pendiente',   descripcion: 'Esperando pago' },
    { nombre_estado: 'confirmada',  descripcion: 'Pago confirmado' },
    { nombre_estado: 'cancelada',   descripcion: 'Reserva cancelada' },
    { nombre_estado: 'completada',  descripcion: 'Viaje completado' },
  ]);

  // ── Estados pago ───────────────────────
  await EstadosPago.bulkCreate([
    { nombre_estado: 'pendiente',   descripcion: 'Pago pendiente' },
    { nombre_estado: 'completado',  descripcion: 'Pago exitoso' },
    { nombre_estado: 'fallido',     descripcion: 'Pago fallido' },
    { nombre_estado: 'reembolsado', descripcion: 'Pago reembolsado' },
  ]);

  // ── Admin inicial ──────────────────────
  const hash = await bcrypt.hash('Admin123!', 12);
  await Usuarios.create({
    nombre:          'Admin',
    apellido:        'Sistema',
    email:           'admin@airline.com',
    contrasena_hash: hash,
    id_rol:          1,
  });

  console.log('✅  Seed completado.');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
