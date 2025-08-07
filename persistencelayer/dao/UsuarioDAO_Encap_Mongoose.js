const IUsuarioDAO = require('./IUsuarioDAO.js');
const UsuarioModel = require('../models/UsuarioSchema.js');

class UsuarioDAO_Encap_Mongoose extends IUsuarioDAO {
  constructor() {
    super();
  }

  async criar(usuarioPersistence) {
    const novoUsuario = await UsuarioModel.create(usuarioPersistence.toJSON());
    return novoUsuario;
  }

  async buscarPorId(id) {
    const usuario = await UsuarioModel.findById(id);
    return usuario;
  }

  async atualizar(usuarioPersistence) {
    const dataToUpdate = usuarioPersistence.toJSON();
    delete dataToUpdate.senha;
    delete dataToUpdate.email;

    const usuarioAtualizado = await UsuarioModel.findByIdAndUpdate(
      usuarioPersistence.id,
      dataToUpdate,
      { new: true }
    );
    return usuarioAtualizado;
  }
}
module.exports = UsuarioDAO_Encap_Mongoose;