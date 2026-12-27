# Avaliação diagnóstica — V1.2
## Objetivo
Oferecer três provas gerais independentes dos quizzes e missões: Básico (reconhecimento e conceitos), Intermediário (aplicação e interpretação), Avançado (arquitetura, trade-offs e análise). Não bloqueiam acesso ao currículo. O resultado é diagnóstico educacional, não certificação de competência prática, prova de pós-graduação ou exame supervisionado.

## Matriz
Cada prova tem 20 questões de escolha única, 4 alternativas, com 4 questões em cada competência: fundamentos/governança, redes/identidade/infraestrutura, AppSec/vulnerabilidades, SOC/inteligência/resposta, IA/engenharia de segurança. Total 60 questões autorais, vinculadas a módulos M01–M12. Aprovação editorial de 70% (14 de 20), sem tempo obrigatório. O nível progressivo demonstrado exige aprovação desde o básico até o nível em questão; uma aprovação isolada permanece registrada e não exige refazer a prova anterior. A pontuação por competência é indicativa (apenas quatro questões por área).

## Experiência
Questões e alternativas são embaralhadas a cada nova tentativa, preservando IDs e ordem no rascunho. Navegação livre, alteração de resposta, indicador de questões respondidas, retorno ao catálogo e retomada pós-refresh. Entrega somente com 20 respostas; correção comentada, resultado por competência e recomendações de módulos por questões erradas. Histórico de até 10 resultados por nível, mostra último e melhor entre os retidos. Refazer não concede XP. Gabarito fica oculto na interface até entregar; código e dados estáticos são públicos, portanto não há proteção antifraude de avaliação formal.

## Contratos
- assets/assessment-content.mjs: banco versionado, IDs imutáveis, uma alternativa correta, justificativa e módulo.
- assets/assessment-engine.mjs: ordem, rascunho, cálculo, validação, histórico e nível progressivo.
- assets/assessment-ui.mjs: renderização, navegação, foco, retomada e links internos.
- Armazenamento local separado: chave anterior da identidade + :assessments:v1. Não altera progresso/XP antigo. Notas restauradas são recalculadas das respostas persistidas. Sem sincronização.
- Mudança material em enunciados ou gabaritos exige nova versão do banco, estratégia de migração/arquivamento e atualização dos testes.
- Referências curriculares em CURRICULUM.md. Não importar bancas protegidas. Revisar tecnicamente gabaritos e distratores em cada PR.
## Gate de aceite
60 IDs únicos, 20 por nível e quatro por competência; respostas válidas, sequência embaralhada preservando chave, nota 65/70 na fronteira, rejeição de entrega incompleta, histórico máximo, avaliação por competência, migração/isolamento da identidade, navegação por teclado e responsividade. Executar validador e testes. Inspecionar o fluxo no navegador quando disponível.

## V1.3A — painel
Histórico até dez por nível, último/melhor e competências da última prova concluída (não mistura níveis). Painel reflete alterações em memória; nenhum resultado enviado à nuvem. Importação consentida de visitante não copia provas. Exames de competência futuros são separados e descritos em CERTIFICATION.md.
