# 📑 Índice Completo - praKsis Backend

## 🎯 Guia de Navegação

Este é o índice completo do projeto. Use-o para encontrar rapidamente o que precisa.

---

## 📖 Documentação

### Para Começar
- **[QUICKSTART.md](QUICKSTART.md)** - Inicie em 2 minutos
- **[README.md](README.md)** - Visão geral do projeto

### Uso da API
- **[EXEMPLOS.md](EXEMPLOS.md)** - Todos os endpoints com exemplos práticos
- **[postman-collection.json](postman-collection.json)** - Collection do Postman

### Arquitetura e Deploy
- **[ARQUITETURA.md](ARQUITETURA.md)** - Arquitetura completa do sistema
- **[DEPLOY.md](DEPLOY.md)** - Guia de deploy em produção
- **[STATS.md](STATS.md)** - Estatísticas e métricas do projeto

### Testes
- **[test-api.sh](test-api.sh)** - Script de teste automatizado

---

## 💻 Código Fonte

### Servidor Principal
```
server.js                           # Express server - Ponto de entrada
```

### Rotas (Routes)
```
routes/
├── professor.js                    # Rotas do perfil Professor
├── coordenador.js                  # Rotas do perfil Coordenador
├── diretor.js                      # Rotas do perfil Diretor
└── rede.js                         # Rotas do perfil Gestor de Rede
```

### Controladores (Controllers)
```
controllers/
├── professorController.js          # Lógica de negócio - Professor
│   ├── getTurmas()                 # Lista turmas
│   ├── registrarChamada()          # Registra chamada
│   ├── registrarNota()             # Lança nota
│   └── registrarObservacao()       # Adiciona observação
│
├── coordenadorController.js        # Lógica de negócio - Coordenador
│   ├── getProfessores()            # Lista professores
│   └── getAlertas()                # Gera alertas pedagógicos
│
├── diretorController.js            # Lógica de negócio - Diretor
│   ├── getFinanceiro()             # Resumo financeiro
│   ├── getChurn()                  # Análise de evasão
│   └── enviarCobranca()            # Envia cobranças
│
└── redeController.js               # Lógica de negócio - Rede
    ├── getFaltas()                 # Mapa de faltas
    ├── getMerenda()                # Consumo de merenda
    ├── getVagas()                  # Vagas ociosas
    └── getBuscaAtiva()             # Busca ativa
```

### Middlewares
```
middleware/
└── auth.js                         # Autenticação fake (MVP)
```

---

## 📊 Dados Mock

### Dados Estáticos
```
mockData/
├── professores.json                # 3 professores cadastrados
├── turmas.json                     # 4 turmas com alunos
├── coordenadores.json              # 2 coordenadores
├── diretores.json                  # 1 diretor
├── escolas.json                    # 4 escolas (3 públicas, 1 privada)
├── financeiro.json                 # 3 registros financeiros
└── merenda.json                    # 3 registros de merenda
```

### Dados Dinâmicos (crescem via POST)
```
mockData/
├── chamadas.json                   # Registros de presença/falta
├── notas.json                      # Notas lançadas
├── observacoes.json                # Observações pedagógicas
└── cobrancas.json                  # Cobranças enviadas
```

---

## 🔍 Busca Rápida por Funcionalidade

### Quero fazer chamada
1. Ver: `EXEMPLOS.md` → Seção Professor → Registrar chamada
2. Código: `controllers/professorController.js` → `registrarChamada()`
3. Endpoint: `POST /professor/:id/chamada`
4. Dados: `mockData/chamadas.json`

### Quero ver alertas pedagógicos
1. Ver: `EXEMPLOS.md` → Seção Coordenador → Visualizar alertas
2. Código: `controllers/coordenadorController.js` → `getAlertas()`
3. Endpoint: `GET /coordenador/:id/alertas`
4. Dados: Múltiplas fontes (chamadas, notas, turmas)

### Quero analisar inadimplência
1. Ver: `EXEMPLOS.md` → Seção Diretor → Visualizar resumo financeiro
2. Código: `controllers/diretorController.js` → `getFinanceiro()`
3. Endpoint: `GET /diretor/:id/financeiro`
4. Dados: `mockData/financeiro.json`

### Quero ver busca ativa
1. Ver: `EXEMPLOS.md` → Seção Rede → Busca ativa
2. Código: `controllers/redeController.js` → `getBuscaAtiva()`
3. Endpoint: `GET /rede/busca-ativa`
4. Dados: `mockData/chamadas.json` + `mockData/turmas.json`

---

## 🎯 Por Perfil de Usuário

### 👨‍🏫 PROFESSOR

**Arquivos relevantes:**
- `routes/professor.js` - Rotas
- `controllers/professorController.js` - Lógica
- `mockData/professores.json` - Dados do perfil
- `mockData/turmas.json` - Turmas e alunos
- `mockData/chamadas.json` - Frequência
- `mockData/notas.json` - Avaliações
- `mockData/observacoes.json` - Observações

**Endpoints:**
- GET `/professor/:id/turmas`
- POST `/professor/:id/chamada`
- POST `/professor/:id/nota`
- POST `/professor/:id/observacao`

---

### 👩‍🏫 COORDENADOR PEDAGÓGICO

**Arquivos relevantes:**
- `routes/coordenador.js` - Rotas
- `controllers/coordenadorController.js` - Lógica
- `mockData/coordenadores.json` - Dados do perfil
- `mockData/professores.json` - Equipe
- `mockData/turmas.json` - Organização
- `mockData/chamadas.json` + `notas.json` - Para alertas

**Endpoints:**
- GET `/coordenador/:id/professores`
- GET `/coordenador/:id/alertas`

---

### 👔 DIRETOR ESCOLAR

**Arquivos relevantes:**
- `routes/diretor.js` - Rotas
- `controllers/diretorController.js` - Lógica
- `mockData/diretores.json` - Dados do perfil
- `mockData/financeiro.json` - Dados financeiros
- `mockData/cobrancas.json` - Histórico de cobranças
- `mockData/chamadas.json` - Para análise de churn

**Endpoints:**
- GET `/diretor/:id/financeiro`
- GET `/diretor/:id/churn`
- POST `/diretor/:id/cobranca`

---

### 🏛️ GESTOR DE REDE / SME

**Arquivos relevantes:**
- `routes/rede.js` - Rotas
- `controllers/redeController.js` - Lógica
- `mockData/escolas.json` - Rede de escolas
- `mockData/chamadas.json` - Frequência
- `mockData/merenda.json` - Consumo
- `mockData/turmas.json` - Ocupação

**Endpoints:**
- GET `/rede/faltas`
- GET `/rede/merenda`
- GET `/rede/vagas`
- GET `/rede/busca-ativa`

---

## 🛠️ Configuração

### Arquivos de Configuração
```
package.json                        # Dependências e scripts
package-lock.json                   # Lock de versões
.gitignore                          # Arquivos ignorados pelo Git
```

---

## 📊 Tamanho dos Arquivos

### Documentação (Total: ~44 KB)
```
README.md           2.8 KB
QUICKSTART.md       4.3 KB
EXEMPLOS.md         7.6 KB
ARQUITETURA.md     11.0 KB
DEPLOY.md           4.0 KB
STATS.md            8.0 KB
INDICE.md           ???  KB (este arquivo)
postman-collection  6.4 KB
```

### Código Fonte (Total: ~1.050 linhas)
```
server.js                    67 linhas
professorController.js      214 linhas
coordenadorController.js    197 linhas
diretorController.js        262 linhas
redeController.js           251 linhas
Routes (4 arquivos)          59 linhas
```

### Scripts
```
test-api.sh         3.4 KB
```

---

## 🔗 Fluxos de Dados

### Criar Chamada
```
Cliente
  → POST /professor/:id/chamada
    → routes/professor.js
      → controllers/professorController.js
        → readJSON('turmas.json')           [valida]
        → readJSON('chamadas.json')         [lê]
        → writeJSON('chamadas.json')        [escreve]
          → Resposta com sucesso
```

### Gerar Alertas
```
Cliente
  → GET /coordenador/:id/alertas
    → routes/coordenador.js
      → controllers/coordenadorController.js
        → readJSON('coordenadores.json')    [perfil]
        → readJSON('turmas.json')           [estrutura]
        → readJSON('chamadas.json')         [frequência]
        → readJSON('notas.json')            [desempenho]
        → readJSON('professores.json')      [equipe]
          → CALCULA alertas
            → Resposta com alertas
```

---

## 🎓 Começar a Programar

### Adicionar novo endpoint
1. Crie rota em `routes/[perfil].js`
2. Implemente controller em `controllers/[perfil]Controller.js`
3. Se necessário, crie/edite dados em `mockData/`
4. Teste com `curl` ou Postman
5. Adicione exemplo em `EXEMPLOS.md`

### Adicionar novo perfil
1. Crie `routes/[novo-perfil].js`
2. Crie `controllers/[novo-perfil]Controller.js`
3. Crie `mockData/[novo-perfil].json`
4. Registre em `server.js`:
   ```javascript
   const novoPerfilRoutes = require('./routes/novo-perfil');
   app.use('/novo-perfil', novoPerfilRoutes);
   ```

---

## 📞 Suporte Rápido

| Preciso de... | Veja o arquivo... |
|---------------|-------------------|
| Começar rápido | QUICKSTART.md |
| Exemplos de código | EXEMPLOS.md |
| Entender arquitetura | ARQUITETURA.md |
| Fazer deploy | DEPLOY.md |
| Ver estatísticas | STATS.md |
| Testar API | test-api.sh |
| Collection Postman | postman-collection.json |
| Visão geral | README.md |

---

## 🔍 Busca de Código

### Por palavra-chave

**"chamada"** → 
- controllers/professorController.js
- mockData/chamadas.json
- EXEMPLOS.md

**"financeiro"** →
- controllers/diretorController.js
- mockData/financeiro.json
- EXEMPLOS.md

**"alerta"** →
- controllers/coordenadorController.js
- EXEMPLOS.md

**"merenda"** →
- controllers/redeController.js
- mockData/merenda.json
- EXEMPLOS.md

---

## 🎯 Casos de Uso por Arquivo

### server.js
- Inicializar Express
- Configurar middlewares (CORS, JSON, logs)
- Registrar rotas
- Iniciar servidor

### routes/[perfil].js
- Definir endpoints
- Mapear para controllers
- (Futuramente: adicionar middlewares de auth/validação)

### controllers/[perfil]Controller.js
- Validar dados de entrada
- Ler dados mockados
- Processar lógica de negócio
- Escrever dados mockados
- Retornar resposta formatada

### mockData/*.json
- Armazenar dados simulados
- Ser lido/escrito pelos controllers

---

## 🚀 Quick Links

- **Iniciar projeto:** `npm start`
- **Testar API:** `bash test-api.sh`
- **Ver endpoints:** `http://localhost:3000`
- **Documentação:** Todos os arquivos `.md`

---

## 📈 Evolução do Projeto

### V1 (Atual - MVP) ✅
- Backend mock completo
- 4 perfis implementados
- 13 endpoints funcionais
- Documentação completa

### V2 (Próximo)
- Frontend React/Vue
- Banco de dados real
- Autenticação JWT
- Deploy em produção

### V3 (Futuro)
- Machine Learning
- App mobile
- Integrações externas
- Analytics avançado

---

**Última atualização:** 14/12/2024  
**Versão do projeto:** 1.0.0  
**Status:** ✅ Completo e pronto para uso

---

💡 **Dica:** Use Ctrl+F para buscar rapidamente neste índice!
