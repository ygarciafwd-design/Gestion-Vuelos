const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const EstadosPago = sequelize.define('EstadosPago', {
  id_estado_pago: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  nombre_estado: {
    type:      DataTypes.STRING(50),
    allowNull: false,
  },
  descripcion: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName:  'ESTADOS_PAGO',
  timestamps: false,
});

module.exports = EstadosPago;
