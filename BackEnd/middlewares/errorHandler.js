// Manejador global de errores
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'SequelizeValidationError') {
    const errores = err.errors.map(e => ({ campo: e.path, mensaje: e.message }));
    return res.status(422).json({ error: 'Validación fallida', detalles: errores });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: 'Registro duplicado', campo: err.errors[0]?.path });
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ error: 'Referencia inválida a registro relacionado' });
  }

  const status = err.status || 500;
  return res.status(status).json({
    error:   err.message || 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
