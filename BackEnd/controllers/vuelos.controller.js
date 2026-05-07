const { Vuelos, Aeropuertos, Aviones, EstadosVuelo, Usuarios } = require('../models');
const { Op } = require('sequelize');

const include = [
  { model: Aeropuertos,  as: 'aeropuerto' },
  { model: Aviones,      as: 'avion' },
  { model: EstadosVuelo, as: 'estadoVuelo' },
];

// GET /api/vuelos
const getAll = async (req, res, next) => {
  try {
    const { origen, destino, fecha, precio_max } = req.query;
    const where = {};
    if (fecha)      where.fecha_salida = fecha;
    if (precio_max) where.precio_base  = { [Op.lte]: precio_max };

    const vuelos = await Vuelos.findAll({ where, include });
    return res.json(vuelos);
  } catch (err) { next(err); }
};

// GET /api/vuelos/:id
const getById = async (req, res, next) => {
  try {
    const vuelo = await Vuelos.findByPk(req.params.id, { include });
    if (!vuelo) return res.status(404).json({ error: 'Vuelo no encontrado' });
    return res.json(vuelo);
  } catch (err) { next(err); }
};

// POST /api/vuelos  (admin)
const create = async (req, res, next) => {
  try {
    const data = { ...req.body, id_admin_creador: req.usuario.id_usuario };
    const vuelo = await Vuelos.create(data);
    return res.status(201).json(vuelo);
  } catch (err) { next(err); }
};

// PUT /api/vuelos/:id  (admin)
const update = async (req, res, next) => {
  try {
    const vuelo = await Vuelos.findByPk(req.params.id);
    if (!vuelo) return res.status(404).json({ error: 'Vuelo no encontrado' });
    await vuelo.update(req.body);
    return res.json(vuelo);
  } catch (err) { next(err); }
};

// DELETE /api/vuelos/:id  (admin)
const remove = async (req, res, next) => {
  try {
    const vuelo = await Vuelos.findByPk(req.params.id);
    if (!vuelo) return res.status(404).json({ error: 'Vuelo no encontrado' });
    await vuelo.destroy();
    return res.json({ mensaje: 'Vuelo eliminado' });
  } catch (err) { next(err); }
};

module.exports = { getAll, getById, create, update, remove };
