const express = require('express');
const config = require('../config/config.js');
const IUsuarioController = require('../controllers/' + config.IUsuarioController);

class UsuarioRoutes {
  constructor() {
    this.controller = new IUsuarioController();
    this.router = express.Router(); // achei melhor construir com o router do express.
    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post('/usuarios', this.controller.criar.bind(this.controller));
    this.router.get('/usuarios/:id', this.controller.buscarPorId.bind(this.controller));
    this.router.put('/usuarios/:id', this.controller.atualizar.bind(this.controller));
  }
}

module.exports = UsuarioRoutes;