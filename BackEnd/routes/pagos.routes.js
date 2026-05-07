const router = require('express').Router();
const ctrl   = require('../controllers/pagos.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.post('/',                    authenticate, ctrl.procesarPago);
router.get('/reserva/:id',          authenticate, ctrl.getPagosByReserva);

module.exports = router;
