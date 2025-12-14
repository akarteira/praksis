const express = require('express');
const router = express.Router();
const diretorController = require('../controllers/diretorController');

// GET /diretor/:id/financeiro - Resumo financeiro da escola
router.get('/:id/financeiro', diretorController.getFinanceiro);

// GET /diretor/:id/churn - Alunos com risco de evasão
router.get('/:id/churn', diretorController.getChurn);

// POST /diretor/:id/cobranca - Envia cobrança para inadimplentes
router.post('/:id/cobranca', diretorController.enviarCobranca);

module.exports = router;
