const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Aeropuertos = sequelize.define('Aeropuertos', {
  id_aeropuerto: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  nombre: {
    type:      DataTypes.STRING(150),
    allowNull: false,
  },
  ciudad: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  pais: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  codigo_de_vuelo: {
    type:      DataTypes.STRING(20),
    allowNull: false,
    unique:    true,
  },
  zona_horaria: {
    type:      DataTypes.STRING(50),
    allowNull: false,
  },
}, {
  tableName:  'AEROPUERTOS',
  timestamps: false,
});

module.exports = Aeropuertos;
