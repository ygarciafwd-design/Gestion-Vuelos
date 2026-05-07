const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Pagos = sequelize.define('Pagos', {
  id_pago: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  monto: {
    type:      DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  metodo_pago: {
    type:      DataTypes.STRING(50),
    allowNull: false,
  },
  fecha_pago: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
  numero_transaccion: {
    type:      DataTypes.STRING(100),
    allowNull: true,
    unique:    true,
  },
  id_reserva: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_estado_pago: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName:  'PAGOS',
  timestamps: false,
});

module.exports = Pagos;
