// ============================================================
//  models/index.js  –  Carga todos los modelos y define
//                      las asociaciones según el ERD
// ============================================================
const sequelize     = require('../config/sequelize');

const Roles         = require('./Roles');
const Usuarios      = require('./Usuarios');
const AuthTokens    = require('./AuthTokens');
const Aviones       = require('./Aviones');
const Aeropuertos   = require('./Aeropuertos');
const EstadosVuelo  = require('./EstadosVuelo');
const Vuelos        = require('./Vuelos');
const EstadosReserva = require('./EstadosReserva');
const Reservas      = require('./Reservas');
const EstadosPago   = require('./EstadosPago');
const Pagos         = require('./Pagos');
const Tickets       = require('./Tickets');

// ──────────────────────────────────────────
//  ROLES  ↔  USUARIOS
// ──────────────────────────────────────────
Roles.hasMany(Usuarios,   { foreignKey: 'id_rol',     as: 'usuarios' });
Usuarios.belongsTo(Roles, { foreignKey: 'id_rol',     as: 'rol' });

// ──────────────────────────────────────────
//  USUARIOS  ↔  AUTH_TOKENS
// ──────────────────────────────────────────
Usuarios.hasMany(AuthTokens,   { foreignKey: 'id_usuario', as: 'tokens' });
AuthTokens.belongsTo(Usuarios, { foreignKey: 'id_usuario', as: 'usuario' });

// ──────────────────────────────────────────
//  AEROPUERTOS  ↔  VUELOS
// ──────────────────────────────────────────
Aeropuertos.hasMany(Vuelos,     { foreignKey: 'id_aeropuerto', as: 'vuelos' });
Vuelos.belongsTo(Aeropuertos,   { foreignKey: 'id_aeropuerto', as: 'aeropuerto' });

// ──────────────────────────────────────────
//  AVIONES  ↔  VUELOS
// ──────────────────────────────────────────
Aviones.hasMany(Vuelos,   { foreignKey: 'id_avion', as: 'vuelos' });
Vuelos.belongsTo(Aviones, { foreignKey: 'id_avion', as: 'avion' });

// ──────────────────────────────────────────
//  ESTADOS_VUELO  ↔  VUELOS
// ──────────────────────────────────────────
EstadosVuelo.hasMany(Vuelos,   { foreignKey: 'id_estado_vuelo', as: 'vuelos' });
Vuelos.belongsTo(EstadosVuelo, { foreignKey: 'id_estado_vuelo', as: 'estadoVuelo' });

// ──────────────────────────────────────────
//  USUARIOS (admin)  ↔  VUELOS
// ──────────────────────────────────────────
Usuarios.hasMany(Vuelos,   { foreignKey: 'id_admin_creador', as: 'vuelosCreados' });
Vuelos.belongsTo(Usuarios, { foreignKey: 'id_admin_creador', as: 'adminCreador' });

// ──────────────────────────────────────────
//  USUARIOS  ↔  RESERVAS
// ──────────────────────────────────────────
Usuarios.hasMany(Reservas,   { foreignKey: 'id_usuario', as: 'reservas' });
Reservas.belongsTo(Usuarios, { foreignKey: 'id_usuario', as: 'usuario' });

// ──────────────────────────────────────────
//  VUELOS  ↔  RESERVAS
// ──────────────────────────────────────────
Vuelos.hasMany(Reservas,   { foreignKey: 'id_vuelo', as: 'reservas' });
Reservas.belongsTo(Vuelos, { foreignKey: 'id_vuelo', as: 'vuelo' });

// ──────────────────────────────────────────
//  ESTADOS_RESERVA  ↔  RESERVAS
// ──────────────────────────────────────────
EstadosReserva.hasMany(Reservas,   { foreignKey: 'id_estado_reserva', as: 'reservas' });
Reservas.belongsTo(EstadosReserva, { foreignKey: 'id_estado_reserva', as: 'estadoReserva' });

// ──────────────────────────────────────────
//  RESERVAS  ↔  PAGOS
// ──────────────────────────────────────────
Reservas.hasMany(Pagos,   { foreignKey: 'id_reserva', as: 'pagos' });
Pagos.belongsTo(Reservas, { foreignKey: 'id_reserva', as: 'reserva' });

// ──────────────────────────────────────────
//  ESTADOS_PAGO  ↔  PAGOS
// ──────────────────────────────────────────
EstadosPago.hasMany(Pagos,   { foreignKey: 'id_estado_pago', as: 'pagos' });
Pagos.belongsTo(EstadosPago, { foreignKey: 'id_estado_pago', as: 'estadoPago' });

// ──────────────────────────────────────────
//  RESERVAS  ↔  TICKETS
// ──────────────────────────────────────────
Reservas.hasMany(Tickets,   { foreignKey: 'id_reserva', as: 'tickets' });
Tickets.belongsTo(Reservas, { foreignKey: 'id_reserva', as: 'reserva' });

// ──────────────────────────────────────────
//  VUELOS  ↔  TICKETS
// ──────────────────────────────────────────
Vuelos.hasMany(Tickets,   { foreignKey: 'id_vuelo', as: 'tickets' });
Tickets.belongsTo(Vuelos, { foreignKey: 'id_vuelo', as: 'vuelo' });

// ──────────────────────────────────────────
//  Exports
// ──────────────────────────────────────────
module.exports = {
  sequelize,
  Roles,
  Usuarios,
  AuthTokens,
  Aviones,
  Aeropuertos,
  EstadosVuelo,
  Vuelos,
  EstadosReserva,
  Reservas,
  EstadosPago,
  Pagos,
  Tickets,
};
