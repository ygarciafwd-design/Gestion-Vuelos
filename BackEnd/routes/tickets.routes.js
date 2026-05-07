const router = require('express').Router();
const { Tickets, Reservas, Vuelos } = require('../models');
const { authenticate } = require('../middlewares/auth.middleware');

// GET /api/tickets/reserva/:id
router.get('/reserva/:id', authenticate, async (req, res, next) => {
  try {
    const tickets = await Tickets.findAll({
      where:   { id_reserva: req.params.id },
      include: [{ model: Vuelos, as: 'vuelo' }],
    });
    return res.json(tickets);
  } catch (err) { next(err); }
});

// GET /api/tickets/:id
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const ticket = await Tickets.findByPk(req.params.id, {
      include: [
        { model: Vuelos,   as: 'vuelo' },
        { model: Reservas, as: 'reserva' },
      ],
    });
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });
    return res.json(ticket);
  } catch (err) { next(err); }
});

module.exports = router;
