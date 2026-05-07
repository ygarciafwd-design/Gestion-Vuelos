const jwt        = require('jsonwebtoken');
const { Usuarios, AuthTokens } = require('../models');

// ── Verifica JWT y adjunta req.usuario ──────────────────────
const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer '))
      return res.status(401).json({ error: 'Token no proporcionado' });

    const token   = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.AUTH_SECRET_KEY);

    // Verificar que el token sigue activo en BD
    const dbToken = await AuthTokens.findOne({
      where: { token, activo: true, id_usuario: decoded.id_usuario },
    });
    if (!dbToken || new Date() > dbToken.fecha_expiracion)
      return res.status(401).json({ error: 'Token inválido o expirado' });

    const usuario = await Usuarios.findOne({
      where: { id_usuario: decoded.id_usuario, activo: true },
    });
    if (!usuario)
      return res.status(401).json({ error: 'Usuario no encontrado o inactivo' });

    req.usuario = usuario;
    req.token   = dbToken;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido', detalle: err.message });
  }
};

// ── Verifica que el usuario tenga el rol requerido ──────────
const authorize = (...rolesPermitidos) => {
  return async (req, res, next) => {
    const { Roles } = require('../models');
    const rol = await Roles.findByPk(req.usuario.id_rol);
    if (!rol || !rolesPermitidos.includes(rol.nombre_rol))
      return res.status(403).json({ error: 'Acceso denegado' });
    req.rol = rol;
    next();
  };
};

module.exports = { authenticate, authorize };
