# Backlog diretor — Cyber Academy Brasil
Estado em 28/12/2026: V2.0.2 — aprendizagem ativa e navegação por áreas implementadas; login Google/GitHub confirmado pelo mantenedor; banco e moderação/fórum externos ainda com gates pendentes. Este backlog é a fonte de prioridades; o roadmap é a visão de releases. Dependências externas e critérios abaixo devem ser satisfeitos antes de anunciar cada entrega. A versão final significa maturidade operacional, não fim da manutenção.

## Princípios
- Curso aberto, gratuito, PT-BR, sem login obrigatório para ler; conta necessária para experiências persistentes e credenciais.
- Netlify principal + Netlify Identity; GitHub Pages contingência. PostgreSQL opcional, não provisionado nesta etapa; Sheets/Firebase são alternativas anteriores. Sem dados pessoais, tokens ou gabaritos de certificação no Git. Crescer para armazenamento adequado quando os limites forem observados.
- Trilha de 360h como meta de esforço comprovável, não carga horária já ofertada; formação livre não equivale a pós-graduação credenciada.
- Laboratórios locais/isolados e escopo autorizado; sem scanners contra terceiros, coleta de credenciais ou execução arbitrária. Dados sintéticos ou licenciados.
- Prioridade P0: segurança/fundação; P1: formação/valor; P2: expansão. Cada item tem teste de aceite; dependências são IDs.

| ID | Release | Prioridade | Escopo e critério de aceite | Dependência | Estado |
|---|---|---|---|---|---|
| I01 | 1.3A | P0 | Minha evolução: módulos, XP, SOC, histórico e competências reais por identidade; sem dados fictícios; teste de agregação e preservação | V1.2 | Implementado localmente |
| I02 | 1.3A | P0 | Login preparado: estados, cancelamento, bloqueio de popup, colisão de conta e importação explícita de progresso de visitante; sem fusão de provas | V1.2 | Implementado; provedores confirmados pelo mantenedor |
| I03 | 1.3B | P0 | Configurar Firebase Google/GitHub, domínio e sessão; testar ambos os provedores em mobile/desktop, refresh, logout, colisão e isolamento | I02, console do mantenedor | Substituído por N02; ambos provedores confirmados pelo mantenedor; testes de sessão adicionais pendentes |
| D01 | 1.3B | P0 | Spike Sheets/Apps Script: planilha privada, autenticador server-side verificado, CORS/redirect, cotas, restrições de contas, concorrência e logs redigidos; negar token inválido, expirado, revogado e outro projeto; nenhum acesso cruzado | I03 | Planejado |
| D02 | 1.4 | P0 | API de progresso versionada, união idempotente por ID, revisão e conflitos; teste em dois dispositivos e offline; não aceitar UID do cliente | N02 | Implementado localmente; banco desativado |
| D03 | 1.4 | P0 | Histórico e rascunhos diagnósticos sincronizados, verificação de esquema e limites; histórico local migrado com consentimento; provas continuam autodeclaradas | D02 | Histórico implementado; rascunhos remotos pendentes |
| D04 | 1.4 | P0 | Administração restrita, exportação/exclusão, retenção, backup e restauração ensaiada; autorização por servidor, trilha de auditoria e política de privacidade | D02 | Planejado |
| Q01 | 1.4 | P0 | E2E mobile/desktop, teclado, leitor de tela, falhas de rede e regressões em CI; revisão de dependências e proteção de dados | I03 | Planejado |
| C01 | 1.5 | P1 | GitHub Discussions com categorias, código de conduta, moderação e denúncias; integração por link, login GitHub separado quando necessário | I03 | Portal/regras implementados; ativação Discussions e categorias pendentes |
| C02 | 1.5 | P1 | Perfil público opt-in, portfólio autorizado, grupos e projetos colaborativos; remoção/denúncias e proteção de dados | D04,C01 | Grupos propostos, portfólio privado, propostas e denúncias implementados; perfil público centralizado e operação pendentes |
| E01 | 2.0 | P1 | Aprofundar M02: redes e sistemas, arquitetura, diagnóstico em dados sintéticos, exercícios e laboratório isolado com rubrica | V1.2 | Aulas, caso e simulado implementados; ambiente real pendente |
| E02 | 2.0 | P1 | M03: identidade, criptografia, Zero Trust; exercícios e configuração de ambiente de teste | E01 | Aulas, caso e simulado implementados; configuração real pendente |
| E03 | 2.0 | P1 | M04–M05: Web/API, vulnerabilidades, análise, evidências, remediação e reteste; labs Juice Shop/crAPI locais autorizados; revisão de licença | E02 | Aulas, casos, simulados e links oficiais; instalação isolada e revisão de licença pendentes |
| E04 | 2.0 | P1 | M06–M08: SOC/SIEM, CTI, DFIR e resposta; logs sintéticos, investigação, consultas defensivas, relatórios e rubricas | E01 | Aulas, casos e simulados; SOC sintético existente; consultas e relatórios avançados pendentes |
| E05 | 2.0 | P1 | M09–M10: AppSec, DevSecOps, cloud/containers; pipelines de teste, controles e revisão de configuração | E03 | Aulas, casos e simulados; pipelines e revisão em ambiente real pendentes |
| E06 | 2.0 | P1 | M11–M12: IA segura, GRC, LGPD, projeto integrador; avaliação de riscos, dados, qualidade e defesa oral | E04,E05 | Aulas, casos e simulados; avaliação do projeto e defesa oral pendentes |
| E07 | 2.0 | P1 | M01–M12: jogos específicos, banco de exercícios, revisão espaçada, acessibilidade, bibliografia e aferição do esforço real; revisão técnica independente | E01–E06 | 69 aulas, 12 missões, 12 casos, 12 simulados, progressão e 9 conquistas; revisão espaçada e independente pendentes |
| L01 | 2.0 | P0 | Catálogo de labs: licenças, instruções de instalação segura, isolamento, reset, limites e checklist de evidências; testar ambiente limpo sem alvos externos | E03,E04 | Catálogo curado e checklist; instalação e teste de ambiente real pendentes |
| K01 | 2.1 | P0 | Política de certificação, identidade proporcional, critérios públicos, banco privado revisto/calibrado, correção e tentativas server-side; prova diagnóstica não certifica | D04,E07 | Planejado |
| K02 | 2.1 | P1 | Provas práticas e projetos avaliados por rubrica, revisão humana e recurso; evidência segura e rastreabilidade | K01,L01 | Planejado |
| K03 | 2.1 | P1 | Certificado de conclusão e de competência separados; código aleatório, PDF, QR, consulta pública mínima opt-in, emissão idempotente e revogação; Open Badges 3.0 após teste interoperável | K01,K02 | Planejado |
| R01 | 2.2 | P2 | Carreiras: vagas, grupos, mentoria, projetos, serviços como diretório não transacional, consentimento e moderação; evitar prometer emprego | C02,K03 | Planejado |
| R02 | 2.2 | P2 | PWA, domínio próprio opcional, acessibilidade e experiência mobile; instalação e cache corretos sem armazenar dados pessoais indevidamente | Q01 | Planejado |
| S01 | 3.0 | P0 | Avaliar migração da planilha por capacidade, latência, bloqueios e quotas; backup/restore e adapter de persistência sem mudar contratos | D04 | Planejado |
| S02 | 3.0 | P1 | Cyber Range isolado, orçamento e limites, rede de laboratório sem saída arbitrária, limpeza e prevenção de abuso; opt-in e execução somente permitida | S01,L01 | Planejado |
| S03 | 3.0 | P2 | Arena multiusuário e competições com rankings opt-in; antifraude, escopo e regras; SOC virtual com dados sintéticos | S02,K02 | Planejado |
| A01 | 4.0 | P1 | Tutor IA com referências curriculares, feedback e recomendação; não enviar dados pessoais, gabaritos privados ou logs sensíveis; avaliações de qualidade, segurança e custo | E07,D04 | Planejado |
| A02 | 4.0 | P1 | Aprendizagem adaptativa, avaliação de eficácia, revisão humana e controles de uso; alternativa sem IA sempre disponível | A01,K02 | Planejado |
| F01 | 4.0 | P0 | Auditoria final técnica/pedagógica, restauração, privacidade, acessibilidade, segurança, captação de feedback e manutenção; não anunciar equivalência formal | Q01,K03,S03,A02 | Planejado |

C03 (V1.5): mural editorial vazio até aprovação, captação privada de oportunidades e serviços, fonte pública verificada; implementado, submissão e revisão real pendentes. D04 continua necessário para perfil público e administração centralizada.

## Defesa da ordem
Identidade → validação do transporte e armazenamento → sincronização → operação/comunidade → profundidade prática → credencial confiável → carreiras → escala e IA. Desenvolvimento de conteúdo pode avançar em paralelo sem depender de conta. Não iniciar cobrança ou marketplace em Pages. Releases não têm prazo fictício; o aceite e os recursos determinam a promoção.

## Sustentabilidade transversal
SUP01 (V1.3A): página pública de apoio, etapas futuras precificadas como esforço estimado e link externo do mantenedor. Aceite: nenhum pagamento obrigatório, checkout, promessa comercial ou arrecadação fictícia; chave/QR confirmados; cálculo testado. SUP02 (V1.4): prestação de contas agregada, revisão fiscal e de compatibilidade profissional, política de apoio e privacidade antes de ampliar captação. SUP03 (V2.2): diretório de oportunidades sem transações e avaliação de hospedagem separada para eventual operação comercial. Ver SUSTAINABILITY.md.

## V1.4 Netlify Native
Veja [NETLIFY.md](NETLIFY.md) para N01–N07, dependências, critérios de homologação e operação Free. D04, Q01 E2E real e SUP02 continuam pendentes; não se declara integração remota homologada.

## V2.0.1 — experiência e engajamento
- ENG01: avaliação por aula, satisfação, NPS, dificuldade e feedback contextual, implementados; validar captura em produção.
- ENG02: consulta de prioridades, dúvidas privadas por módulo, template público Issues, compartilhamento de aulas e cartões de conquista; implementados. Discussions/categorias/moderação ainda dependem de configuração administrativa.
- ENG03: apresentação da formação e relatório agregado offline de exportações revisadas; implementados. Sem estimativas de adesão, tráfego individual ou retenção; validar métricas reais após coleta consentida.

## V2.0.2 — concluído
- Rotas da academia, busca global com filtro, menu responsivo, glossário vinculado, favoritos e histórico local, documentação e regressões.
- Próximos: teste E2E automatizado em navegador no CI, auditoria WCAG, páginas de aulas indexáveis por buscadores, expansão curricular, preferências sincronizadas somente com consentimento.

## V2.0.3 — concluído
- Aprofundamentos e recuperação ativa das 69 aulas; 12 fluxos e 12 rubricas de projeto; 8 simuladores locais e 3 SOC avançados incluídos nesses oito. Busca integrada.
- Pendente: validação pedagógica independente, projetos com revisão humana, E2E móvel completo, laboratórios executáveis isolados, persistência formativa com consentimento, avaliação formal de credencial e aferição de esforço.
