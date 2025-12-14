const fs = require('fs');
const path = require('path');

const readJSON = (filename) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// GET /rede/faltas - Mapa de faltas por escola
const getFaltas = (req, res) => {
  try {
    const escolas = readJSON('escolas.json');
    const chamadas = readJSON('chamadas.json');
    const turmas = readJSON('turmas.json');

    // Filtra apenas escolas públicas
    const escolasPublicas = escolas.filter(e => e.tipo === 'publico');

    // Calcula estatísticas de faltas por escola
    const estatisticas = escolasPublicas.map(escola => {
      const chamadasDaEscola = chamadas.filter(ch => {
        const turma = turmas.find(t => t.id === ch.turma_id);
        return turma && turma.escola_id === escola.id;
      });

      let totalAusencias = 0;
      let totalPresencas = 0;
      chamadasDaEscola.forEach(ch => {
        totalAusencias += ch.ausentes.length;
        totalPresencas += ch.presentes;
      });

      const totalRegistros = totalAusencias + totalPresencas;
      const taxaPresenca = totalRegistros > 0 ? (totalPresencas / totalRegistros) * 100 : 95; // Mock: assume 95% se não tem dados
      const taxaAusencia = 100 - taxaPresenca;

      // Classificação para mapa de calor
      let nivelAlerta = 'normal';
      if (taxaAusencia > 20) nivelAlerta = 'critico';
      else if (taxaAusencia > 15) nivelAlerta = 'alto';
      else if (taxaAusencia > 10) nivelAlerta = 'medio';

      return {
        escola_id: escola.id,
        escola_nome: escola.nome,
        endereco: escola.endereco,
        coordenadas: escola.coordenadas,
        total_alunos: escola.total_alunos,
        total_chamadas_registradas: chamadasDaEscola.length,
        total_ausencias: totalAusencias,
        total_presencas: totalPresencas,
        taxa_presenca: taxaPresenca.toFixed(1),
        taxa_ausencia: taxaAusencia.toFixed(1),
        nivel_alerta: nivelAlerta
      };
    });

    // Ordena por taxa de ausência (maior para menor)
    estatisticas.sort((a, b) => parseFloat(b.taxa_ausencia) - parseFloat(a.taxa_ausencia));

    res.json({
      rede: 'SME São Paulo - Zona Sul',
      total_escolas: estatisticas.length,
      data_referencia: new Date().toISOString().split('T')[0],
      escolas: estatisticas,
      resumo: {
        critico: estatisticas.filter(e => e.nivel_alerta === 'critico').length,
        alto: estatisticas.filter(e => e.nivel_alerta === 'alto').length,
        medio: estatisticas.filter(e => e.nivel_alerta === 'medio').length,
        normal: estatisticas.filter(e => e.nivel_alerta === 'normal').length
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados de faltas', details: error.message });
  }
};

// GET /rede/merenda - Consumo de merenda por escola
const getMerenda = (req, res) => {
  try {
    const merenda = readJSON('merenda.json');
    const escolas = readJSON('escolas.json');

    // Enriquece dados com informações da escola
    const dadosMerenda = merenda.map(m => {
      const escola = escolas.find(e => e.id === m.escola_id);
      const taxaAdesao = escola ? ((m.total_refeicoes / escola.total_alunos) * 100).toFixed(1) : 0;
      
      return {
        ...m,
        taxa_adesao: taxaAdesao + '%',
        capacidade_total: escola ? escola.total_alunos : 0
      };
    });

    // Calcula totais
    const totalRefeicoes = dadosMerenda.reduce((sum, m) => sum + m.total_refeicoes, 0);
    const custoTotal = dadosMerenda.reduce((sum, m) => sum + m.custo_total, 0);

    res.json({
      rede: 'SME São Paulo - Zona Sul',
      data_referencia: dadosMerenda[0]?.data || new Date().toISOString().split('T')[0],
      escolas: dadosMerenda,
      resumo: {
        total_escolas: dadosMerenda.length,
        total_refeicoes: totalRefeicoes,
        custo_total: custoTotal.toFixed(2),
        custo_medio_por_refeicao: (custoTotal / totalRefeicoes).toFixed(2)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados de merenda', details: error.message });
  }
};

// GET /rede/vagas - Escolas com vagas ociosas
const getVagas = (req, res) => {
  try {
    const escolas = readJSON('escolas.json');
    const turmas = readJSON('turmas.json');

    // Filtra apenas escolas públicas
    const escolasPublicas = escolas.filter(e => e.tipo === 'publico');

    const dadosVagas = escolasPublicas.map(escola => {
      // Capacidade estimada: 30 alunos por turma
      const capacidadeMaxima = escola.total_turmas * 30;
      const vagasOciosas = capacidadeMaxima - escola.total_alunos;
      const taxaOcupacao = ((escola.total_alunos / capacidadeMaxima) * 100).toFixed(1);

      // Classificação
      let status = 'adequado';
      if (vagasOciosas > 100) status = 'muitas_vagas';
      else if (vagasOciosas < 30) status = 'quase_lotado';

      return {
        escola_id: escola.id,
        escola_nome: escola.nome,
        endereco: escola.endereco,
        coordenadas: escola.coordenadas,
        total_turmas: escola.total_turmas,
        alunos_matriculados: escola.total_alunos,
        capacidade_maxima: capacidadeMaxima,
        vagas_ociosas: vagasOciosas,
        taxa_ocupacao: taxaOcupacao + '%',
        status: status
      };
    });

    // Ordena por vagas ociosas (maior para menor)
    dadosVagas.sort((a, b) => b.vagas_ociosas - a.vagas_ociosas);

    res.json({
      rede: 'SME São Paulo - Zona Sul',
      total_escolas: dadosVagas.length,
      escolas: dadosVagas,
      resumo: {
        total_vagas_ociosas: dadosVagas.reduce((sum, e) => sum + e.vagas_ociosas, 0),
        escolas_muitas_vagas: dadosVagas.filter(e => e.status === 'muitas_vagas').length,
        escolas_quase_lotadas: dadosVagas.filter(e => e.status === 'quase_lotado').length,
        escolas_adequadas: dadosVagas.filter(e => e.status === 'adequado').length
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados de vagas', details: error.message });
  }
};

// GET /rede/busca-ativa - Alunos com faltas consecutivas
const getBuscaAtiva = (req, res) => {
  try {
    const chamadas = readJSON('chamadas.json');
    const turmas = readJSON('turmas.json');
    const escolas = readJSON('escolas.json');

    // Mapa de ausências por aluno
    const ausenciasPorAluno = {};
    
    chamadas.forEach(ch => {
      ch.ausentes.forEach(ausente => {
        const alunoId = ausente.aluno_id;
        if (!ausenciasPorAluno[alunoId]) {
          ausenciasPorAluno[alunoId] = {
            aluno_id: alunoId,
            aluno_nome: ausente.nome,
            ausencias: [],
            turma_id: ch.turma_id
          };
        }
        ausenciasPorAluno[alunoId].ausencias.push({
          data: ch.data,
          turma_nome: ch.turma_nome
        });
      });
    });

    // Identifica alunos com 3+ faltas (busca ativa)
    const alunosParaBuscaAtiva = [];
    Object.values(ausenciasPorAluno).forEach(alunoData => {
      if (alunoData.ausencias.length >= 3) {
        const turma = turmas.find(t => t.id === alunoData.turma_id);
        const escola = escolas.find(e => e.id === turma?.escola_id);
        const aluno = turma?.alunos.find(a => a.id === alunoData.aluno_id);

        if (turma && escola && escola.tipo === 'publico') {
          alunosParaBuscaAtiva.push({
            aluno_id: alunoData.aluno_id,
            aluno_nome: alunoData.aluno_nome,
            matricula: aluno?.matricula || 'N/A',
            responsavel: aluno?.responsavel || 'Não informado',
            telefone: aluno?.telefone || 'Não informado',
            escola_id: escola.id,
            escola_nome: escola.nome,
            turma: turma.nome,
            total_faltas: alunoData.ausencias.length,
            ultimas_faltas: alunoData.ausencias.slice(-5).map(a => a.data),
            nivel_prioridade: alunoData.ausencias.length >= 7 ? 'urgente' : 
                            alunoData.ausencias.length >= 5 ? 'alto' : 'medio',
            status_busca: 'pendente'
          });
        }
      }
    });

    // Ordena por total de faltas (maior para menor)
    alunosParaBuscaAtiva.sort((a, b) => b.total_faltas - a.total_faltas);

    res.json({
      rede: 'SME São Paulo - Zona Sul',
      data_referencia: new Date().toISOString().split('T')[0],
      alunos: alunosParaBuscaAtiva,
      total: alunosParaBuscaAtiva.length,
      resumo: {
        urgente: alunosParaBuscaAtiva.filter(a => a.nivel_prioridade === 'urgente').length,
        alto: alunosParaBuscaAtiva.filter(a => a.nivel_prioridade === 'alto').length,
        medio: alunosParaBuscaAtiva.filter(a => a.nivel_prioridade === 'medio').length
      },
      info: 'Alunos com 3 ou mais faltas requerem ação de busca ativa conforme legislação'
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados de busca ativa', details: error.message });
  }
};

module.exports = {
  getFaltas,
  getMerenda,
  getVagas,
  getBuscaAtiva
};
