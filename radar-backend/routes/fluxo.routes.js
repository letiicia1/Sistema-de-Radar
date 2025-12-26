const express = require('express');
const router = express.Router();
const fluxoController = require('../controllers/fluxoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/fluxos/pesquisar', fluxoController.pesquisar);
router.get('/fluxos/analise',  fluxoController.analise);

module.exports = router;