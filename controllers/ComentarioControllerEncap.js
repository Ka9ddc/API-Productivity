const IComentarioController = require('./IComentarioController.js');
const Comentario = require('../persistencelayer/persistence/Comentario.js');
const config = require('../config/config.js');
const ComentarioDAO = require('../persistencelayer/dao/' + config.IComentarioDAO);

class ComentarioControllerEncap extends IComentarioController {
  constructor() {
    super();
    this.comentarioDAO = new ComentarioDAO();
  }

  async criar(req, res) {
    try {
      const comentarioPersistence = new Comentario();

      comentarioPersistence.post = req.params.postId;

      comentarioPersistence.texto = req.body.texto;
      comentarioPersistence.autor = req.body.autorId; // em prod deve vir por autenticação
      comentarioPersistence.parent = req.body.parentId || null; // no caso de um reply

      const novoComentario = await this.comentarioDAO.criar(comentarioPersistence);
      res.status(201).json(novoComentario);
    } catch (error) {
      res.status(500).json({ message: "Erro ao criar comentário!", error: error.message });
    }
  }

  async listarPorPost(req, res) {
    try {
      const postId = req.params.postId;
      const comentarios = await this.comentarioDAO.listarPorPost(postId);
      res.status(200).json(comentarios);
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar comentários", error: error.message });
    }
  }

  async deletar(req, res) {
    try {
      const id = req.params.comentarioId;
      const comentarioDeletado = await this.comentarioDAO.deletar(id);
      
      if (!comentarioDeletado) {
        return res.status(404).json({ message: "Comentário não encontrado" });
      }

      res.status(200).json({ message: "Comentário deletado com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: "Erro ao deletar comentário", error: error.message });
    }
  }
  
}

module.exports = ComentarioControllerEncap;
