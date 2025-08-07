const IUsuarioController = require('./IUsuarioController.js');
const Usuario = require('../persistencelayer/persistence/Usuario.js');
const config = require('../config/config.js');
const UsuarioDAO = require('../persistencelayer/dao/' + config.IUsuarioDAO);
const bcrypt = require('bcrypt');

const formatarResposta = (usuario) => ({
  id: usuario._id,
  nome: usuario.nome,
  email: usuario.email,
  idade: usuario.idade,
  createdAt: usuario.createdAt,
});

class UsuarioControllerEncap extends IUsuarioController {
  constructor() {
    super();
    this.usuarioDAO = new UsuarioDAO();
  }

  async criar(req, res) {
    try {
      const usuarioPersistence = new Usuario();
      usuarioPersistence.nome = req.body.nome;
      usuarioPersistence.email = req.body.email;
      usuarioPersistence.idade = req.body.idade;

      const senhaHash = await bcrypt.hash(req.body.senha, 10);
      usuarioPersistence.senha = senhaHash;
      
      const novoUsuario = await this.usuarioDAO.criar(usuarioPersistence);
      res.status(201).json(formatarResposta(novoUsuario));
    } catch (error) {
      res.status(500).json({ message: "Erro ao criar usuário", error: error.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const usuario = await this.usuarioDAO.buscarPorId(req.params.id);
      if (!usuario) {
        return res.status(404).json({ message: "Usuário não encontrado" });
      }
      res.status(200).json(formatarResposta(usuario));
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar usuário", error: error.message });
    }
  }

  async atualizar(req, res) {
    try {
      const usuarioPersistence = new Usuario();
      usuarioPersistence.id = req.params.id;
      usuarioPersistence.nome = req.body.nome;
      usuarioPersistence.idade = req.body.idade;
      
      const usuarioAtualizado = await this.usuarioDAO.atualizar(usuarioPersistence);
      if (!usuarioAtualizado) {
        return res.status(404).json({ message: "Usuário não encontrado" });
      }
      res.status(200).json(formatarResposta(usuarioAtualizado));
    } catch (error) {
      res.status(500).json({ message: "Erro ao atualizar usuário", error: error.message });
    }
  }

}

module.exports = UsuarioControllerEncap;