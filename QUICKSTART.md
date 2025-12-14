# 🚀 Quick Start - praKsis Backend

## Início Rápido em 3 Passos

### 1️⃣ Instalar Dependências

```bash
npm install
```

### 2️⃣ Iniciar Servidor

```bash
npm start
```

Você verá:
```
🚀 Servidor praKsis rodando na porta 3000
📍 Acesse: http://localhost:3000
```

### 3️⃣ Testar

Abra outro terminal e execute:

```bash
# Teste automatizado
bash test-api.sh

# OU teste manual
curl http://localhost:3000/professor/prof-1/turmas
```

---

## 📱 Primeiro Uso

### Listar turmas de um professor

```bash
curl http://localhost:3000/professor/prof-1/turmas
```

**Resposta:**
```json
{
  "professor": {
    "id": "prof-1",
    "nome": "Maria Silva"
  },
  "turmas": [
    {
      "id": "turma-1",
      "nome": "9º Ano A",
      "disciplina": "Matemática",
      "total_alunos": 3
    }
  ],
  "total": 2
}
```

### Registrar uma chamada

```bash
curl -X POST http://localhost:3000/professor/prof-1/chamada \
  -H "Content-Type: application/json" \
  -d '{
    "turma_id": "turma-1",
    "data": "2024-12-14",
    "ausentes": ["aluno-1"]
  }'
```

### Ver alertas pedagógicos

```bash
curl http://localhost:3000/coordenador/coord-1/alertas
```

### Análise financeira (escola privada)

```bash
curl http://localhost:3000/diretor/diretor-1/financeiro
```

### Busca ativa na rede

```bash
curl http://localhost:3000/rede/busca-ativa
```

---

## 🔑 IDs de Teste

Use estes IDs para testar:

**Professores:**
- `prof-1` - Maria Silva
- `prof-2` - João Santos

**Coordenadores:**
- `coord-1` - Lucia Fernandes

**Diretores:**
- `diretor-1` - Sandra Oliveira

**Turmas:**
- `turma-1` - 9º Ano A
- `turma-2` - 8º Ano B

**Alunos:**
- `aluno-1` - Carlos Eduardo
- `aluno-2` - Fernanda Lima

---

## 📚 Próximos Passos

1. **Ver todos os exemplos:** `cat EXEMPLOS.md`
2. **Entender arquitetura:** `cat ARQUITETURA.md`
3. **Deploy em produção:** `cat DEPLOY.md`
4. **Importar no Postman:** Use `postman-collection.json`

---

## 🎯 Endpoints Principais

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/professor/:id/turmas` | Lista turmas |
| POST | `/professor/:id/chamada` | Registra presença |
| POST | `/professor/:id/nota` | Lança nota |
| GET | `/coordenador/:id/alertas` | Ver alertas |
| GET | `/diretor/:id/financeiro` | Resumo financeiro |
| GET | `/rede/faltas` | Mapa de faltas |

---

## 🛠️ Ferramentas Recomendadas

- **Postman** ou **Insomnia** - Testar API visualmente
- **VS Code** - Editar código
- **REST Client** - Extensão VS Code para HTTP

---

## 💡 Dicas

1. **Servidor não inicia?**
   - Verifique se a porta 3000 está livre
   - Execute: `pkill -f "node server.js"` e tente novamente

2. **Erro 404?**
   - Confira se o ID usado existe
   - Veja `mockData/*.json` para IDs válidos

3. **Quer adicionar dados?**
   - Edite arquivos em `mockData/`
   - Ou use endpoints POST

4. **Precisa debugar?**
   - Logs aparecem no console do servidor
   - Cada requisição é logada automaticamente

---

## 🌐 Acessar de Outro Dispositivo

1. Descubra seu IP local:
   ```bash
   hostname -I | awk '{print $1}'
   ```

2. Acesse de outro dispositivo:
   ```
   http://SEU_IP:3000
   ```

3. CORS já está habilitado! ✅

---

## 🚀 Deploy Rápido

### Railway (Recomendado)
```bash
# 1. Faça push para GitHub
git add .
git commit -m "feat: praKsis backend completo"
git push origin main

# 2. Acesse railway.app
# 3. Deploy from GitHub
# 4. Pronto! URL pública disponível
```

---

## ✅ Checklist

- [x] Node.js instalado (v14+)
- [x] npm funcionando
- [x] Dependências instaladas
- [x] Servidor rodando
- [x] Primeira requisição funcionou

Se tudo acima está ✅, você está pronto! 🎉

---

## 📞 Ajuda Rápida

**Erro comum:** "Cannot find module 'express'"
**Solução:** Execute `npm install` no diretório do projeto

**Erro comum:** "Port 3000 already in use"
**Solução:** Mude a porta: `PORT=3001 npm start`

**Erro comum:** "ECONNREFUSED"
**Solução:** Certifique-se de que o servidor está rodando

---

## 🎓 Aprender Mais

- **API REST:** Veja como os endpoints estão estruturados em `routes/`
- **Controllers:** Lógica de negócio em `controllers/`
- **Mock Data:** Dados simulados em `mockData/`
- **MVC Pattern:** Arquitetura do projeto em `ARQUITETURA.md`

---

**Tempo estimado para estar operacional:** 2 minutos ⚡

**Pronto para usar!** 🚀
