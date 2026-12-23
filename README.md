# Tema LA Referencia para DSpace Angular 10

O tema personaliza o cabeçalho com a marca LA Referencia, a barra de navegação, o rodapé, o favicon e a seção `home-news` da página inicial. A seção inicial continua usando o texto configurado no DSpace quando ele está disponível.

Publique estes arquivos na raiz de um repositório Git chamado `lareferencia-dspace-theme`. Esse nome deve coincidir com a pasta do tema em `src/themes` e com o caminho dos seus assets.

No projeto `lareferencia-dspace-docker`, configure `DSPACE_FRONTEND_THEME_REPO` no `.env` com a URL Git. Execute `./dspace.sh apply-theme` para copiar e registrar o tema no clone local. Para publicar a alteração na instalação Docker, execute `./dspace.sh rebuild frontend`.

## Cores do tema

Edite `styles/_theme_sass_variable_overrides.scss` para alterar as cores do tema. `$highlight` define a cor da borda abaixo da navbar e `$open-access` define a cor de fundo do selo de acesso aberto. Recompile o frontend para aplicar as mudanças.
