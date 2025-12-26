const { equipamento } = require('../models');
const { Op } = require('sequelize'); 

module.exports = {
  async index(req, res) {
    try {
  
      const { codigo, faixa, ativo, integrador } = req.query;

      const where = {};

      if (codigo) {
        where.codigo = codigo; 
      }

      if (faixa) {
        where.faixa = faixa;
      }

      if (ativo !== undefined) {
        where.ativo = (ativo === 'true' || ativo === '1');
      }

      if (integrador) {
        where.integradorId = integrador; 
      }

      const equipamentos = await equipamento.findAll({
      where: where,
      order: [['id', 'ASC']],
    
      include: [
        { association: 'municipio', attributes: ['descricao', 'uf'] }, 
        { association: 'integrador', attributes: ['nome'] }
      ]
    });

      return res.status(200).json(equipamentos);

    } catch (error) {
      console.error('Erro ao buscar equipamentos:', error);
      return res.status(500).json({ error: 'Erro interno ao buscar equipamentos.' });
    }
  }, 

  async criar(req, res) {
    try {
      
      const novoEquipamento = await equipamento.create(req.body);
      
      return res.status(201).json(novoEquipamento);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao criar equipamento' });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params; 

      
      const item = await equipamento.findByPk(id);
      if (!item) {
        return res.status(404).json({ error: 'Equipamento não encontrado' });
      }

      
      await item.update(req.body);

      return res.json(item); 
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao atualizar' });
    }
  },

  
  async deletar(req, res) {
    try {
      const { id } = req.params;

      
      const item = await equipamento.findByPk(id);
      if (!item) {
        return res.status(404).json({ error: 'Equipamento não encontrado' });
      }

      
      await item.destroy();

      return res.json({ message: 'Equipamento deletado com sucesso!' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao deletar' });
    }
  },

  async show(req, res) {
        try {
            const { id } = req.params;

            
            const equipamentoEncontrado = await equipamento.findByPk(id, {
              
                include: [
                    { association: 'municipio', attributes: ['descricao', 'uf'] },
                    { association: 'integrador', attributes: ['nome'] }
                ]
            });

            
            if (!equipamentoEncontrado) {
                return res.status(404).json({ error: 'Equipamento não encontrado' });
            }

            return res.json(equipamentoEncontrado);

        } catch (error) {
            console.error('Erro ao buscar equipamento por ID:', error);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
    },

};

