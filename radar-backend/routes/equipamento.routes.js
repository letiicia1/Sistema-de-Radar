const express = require('express');
const router = express.Router();
const equipamentoController = require('../controllers/equipamentoController');
const authMiddleware = require('../middlewares/authMiddleware');
const municipioController = require('../controllers/municipiosController');
const integradorController = require('../controllers/IntegradorController');

router.use(authMiddleware);

router.get('/equipamentos', equipamentoController.index);
router.post('/equipamentos', equipamentoController.criar);
router.put('/equipamentos/:id', equipamentoController.atualizar);
router.delete('/equipamentos/:id', equipamentoController.deletar);
router.get('/municipios', municipioController.index);
router.get('/integradores', integradorController.index);
router.get('/equipamentos/:id', equipamentoController.show);

module.exports = router;