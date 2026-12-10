# CodeTrust — Contexto do projeto

## Registro do frontend no Git — 2026-12-10

O responsável aprovou revisar os arquivos e criar um commit local com a mensagem `feat: add initial CodeTrust frontend`, incluindo a base Next.js, a página inicial CodeTrust e a documentação acumulada. Este registro faz parte desse snapshot; consultar `git log` para seu identificador. A aprovação não inclui push nem novas funcionalidades.

Revisão: 17 arquivos novos em `frontend/`, mais `README.md` e `PROJECT_CONTEXT.md` atualizados. Dependências, build, caches, capturas de validação e arquivos locais de ambiente ficam fora do commit. As verificações de lint, tipos, build e navegador da versão atual já passaram na etapa anterior; nesta etapa, conferir também o diff preparado para commit e o estado final do Git.

## Diretório oficial — 2026-12-10

Transferência autorizada pelo responsável e concluída de `C:\Users\Arthur Schmitz\Desktop\CodeTrust` para `C:\Users\Arthur Schmitz\Documents\Projetos\CodeTrust`. Usar o novo diretório nas próximas etapas. A pasta antiga ficou vazia e foi mantida.

Todo o conteúdo foi movido, incluindo `.git` e o frontend. Antes de atualizar este documento, foram conferidos os hashes SHA-256 de 21 arquivos de código/documentação, o HEAD `6cc755d208b74d51d4f49af03e12a4d0ef05d7bc` e o estado das alterações pendentes, todos preservados. O remoto origin continua configurado para `https://github.com/ArthurSchmitz07/CodeTrust.git`.

Ambiente conferido: Node.js 24.19.0, npm 11.17.0 via `npm.cmd`, Python 3.14.10, Git 2.55.0 e GitHub CLI 2.106.1. Nome e e-mail do Git configurados; GitHub CLI sem autenticação. A política atual do PowerShell bloqueia `npm.ps1`; utilizar `npm.cmd`.

Esta etapa foi limitada à transferência e ao registro documental. Não foram instaladas dependências, executadas validações da aplicação, criados commits ou realizados pushes. Próximo passo proposto: revisar e validar a base existente do frontend, mediante aprovação. As validações registradas abaixo pertencem às etapas anteriores.

## Revisão e validação do frontend — 2026-12-10

Após aprovação do responsável, a base existente foi revisada no diretório oficial. `page.tsx` e os metadados de `layout.tsx` ainda são os padrões do Next.js; não há dashboard. A configuração atual usa App Router, TypeScript estrito e Tailwind via Turbopack. Nenhuma alteração de código, configuração ou dependência foi necessária.

Validações atuais: `npm.cmd ls --depth=0` sem dependências diretas ausentes ou inválidas; `npm.cmd run lint`, `npm.cmd run typecheck` e `npm.cmd run build` concluídos com sucesso. A página de produção servida em `127.0.0.1:3000` retornou HTTP 200. Playwright confirmou o título e o texto do template, imagens carregadas, fonte Geist aplicada e ausência de avisos ou erros no console. Todas as requisições registradas de página e recursos retornaram HTTP 200. Dependências, build e arquivos de tipos/cache gerados continuam ignorados pelo Git.

Documentação atualizada: `README.md`, `frontend/README.md` e `PROJECT_CONTEXT.md`. Os achados de dependências de novembro são históricos; não foi executada nova auditoria de segurança nesta etapa. Não há testes funcionais próprios para executar. Commit e push não realizados.

Mensagem sugerida para registrar a base do frontend já existente e a documentação, após revisão e autorização: `chore: initialize Next.js frontend`.

Próximo passo proposto: uma página inicial mínima do CodeTrust, substituindo apenas o conteúdo e os metadados do template por uma apresentação do projeto e seu estado atual. Definir o conteúdo com o responsável e obter aprovação antes de implementar; sem gráficos ou métricas fictícias.

## Primeira página CodeTrust — 2026-12-10

Escopo aprovado pelo responsável: substituir o template por uma página inicial simples com nome, objetivo e estado atual, sem novas bibliotecas. Implementada apresentação em inglês com identidade CodeTrust, pergunta central, painel de estado e três critérios planejados de avaliação. A página informa que ainda não existem resultados. Link para o repositório e link interno para a abordagem; nenhum dashboard ou integração foi adicionado.

Arquivos de código modificados: `frontend/src/app/page.tsx`, `frontend/src/app/layout.tsx` e `frontend/src/app/globals.css`. Metadados atualizados; estilos com paleta clara consistente, fonte Geist, foco visível e layout responsivo. Mantidos os recursos padrão não utilizados, sem instalar dependências ou alterar configurações.

Validações: lint, tipos e build passaram; página de produção com HTTP 200 e console sem avisos ou erros. Playwright confirmou título, descrição, três cartões e navegação da âncora. Verificadas larguras de 1440, 375 e 320 pixels, sem rolagem horizontal; capturas de desktop e celular inspecionadas. Não foi criada suíte de testes para esta página estática.

Documentação atualizada: `README.md`, `frontend/README.md` e `PROJECT_CONTEXT.md`. Nenhum commit ou push realizado. Mensagem sugerida: `feat: add CodeTrust introduction page`. A base do frontend permanece sem commit desde a etapa anterior; revisar esse conjunto antes de decidir como organizar os commits.

Próximo passo: responsável revisar a interface e o código; discutir a próxima pequena funcionalidade antes de implementar.

Marco possível para LinkedIn, após revisão: “Primeira interface do CodeTrust: uma aplicação com Next.js, React, TypeScript e Tailwind para investigar a qualidade de código gerado por IA. Nesta etapa, construí a apresentação do projeto e pratiquei componentes, responsividade e validações de código. A avaliação dos modelos ainda será implementada, com metodologia documentada e resultados reais.” Publicação não realizada.

## Objetivo

Investigar qual modelo produz soluções Python mais corretas, seguras e eficientes quando recebe os mesmos problemas. O projeto combina aprendizado, portfólio técnico e uma metodologia reproduzível de avaliação.

## Colaboração

O responsável controla o desenvolvimento. Cada implementação exige proposta, explicação e aprovação prévia, seguida de validação e documentação. Não avançar automaticamente. As orientações permanentes estão em AGENTS.md.

## Tecnologias escolhidas

- Frontend: Next.js, React, TypeScript e Tailwind CSS.
- Backend: Python e FastAPI.
- Avaliação: Pytest, Ruff e Bandit.
- Banco de dados: SQLite inicialmente.
- Versionamento: Git e GitHub.

As dependências do frontend foram aprovadas e sua instalação faz parte da etapa atual. Backend e avaliação ainda não têm dependências instaladas. Requisitos do Next.js conferidos na documentação oficial e no registro npm: Node.js >=20.9.0, atendido pelo Node.js 24.19.0 instalado.

## Arquitetura proposta

O frontend consumirá a API FastAPI. O backend gerenciará experimentos e persistência em SQLite. O módulo de avaliação terá execução isolada, cujo mecanismo ainda precisa ser discutido e aprovado.

Organização atual e pastas planejadas:

- frontend/: página inicial CodeTrust implementada; ainda sem dashboard. Código em src/app/.
- backend/: API e persistência.
- challenges/: enunciados padronizados e casos de teste.
- experiments/: soluções coletadas e registros de experimentos.
- docs/: metodologia e decisões técnicas.

## Estado em 2026-11-11

Primeiro escopo aprovado: criar AGENTS.md, PROJECT_CONTEXT.md, README.md e .gitignore; inicializar o Git local; não instalar dependências, criar commits ou publicar.

Base documental inicial concluída e publicada no GitHub. Commits 2609ffe e 6cc755d enviados; sincronização e quatro arquivos conferidos pelo Git e pelo Playwright. A etapa atual adiciona somente o frontend padrão; backend, desafios, avaliação e dashboard ainda não foram implementados.

Inspeção do ambiente em 2026-11-10:

- Pasta: C:\Users\Arthur Schmitz\Desktop\CodeTrust, inicialmente vazia.
- Node.js: v24.19.0.
- npm: 11.17.0.
- Python: 3.14.10.
- Git: 2.55.0.windows.3; nome e e-mail configurados.
- GitHub CLI: não instalado.

## Metodologia a definir

- Começar com cinco desafios Python e coleta manual das soluções.
- Padronizar enunciados, condições de coleta e registro do modelo e de sua versão.
- Definir métricas e limites da avaliação antes de comparar resultados.
- Separar correção, achados de qualidade e achados de segurança. Análise estática não comprova ausência de vulnerabilidades.
- Definir medição de desempenho em condições comparáveis.
- Aprovar isolamento e limites de execução antes de executar qualquer solução coletada.

## Validação desta etapa

Validação concluída em 2026-11-11: conteúdo dos quatro arquivos conferido em UTF-8; git status confirmou os quatro arquivos ainda não rastreados e a branch main sem commits; git remote -v não apresentou remotos. git check-ignore confirmou que dependências, caches, arquivos .env, bancos SQLite e arquivos auxiliares são ignorados. Os exemplos .env.example e os documentos permanecem versionáveis. Não há testes de aplicação a executar nesta etapa.

## Andamento e próximos passos

1. Base documental aprovada pelo responsável para o primeiro commit local.
2. Primeiro commit autorizado: chore: initialize CodeTrust project. Este snapshot registra a base documental inicial; verificar o histórico do Git para seu identificador. Essa autorização inicial foi limitada ao commit local; a autorização posterior de publicação está registrada abaixo.
3. Repositório público criado via Playwright em 2026-11-11: https://github.com/ArthurSchmitz07/CodeTrust. Proprietário: ArthurSchmitz07. Criado vazio, sem README, .gitignore ou licença automáticos. Visibilidade Public confirmada na página do GitHub.
4. origin configurado como https://github.com/ArthurSchmitz07/CodeTrust.git. Primeiro push concluído; sincronização confirmada pelo Git e publicação dos quatro arquivos e README confirmada pelo Playwright.
5. Inicialização do frontend aprovada, incluindo dependências e validação local, sem commit ou push. Após revisão desta etapa, propor a primeira alteração de interface e aguardar aprovação.

Nenhuma licença foi escolhida. Não criar licença sem discutir com o responsável.

## Marcos futuros

Frontend, backend, desafios e coleta, avaliação isolada, integração com resultados reais e publicação da primeira versão. Bons marcos para LinkedIn: primeira interface funcional, integração frontend/backend, avaliação automatizada e primeiros resultados reais.

## Registro de versionamento

Primeiro commit local criado: 2609ffe — chore: initialize CodeTrust project. Repositório público criado com autorização do responsável. Em seguida, o responsável autorizou configurar origin, registrar esta atualização com a mensagem docs: record GitHub repository setup e publicar os commits com git push -u origin main. Consultar o histórico do Git para o identificador do commit documental e conferir a sincronização com origin/main após a publicação.

## Inicialização do frontend — 2026-11-11

Escopo aprovado: criar frontend/ com Next.js, React, TypeScript, Tailwind CSS, App Router e src/; executar a página padrão e verificar lint, tipos e build. Nenhuma implementação de dashboard, integração backend ou instalação de biblioteca de componentes/gráficos foi autorizada nesta etapa. Commit e push não autorizados.

Gerador: create-next-app 16.4.6, com npm, ESLint e alias @/* para src/*. React Compiler e Cache Components desativados para manter a base inicial simples. Sem Git aninhado. Embora a geração de AGENTS.md tenha sido desativada no create-next-app, o próprio next dev criou frontend/AGENTS.md no primeiro início, com orientações para consultar a documentação local do Next.js. Esse arquivo foi preservado; as regras de colaboração e aprovação da raiz continuam valendo.

O template instala Next.js 16.4.6, React/React DOM 19.3.0, Tailwind CSS 4.3.3 e a integração @tailwindcss/turbopack. Inclui TypeScript, ESLint, eslint-config-next e definições de tipos de Node e React. A integração de CSS gerada usa Turbopack, sem configuração separada de PostCSS.

A página, o layout, os estilos e os recursos visuais padrão foram preservados. Adicionado script typecheck (next typegen && tsc --noEmit). Ajustado o .gitignore local para permitir exemplos .env.example sanitizados, mantendo alinhamento com o .gitignore da raiz.

Arquivos criados:

- frontend/.gitignore
- frontend/AGENTS.md
- frontend/README.md
- frontend/package.json
- frontend/package-lock.json
- frontend/next.config.ts
- frontend/tsconfig.json
- frontend/eslint.config.mjs
- frontend/src/app/page.tsx
- frontend/src/app/layout.tsx
- frontend/src/app/globals.css
- frontend/src/app/favicon.ico
- frontend/public/file.svg
- frontend/public/globe.svg
- frontend/public/next.svg
- frontend/public/vercel.svg
- frontend/public/window.svg

Arquivos existentes atualizados: README.md e PROJECT_CONTEXT.md. Dependências, .next/, next-env.d.ts e caches são gerados localmente e ignorados. A documentação frontend/README.md explica os arquivos e os comandos para Windows/PowerShell.

Validações concluídas: npm run lint, npm run typecheck e npm run build passaram. Servidor dev disponível em http://127.0.0.1:3000; HTTP 200 e conteúdo do template confirmados. Página aberta via Playwright sem erros no console. git diff --check passou; dependências, saída de build e tipos gerados estão ignorados, e exemplos de ambiente continuam versionáveis. Não há testes funcionais próprios, pois somente a base padrão foi inicializada. O template baixa fontes Geist via next/font/google durante a compilação e requer conexão com os servidores de fontes.

Mensagem de commit sugerida, após revisão e autorização: chore: initialize Next.js frontend.

Pendência de ferramentas: npm audit apontou sete alertas moderados na cadeia de desenvolvimento typescript-eslint/minimatch. A simulação npm audit fix --dry-run não propôs alterações nem resolveu os alertas; nenhuma atualização forçada ou override foi aplicado. npm audit --omit=dev retornou zero alertas. O gerador também instalou ESLint 9.39.5, marcado como sem suporte pelo npm. Discutir atualização das ferramentas em escopo próprio; não confundir ausência de alertas com garantia de segurança.

Versões instaladas verificadas com npm ls --depth=0: TypeScript 5.9.3, ESLint 9.39.5, @types/node 20.19.43 e @types/react/@types/react-dom 19.3.0, além das versões de runtime e Tailwind registradas acima.
