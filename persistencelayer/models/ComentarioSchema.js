const mongoose = require('mongoose');

const ComentarioSchema = new mongoose.Schema({
  texto: { type: String, required: true },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Comentario', default: null },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Comentario', ComentarioSchema);