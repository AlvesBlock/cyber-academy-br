# Harness Engineering
- Preserve acesso aberto, português, navegação por teclado e caminhos relativos para Pages.
- Não publique segredos, credenciais, dados pessoais ou artefatos maliciosos. Todos os labs devem ser autorizados, isolados e documentados.
- Preserve a distinção entre simulação, laboratório real e planejamento. Não simule autenticação.
- Cada nova aula exige objetivo, teoria, exemplo, exercício, resposta explicada e proveniência/licença.
- Cada missão exige escopo, evidências seguras, critérios de sucesso e remediação.
- Execute `node --test tests/*.test.mjs`, verifique HTML, links, sintaxe e fluxo manual antes de publicar.
- Atualize docs/ROADMAP.md e README quando houver mudança funcional. Nunca declare integração externa validada sem teste real.

## V1.1 / fluxo permanente
- Use docs/CURRICULUM.md como plano pedagógico e docs/ARCHITECTURE.md como contrato técnico.
- Abra harness/TASK_TEMPLATE.md para especificar novas features e siga harness/README.md para os gates.
- Antes de publicar: `node scripts/validate.mjs` e `node --test tests/*.test.mjs`. Execute checks de sintaxe e registre impedimentos de E2E.
- Identificadores de conteúdo são contratos persistidos. Preserve IDs antigos e não reinicie XP do aluno.
- Diferencie horas-meta de horas entregues e formação livre de titulação reconhecida.
- Backlog diretor: docs/BACKLOG.md; contratos de identidade e persistência em docs/AUTH.md e docs/PERSISTENCE.md. Não publicar planilhas, tokens, dados pessoais, gabaritos formais nem marcar integração externa como operacional sem evidência. Preservar modo visitante e impor consentimento para importação/migração. Atualizar backlog, arquitetura, privacidade e gates conforme a alteração.
