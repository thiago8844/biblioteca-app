# 🚀 Guia de Deploy no GitHub Pages

## ✅ Configuração Completa

### 1️⃣ Editar Configurações

**Antes de fazer o deploy, você precisa substituir `SEU-USUARIO` pelo seu username do GitHub nos seguintes arquivos:**

#### 📝 `package.json` (linha 6):

```json
"homepage": "https://SEU-USUARIO.github.io/biblioteca-app"
```

#### 📝 `README.md`:

Substitua todas as ocorrências de `SEU-USUARIO` pelo seu username.

---

### 2️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome do repositório: `biblioteca-app`
3. Deixe público
4. **NÃO** marque "Add a README file"
5. Clique em "Create repository"

---

### 3️⃣ Subir o Código

No terminal, execute:

```bash
cd /home/thiago/Documentos/biblioteca-app

# Inicializar git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Fazer o commit inicial
git commit -m "Initial commit - Biblioteca App"

# Adicionar o repositório remoto (SUBSTITUA SEU-USUARIO)
git remote add origin https://github.com/SEU-USUARIO/biblioteca-app.git

# Renomear branch para main (se necessário)
git branch -M main

# Fazer push
git push -u origin main
```

---

### 4️⃣ Configurar GitHub Pages

1. Vá até o repositório no GitHub
2. Clique em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em **"Source"**, selecione: **GitHub Actions**
5. Pronto! O deploy automático está ativado ✅

---

### 5️⃣ Aguardar o Deploy

1. Vá em **Actions** no seu repositório
2. Você verá o workflow "Deploy to GitHub Pages" rodando
3. Aguarde alguns minutos até ficar verde ✅
4. Acesse: `https://SEU-USUARIO.github.io/biblioteca-app/`

---

## 🔄 Atualizações Futuras

Sempre que você fizer mudanças:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

O GitHub Actions fará o deploy automaticamente! 🎉

---

## 🛠️ Deploy Manual (Alternativa)

Se preferir fazer deploy manual com gh-pages:

```bash
npm run deploy
```

Mas neste caso, você precisa configurar o GitHub Pages para usar a branch `gh-pages` em vez de GitHub Actions.

---

## ✅ Checklist Rápido

- [ ] Substituí `SEU-USUARIO` no `package.json`
- [ ] Substituí `SEU-USUARIO` no `README.md`
- [ ] Criei o repositório no GitHub
- [ ] Fiz push do código
- [ ] Configurei GitHub Pages para usar "GitHub Actions"
- [ ] Aguardei o workflow terminar
- [ ] Acessei o site e funciona! 🎉

---

## 🌐 URLs Importantes

- **Repositório**: `https://github.com/SEU-USUARIO/biblioteca-app`
- **Site publicado**: `https://SEU-USUARIO.github.io/biblioteca-app/`
- **GitHub Actions**: `https://github.com/SEU-USUARIO/biblioteca-app/actions`

---

## ❓ Troubleshooting

### Página 404 após deploy

- Verifique se o `base` no `vite.config.ts` corresponde ao nome do repositório
- Verifique se configurou GitHub Pages para usar "GitHub Actions"

### Estilos não carregam

- Certifique-se que o `base: '/biblioteca-app/'` está correto no `vite.config.ts`

### Workflow falha

- Verifique os logs em Actions
- Certifique-se que o repositório é público ou tem GitHub Pages ativado

---

## 🎯 Testando Localmente

```bash
# Desenvolvimento
npm run dev

# Build e preview (simula produção)
npm run build
npm run preview
```

O preview roda em: `http://localhost:4173/biblioteca-app/`
