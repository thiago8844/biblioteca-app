#!/bin/bash

# Script auxiliar para configurar e fazer deploy no GitHub Pages

echo "🚀 Configuração do GitHub Pages para Biblioteca App"
echo ""

# Verificar se git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado. Por favor, instale o git primeiro."
    exit 1
fi

# Perguntar o username
echo "📝 Digite seu username do GitHub:"
read GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Username não pode ser vazio!"
    exit 1
fi

echo ""
echo "✏️  Atualizando arquivos de configuração..."

# Atualizar package.json
sed -i "s|SEU-USUARIO|$GITHUB_USER|g" package.json

# Atualizar README.md
sed -i "s|SEU-USUARIO|$GITHUB_USER|g" README.md

# Atualizar DEPLOY.md
sed -i "s|SEU-USUARIO|$GITHUB_USER|g" DEPLOY.md

echo "✅ Arquivos atualizados!"
echo ""
echo "📦 Instalando dependências..."
npm install

echo ""
echo "🏗️  Testando build..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build concluído com sucesso!"
    echo ""
    echo "🎯 Próximos passos:"
    echo ""
    echo "1. Crie um repositório no GitHub chamado 'biblioteca-app'"
    echo "   https://github.com/new"
    echo ""
    echo "2. Execute os seguintes comandos:"
    echo ""
    echo "   git init"
    echo "   git add ."
    echo "   git commit -m 'Initial commit - Biblioteca App'"
    echo "   git remote add origin https://github.com/$GITHUB_USER/biblioteca-app.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "3. Configure GitHub Pages:"
    echo "   - Vá em Settings > Pages"
    echo "   - Selecione 'GitHub Actions' como source"
    echo ""
    echo "4. Acesse seu site em:"
    echo "   https://$GITHUB_USER.github.io/biblioteca-app/"
    echo ""
else
    echo "❌ Erro no build. Verifique os erros acima."
    exit 1
fi
