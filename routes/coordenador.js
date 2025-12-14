const express = require('express');
const router = express.Router();
const coordenadorController = require('../controllers/coordenadorController');

// GET /coordenador/:id/professores - Lista professores e suas turmas
router.get('/:id/professores', coordenadorController.getProfessores);

// GET /coordenador/:id/alertas - Alertas pedagógicos
router.get('/:id/alertas', coordenadorController.getAlertas);

module.exports = router;
