const { Pagos, Reservas, Tickets, EstadosPago } = require('../models');
const { v4: uuidv4 } = require('uuid');
const sequelize = require('../config/sequelize');

// POST /api/pagos
const procesarPago = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { id_reserva, metodo_pago } = req.body;

    const reserva = await Reservas.findByPk(id_reserva, { transaction: t, lock: true });
    if (!reserva) { await t.rollback(); return res.status(404).json({ error: 'Reserva no encontrada' }); }
    if (reserva.id_usuario !== req.usuario.id_usuario) {
      await t.rollback(); return res.status(403).json({ error: 'Acceso denegado' });
    }
    if (reserva.id_estado_reserva !== 1) {
      await t.rollback(); return res.status(400).json({ error: 'La reserva no está en estado pendiente' });
    }

    const numero_transaccion = 'TXN-' + uuidv4().replace(/-/g, '').toUpperCase().slice(0, 16);

    const pago = await Pagos.create({
      monto:              reserva.precio_total,
      metodo_pago,
      numero_transaccion,
      id_reserva,
      id_estado_pago:    2,  // completado
    }, { transaction: t });

    // Confirmar reserva
    await reserva.update({ id_estado_reserva: 2 }, { transaction: t }); // confirmada

    // Generar tickets por pasajero
    const tickets = [];
    for (let i = 0; i < reserva.cantidad_pasajeros; i++) {
      tickets.push({
        numero_ticket:  'TKT-' + uuidv4().split('-')[0].toUpperCase(),
        numero_asiento: `${Math.floor(Math.random() * 30) + 1}${['A','B','C','D'][i % 4]}`,
        clase:          'Económica',
        codigo_qr:      uuidv4(),
        id_reserva,
        id_vuelo: reserva.id_vuelo,
      });
    }
    const ticketsCreados = await Tickets.bulkCreate(tickets, { transaction: t });

    await t.commit();
    return res.status(201).json({ pago, tickets: ticketsCreados });
  } catch (err) { await t.rollback(); next(err); }
};

// GET /api/pagos/reserva/:id
const getPagosByReserva = async (req, res, next) => {
  try {
    const pagos = await Pagos.findAll({
      where:   { id_reserva: req.params.id },
      include: [{ model: EstadosPago, as: 'estadoPago' }],
    });
    return res.json(pagos);
  } catch (err) { next(err); }
};

module.exports = { procesarPago, getPagosByReserva };
