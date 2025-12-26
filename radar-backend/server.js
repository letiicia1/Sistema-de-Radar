const http = require('http');
const app = require('./app');
const { sequelize } = require('./models');

const port = 3000;

const server = http.createServer(app);

server.listen(port);
