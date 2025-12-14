const fs = require('fs');
const path = require('path');

// Função helper para ler arquivos JSON
const readJSON = (filename) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// Função helper para escrever arquivos JSON
const writeJSON = (filename, data) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

// GET /professor/:id/turmas
const getTurmas = (req, res) => {
  try {
    const professorId = req.params.id;
    const turmas = readJSON('turmas.json');
    const professores = readJSON('professores.json');

    // Verifica se professor existe
    const professor = professores.find(p => p.id === professorId);
    if (!professor) {
      return res.status(404).json({ error: 'Professor não encontrado' });
    }

    // Filtra turmas do professor
    const turmasDoProfessor = turmas.filter(t => t.professor_id === professorId);

    res.json({
      professor: {
        id: professor.id,
        nome: professor.nome,
        escola: professor.escola_nome
      },
      turmas: turmasDoProfessor,
      total: turmasDoProfessor.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar turmas', details: error.message });
  }
};

// POST /professor/:id/chamada
const registrarChamada = (req, res) => {
  try {
    const professorId = req.params.id;
    const { turma_id, data, ausentes } = req.body;

    if (!turma_id || !data || !Array.isArray(ausentes)) {
      return res.status(400).json({ 
        error: 'Dados inválidos',
        message: 'Envie: turma_id, data (YYYY-MM-DD), ausentes (array de aluno_ids)'
      });
    }

    const turmas = readJSON('turmas.json');
    const chamadas = readJSON('chamadas.json');

    // Valida turma
    const turma = turmas.find(t => t.id === turma_id && t.professor_id === professorId);
    if (!turma) {
      return res.status(404).json({ error: 'Turma não encontrada ou não pertence ao professor' });
    }

    // Cria registro de chamada
    const novaChamada = {
      id: `chamada-${Date.now()}`,
      professor_id: professorId,
      turma_id,
      turma_nome: turma.nome,
      data,
      total_alunos: turma.total_alunos,
      presentes: turma.total_alunos - ausentes.length,
      ausentes: ausentes.map(alunoId => {
        const aluno = turma.alunos.find(a => a.id === alunoId);
        return {
          aluno_id: alunoId,
          nome: aluno ? aluno.nome : 'Aluno não encontrado'
        };
      }),
      timestamp: new Date().toISOString()
    };

    chamadas.push(novaChamada);
    writeJSON('chamadas.json', chamadas);

    res.status(201).json({
      message: 'Chamada registrada com sucesso',
      chamada: novaChamada
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao registrar chamada', details: error.message });
  }
};

// POST /professor/:id/nota
const registrarNota = (req, res) => {
  try {
    const professorId = req.params.id;
    const { turma_id, aluno_id, avaliacao, nota, peso, data } = req.body;

    if (!turma_id || !aluno_id || !avaliacao || nota === undefined) {
      return res.status(400).json({ 
        error: 'Dados inválidos',
        message: 'Envie: turma_id, aluno_id, avaliacao (nome), nota (0-10), peso (opcional), data (opcional)'
      });
    }

    const turmas = readJSON('turmas.json');
    const notas = readJSON('notas.json');

    // Valida turma e aluno
    const turma = turmas.find(t => t.id === turma_id && t.professor_id === professorId);
    if (!turma) {
      return res.status(404).json({ error: 'Turma não encontrada ou não pertence ao professor' });
    }

    const aluno = turma.alunos.find(a => a.id === aluno_id);
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado na turma' });
    }

    // Cria registro de nota
    const novaNota = {
      id: `nota-${Date.now()}`,
      professor_id: professorId,
      turma_id,
      turma_nome: turma.nome,
      disciplina: turma.disciplina,
      aluno_id,
      aluno_nome: aluno.nome,
      avaliacao,
      nota: parseFloat(nota),
      peso: peso || 1,
      data: data || new Date().toISOString().split('T')[0],
      timestamp: new Date().toISOString()
    };

    notas.push(novaNota);
    writeJSON('notas.json', notas);

    res.status(201).json({
      message: 'Nota registrada com sucesso',
      nota: novaNota
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao registrar nota', details: error.message });
  }
};

// POST /professor/:id/observacao
const registrarObservacao = (req, res) => {
  try {
    const professorId = req.params.id;
    const { turma_id, aluno_id, texto, tags, data } = req.body;

    if (!turma_id || !aluno_id || !texto) {
      return res.status(400).json({ 
        error: 'Dados inválidos',
        message: 'Envie: turma_id, aluno_id, texto, tags (opcional, array), data (opcional)'
      });
    }

    const turmas = readJSON('turmas.json');
    const observacoes = readJSON('observacoes.json');

    // Valida turma e aluno
    const turma = turmas.find(t => t.id === turma_id && t.professor_id === professorId);
    if (!turma) {
      return res.status(404).json({ error: 'Turma não encontrada ou não pertence ao professor' });
    }

    const aluno = turma.alunos.find(a => a.id === aluno_id);
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado na turma' });
    }

    // Cria observação
    const novaObservacao = {
      id: `obs-${Date.now()}`,
      professor_id: professorId,
      professor_nome: req.professorNome || 'Professor',
      turma_id,
      turma_nome: turma.nome,
      aluno_id,
      aluno_nome: aluno.nome,
      texto,
      tags: tags || [],
      data: data || new Date().toISOString().split('T')[0],
      timestamp: new Date().toISOString()
    };

    observacoes.push(novaObservacao);
    writeJSON('observacoes.json', observacoes);

    res.status(201).json({
      message: 'Observação registrada com sucesso',
      observacao: novaObservacao
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao registrar observação', details: error.message });
  }
};

module.exports = {
  getTurmas,
  registrarChamada,
  registrarNota,
  registrarObservacao
};
