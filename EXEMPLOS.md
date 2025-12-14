# Exemplos de Uso da API praKsis

## Configuração
Base URL: `http://localhost:3000`

---

## 👨‍🏫 PROFESSOR

### 1. Listar turmas do professor
```bash
curl http://localhost:3000/professor/prof-1/turmas
```

**Resposta:**
```json
{
  "professor": {
    "id": "prof-1",
    "nome": "Maria Silva",
    "escola": "Escola Municipal Dom Pedro II"
  },
  "turmas": [
    {
      "id": "turma-1",
      "nome": "9º Ano A",
      "disciplina": "Matemática",
      "turno": "Manhã",
      "total_alunos": 3,
      "alunos": [...]
    }
  ],
  "total": 2
}
```

### 2. Registrar chamada
```bash
curl -X POST http://localhost:3000/professor/prof-1/chamada \
  -H "Content-Type: application/json" \
  -d '{
    "turma_id": "turma-1",
    "data": "2024-12-14",
    "ausentes": ["aluno-1", "aluno-3"]
  }'
```

### 3. Registrar nota
```bash
curl -X POST http://localhost:3000/professor/prof-1/nota \
  -H "Content-Type: application/json" \
  -d '{
    "turma_id": "turma-1",
    "aluno_id": "aluno-1",
    "avaliacao": "Prova Bimestral",
    "nota": 8.5,
    "peso": 2,
    "data": "2024-12-14"
  }'
```

### 4. Registrar observação
```bash
curl -X POST http://localhost:3000/professor/prof-1/observacao \
  -H "Content-Type: application/json" \
  -d '{
    "turma_id": "turma-1",
    "aluno_id": "aluno-2",
    "texto": "Aluno demonstrou grande interesse na atividade de geometria",
    "tags": ["participativo", "interessado", "criativo"],
    "data": "2024-12-14"
  }'
```

---

## 👩‍🏫 COORDENADOR PEDAGÓGICO

### 1. Listar professores e suas turmas
```bash
curl http://localhost:3000/coordenador/coord-1/professores
```

**Resposta:**
```json
{
  "coordenador": {
    "id": "coord-1",
    "nome": "Lucia Fernandes",
    "escola": "Escola Municipal Dom Pedro II"
  },
  "professores": [
    {
      "id": "prof-1",
      "nome": "Maria Silva",
      "disciplinas": ["Matemática", "Física"],
      "turmas": [...],
      "total_turmas": 2
    }
  ],
  "total": 2
}
```

### 2. Visualizar alertas pedagógicos
```bash
curl http://localhost:3000/coordenador/coord-1/alertas
```

**Resposta:**
```json
{
  "coordenador": {...},
  "alertas": [
    {
      "tipo": "cobertura_curricular",
      "nivel": "alto",
      "mensagem": "4 disciplinas sem cobertura completa",
      "detalhes": {
        "disciplinas": ["História", "Geografia", "Ciências", "Inglês"]
      }
    },
    {
      "tipo": "frequencia_baixa",
      "nivel": "medio",
      "mensagem": "Taxa de frequência geral em 85.2%"
    }
  ],
  "total_alertas": 3,
  "resumo": {
    "alto": 1,
    "medio": 1,
    "baixo": 1
  }
}
```

---

## 👔 DIRETOR ESCOLAR (Privado)

### 1. Visualizar resumo financeiro
```bash
curl http://localhost:3000/diretor/diretor-1/financeiro
```

**Resposta:**
```json
{
  "diretor": {
    "id": "diretor-1",
    "nome": "Sandra Oliveira",
    "escola": "Colégio Particular São José"
  },
  "resumo": {
    "total_alunos": 3,
    "alunos_em_dia": 1,
    "inadimplentes": 2,
    "receita_esperada": "2650.00",
    "receita_recebida": "100.00",
    "valor_inadimplencia": "2550.00",
    "taxa_inadimplencia": "66.7%"
  },
  "detalhes_inadimplentes": [...]
}
```

### 2. Analisar risco de evasão (churn)
```bash
curl http://localhost:3000/diretor/diretor-1/churn
```

**Resposta:**
```json
{
  "diretor": {...},
  "alunos_em_risco": [
    {
      "aluno_id": "aluno-10",
      "aluno_nome": "João Pedro Silva",
      "pontuacao_risco": 70,
      "nivel_risco": "alto",
      "fatores": [
        "5 faltas registradas",
        "2 meses de inadimplência"
      ],
      "total_ausencias": 5,
      "inadimplente": true,
      "valor_devido": 1700.00
    }
  ],
  "total": 1,
  "resumo": {
    "risco_alto": 1,
    "risco_medio": 0,
    "risco_baixo": 0
  }
}
```

### 3. Enviar cobrança
```bash
curl -X POST http://localhost:3000/diretor/diretor-1/cobranca \
  -H "Content-Type: application/json" \
  -d '{
    "aluno_ids": ["aluno-10", "aluno-11"],
    "tipo": "whatsapp",
    "mensagem": "Mensagem personalizada de cobrança"
  }'
```

---

## 🏛️ GESTOR DE REDE / SME (Público)

### 1. Mapa de faltas por escola
```bash
curl http://localhost:3000/rede/faltas
```

**Resposta:**
```json
{
  "rede": "SME São Paulo - Zona Sul",
  "total_escolas": 3,
  "escolas": [
    {
      "escola_id": "escola-1",
      "escola_nome": "Escola Municipal Dom Pedro II",
      "coordenadas": {
        "lat": -23.5505,
        "lng": -46.6333
      },
      "total_alunos": 450,
      "taxa_presenca": "85.5",
      "taxa_ausencia": "14.5",
      "nivel_alerta": "medio"
    }
  ],
  "resumo": {
    "critico": 0,
    "alto": 0,
    "medio": 1,
    "normal": 2
  }
}
```

### 2. Consumo de merenda
```bash
curl http://localhost:3000/rede/merenda
```

**Resposta:**
```json
{
  "rede": "SME São Paulo - Zona Sul",
  "escolas": [
    {
      "escola_id": "escola-1",
      "escola_nome": "Escola Municipal Dom Pedro II",
      "total_refeicoes": 420,
      "custo_total": 1890.00,
      "taxa_adesao": "93.3%",
      "tipo_cardapio": "arroz, feijão, frango, salada"
    }
  ],
  "resumo": {
    "total_escolas": 3,
    "total_refeicoes": 1273,
    "custo_total": "5728.50"
  }
}
```

### 3. Vagas ociosas
```bash
curl http://localhost:3000/rede/vagas
```

**Resposta:**
```json
{
  "rede": "SME São Paulo - Zona Sul",
  "total_escolas": 3,
  "escolas": [
    {
      "escola_id": "escola-1",
      "escola_nome": "Escola Municipal Dom Pedro II",
      "total_turmas": 18,
      "alunos_matriculados": 450,
      "capacidade_maxima": 540,
      "vagas_ociosas": 90,
      "taxa_ocupacao": "83.3%",
      "status": "adequado"
    }
  ],
  "resumo": {
    "total_vagas_ociosas": 270
  }
}
```

### 4. Busca ativa (alunos com faltas consecutivas)
```bash
curl http://localhost:3000/rede/busca-ativa
```

**Resposta:**
```json
{
  "rede": "SME São Paulo - Zona Sul",
  "alunos": [
    {
      "aluno_id": "aluno-1",
      "aluno_nome": "Carlos Eduardo",
      "matricula": "2024001",
      "responsavel": "Rita Eduardo",
      "telefone": "(11) 98765-4321",
      "escola_nome": "Escola Municipal Dom Pedro II",
      "turma": "9º Ano A",
      "total_faltas": 4,
      "ultimas_faltas": ["2024-12-14", "2024-12-12", "2024-12-11"],
      "nivel_prioridade": "medio",
      "status_busca": "pendente"
    }
  ],
  "total": 1,
  "resumo": {
    "urgente": 0,
    "alto": 0,
    "medio": 1
  },
  "info": "Alunos com 3 ou mais faltas requerem ação de busca ativa conforme legislação"
}
```

---

## 📝 IDs de Teste

### Professores
- `prof-1` - Maria Silva (Matemática/Física)
- `prof-2` - João Santos (Português/Literatura)
- `prof-3` - Ana Costa (História/Geografia)

### Coordenadores
- `coord-1` - Lucia Fernandes (Escola Municipal Dom Pedro II)
- `coord-2` - Roberto Almeida (Colégio Particular São José)

### Diretores
- `diretor-1` - Sandra Oliveira (Colégio Particular São José - Privado)

### Turmas
- `turma-1` - 9º Ano A (Prof. Maria - Matemática)
- `turma-2` - 8º Ano B (Prof. Maria - Física)
- `turma-3` - 7º Ano A (Prof. João - Português)
- `turma-4` - 9º Ano C (Prof. João - Literatura)

### Alunos
- `aluno-1` - Carlos Eduardo (Turma 1)
- `aluno-2` - Fernanda Lima (Turma 1)
- `aluno-3` - Pedro Henrique (Turma 1)
- `aluno-4` - Juliana Souza (Turma 2)
- `aluno-5` - Rafael Costa (Turma 2)

---

## 🚀 Testando no Postman ou Insomnia

1. Importe esta collection ou crie manualmente
2. Configure Base URL: `http://localhost:3000`
3. Todas as rotas aceitam JSON no body
4. Não precisa autenticação (é mock)

## 🌐 Deploy

Para hospedar no Railway ou Vercel:

1. Faça push para GitHub
2. Conecte ao serviço de deploy
3. Configure comando de start: `npm start`
4. A porta será automaticamente configurada via `process.env.PORT`
