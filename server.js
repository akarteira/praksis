const express = require('express');
const cors = require('cors');
const professorRoutes = require('./routes/professor');
const coordenadorRoutes = require('./routes/coordenador');
const diretorRoutes = require('./routes/diretor');
const redeRoutes = require('./routes/rede');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Log de requisições
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: '🎓 Bem-vindo ao praKsis Backend API',
    version: '1.0.0',
    endpoints: {
      professor: [
        'GET /professor/:id/turmas',
        'POST /professor/:id/chamada',
        'POST /professor/:id/nota',
        'POST /professor/:id/observacao'
      ],
      coordenador: [
        'GET /coordenador/:id/professores',
        'GET /coordenador/:id/alertas'
      ],
      diretor: [
        'GET /diretor/:id/financeiro',
        'GET /diretor/:id/churn',
        'POST /diretor/:id/cobranca'
      ],
      rede: [
        'GET /rede/faltas',
        'GET /rede/merenda',
        'GET /rede/vagas',
        'GET /rede/busca-ativa'
      ]
    }
  });
});

// Rotas
app.use('/professor', professorRoutes);
app.use('/coordenador', coordenadorRoutes);
app.use('/diretor', diretorRoutes);
app.use('/rede', redeRoutes);

// Tratamento de erro 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor praKsis rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
});
