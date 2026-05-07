const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Vuelos = sequelize.define('Vuelos', {
  id_vuelo: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  codigo_vuelo: {
    type:      DataTypes.STRING(20),
    allowNull: false,
    unique:    true,
  },
  fecha_salida: {
    type:      DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_llegada: {
    type:      DataTypes.DATEONLY,
    allowNull: false,
  },
  hora_salida: {
    type:      DataTypes.TIME,
    allowNull: false,
  },
  hora_llegada: {
    type:      DataTypes.TIME,
    allowNull: false,
  },
  duracion_estimada: {
    type:      DataTypes.INTEGER,   // minutos
    allowNull: false,
  },
  capacidad: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  asientos_disponibles: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  precio_base: {
    type:      DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  id_aeropuerto: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_avion: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_estado_vuelo: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  id_admin_creador: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  fecha_creacion: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName:  'VUELOS',
  timestamps: false,
});

module.exports = Vuelos;
