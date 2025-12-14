# Guia de Deploy - praKsis Backend

## 🚀 Opções de Deploy

### 1. Railway

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app)

**Passos:**
1. Crie uma conta em [railway.app](https://railway.app)
2. Clique em "New Project" → "Deploy from GitHub repo"
3. Selecione este repositório
4. Railway detectará automaticamente o projeto Node.js
5. A aplicação estará disponível em: `https://seu-projeto.railway.app`

**Configuração automática:**
- Railway detecta o `package.json` automaticamente
- Porta configurada via `process.env.PORT`
- Comando start: `npm start`

---

### 2. Vercel

**Passos:**
1. Instale a CLI da Vercel: `npm i -g vercel`
2. No diretório do projeto, execute: `vercel`
3. Siga as instruções no terminal
4. Deploy: `vercel --prod`

**Configuração necessária:**
Crie um arquivo `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

---

### 3. Render

**Passos:**
1. Crie uma conta em [render.com](https://render.com)
2. Clique em "New +" → "Web Service"
3. Conecte ao repositório GitHub
4. Configure:
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Deploy automático!

---

### 4. Heroku

**Passos:**
1. Instale a CLI do Heroku
2. Execute:
```bash
heroku login
heroku create praksis-backend
git push heroku main
```

**Configuração:**
Heroku detecta automaticamente o `package.json`. Certifique-se de que a porta está configurada:
```javascript
const PORT = process.env.PORT || 3000;
```

---

### 5. DigitalOcean App Platform

**Passos:**
1. Crie uma conta em [digitalocean.com](https://digitalocean.com)
2. Acesse "App Platform"
3. Conecte ao repositório GitHub
4. Configure:
   - **Run Command:** `npm start`
   - **HTTP Port:** 3000
5. Deploy!

---

## 🔧 Variáveis de Ambiente (Opcional)

Para produção, você pode adicionar variáveis de ambiente:

```bash
PORT=3000
NODE_ENV=production
```

No arquivo `server.js`, já está configurado para usar `process.env.PORT`.

---

## 📝 Checklist Pré-Deploy

- [x] `package.json` configurado com script `start`
- [x] Porta configurada via `process.env.PORT`
- [x] CORS habilitado para acesso externo
- [x] `.gitignore` configurado (node_modules, .env)
- [x] README.md atualizado
- [x] Todos os endpoints testados

---

## 🌍 Após o Deploy

1. Anote a URL da aplicação
2. Teste com: `curl https://sua-url.com/`
3. Atualize o frontend com a nova URL base
4. Configure CORS se necessário para domínios específicos

---

## 🔒 Segurança (Próximos Passos)

Para produção real, considere adicionar:

- [ ] Autenticação JWT real
- [ ] Rate limiting
- [ ] Validação de dados com Joi/Yup
- [ ] Logs estruturados (Winston/Pino)
- [ ] Monitoramento (Sentry, DataDog)
- [ ] Helmet.js para segurança de headers

---

## 📊 Monitoramento

Após o deploy, monitore:

- Tempo de resposta das rotas
- Uso de memória
- Logs de erro
- Taxa de requisições

Ferramentas recomendadas:
- **New Relic** (APM)
- **Sentry** (Error tracking)
- **LogTail** (Logs)

---

## 🔄 Deploy Contínuo (CI/CD)

Os serviços acima oferecem deploy automático via GitHub:

1. Conecte o repositório
2. Configure branch de produção (main/master)
3. Cada push dispara deploy automático
4. Rollback automático em caso de falha

---

## 💡 Dicas

- Use Railway ou Render para deploys simples e rápidos
- Vercel é ótimo para projetos serverless
- Heroku tem free tier mas requer cartão de crédito
- DigitalOcean App Platform oferece $200 em créditos

---

## 🆘 Problemas Comuns

### Erro: "Port already in use"
**Solução:** Certifique-se de usar `process.env.PORT`

### Erro: "Cannot find module"
**Solução:** Execute `npm install` antes do deploy

### CORS blocked
**Solução:** Já configurado no projeto com `app.use(cors())`

### Timeout
**Solução:** Aumente o timeout do serviço (Railway: 30s, Vercel: 10s)

---

Pronto para deploy! 🚀
