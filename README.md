# 📚 Biblioteca App

Sistema de gestão de biblioteca desenvolvido em React + TypeScript + Vite.

## 🚀 Demo

🔗 [Ver aplicação online](https://SEU-USUARIO.github.io/biblioteca-app/)

## ✨ Funcionalidades

- ✅ Cadastro de livros
- ✅ Empréstimo e devolução de livros
- ✅ Filtros por categoria, status e busca
- ✅ Dashboard com estatísticas
- ✅ Interface responsiva

## 🛠️ Tecnologias

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/SEU-USUARIO/biblioteca-app.git

# Entre na pasta
cd biblioteca-app

# Instale as dependências
npm install

# Rode em modo desenvolvimento
npm run dev
```

## 🏗️ Build

```bash
# Gerar build de produção
npm run build

# Testar build localmente
npm run preview
```

## 🌐 Deploy no GitHub Pages

### Configuração Inicial

1. **Edite o `package.json`** e troque `SEU-USUARIO` pela sua conta do GitHub:

   ```json
   "homepage": "https://SEU-USUARIO.github.io/biblioteca-app"
   ```

2. **Edite o `vite.config.ts`** e ajuste o `base` se necessário (use o nome do seu repositório):
   ```ts
   base: "/biblioteca-app/";
   ```

### Deploy Automático (GitHub Actions)

O projeto já está configurado com GitHub Actions. Basta fazer push para a branch `main`:

```bash
git add .
git commit -m "Deploy inicial"
git push origin main
```

**Configure o GitHub Pages:**

1. Vá em `Settings` > `Pages` no seu repositório
2. Em "Source", selecione "GitHub Actions"
3. Aguarde o deploy (alguns minutos)

### Deploy Manual (Alternativo)

Se preferir fazer deploy manual:

```bash
# Instale o gh-pages (já está no package.json)
npm install

# Faça o deploy
npm run deploy
```

## 📝 Estrutura do Projeto

```
src/
├── app/
│   ├── App.tsx              # Componente principal
│   └── components/          # Componentes da aplicação
│       ├── AddBookModal.tsx
│       ├── BookCard.tsx
│       ├── LoanModal.tsx
│       └── StatsCard.tsx
├── styles/                  # Estilos globais
└── main.tsx                 # Ponto de entrada
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

MIT

---

Desenvolvido com ❤️ usando React e Vite
