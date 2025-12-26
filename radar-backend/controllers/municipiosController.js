const { municipio} = require('../models');
const { Op } = require('sequelize'); 

 module.exports = {
  async index(req, res) {
    try {
  
      const where = {};
      const municipios = await municipio.findAll({
      where: where,
      attributes: ['id', 'descricao', 'uf'],
      order: [['id', 'ASC']], });

      return res.status(200).json(municipios);

    } catch (error) {
      console.error('Erro ao buscar municipios:', error);
      return res.status(500).json({ error: 'Erro interno ao buscar municipios.' });
    }
  }, 
}