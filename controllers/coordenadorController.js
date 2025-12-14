const fs = require('fs');
const path = require('path');

const readJSON = (filename) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// GET /coordenador/:id/professores
const getProfessores = (req, res) => {
  try {
    const coordenadorId = req.params.id;
    const coordenadores = readJSON('coordenadores.json');
    const professores = readJSON('professores.json');
    const turmas = readJSON('turmas.json');

    // Verifica se coordenador existe
    const coordenador = coordenadores.find(c => c.id === coordenadorId);
    if (!coordenador) {
      return res.status(404).json({ error: 'Coordenador não encontrado' });
    }

    // Filtra professores da mesma escola
    const professoresDaEscola = professores.filter(p => p.escola_id === coordenador.escola_id);

    // Adiciona turmas de cada professor
    const professoresComTurmas = professoresDaEscola.map(prof => {
      const turmasDoProfessor = turmas.filter(t => t.professor_id === prof.id);
      return {
        ...prof,
        turmas: turmasDoProfessor.map(t => ({
          id: t.id,
          nome: t.nome,
          disciplina: t.disciplina,
          turno: t.turno,
          total_alunos: t.total_alunos
        })),
        total_turmas: turmasDoProfessor.length
      };
    });

    res.json({
      coordenador: {
        id: coordenador.id,
        nome: coordenador.nome,
        escola: coordenador.escola_nome
      },
      professores: professoresComTurmas,
      total: professoresComTurmas.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar professores', details: error.message });
  }
};

// GET /coordenador/:id/alertas
const getAlertas = (req, res) => {
  try {
    const coordenadorId = req.params.id;
    const coordenadores = readJSON('coordenadores.json');
    const chamadas = readJSON('chamadas.json');
    const notas = readJSON('notas.json');
    const turmas = readJSON('turmas.json');
    const professores = readJSON('professores.json');

    // Verifica se coordenador existe
    const coordenador = coordenadores.find(c => c.id === coordenadorId);
    if (!coordenador) {
      return res.status(404).json({ error: 'Coordenador não encontrado' });
    }

    // Alertas simulados baseados nos dados
    const alertas = [];

    // 1. Alerta de habilidades não cobertas
    const turmasDaEscola = turmas.filter(t => t.escola_id === coordenador.escola_id);
    const disciplinasCobertas = [...new Set(turmasDaEscola.map(t => t.disciplina))];
    const disciplinasEsperadas = ['Matemática', 'Português', 'História', 'Geografia', 'Ciências', 'Inglês'];
    const disciplinasNaoCobertass = disciplinasEsperadas.filter(d => !disciplinasCobertas.includes(d));
    
    if (disciplinasNaoCobertass.length > 0) {
      alertas.push({
        tipo: 'cobertura_curricular',
        nivel: 'alto',
        mensagem: `${disciplinasNaoCobertass.length} disciplinas sem cobertura completa`,
        detalhes: {
          disciplinas: disciplinasNaoCobertass
        },
        data: new Date().toISOString().split('T')[0]
      });
    }

    // 2. Alerta de frequência baixa
    const chamadasDaEscola = chamadas.filter(ch => {
      const turma = turmas.find(t => t.id === ch.turma_id);
      return turma && turma.escola_id === coordenador.escola_id;
    });

    let totalAusencias = 0;
    let totalPresencas = 0;
    chamadasDaEscola.forEach(ch => {
      totalAusencias += ch.ausentes.length;
      totalPresencas += ch.presentes;
    });

    if (chamadasDaEscola.length > 0) {
      const taxaFrequencia = (totalPresencas / (totalPresencas + totalAusencias)) * 100;
      
      if (taxaFrequencia < 85) {
        alertas.push({
          tipo: 'frequencia_baixa',
          nivel: 'medio',
          mensagem: `Taxa de frequência geral em ${taxaFrequencia.toFixed(1)}%`,
          detalhes: {
            taxa_frequencia: taxaFrequencia.toFixed(1),
            total_ausencias: totalAusencias,
            total_presencas: totalPresencas
          },
          data: new Date().toISOString().split('T')[0]
        });
      }
    }

    // 3. Alerta de desempenho (notas baixas)
    const notasDaEscola = notas.filter(n => {
      const turma = turmas.find(t => t.id === n.turma_id);
      return turma && turma.escola_id === coordenador.escola_id;
    });

    const notasBaixas = notasDaEscola.filter(n => n.nota < 6);
    if (notasBaixas.length > 0 && notasDaEscola.length > 0) {
      const percentualNotasBaixas = (notasBaixas.length / notasDaEscola.length) * 100;
      
      alertas.push({
        tipo: 'desempenho_baixo',
        nivel: percentualNotasBaixas > 30 ? 'alto' : 'medio',
        mensagem: `${percentualNotasBaixas.toFixed(1)}% das notas registradas estão abaixo da média`,
        detalhes: {
          total_notas_baixas: notasBaixas.length,
          total_notas: notasDaEscola.length,
          percentual: percentualNotasBaixas.toFixed(1)
        },
        data: new Date().toISOString().split('T')[0]
      });
    }

    // 4. Alerta simulado de professores sem registro recente
    const professoresDaEscola = professores.filter(p => p.escola_id === coordenador.escola_id);
    const professoresComRegistros = [...new Set([
      ...chamadas.map(c => c.professor_id),
      ...notas.map(n => n.professor_id)
    ])];

    const professoresSemRegistros = professoresDaEscola.filter(
      p => !professoresComRegistros.includes(p.id)
    );

    if (professoresSemRegistros.length > 0) {
      alertas.push({
        tipo: 'registro_inativo',
        nivel: 'baixo',
        mensagem: `${professoresSemRegistros.length} professor(es) sem registros recentes`,
        detalhes: {
          professores: professoresSemRegistros.map(p => ({
            id: p.id,
            nome: p.nome,
            disciplinas: p.disciplinas
          }))
        },
        data: new Date().toISOString().split('T')[0]
      });
    }

    res.json({
      coordenador: {
        id: coordenador.id,
        nome: coordenador.nome,
        escola: coordenador.escola_nome
      },
      alertas,
      total_alertas: alertas.length,
      resumo: {
        alto: alertas.filter(a => a.nivel === 'alto').length,
        medio: alertas.filter(a => a.nivel === 'medio').length,
        baixo: alertas.filter(a => a.nivel === 'baixo').length
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar alertas', details: error.message });
  }
};

module.exports = {
  getProfessores,
  getAlertas
};
