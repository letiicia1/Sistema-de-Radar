const { fluxo, equipamento, Sequelize } = require('../models');
const { Op } = Sequelize;

module.exports = {

  async pesquisar(req, res) {
    try {
      const { 
        dataInicio, dataFim, 
        horaInicio, horaFim, 
        codigo, faixa, placa 
      } = req.query;

  
      if (!dataInicio && !dataFim && !horaInicio && !horaFim && !codigo && !faixa && !placa) {
        return res.status(400).json({ 
          error: 'É necessário informar pelo menos um filtro (data, hora, código, faixa ou placa).' 
        });
      }

      const whereFluxo = {};
      const whereEquipamento = {};

      
      if (dataInicio && dataFim) {
        whereFluxo.data = { [Op.between]: [dataInicio, dataFim] };
      } else if (dataInicio) {
        whereFluxo.data = { [Op.gte]: dataInicio };
      }


      if (horaInicio && horaFim) {
        whereFluxo.hora = { [Op.between]: [horaInicio, horaFim] };
      }

      
      if (placa) {
        whereFluxo.placa = { [Op.like]: `%${placa}%` };
      }

      if (codigo) whereEquipamento.codigo = codigo;
      if (faixa) whereEquipamento.faixa = faixa;

      const resultados = await fluxo.findAll({
        where: whereFluxo,
        limit: 30, 
        include: [
          {
            model: equipamento,
            as: 'equipamento',
            where: Object.keys(whereEquipamento).length > 0 ? whereEquipamento : undefined,
            attributes: ['codigo', 'local', 'faixa'] 
          }
        ],
        order: [['data', 'DESC'], ['hora', 'DESC']]
      });

      return res.json(resultados);

    } catch (error) {
      console.error('Erro ao pesquisar fluxos:', error);
      return res.status(500).json({ error: 'Erro interno ao pesquisar fluxos.' });
    }
  },


  async analise(req, res) {
    try {
      const { dataInicio, dataFim } = req.query;
      const whereFluxo = {};

     
      if (dataInicio && dataFim) {
        whereFluxo.data = { [Op.between]: [dataInicio, dataFim] };
      }

     
      const relatorio = await fluxo.findAll({
        where: whereFluxo,
        attributes: [
          'equipamentoId',
          [Sequelize.fn('COUNT', Sequelize.col('fluxo.id')), 'quantidade_fluxos']
        ],
        include: [{
          model: equipamento,
          as: 'equipamento',
          attributes: ['codigo', 'local']
        }],
        group: ['equipamentoId'], 
        order: [[Sequelize.literal('quantidade_fluxos'), 'DESC']]
      });

      return res.json(relatorio);

    } catch (error) {
      console.error('Erro na análise de fluxos:', error);
      return res.status(500).json({ error: 'Erro interno na análise de fluxos.' });
    }
  }
};