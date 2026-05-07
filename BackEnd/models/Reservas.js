const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Reservas = sequelize.define('Reservas', {
  id_reserva: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  codigo_reserva: {
    type:      DataTypes.STRING(20),
    allowNull: false,
    unique:    true,
  },
  fecha_reserva: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
  cantidad_pasajeros: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  precio_total: {
    type:      DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  id_usuario: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_vuelo: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_estado_reserva: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName:  'RESERVAS',
  timestamps: false,
});

module.exports = Reservas;
