const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const EstadosVuelo = sequelize.define('EstadosVuelo', {
  id_estado_vuelo: {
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
  tableName:  'ESTADOS_VUELO',
  timestamps: false,
});

module.exports = EstadosVuelo;
