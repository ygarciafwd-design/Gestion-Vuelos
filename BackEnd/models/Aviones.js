const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Aviones = sequelize.define('Aviones', {
  id_avion: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  modelo: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  aerolinea: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  capacidad_total: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  anio_fabricacion: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  estado: {
    type:         DataTypes.STRING(50),
    allowNull:    false,
    defaultValue: 'activo',
  },
}, {
  tableName:  'AVIONES',
  timestamps: false,
});

module.exports = Aviones;
