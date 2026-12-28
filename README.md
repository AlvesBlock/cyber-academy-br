# Cyber Academy Brasil — V1
Academia aberta de cibersegurança em português. HTML/CSS/ES modules, sem build e sem backend próprio. Inicie com `python3 -m http.server 8000` na raiz. Abra http://localhost:8000. Teste com `node --test tests/*.test.mjs`.

A V1 contém quatro aulas autorais com avaliação, três triagens SOC sintéticas, catálogo filtrável, XP e progresso local segregado por identidade. Trilhas não implementadas são marcadas como planejadas. Login social usa Firebase Authentication (configuração em docs/AUTH.md). Sem configuração, o estudo é livre como visitante.

## Publicação
GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root). Os caminhos são relativos. Não publique segredos ou dados reais. Consulte AGENTS.md e docs/ROADMAP.md.

## V1.1 — formação progressiva
12 módulos, 33 aulas, 12 missões com orçamento e consequências, SOC simulado preservado. M01 tem 11 aulas aprofundadas; M02–M12 são introduções iniciais a áreas avançadas. A meta futura de 360h inclui projetos e prática; não se trata de pós-graduação reconhecida. Consulte docs/CURRICULUM.md, docs/ARCHITECTURE.md e harness/README.md. Valide com `node scripts/validate.mjs` e `node --test tests/*.test.mjs`.

## V1.2 — avaliações
Três provas diagnósticas com 20 questões cada, ordem embaralhada, rascunho local, correção comentada, nota por competência e recomendações de módulos. Consulte docs/ASSESSMENTS.md.

## V1.3 — Minha evolução
Painel individual local com métricas reais, módulos, diagnóstico e histórico; importação voluntária de conclusões do visitante para conta autenticada; login social preparado com mensagens de erro. Não há sincronização ou Firebase ativo até configuração e homologação. Consulte [AUTH](docs/AUTH.md), [PERSISTENCE](docs/PERSISTENCE.md), [BACKLOG](docs/BACKLOG.md), [ROADMAP](docs/ROADMAP.md), [CERTIFICATION](docs/CERTIFICATION.md), [COMMUNITY](docs/COMMUNITY.md). Próximo gate: configurar provedores e validar API privada Sheets/Apps Script ou adapter alternativo seguro.

Apoio voluntário: [contribuir.html](contribuir.html) e [SUSTAINABILITY.md](docs/SUSTAINABILITY.md), com estimativas de desenvolvimento, não vendas nem garantia de prazo.

## V1.4 — Netlify Native
Site principal: https://cyber-academy-br.netlify.app/; Pages é contingência. Build: npm ci, npm run build, npm run validate, npm test. Inclui backup/importação, Identity preparado, feedback, SEO e headers. A API de sincronização está desativada sem banco autorizado. Consulte [operação Netlify Free](docs/NETLIFY.md) e [lançamento](docs/LAUNCH.md).

## V1.5 — comunidade e colaboração
Login Google/GitHub confirmado pelo mantenedor. [Comunidade](https://cyber-academy-br.netlify.app/comunidade.html): grupos propostos, projetos, portfólio de aprendizagem exportável, propostas privadas e oportunidades revisadas. [Contribua](CONTRIBUTING.md), consulte [código de conduta](CODE_OF_CONDUCT.md) e [operação de comunidade](docs/COMMUNITY.md). GitHub Discussions requer ativação; não há banco novo ou perfil público automático.

## V2.0 — aprendizagem ativa
69 aulas, 12 missões de orçamento, 12 casos investigativos sintéticos e 12 simulados de cinco questões, SOC com três alertas, diagnóstico em três níveis, cobertura de 108 atividades e nove conquistas. Biblioteca curada de 16 referências e quatro casos documentados. A plataforma continua aberta, com progresso local, login social opcional e backup. Não há infraestrutura vulnerável hospedada, certificação ou promessa de 360h já entregues. Consulte [especificação](docs/SPEC_V2.0.md) e [laboratórios](docs/LABS.md).

## V2.0.1 — participação e engajamento
Avaliação de aula, dificuldade, relato contextual, pesquisa NPS/satisfação, consulta de prioridades, compartilhamento de aulas e badges (cartões PNG locais), [apresentação da formação](https://cyber-academy-br.netlify.app/sobre.html), dúvidas por módulo via formulário privado e template de Issue público. Relatório agregado offline de exportações revisadas; sem rastreador, banco ou identidade no feedback. Ver [SPEC_V2.0.1](docs/SPEC_V2.0.1.md).

## V2.0.2
Navegação por áreas, pesquisa global, glossário, favoritos e histórico de aulas. Veja [especificação](docs/SPEC_V2.0.2.md).

## V2.0.3
Aprofundamentos nas 69 aulas, 69 desafios discursivos, 12 diagramas e projetos, 8 simuladores educativos (incluindo terminal virtual e três investigações SOC). [Especificação](docs/SPEC_V2.0.3.md).
