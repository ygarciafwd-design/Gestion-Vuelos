const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Tickets = sequelize.define('Tickets', {
  id_ticket: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  numero_ticket: {
    type:      DataTypes.STRING(50),
    allowNull: false,
    unique:    true,
  },
  numero_asiento: {
    type:      DataTypes.STRING(10),
    allowNull: false,
  },
  clase: {
    type:      DataTypes.STRING(20),
    allowNull: false,
  },
  codigo_qr: {
    type:      DataTypes.STRING(255),
    allowNull: true,
    unique:    true,
  },
  fecha_emision: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
  id_reserva: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_vuelo: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName:  'TICKETS',
  timestamps: false,
});

module.exports = Tickets;
