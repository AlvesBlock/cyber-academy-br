# Arquitetura V1.1
GitHub Pages, HTML/CSS/JS ES modules sem build nem backend próprio. Navegação por âncoras e seletor de módulo, aulas, jogos e SOC. assets/curriculum.mjs é a fonte de módulos, aulas, fontes, projetos e missões; content.mjs agrega os dados SOC existentes; game.mjs é a máquina de estados pura. app.mjs conecta UI, progresso e provedor auth. progress.mjs normaliza armazenamento e assegura XP idempotente. Mantemos as chaves cyberacademy:v1:visitor e cyberacademy:v1:account:UID e IDs antigos cia, ethics, identity, soc, a1–a3.

## Segurança
Exibição de texto de conteúdo escapada. Cenários sintéticos sem rede e sem execução de ferramentas externas. Login real depende de Firebase; não simulamos identidade. Progresso local manipulável e não é prova de certificação. O projeto futuro requer separação de dados por UID, regras verificadas e testes, consentimento e minimização. Não armazenar segredos no Git. Nenhuma chamada de IA real nesta versão: conteúdo e missões ensinam o uso seguro de IA, sem depender de modelo pago.

## Evolução
Conteúdo separado por módulo quando crescer; esquema validado, E2E no CI, revisão de conteúdo e accesibilidade. Simuladores específicos de cada área além do jogo de escolhas; laboratório real opt-in isolado, portas locais e sem alvo externo. Planejar sincronização e avaliações de projetos apenas com política de dados e segurança aprovadas.

## V1.2 — avaliações diagnósticas
Módulos assessment-content/engine/ui separados; banco versionado e chaves de rascunho e resultados isoladas por identidade. As avaliações não modificam XP nem progresso das aulas. O motor calcula notas e competências; UI exibe correção apenas após entrega. O armazenamento e o gabarito são client-side, sem garantia contra adulteração nem supervisão formal. Ver docs/ASSESSMENTS.md.

## V1.3A — identidade e painel
Dashboard em assets/dashboard.mjs deriva métricas a partir do catálogo e do estado real por identidade; ignora IDs desconhecidos. Avaliações fornecem snapshot e callback de alteração em memória (não lê armazenamento de outra conta). Perfil usa dados do SDK, todos os textos escapados. Importação de visitante explícita, somente conclusões idempotentes; preserva a origem e não transfere provas. Sem API ou sincronização. Login inicializado sob demanda da configuração pública, erros de provedor tratados; não mescla identidades. Próximo passo: docs/AUTH.md e spike de armazenamento privado Google Sheets/Apps Script em docs/PERSISTENCE.md; fallback seguro se transporte/validação falharem. Plano integral em BACKLOG.md, CERTIFICATION.md e COMMUNITY.md.
- Página estática contribuir.html; assets/support.mjs concentra referência horária, etapas e chave pública autorizada; support-ui.mjs somente renderiza e copia localmente, sem transação, analytics ou registro do doador.

## V1.4
Netlify publica somente dist com build allowlist e bundle Identity; Pages serve raiz com adaptador de contingência. API server-side isolada em netlify/functions, sem provisionamento de banco nesta release. Feedback, canonical/SEO e headers nativos. Ver [NETLIFY.md](NETLIFY.md).

## V1.5
Hub estático de colaboração, catálogo e portfólio gerado em memória; Forms recebe propostas privadas, moderação manual e publicação editorial somente com consentimento. Fórum por link externo, ativação administrativa pendente. Não há novos serviços ou persistência centralizada.

## V2.0
deep-content.mjs expande IDs sem remover aulas existentes. practice-content.mjs define dados sintéticos e referências; practice.mjs encapsula avaliação, cobertura e conquistas; practice-ui.mjs integra catálogo, correção e filtro local. Nenhum comando, API externa ou dependência nova. Dashboard, backup e snapshot aceitam labs/quizzes aditivamente; não representam certificação.

## V2.0.1
engagement.mjs define links canônicos, lookup de aula e agregação offline; share-ui.mjs usa navigator.share/clipboard e Canvas local sem dados pessoais. feedback.html contém os formulários estáticos detectados no deploy; feedback.mjs popula os campos por catálogo e verifica origem oficial. Não há API de telemetria, dado de identificação acadêmica no formulário ou publicação automática. Sobre.html é estático e entra no build e sitemap.

## V2.0.2 — AVA com rotas estáticas
navigation.mjs normaliza rotas por hash, views e links internos; app.mjs ativa uma única área e mantém o histórico do navegador. search.mjs deriva seu índice dos catálogos existentes, sem requisição externa; glossary.mjs conecta termos e aulas. study-state.mjs mantém favoritos e histórico local; study-ui.mjs renderiza o painel, glossário e resultados escapados. Links antigos e IDs de conclusão preservados. Não há geração de páginas indexáveis individuais; o DOM das áreas é inicializado e as seções inativas ficam ocultas. Layout responsivo, menu com aria-expanded, landmarks e foco nas mudanças de área.

## V2.0.3 — Prática formativa
Separação de conteúdo, motor puro, interface, rotas e índice. `learning-depth`, `pedagogy-content`, `simulator-engine`, `pedagogy-ui`; simulações/projetos são estado efêmero e isolado, sem fetch, shell ou novos serviços. Entradas e dependências alteradas recebem versão para evitar cache obsoleto. Sem alterações no contrato de progresso, identidade ou sincronização.
