# Arquitetura V1.1
GitHub Pages, HTML/CSS/JS ES modules sem build nem backend próprio. Navegação por âncoras e seletor de módulo, aulas, jogos e SOC. assets/curriculum.mjs é a fonte de módulos, aulas, fontes, projetos e missões; content.mjs agrega os dados SOC existentes; game.mjs é a máquina de estados pura. app.mjs conecta UI, progresso e provedor auth. progress.mjs normaliza armazenamento e assegura XP idempotente. Mantemos as chaves cyberacademy:v1:visitor e cyberacademy:v1:account:UID e IDs antigos cia, ethics, identity, soc, a1–a3.

## Segurança
Exibição de texto de conteúdo escapada. Cenários sintéticos sem rede e sem execução de ferramentas externas. Login real depende de Firebase; não simulamos identidade. Progresso local manipulável e não é prova de certificação. O projeto futuro requer separação de dados por UID, regras verificadas e testes, consentimento e minimização. Não armazenar segredos no Git. Nenhuma chamada de IA real nesta versão: conteúdo e missões ensinam o uso seguro de IA, sem depender de modelo pago.

## Evolução
Conteúdo separado por módulo quando crescer; esquema validado, E2E no CI, revisão de conteúdo e accesibilidade. Simuladores específicos de cada área além do jogo de escolhas; laboratório real opt-in isolado, portas locais e sem alvo externo. Planejar sincronização e avaliações de projetos apenas com política de dados e segurança aprovadas.

## V1.2 — avaliações diagnósticas
Módulos assessment-content/engine/ui separados; banco versionado e chaves de rascunho e resultados isoladas por identidade. As avaliações não modificam XP nem progresso das aulas. O motor calcula notas e competências; UI exibe correção apenas após entrega. O armazenamento e o gabarito são client-side, sem garantia contra adulteração nem supervisão formal. Ver docs/ASSESSMENTS.md.
