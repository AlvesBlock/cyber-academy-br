# V2.0 — aprendizagem ativa (28/12/2026)
## Escopo
69 aulas autorais (36 novas), 12 módulos, 12 missões existentes, 12 casos internos com 4 registros sintéticos e 3 decisões cada, 12 simulados com cinco perguntas de revisão selecionadas por módulo, 3 alertas SOC e três avaliações diagnósticas de 20 perguntas. Há 16 referências externas e quatro casos reais documentados com reflexão. Sem execução de comandos/scan, infraestrutura vulnerável hospedada, contas adicionais ou custo de backend.
## Aceite
- Filtro local de evidência; caso aprovado com 3/3; simulado com 4/5; resposta obrigatória, feedback depois de corrigir, retentativa.
- +200 XP por caso, +100 por simulado, uma vez por ID; XP anterior preservado.
- Cobertura = atividades únicas válidas / 108 (69 aulas + 12 missões + 12 casos + 12 simulados + 3 alertas). Diagnósticos separados. Módulo completo = aulas + missão + caso + simulado. Nove conquistas calculadas, bronze 25%, prata 50%, ouro 100%; não são certificação.
- Estado por identidade; backup versão 1 aditivo; IDs inválidos excluídos na importação; tentativas curtas não persistidas, apenas conclusões. A sincronização remota permanece desativada.
- Ações e navegação por teclado, responsividade, feedback e exemplos sintéticos; referências externas por link, nunca iframe/execução.
## Limites
Simulados reutilizam 60 perguntas de aulas, são revisão e não exames inéditos. Casos reais são leituras guiadas, não reconstrução técnica. A prática em VMs, containers e ferramentas reais depende de instalação isolada autorizada. Não há equivalência acadêmica formal, medição das 360h, avaliação humana, ranking global ou certificação. Banco e credenciais verificáveis são etapas futuras.
## Gates
Build, validação curricular, testes de unidade/API, sintaxe e navegador. Documentar falhas técnicas de execução, não confundir testes locais com homologação de OAuth ou laboratórios externos.

### Evidência de homologação
37 testes automatizados aprovados; build e validate aprovados. Produção Netlify: caso M01 3/3, filtro BACKUP, +200 XP e persistência após reload, simulado M01 5/5, total +300 XP, 9 conquistas exibidas, filtro da biblioteca Web retornou 3 referências. Chromium local não iniciou (binário ausente); teste de viewport mobile e OAuth completo continuam pendentes. Não foram testados laboratórios externos, nem escrita remota.
