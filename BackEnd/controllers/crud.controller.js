// Factory que genera controladores CRUD estándar para entidades catálogo
const crudController = (Model, pkField) => ({

  getAll: async (req, res, next) => {
    try {
      const items = await Model.findAll();
      return res.json(items);
    } catch (err) { next(err); }
  },

  getById: async (req, res, next) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: 'Registro no encontrado' });
      return res.json(item);
    } catch (err) { next(err); }
  },

  create: async (req, res, next) => {
    try {
      const item = await Model.create(req.body);
      return res.status(201).json(item);
    } catch (err) { next(err); }
  },

  update: async (req, res, next) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: 'Registro no encontrado' });
      await item.update(req.body);
      return res.json(item);
    } catch (err) { next(err); }
  },

  remove: async (req, res, next) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: 'Registro no encontrado' });
      await item.destroy();
      return res.json({ mensaje: 'Eliminado correctamente' });
    } catch (err) { next(err); }
  },
});

module.exports = crudController;
