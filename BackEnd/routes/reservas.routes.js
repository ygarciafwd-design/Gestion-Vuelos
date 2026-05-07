const router = require('express').Router();
const ctrl   = require('../controllers/reservas.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');

router.get('/',              authenticate, ctrl.getMias);
router.get('/admin/all',     authenticate, authorize('admin'), ctrl.getAllAdmin);
router.get('/:id',           authenticate, ctrl.getById);
router.post('/',             authenticate, ctrl.create);
router.put('/:id/cancelar',  authenticate, ctrl.cancelar);

module.exports = router;
