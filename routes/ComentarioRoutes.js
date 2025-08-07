const express = require('express');
const config = require('../config/config.js');
const IComentarioController = require('../controllers/' + config.IComentarioController);

class ComentarioRoutes {
  constructor() {
    this.controller = new IComentarioController();
    this.router = express.Router(); // achei melhor construir com o router do express.
    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post('/posts/:postId/comentarios', this.controller.criar.bind(this.controller));
    this.router.get('/posts/:postId/comentarios', this.controller.listarPorPost.bind(this.controller));
    this.router.delete('/comentarios/:comentarioId', this.controller.deletar.bind(this.controller));
  }
}

module.exports = ComentarioRoutes;