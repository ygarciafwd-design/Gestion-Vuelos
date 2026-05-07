const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Usuarios = sequelize.define('Usuarios', {
  id_usuario: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  nombre: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  apellido: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type:      DataTypes.STRING(150),
    allowNull: false,
    unique:    true,
    validate:  { isEmail: true },
  },
  contrasena_hash: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  telefono: {
    type:      DataTypes.STRING(20),
    allowNull: true,
  },
  fecha_registro: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
  ultimo_acceso: {
    type:      DataTypes.DATE,
    allowNull: true,
  },
  activo: {
    type:         DataTypes.BOOLEAN,
    allowNull:    false,
    defaultValue: true,
  },
  id_rol: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName:  'USUARIOS',
  timestamps: false,
});

module.exports = Usuarios;
