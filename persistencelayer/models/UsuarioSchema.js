const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  senha: { type: String, required: true, select: false }, // select: false, boa prática!
  idade: { type: Number },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Usuario', UsuarioSchema);