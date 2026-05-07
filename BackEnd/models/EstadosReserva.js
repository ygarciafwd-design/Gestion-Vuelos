const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const EstadosReserva = sequelize.define('EstadosReserva', {
  id_estado_reserva: {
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
  tableName:  'ESTADOS_RESERVA',
  timestamps: false,
});

module.exports = EstadosReserva;
