const bcrypt     = require('bcryptjs');
const jwt        = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { Usuarios, AuthTokens, Roles } = require('../models');

// ── POST /api/auth/register ──────────────────────────────────
const register = async (req, res, next) => {
  try {
    const { nombre, apellido, email, contrasena, telefono, id_rol } = req.body;

    const existe = await Usuarios.findOne({ where: { email } });
    if (existe) return res.status(409).json({ error: 'El email ya está registrado' });

    const hash    = await bcrypt.hash(contrasena, 12);
    const usuario = await Usuarios.create({
      nombre, apellido, email,
      contrasena_hash: hash,
      telefono,
      id_rol: id_rol || 2,   // rol cliente por defecto
    });

    const { contrasena_hash, ...datos } = usuario.toJSON();
    return res.status(201).json({ mensaje: 'Usuario registrado', usuario: datos });
  } catch (err) { next(err); }
};

// ── POST /api/auth/login ─────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, contrasena } = req.body;

    const usuario = await Usuarios.findOne({
      where: { email, activo: true },
      include: [{ model: Roles, as: 'rol' }],
    });
    if (!usuario) return res.status(401).json({ error: 'Credenciales inválidas' });

    const ok = await bcrypt.compare(contrasena, usuario.contrasena_hash);
    if (!ok)   return res.status(401).json({ error: 'Credenciales inválidas' });

    // Generar JWT
    const payload = { id_usuario: usuario.id_usuario, id_rol: usuario.id_rol };
    const token   = jwt.sign(payload, process.env.AUTH_SECRET_KEY, {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    });

    const expiracion = new Date();
    expiracion.setHours(expiracion.getHours() + 24);

    await AuthTokens.create({
      token,
      fecha_expiracion: expiracion,
      id_usuario:       usuario.id_usuario,
    });

    await usuario.update({ ultimo_acceso: new Date() });

    const { contrasena_hash, ...datos } = usuario.toJSON();
    return res.json({ token, usuario: datos });
  } catch (err) { next(err); }
};

// ── POST /api/auth/logout ────────────────────────────────────
const logout = async (req, res, next) => {
  try {
    await req.token.update({ activo: false });
    return res.json({ mensaje: 'Sesión cerrada' });
  } catch (err) { next(err); }
};

// ── GET /api/auth/me ─────────────────────────────────────────
const me = async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.usuario.id_usuario, {
      attributes: { exclude: ['contrasena_hash'] },
      include:    [{ model: Roles, as: 'rol' }],
    });
    return res.json(usuario);
  } catch (err) { next(err); }
};

module.exports = { register, login, logout, me };
