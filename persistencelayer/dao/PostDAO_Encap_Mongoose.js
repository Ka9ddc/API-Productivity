const IPostDAO = require('./IPostDAO.js');
const PostModel = require('../models/PostSchema.js');
const ComentarioModel = require("../models/ComentarioSchema.js")

class PostDAO_Encap_Mongoose extends IPostDAO {
  constructor() {
    super();
  }

  async criar(postPersistence) {
    const nouvoPost = await PostModel.create(postPersistence.toJSON());
    return nouvoPost;
  }

  async listarTodos() {
    const posts = await PostModel.find().populate('autor', 'nome email');
    return posts;
  }

  async buscarPorId(id) {
    const post = await PostModel.findById(id).populate('autor', 'nome email');
    return post;
  }

  async incrementarVisualizacao(id) {
    await PostModel.findByIdAndUpdate(id, { $inc: { visualizacoes: 1 } });
  }

  async deletar(postId) {
    await ComentarioModel.deleteMany({ post: postId });

    const postDeletado = await PostModel.findByIdAndDelete(postId);
    return postDeletado;
  }
}
module.exports = PostDAO_Encap_Mongoose;