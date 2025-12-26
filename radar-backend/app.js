const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
  res.send("API rodando" );
});

const equipamentoRoutes = require('./routes/equipamento.routes');
const loginRoutes = require('./routes/login.routes');
const fluxoRoutes = require('./routes/fluxo.routes');

app.use(loginRoutes);
app.use(fluxoRoutes);
app.use(equipamentoRoutes);

module.exports = app;
