const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  const Fluxo = sequelize.define('fluxo', {
    id: {
      type: DataTypes.BIGINT, 
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
    },
    seq: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    data: {
      type: DataTypes.DATEONLY, 
      allowNull: true
    },
    hora: {
      type: DataTypes.TIME, 
      allowNull: true
    },
    placa: {
      type: DataTypes.STRING(7),
      allowNull: true
    },
    velMed: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    tamVeic: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    classVeic: {
      type: DataTypes.STRING(3),
      allowNull: true
    },
    pesoBt: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    dataRecebimento: {
      type: DataTypes.DATE, 
      allowNull: true
    },
    equipamentoId: {
      type: DataTypes.INTEGER,
      allowNull: false, 
      references: {
        model: 'equipamento',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'fluxo',
    timestamps: false 
  });

  
  Fluxo.associate = function(models) {
    Fluxo.belongsTo(models.equipamento, {
      foreignKey: 'equipamentoId',
      as: 'equipamento'
    });
  };

  return Fluxo;
};