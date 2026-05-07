const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const Roles = sequelize.define('Roles', {
  id_rol: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  nombre_rol: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  descripcion: {
    type:      DataTypes.TEXT,
    allowNull: true,
  },
  fecha_creacion: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName:  'ROLES',
  timestamps: false,
});

module.exports = Roles;
