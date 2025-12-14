# praKsis - Backend Mock API

Backend simulado do sistema educacional praKsis, um SaaS modular para gestão educacional.

## 🚀 Como rodar

### Instalação
```bash
npm install
```

### Iniciar servidor
```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`

### Testar API automaticamente
```bash
bash test-api.sh
```

## 📚 Documentação Completa

- **[QUICKSTART.md](QUICKSTART.md)** - Comece em 2 minutos ⚡
- **[EXEMPLOS.md](EXEMPLOS.md)** - Todos os endpoints com exemplos práticos
- **[ARQUITETURA.md](ARQUITETURA.md)** - Arquitetura completa do sistema
- **[DEPLOY.md](DEPLOY.md)** - Guia de deploy (Railway, Vercel, Render, etc)
- **[STATS.md](STATS.md)** - Estatísticas e métricas do projeto
- **[INDICE.md](INDICE.md)** - Índice completo de navegação
- **[CONCLUSAO.md](CONCLUSAO.md)** - Sumário executivo do projeto

## 📋 Perfis e Rotas

### 👨‍🏫 Professor
- `GET /professor/:id/turmas` - Lista turmas do professor
- `POST /professor/:id/chamada` - Registra chamada
- `POST /professor/:id/nota` - Registra nota de aluno
- `POST /professor/:id/observacao` - Adiciona observação sobre aluno

### 👩‍🏫 Coordenador Pedagógico
- `GET /coordenador/:id/professores` - Lista professores e suas turmas
- `GET /coordenador/:id/alertas` - Alertas pedagógicos

### 👔 Diretor Escolar (Privado)
- `GET /diretor/:id/financeiro` - Resumo financeiro da escola
- `GET /diretor/:id/churn` - Alunos com risco de evasão
- `POST /diretor/:id/cobranca` - Envia cobrança

### 🏛️ Gestor de Rede / SME (Público)
- `GET /rede/faltas` - Mapa de faltas por escola
- `GET /rede/merenda` - Consumo de merenda
- `GET /rede/vagas` - Vagas ociosas por escola
- `GET /rede/busca-ativa` - Alunos com faltas consecutivas

## 🔧 Tecnologias

- Node.js
- Express
- CORS
- Dados mockados em JSON

## 📁 Estrutura do Projeto

```
/workspace/
├── server.js                    # Servidor Express principal
├── package.json                 # Dependências do projeto
├── README.md                    # Documentação principal
├── EXEMPLOS.md                  # Exemplos de uso da API
├── test-api.sh                  # Script de teste automatizado
├── .gitignore
│
├── /routes                      # Definição de rotas
│   ├── professor.js
│   ├── coordenador.js
│   ├── diretor.js
│   └── rede.js
│
├── /controllers                 # Lógica de negócio
│   ├── professorController.js
│   ├── coordenadorController.js
│   ├── diretorController.js
│   └── redeController.js
│
├── /middleware                  # Middlewares
│   └── auth.js                  # Autenticação fake
│
└── /mockData                    # Dados simulados (JSON)
    ├── professores.json
    ├── turmas.json
    ├── alunos.json (incluído em turmas)
    ├── chamadas.json
    ├── notas.json
    ├── observacoes.json
    ├── coordenadores.json
    ├── diretores.json
    ├── escolas.json
    ├── financeiro.json
    ├── cobrancas.json
    └── merenda.json
```
