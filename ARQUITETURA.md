# Arquitetura do Sistema praKsis Backend

## 📊 Visão Geral

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React/Vue/etc)                  │
│                    HTTP Requests (CORS enabled)              │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER (server.js)                │
│                    Port 3000 (ou process.env.PORT)           │
├─────────────────────────────────────────────────────────────┤
│  Middlewares:                                                │
│  • CORS                                                      │
│  • JSON Parser                                               │
│  • Request Logger                                            │
│  • Auth (fake) - middleware/auth.js                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┬──────────────┐
        │              │               │              │
        ▼              ▼               ▼              ▼
   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
   │Professor│   │Coorden. │   │ Diretor │   │  Rede   │
   │ Routes  │   │ Routes  │   │ Routes  │   │ Routes  │
   └────┬────┘   └────┬────┘   └────┬────┘   └────┬────┘
        │              │               │              │
        ▼              ▼               ▼              ▼
   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
   │Professor│   │Coorden. │   │ Diretor │   │  Rede   │
   │Controller│  │Controller│  │Controller│  │Controller│
   └────┬────┘   └────┬────┘   └────┬────┘   └────┬────┘
        │              │               │              │
        └──────────────┴───────────────┴──────────────┘
                       │
                       ▼
        ┌──────────────────────────────────────┐
        │        MOCK DATA (JSON Files)        │
        ├──────────────────────────────────────┤
        │ • professores.json                   │
        │ • turmas.json                        │
        │ • chamadas.json                      │
        │ • notas.json                         │
        │ • observacoes.json                   │
        │ • coordenadores.json                 │
        │ • diretores.json                     │
        │ • escolas.json                       │
        │ • financeiro.json                    │
        │ • cobrancas.json                     │
        │ • merenda.json                       │
        └──────────────────────────────────────┘
```

---

## 🔄 Fluxo de uma Requisição

### Exemplo: Registrar Chamada

```
1. Cliente
   ↓
   POST /professor/prof-1/chamada
   Body: { turma_id, data, ausentes }
   ↓
2. Server.js
   ↓ (roteamento)
3. routes/professor.js
   ↓ (delegação)
4. controllers/professorController.js
   ↓ (validação + lógica)
   • Valida dados
   • Lê turmas.json
   • Cria registro
   • Salva em chamadas.json
   ↓
5. Resposta JSON
   ↓
6. Cliente recebe { message, chamada }
```

---

## 🎯 Perfis e Funcionalidades

### 👨‍🏫 Professor
**Objetivo:** Gestão diária de turmas

```
GET  /professor/:id/turmas      → Lista turmas
POST /professor/:id/chamada     → Registra presença/falta
POST /professor/:id/nota        → Registra avaliação
POST /professor/:id/observacao  → Adiciona observação pedagógica
```

**Dados utilizados:**
- professores.json (perfil)
- turmas.json (turmas + alunos)
- chamadas.json (frequência)
- notas.json (avaliações)
- observacoes.json (registro pedagógico)

---

### 👩‍🏫 Coordenador Pedagógico
**Objetivo:** Supervisão pedagógica da escola

```
GET /coordenador/:id/professores → Lista corpo docente
GET /coordenador/:id/alertas     → Alertas pedagógicos
```

**Dados utilizados:**
- coordenadores.json (perfil)
- professores.json (equipe)
- turmas.json (organização)
- chamadas.json (frequência)
- notas.json (desempenho)

**Alertas gerados:**
- Cobertura curricular incompleta
- Frequência baixa
- Desempenho insatisfatório
- Professores sem registros

---

### 👔 Diretor Escolar (Privado)
**Objetivo:** Gestão financeira e combate à evasão

```
GET  /diretor/:id/financeiro → Receita, inadimplência
GET  /diretor/:id/churn      → Análise de risco de evasão
POST /diretor/:id/cobranca   → Envio de cobranças
```

**Dados utilizados:**
- diretores.json (perfil)
- financeiro.json (mensalidades)
- chamadas.json (frequência)
- cobrancas.json (histórico)

**Métricas calculadas:**
- Taxa de inadimplência
- Receita esperada vs recebida
- Pontuação de risco de evasão
  - Fator: Faltas (30 pts por 3+ faltas)
  - Fator: Inadimplência (20 pts/mês)

---

### 🏛️ Gestor de Rede / SME (Público)
**Objetivo:** Visão macro da rede pública

```
GET /rede/faltas       → Mapa de calor de faltas
GET /rede/merenda      → Consumo por escola
GET /rede/vagas        → Vagas ociosas
GET /rede/busca-ativa  → Alunos com 3+ faltas
```

**Dados utilizados:**
- escolas.json (rede)
- chamadas.json (frequência)
- merenda.json (consumo)
- turmas.json (ocupação)

**Análises:**
- Taxa de presença por escola
- Custo de merenda por aluno
- Capacidade ociosa (30 alunos/turma)
- Busca ativa conforme legislação

---

## 🗂️ Estrutura de Dados

### Relacionamentos

```
Professor
  └─> Turma (1:N)
       └─> Aluno (1:N)
            ├─> Chamada (N:N - ausências)
            ├─> Nota (1:N)
            ├─> Observação (1:N)
            └─> Financeiro (1:1) [privado]

Coordenador
  └─> Escola (1:1)
       └─> Professor (1:N)

Diretor
  └─> Escola (1:1)
       └─> Financeiro (1:N alunos)

Escola (pública)
  ├─> Turmas
  ├─> Merenda
  └─> Estatísticas de Rede
```

---

## 🔐 Segurança (Fake - MVP)

### Autenticação Simulada
```javascript
// Header ou Query Param
x-user-id: prof-1
// ou
?userId=prof-1
```

**Para produção, implementar:**
- JWT tokens
- Password hashing (bcrypt)
- Refresh tokens
- Permissões por role

---

## 📦 Tecnologias

| Componente | Tecnologia |
|------------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| CORS | cors package |
| Data Storage | JSON files (mock) |
| Validation | Manual (usar Joi/Yup depois) |
| Deploy | Railway/Vercel/Render |

---

## 🚀 Próximos Passos (Produção)

### Backend Real
1. **Banco de Dados**
   - PostgreSQL (relacional)
   - Prisma ORM
   - Migrations

2. **Autenticação**
   - JWT + refresh tokens
   - Passport.js
   - Role-based access control

3. **Validação**
   - Joi ou Yup schemas
   - Express-validator

4. **API**
   - Paginação
   - Filtros avançados
   - Rate limiting
   - API versioning

5. **Monitoring**
   - Sentry (errors)
   - New Relic (APM)
   - Winston (logs)

6. **Tests**
   - Jest (unit tests)
   - Supertest (integration)
   - Coverage > 80%

---

## 📈 Métricas de Performance

### Targets para Produção
- Response time: < 200ms (95th percentile)
- Uptime: > 99.9%
- Error rate: < 0.1%
- Concurrent users: 1000+

### Monitoramento Atual
- Logs no console
- Manual testing
- Response time: ~50ms (mock data)

---

## 💾 Migração para Banco de Dados

### Schema Sugerido (PostgreSQL)

```sql
-- Usuários
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  password_hash VARCHAR,
  role ENUM('professor', 'coordenador', 'diretor', 'rede'),
  created_at TIMESTAMP
);

-- Escolas
CREATE TABLE schools (
  id UUID PRIMARY KEY,
  name VARCHAR,
  type ENUM('publico', 'privado'),
  network VARCHAR
);

-- Turmas
CREATE TABLE classes (
  id UUID PRIMARY KEY,
  school_id UUID REFERENCES schools(id),
  teacher_id UUID REFERENCES users(id),
  name VARCHAR,
  grade VARCHAR
);

-- Alunos
CREATE TABLE students (
  id UUID PRIMARY KEY,
  class_id UUID REFERENCES classes(id),
  name VARCHAR,
  enrollment VARCHAR UNIQUE,
  guardian_phone VARCHAR
);

-- Chamadas
CREATE TABLE attendances (
  id UUID PRIMARY KEY,
  class_id UUID REFERENCES classes(id),
  student_id UUID REFERENCES students(id),
  date DATE,
  status ENUM('presente', 'ausente')
);

-- E assim por diante...
```

---

## 🎨 Frontend Sugerido

### Stack Recomendada
- **React** ou **Vue.js**
- **TailwindCSS** (estilo)
- **Recharts** (gráficos)
- **React Query** (cache + fetch)
- **React Router** (navegação)

### Páginas por Perfil

**Professor:**
- Dashboard com próximas aulas
- Página de chamada interativa
- Lançamento de notas
- Histórico de observações

**Coordenador:**
- Dashboard pedagógico
- Lista de professores
- Central de alertas
- Relatórios

**Diretor:**
- Dashboard financeiro
- Gráfico de inadimplência
- Lista de alunos em risco
- Sistema de cobrança

**Gestor Rede:**
- Mapa de calor de faltas
- Gráficos de merenda
- Painel de vagas
- Busca ativa prioritária

---

Essa é a arquitetura completa do MVP! 🚀
