const router = require('express').Router();
const crud   = require('../controllers/crud.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  Aeropuertos, Aviones, Roles,
  EstadosVuelo, EstadosReserva, EstadosPago,
} = require('../models');

const adminOnly = [authenticate, authorize('admin')];

// Aeropuertos
const aeroCtrl = crud(Aeropuertos);
router.get('/aeropuertos',         aeroCtrl.getAll);
router.get('/aeropuertos/:id',     aeroCtrl.getById);
router.post('/aeropuertos',        ...adminOnly, aeroCtrl.create);
router.put('/aeropuertos/:id',     ...adminOnly, aeroCtrl.update);
router.delete('/aeropuertos/:id',  ...adminOnly, aeroCtrl.remove);

// Aviones
const avCtrl = crud(Aviones);
router.get('/aviones',             aeroCtrl.getAll.bind(null), avCtrl.getAll);
router.get('/aviones',             avCtrl.getAll);
router.get('/aviones/:id',         avCtrl.getById);
router.post('/aviones',            ...adminOnly, avCtrl.create);
router.put('/aviones/:id',         ...adminOnly, avCtrl.update);
router.delete('/aviones/:id',      ...adminOnly, avCtrl.remove);

// Roles (solo admin)
const rolesCtrl = crud(Roles);
router.get('/roles',               authenticate, authorize('admin'), rolesCtrl.getAll);
router.post('/roles',              ...adminOnly, rolesCtrl.create);
router.put('/roles/:id',           ...adminOnly, rolesCtrl.update);

// Estados
const evCtrl  = crud(EstadosVuelo);
const erCtrl  = crud(EstadosReserva);
const epCtrl  = crud(EstadosPago);

router.get('/estados-vuelo',       evCtrl.getAll);
router.get('/estados-reserva',     erCtrl.getAll);
router.get('/estados-pago',        epCtrl.getAll);

module.exports = router;
