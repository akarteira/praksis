const fs = require('fs');
const path = require('path');

const readJSON = (filename) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

const writeJSON = (filename, data) => {
  const filePath = path.join(__dirname, '../mockData', filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

// GET /diretor/:id/financeiro
const getFinanceiro = (req, res) => {
  try {
    const diretorId = req.params.id;
    const diretores = readJSON('diretores.json');
    const financeiro = readJSON('financeiro.json');

    // Verifica se diretor existe
    const diretor = diretores.find(d => d.id === diretorId);
    if (!diretor) {
      return res.status(404).json({ error: 'Diretor não encontrado' });
    }

    if (diretor.tipo !== 'privado') {
      return res.status(403).json({ 
        error: 'Acesso negado',
        message: 'Funcionalidade disponível apenas para escolas privadas'
      });
    }

    // Filtra dados financeiros da escola
    const dadosDaEscola = financeiro.filter(f => f.escola_id === diretor.escola_id);

    // Calcula resumo
    const totalAlunos = dadosDaEscola.length;
    const alunosEmDia = dadosDaEscola.filter(f => f.status === 'em_dia').length;
    const inadimplentes = dadosDaEscola.filter(f => f.status === 'inadimplente').length;
    const receitaEsperada = dadosDaEscola.reduce((sum, f) => sum + f.mensalidade, 0);
    const valorInadimplencia = dadosDaEscola.reduce((sum, f) => sum + f.valor_devido, 0);
    const receitaRecebida = receitaEsperada - valorInadimplencia;
    const taxaInadimplencia = totalAlunos > 0 ? (inadimplentes / totalAlunos) * 100 : 0;

    res.json({
      diretor: {
        id: diretor.id,
        nome: diretor.nome,
        escola: diretor.escola_nome
      },
      resumo: {
        total_alunos: totalAlunos,
        alunos_em_dia: alunosEmDia,
        inadimplentes: inadimplentes,
        receita_esperada: receitaEsperada.toFixed(2),
        receita_recebida: receitaRecebida.toFixed(2),
        valor_inadimplencia: valorInadimplencia.toFixed(2),
        taxa_inadimplencia: taxaInadimplencia.toFixed(1) + '%'
      },
      detalhes_inadimplentes: dadosDaEscola
        .filter(f => f.status === 'inadimplente')
        .sort((a, b) => b.meses_atrasados - a.meses_atrasados)
        .map(f => ({
          aluno_id: f.aluno_id,
          aluno_nome: f.aluno_nome,
          matricula: f.matricula,
          responsavel: f.responsavel,
          telefone: f.telefone,
          meses_atrasados: f.meses_atrasados,
          valor_devido: f.valor_devido.toFixed(2),
          ultimo_pagamento: f.ultimo_pagamento
        }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados financeiros', details: error.message });
  }
};

// GET /diretor/:id/churn
const getChurn = (req, res) => {
  try {
    const diretorId = req.params.id;
    const diretores = readJSON('diretores.json');
    const chamadas = readJSON('chamadas.json');
    const financeiro = readJSON('financeiro.json');
    const turmas = readJSON('turmas.json');

    // Verifica se diretor existe
    const diretor = diretores.find(d => d.id === diretorId);
    if (!diretor) {
      return res.status(404).json({ error: 'Diretor não encontrado' });
    }

    // Identifica alunos com risco de evasão
    const alunosRisco = [];
    const turmasDaEscola = turmas.filter(t => t.escola_id === diretor.escola_id);
    const chamadasDaEscola = chamadas.filter(ch => {
      const turma = turmas.find(t => t.id === ch.turma_id);
      return turma && turma.escola_id === diretor.escola_id;
    });

    // Mapa de ausências por aluno
    const ausenciasPorAluno = {};
    chamadasDaEscola.forEach(ch => {
      ch.ausentes.forEach(ausente => {
        const alunoId = ausente.aluno_id;
        if (!ausenciasPorAluno[alunoId]) {
          ausenciasPorAluno[alunoId] = {
            aluno_id: alunoId,
            nome: ausente.nome,
            total_ausencias: 0,
            ultimas_chamadas: []
          };
        }
        ausenciasPorAluno[alunoId].total_ausencias++;
        ausenciasPorAluno[alunoId].ultimas_chamadas.push(ch.data);
      });
    });

    // Combina com dados financeiros
    turmasDaEscola.forEach(turma => {
      turma.alunos.forEach(aluno => {
        let pontuacaoRisco = 0;
        const fatoresRisco = [];

        // Fator 1: Ausências frequentes
        const ausencias = ausenciasPorAluno[aluno.id];
        if (ausencias && ausencias.total_ausencias > 3) {
          pontuacaoRisco += 30;
          fatoresRisco.push(`${ausencias.total_ausencias} faltas registradas`);
        }

        // Fator 2: Inadimplência (se escola privada)
        if (diretor.tipo === 'privado') {
          const dadosFinanceiros = financeiro.find(f => f.aluno_id === aluno.id);
          if (dadosFinanceiros && dadosFinanceiros.status === 'inadimplente') {
            pontuacaoRisco += dadosFinanceiros.meses_atrasados * 20;
            fatoresRisco.push(`${dadosFinanceiros.meses_atrasados} meses de inadimplência`);
          }
        }

        // Se tem risco, adiciona à lista
        if (pontuacaoRisco > 0) {
          const dadosFinanceiros = financeiro.find(f => f.aluno_id === aluno.id);
          
          alunosRisco.push({
            aluno_id: aluno.id,
            aluno_nome: aluno.nome,
            matricula: aluno.matricula,
            turma: turma.nome,
            responsavel: aluno.responsavel,
            telefone: aluno.telefone,
            pontuacao_risco: Math.min(pontuacaoRisco, 100),
            nivel_risco: pontuacaoRisco >= 70 ? 'alto' : pontuacaoRisco >= 40 ? 'medio' : 'baixo',
            fatores: fatoresRisco,
            total_ausencias: ausencias ? ausencias.total_ausencias : 0,
            inadimplente: dadosFinanceiros ? dadosFinanceiros.status === 'inadimplente' : false,
            valor_devido: dadosFinanceiros ? dadosFinanceiros.valor_devido : 0
          });
        }
      });
    });

    // Ordena por pontuação de risco
    alunosRisco.sort((a, b) => b.pontuacao_risco - a.pontuacao_risco);

    res.json({
      diretor: {
        id: diretor.id,
        nome: diretor.nome,
        escola: diretor.escola_nome
      },
      alunos_em_risco: alunosRisco,
      total: alunosRisco.length,
      resumo: {
        risco_alto: alunosRisco.filter(a => a.nivel_risco === 'alto').length,
        risco_medio: alunosRisco.filter(a => a.nivel_risco === 'medio').length,
        risco_baixo: alunosRisco.filter(a => a.nivel_risco === 'baixo').length
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao analisar risco de evasão', details: error.message });
  }
};

// POST /diretor/:id/cobranca
const enviarCobranca = (req, res) => {
  try {
    const diretorId = req.params.id;
    const { aluno_ids, mensagem, tipo } = req.body;

    if (!aluno_ids || !Array.isArray(aluno_ids) || aluno_ids.length === 0) {
      return res.status(400).json({ 
        error: 'Dados inválidos',
        message: 'Envie: aluno_ids (array), mensagem (opcional), tipo (email|sms|whatsapp)'
      });
    }

    const diretores = readJSON('diretores.json');
    const financeiro = readJSON('financeiro.json');
    const cobrancas = readJSON('cobrancas.json');

    // Verifica se diretor existe
    const diretor = diretores.find(d => d.id === diretorId);
    if (!diretor) {
      return res.status(404).json({ error: 'Diretor não encontrado' });
    }

    if (diretor.tipo !== 'privado') {
      return res.status(403).json({ 
        error: 'Acesso negado',
        message: 'Funcionalidade disponível apenas para escolas privadas'
      });
    }

    // Processa cobranças
    const cobrancasEnviadas = [];
    aluno_ids.forEach(alunoId => {
      const dadosFinanceiros = financeiro.find(f => f.aluno_id === alunoId && f.escola_id === diretor.escola_id);
      
      if (dadosFinanceiros && dadosFinanceiros.status === 'inadimplente') {
        const novaCobranca = {
          id: `cobranca-${Date.now()}-${alunoId}`,
          diretor_id: diretorId,
          escola_id: diretor.escola_id,
          aluno_id: alunoId,
          aluno_nome: dadosFinanceiros.aluno_nome,
          responsavel: dadosFinanceiros.responsavel,
          telefone: dadosFinanceiros.telefone,
          valor_devido: dadosFinanceiros.valor_devido,
          meses_atrasados: dadosFinanceiros.meses_atrasados,
          tipo: tipo || 'email',
          mensagem: mensagem || `Prezado(a) ${dadosFinanceiros.responsavel}, identificamos pendência de ${dadosFinanceiros.meses_atrasados} mensalidade(s) no valor total de R$ ${dadosFinanceiros.valor_devido.toFixed(2)}. Entre em contato para regularização.`,
          data_envio: new Date().toISOString(),
          status: 'enviado'
        };
        
        cobrancasEnviadas.push(novaCobranca);
        cobrancas.push(novaCobranca);
      }
    });

    writeJSON('cobrancas.json', cobrancas);

    res.status(201).json({
      message: `${cobrancasEnviadas.length} cobrança(s) enviada(s) com sucesso`,
      cobrancas: cobrancasEnviadas,
      total_enviados: cobrancasEnviadas.length,
      total_solicitados: aluno_ids.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao enviar cobranças', details: error.message });
  }
};

module.exports = {
  getFinanceiro,
  getChurn,
  enviarCobranca
};
