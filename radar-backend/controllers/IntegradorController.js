const { integrador} = require('../models');
const { Op } = require('sequelize'); 

 module.exports = {
  async index(req, res) {
    try {
  
      const where = {};
      const integradores = await integrador.findAll({
      where: where,
      attributes: ['id', 'nome'],
      order: [['id', 'ASC']], });

      return res.status(200).json(integradores);

    } catch (error) {
      console.error('Erro ao buscar integradores:', error);
      return res.status(500).json({ error: 'Erro interno ao buscar integradores.' });
    }
  }, 
}