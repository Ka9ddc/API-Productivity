require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const config = require('./config/config.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// conexão com o banco (pode ser passada para outro arquivo)
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log("MongoDB Atlas Conectado com Sucesso!");
}).catch((err) => {
  console.error("Erro ao conectar ao MongoDB Atlas:", err);
  process.exit(1);
});

const UsuarioRoutes = require('./routes/' + config.UsuarioRoutes);
const usuarioRoutes = new UsuarioRoutes();
app.use('/api', usuarioRoutes.router);

const PostRoutes = require('./routes/' + config.PostRoutes);
const postRoutes = new PostRoutes();
app.use('/api', postRoutes.router)


const ComentarioRoutes = require('./routes/' + config.ComentarioRoutes);
const comentarioRoutes = new ComentarioRoutes();
app.use('/api', comentarioRoutes.router);

app.get('/', (req, res) => {
  res.send('A API do Productivity tá no ar!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});