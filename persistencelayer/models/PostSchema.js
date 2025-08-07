const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true },
  visualizacoes: { type: Number, default: 0 },
  tags: { type: [String], default: [] },
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Post', PostSchema);