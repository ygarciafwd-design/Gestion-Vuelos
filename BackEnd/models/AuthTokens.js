const { DataTypes } = require('sequelize');
const sequelize     = require('../config/sequelize');

const AuthTokens = sequelize.define('AuthTokens', {
  id_token: {
    type:          DataTypes.INTEGER,
    primaryKey:    true,
    autoIncrement: true,
  },
  token: {
    type:      DataTypes.STRING(512),
    allowNull: false,
  },
  fecha_creacion: {
    type:         DataTypes.DATE,
    allowNull:    false,
    defaultValue: DataTypes.NOW,
  },
  fecha_expiracion: {
    type:      DataTypes.DATE,
    allowNull: false,
  },
  activo: {
    type:         DataTypes.BOOLEAN,
    allowNull:    false,
    defaultValue: true,
  },
  id_usuario: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName:  'AUTH_TOKENS',
  timestamps: false,
});

module.exports = AuthTokens;
