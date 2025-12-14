const express = require('express');
const router = express.Router();
const redeController = require('../controllers/redeController');

// GET /rede/faltas - Mapa de faltas por escola
router.get('/faltas', redeController.getFaltas);

// GET /rede/merenda - Consumo de merenda por escola
router.get('/merenda', redeController.getMerenda);

// GET /rede/vagas - Escolas com vagas ociosas
router.get('/vagas', redeController.getVagas);

// GET /rede/busca-ativa - Alunos com faltas consecutivas
router.get('/busca-ativa', redeController.getBuscaAtiva);

module.exports = router;
