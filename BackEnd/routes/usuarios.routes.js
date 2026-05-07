const router   = require('express').Router();
const bcrypt   = require('bcryptjs');
const { Usuarios, Roles } = require('../models');
const { authenticate, authorize } = require('../middlewares/auth.middleware');

const adminOnly = [authenticate, authorize('admin')];

// GET  /api/usuarios  (admin)
router.get('/', ...adminOnly, async (req, res, next) => {
  try {
    const users = await Usuarios.findAll({
      attributes: { exclude: ['contrasena_hash'] },
      include:    [{ model: Roles, as: 'rol' }],
    });
    return res.json(users);
  } catch (err) { next(err); }
});

// GET  /api/usuarios/:id  (admin)
router.get('/:id', ...adminOnly, async (req, res, next) => {
  try {
    const user = await Usuarios.findByPk(req.params.id, {
      attributes: { exclude: ['contrasena_hash'] },
      include:    [{ model: Roles, as: 'rol' }],
    });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    return res.json(user);
  } catch (err) { next(err); }
});

// PUT  /api/usuarios/:id  (admin o propio usuario)
router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const esAdmin = req.rol?.nombre_rol === 'admin';
    const esPropioUsuario = req.usuario.id_usuario === parseInt(req.params.id);
    if (!esAdmin && !esPropioUsuario)
      return res.status(403).json({ error: 'Acceso denegado' });

    const user = await Usuarios.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const { contrasena, ...resto } = req.body;
    if (contrasena) resto.contrasena_hash = await bcrypt.hash(contrasena, 12);

    await user.update(resto);
    const { contrasena_hash, ...datos } = user.toJSON();
    return res.json(datos);
  } catch (err) { next(err); }
});

// DELETE /api/usuarios/:id  (admin)
router.delete('/:id', ...adminOnly, async (req, res, next) => {
  try {
    const user = await Usuarios.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    await user.update({ activo: false });
    return res.json({ mensaje: 'Usuario desactivado' });
  } catch (err) { next(err); }
});

module.exports = router;
