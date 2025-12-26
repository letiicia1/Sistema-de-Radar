const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); 
const { usuario } = require('../models');
require('dotenv').config();

module.exports = {

async Login(req, res) {
    try {
      const { login, senha } = req.body;

      const    Usuario = await usuario.findOne({ where: { login } });

      if (!Usuario) {
        return res.status(401).json({ error: 'usuário não encontrado' });
      }

   
      if (!Usuario.ativo) {
        return res.status(403).json({ error: 'Acesso negado: Sua conta está inativa.' });
      }

  
      const senhaValida = await bcrypt.compare(senha, Usuario.senha);

      if (!senhaValida) {
        return res.status(401).json({ error: 'Senha incorreta' });
      }

      
      const token = jwt.sign({ id: Usuario.id }, process.env.JWT_SECRET || 'secreta123', {
        expiresIn: '8h',
      });

      
      return res.json({
        user: { 
            id: Usuario.id, 
            nome: Usuario.nome, 
            login: Usuario.login,
            ativo: Usuario.ativo 
        },
        token,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro no login' });
    }
  },

 
  async register(req, res) {
    try {
      const { nome, login, senha, ativo} = req.body;

     
      const usuarioExistente = await usuario.findOne({ where: { login } });
      if (usuarioExistente) {
        return res.status(400).json({ error: 'login já cadastrado' });
      }

      
      const senhaHash = await bcrypt.hash(senha, 10);

      const novousuario = await usuario.create({
        nome,
        login,
        ativo,
        senha: senhaHash,
      });

      
      return res.status(201).json({
        message: 'usuário criado com sucesso!',
        user: {
          id: novousuario.id,
          nome: novousuario.nome,
          login: novousuario.login,
            ativo: novousuario.ativo
        }
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao cadastrar usuário' });
    }
  }
};