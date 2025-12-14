const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

// GET /professor/:id/turmas - Lista turmas do professor
router.get('/:id/turmas', professorController.getTurmas);

// POST /professor/:id/chamada - Registra chamada
router.post('/:id/chamada', professorController.registrarChamada);

// POST /professor/:id/nota - Registra nota de aluno
router.post('/:id/nota', professorController.registrarNota);

// POST /professor/:id/observacao - Registra observação sobre aluno
router.post('/:id/observacao', professorController.registrarObservacao);

module.exports = router;
