const IComentarioDAO = require('./IComentarioDAO.js');
const ComentarioModel = require('../models/ComentarioSchema.js');

class ComentarioDAO_Encap_Mongoose extends IComentarioDAO {
  constructor() {
    super();
  }

  async criar(comentarioPersistence) {
    const novoComentario = await ComentarioModel.create(comentarioPersistence.toJSON());
    return novoComentario;
  }

  async listarPorPost(postId) {
    const comentarios = await ComentarioModel.find({ post: postId })
      .populate('autor', 'nome')
      .sort({ createdAt: 'asc' });
    return comentarios;
  }

  async deletar(id) {
    const comentarioDeletado = await ComentarioModel.findByIdAndDelete(id);
    return comentarioDeletado;
  }
}
module.exports = ComentarioDAO_Encap_Mongoose;