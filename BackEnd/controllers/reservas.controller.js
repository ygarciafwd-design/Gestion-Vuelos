const { Reservas, Vuelos, EstadosReserva, Tickets, Pagos } = require('../models');
const { v4: uuidv4 } = require('uuid');
const sequelize = require('../config/sequelize');

const include = [
  { model: Vuelos,         as: 'vuelo' },
  { model: EstadosReserva, as: 'estadoReserva' },
  { model: Tickets,        as: 'tickets' },
  { model: Pagos,          as: 'pagos' },
];

// GET /api/reservas  (mis reservas)
const getMias = async (req, res, next) => {
  try {
    const reservas = await Reservas.findAll({
      where:   { id_usuario: req.usuario.id_usuario },
      include,
    });
    return res.json(reservas);
  } catch (err) { next(err); }
};

// GET /api/reservas/:id
const getById = async (req, res, next) => {
  try {
    const reserva = await Reservas.findByPk(req.params.id, { include });
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    // solo el dueño o admin puede verla
    if (reserva.id_usuario !== req.usuario.id_usuario && req.rol?.nombre_rol !== 'admin')
      return res.status(403).json({ error: 'Acceso denegado' });
    return res.json(reserva);
  } catch (err) { next(err); }
};

// POST /api/reservas
const create = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { id_vuelo, cantidad_pasajeros } = req.body;

    const vuelo = await Vuelos.findByPk(id_vuelo, { transaction: t, lock: true });
    if (!vuelo) { await t.rollback(); return res.status(404).json({ error: 'Vuelo no encontrado' }); }
    if (vuelo.asientos_disponibles < cantidad_pasajeros) {
      await t.rollback();
      return res.status(400).json({ error: 'No hay suficientes asientos disponibles' });
    }

    const precio_total  = vuelo.precio_base * cantidad_pasajeros;
    const codigo_reserva = 'RES-' + uuidv4().split('-')[0].toUpperCase();

    const reserva = await Reservas.create({
      codigo_reserva,
      cantidad_pasajeros,
      precio_total,
      id_usuario:        req.usuario.id_usuario,
      id_vuelo,
      id_estado_reserva: 1,  // pendiente
    }, { transaction: t });

    await vuelo.update(
      { asientos_disponibles: vuelo.asientos_disponibles - cantidad_pasajeros },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json(reserva);
  } catch (err) { await t.rollback(); next(err); }
};

// PUT /api/reservas/:id/cancelar
const cancelar = async (req, res, next) => {
  try {
    const reserva = await Reservas.findByPk(req.params.id, {
      include: [{ model: Vuelos, as: 'vuelo' }],
    });
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    if (reserva.id_usuario !== req.usuario.id_usuario)
      return res.status(403).json({ error: 'Acceso denegado' });

    await reserva.update({ id_estado_reserva: 3 }); // cancelada
    await reserva.vuelo.update({
      asientos_disponibles: reserva.vuelo.asientos_disponibles + reserva.cantidad_pasajeros,
    });
    return res.json({ mensaje: 'Reserva cancelada', reserva });
  } catch (err) { next(err); }
};

// GET /api/admin/reservas  (admin – todas)
const getAllAdmin = async (req, res, next) => {
  try {
    const reservas = await Reservas.findAll({ include });
    return res.json(reservas);
  } catch (err) { next(err); }
};

module.exports = { getMias, getById, create, cancelar, getAllAdmin };
