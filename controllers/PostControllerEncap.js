const IPostController = require('./IPostController.js');
const Post = require('../persistencelayer/persistence/Post.js');
const config = require('../config/config.js');
const PostDAO = require('../persistencelayer/dao/' + config.IPostDAO);

class PostControllerEncap extends IPostController {
  constructor() {
    super();
    this.postDAO = new PostDAO();
  }

  async criar(req, res) {
    try {
      const postPersistence = new Post();
      postPersistence.titulo = req.body.titulo;
      postPersistence.descricao = req.body.descricao;
      postPersistence.tags = req.body.tags;
      postPersistence.autor = req.body.autorId;

      const novoPost = await this.postDAO.criar(postPersistence);
      res.status(201).json(novoPost);
    } catch (error) {
      res.status(500).json({ message: "Erro ao criar post", error: error.message });
    }
  }

  async listarTodos(req, res) {
    try {
      const posts = await this.postDAO.listarTodos();
      res.status(200).json(posts);
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar posts", error: error.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const id = req.params.id;
      await this.postDAO.incrementarVisualizacao(id);
      const post = await this.postDAO.buscarPorId(id);

      if (!post) {
        return res.status(404).json({ message: "Post não encontrado!" });
      }
      res.status(200).json(post);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar post!", error: error.message });
    }
  }

  async deletar(req, res) {
    try {
      const id = req.params.id
      const postDeletado = await this.postDAO.deletar(id);

      if(!postDeletado) {
        return res.status(404).json({ message: "Post não encontrado!"});
      }

      res.status(200).json({ message: "Post deletado com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: "Erro ao deletar post", error: error.message});
    }
  }
}

module.exports = PostControllerEncap;