const express = require('express');
const config = require('../config/config.js');
const IPostController = require('../controllers/' + config.IPostController);

class PostRoutes {
  constructor() {
    this.controller = new IPostController();
    this.router = express.Router(); // achei melhor construir com o router do express.
    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post('/posts', this.controller.criar.bind(this.controller));
    this.router.get('/posts', this.controller.listarTodos.bind(this.controller));
    this.router.get('/posts/:id', this.controller.buscarPorId.bind(this.controller));
    this.router.post('/posts/:id', this.controller.deletar.bind(this.controller));
    this.router.delete('/posts/:id', this.controller.deletar.bind(this.controller));
  }
}

module.exports = PostRoutes;