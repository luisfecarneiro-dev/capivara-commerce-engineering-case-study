# Publicação / Publishing guide

## 1. Crie um repositório novo e público

Nome recomendado: **`capivara-commerce-engineering-case-study`**. Crie um README inicial no GitHub para garantir que a branch `main` exista. Não faça fork nem publique o repositório privado original.

GitHub: https://github.com/new

## 2. Faça uma verificação humana do material

Leia `NOTICE.md` e `docs/11-evidence-index.md`. Confirme que o uso do nome comercial e o endereço público são apropriados ao relacionamento com o cliente. Não adicione marca/logotipo/fotos/depoimentos sem autorização específica.

## 3. Extraia e envie (Fedora / Linux)

Este ZIP é **sem diretório-pai**; os arquivos ficam diretamente na raiz do repositório após extrair. Substitua `SEU_USUARIO` e o nome se necessário.

```bash
set -e
ZIP="$(xdg-user-dir DESKTOP)/capivara-commerce-engineering-case-study.zip"
if [ ! -f "$ZIP" ]; then ZIP="$HOME/Downloads/capivara-commerce-engineering-case-study.zip"; fi
if [ ! -f "$ZIP" ]; then echo "ZIP não encontrado; confira o caminho"; exit 1; fi
cd "$HOME"
if [ -d capivara-commerce-engineering-case-study/.git ]; then
  cd capivara-commerce-engineering-case-study
  git pull --ff-only
else
  git clone https://github.com/SEU_USUARIO/capivara-commerce-engineering-case-study.git
  cd capivara-commerce-engineering-case-study
fi
unzip -o "$ZIP" -d .
git status --short
git add .
if git diff --cached --quiet; then
  echo "Nenhuma mudança a publicar"
else
  git commit -m "docs: publish Capivara engineering case study"
  git push origin HEAD:main
fi
```

Se o repositório já tiver alterações importantes, **revise `git status` e o diff antes do commit**. O processo não muda visibilidade nem altera código de outro repositório.

## 4. Depois de publicar

- Confira o README e os diagramas Mermaid.
- Teste manualmente os links internos.
- Fixe o repositório no perfil como documentação de engenharia, não como código aberto do produto.
- Opcional: adicione screenshots **fictícios e recriados**, identificados como ilustração, com direitos autorais compatíveis.

## 5. Erro 403 do conector GitHub

Se a integração não tiver permissões de gravação, publique com `git push` autenticado localmente. Não forneça token ao chat nem coloque tokens no comando.
