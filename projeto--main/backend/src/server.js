require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const ordensRoutes = require('./routes/ordens');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (corrigido para subir dois níveis)
const webPath = path.join(__dirname, '../../web');
const mobilePath = path.join(__dirname, '../../mobile');

app.use('/web', express.static(webPath));
app.use('/mobile', express.static(mobilePath));

console.log('📁 Servindo Web de:', webPath);
console.log('📁 Servindo Mobile de:', mobilePath);

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/ordens', ordensRoutes);

// Página inicial simples
app.get('/', (req, res) => {
  res.send(`
    <h1 style="text-align:center; margin-top:50px; font-family:Arial;">
      🏭 FactoryTrack - Sistema Rodando com Sucesso!
    </h1>
    <p style="text-align:center; font-size:18px;">
      <a href="/web/login.html" target="_blank" style="margin:0 20px;">→ Acessar Painel Administrativo (Web)</a><br><br>
      <a href="/mobile/login.html" target="_blank" style="margin:0 20px;">→ Acessar App do Líder de Produção (Mobile)</a>
    </p>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`   Web Admin:  http://localhost:${PORT}/web/login.html`);
  console.log(`   Mobile Líder: http://localhost:${PORT}/mobile/login.html`);
  console.log(`   Página inicial: http://localhost:${PORT}/`);
});