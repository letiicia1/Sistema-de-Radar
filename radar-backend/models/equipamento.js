const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  const Equipamento = sequelize.define('equipamento', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true 
    },
    codigo: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    faixa: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    tipo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    ativo: {
      type: DataTypes.INTEGER, 
      allowNull: true
    },
    local: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    marca: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    modelo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    velocidadeLimite: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    dataAfericao: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    lacre: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    dataRegistroInmetro: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    numeroInmetro: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    integradorId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    municipioId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'equipamento',
    timestamps: false
  });


  Equipamento.associate = function(models) {
    
    Equipamento.belongsTo(models.municipio, { foreignKey: 'municipioId', as: 'municipio' });
    Equipamento.belongsTo(models.integrador, { foreignKey: 'integradorId', as: 'integrador' });

   
    Equipamento.hasMany(models.fluxo, {
      foreignKey: 'equipamentoId',
      as: 'fluxos' 
    });
  };

  return Equipamento;
}