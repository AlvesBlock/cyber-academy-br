# Harness Engineering
## Gate operacional
1. Leia AGENTS.md, docs/ARCHITECTURE.md, docs/CURRICULUM.md e docs/ROADMAP.md.
2. Selecione tarefa pequena com contrato e critérios de aceitação. Registre suposições.
3. Inspecione estado da branch, não sobrescreva trabalho existente. Implemente com conteúdo original ou licença verificada.
4. Execute `node scripts/validate.mjs` e `node --test tests/*.test.mjs`. Revise segurança, acessibilidade, exemplos, gabaritos e fontes. Valide manualmente no navegador quando possível.
5. Atualize documentação e CHANGELOG.md. Não invente resultados, horas realizadas, integração ou certificação.
6. Publique apenas alteração autorizada e acompanhe CI e Pages. Reversão por revert, nunca force push.
## Evals
- IDs imutáveis e progresso antigo preservado.
- Cada módulo tem objetivos, aulas, fontes, projeto e missão vencível.
- Cada aula tem objetivo, explicação, exemplo, gabarito e justificativa.
- Missões exigem decisão com orçamento e pontuação; repetição não premia XP adicional.
- Cenários fictícios e autorizados; não direcionar operações contra infraestrutura externa.
- Nenhuma chave privada, credencial ou dados pessoais.
- Gate humano: precisão técnica, complexidade, licença e adequação pedagógica não são comprovadas por esquema.
- Avaliações: preservar IDs e versão, quatro alternativas distintas, uma correta, justificativa e vínculo curricular. Manter matriz balanceada e testar 65/70%, entrega completa, embaralhamento, restauração e isolamento por identidade.
- V1.3+: leia BACKLOG.md, AUTH.md e PERSISTENCE.md; selecione ID e aceite, registre dependências, decisões e status (implementado localmente ≠ integração homologada).
- Identidade: duas contas, visitante, logout, refresh, colisão, popup e rede; sem união automática; importação explícita preserva origem e não inclui provas. Dashboard usa catálogo válido e histórico real, sem métricas inventadas. Testar isolamento E2E antes de declarar login operacional.
- Persistência: token verificado no servidor, nunca UID fornecido pelo cliente, planilha privada, testes de concorrência, idempotência, quotas, fórmulas, backup e revogação. Se integração não verificável, manter local sem indicar sincronização.
- Certificação: gabarito formal privado, controle de acesso e correção server-side, critérios e evidências, emissão/revogação auditáveis; diagnóstico não certifica. Comunidade: moderação, consentimento e privacidade.
- Sustentabilidade: testar somas e valores, manter apoio voluntário separado de serviços externos, não criar checkout Pages; confirmar recebedor/payload Pix antes de gerar QR. Nunca afirmar arrecadação sem evidência. Atualizar SUSTAINABILITY.md.

- V1.4: npm ci, npm run build, npm run validate, npm test; verificar allowlist dist, modelo de sincronização, origem, UID server-side, limite e gate de créditos. Não ativar banco automaticamente; verificar deploy e Forms reais, OAuth manual.

- V1.5: catálogo editorial estável, grupos sem contagens fictícias, propostas privadas, denúncias não publicáveis, portfólio sem armazenamento/envio, fallback Pages e moderação humana. Ver docs/SPEC_V1.5.md e docs/COMMUNITY.md.

V2.0: gate practice.test.mjs cobre catálogo, rubrica, respostas incompletas, XP idempotente, cobertura, conquistas e migração. Ver docs/SPEC_V2.0.md e docs/LABS.md. E2E deve verificar filtro, correção, reload, navegação, mobile e isolamento sem enviar dados externos.

V2.0.1: engagement.test.mjs valida links/IDs, badge desbloqueado, ausência de identidade, agregações/NPS, CSV e contrato dos formulários estáticos. Validar em produção a aula compartilhada, estrelas, NPS 0, fallback, captura Netlify e ausência de dados acadêmicos; não anunciar envio ou notificação sem evidência.

V2.0.2: navigation.test.mjs verifica rotas legadas e profundas, catálogo completo de busca, normalização, tipo, rank, glossário e histórico/favoritos por identidade. Smoke: voltar/avançar, recarregar aula, pesquisar SOC, aplicar filtro, abrir resultado, favoritar, retomar no painel, hambúrguer, alternar entre contas, verificar cabeçalho e navegação com teclado. Nunca declarar auditoria WCAG ou SEO individual com base nesses testes.
- Releases com alterações de HTML/JS/CSS: versionar entradas e dependências alteradas; validar no alias de produção com cache prévio, sem remover localStorage.

V2.0.3: gate `pedagogy.test.mjs` verifica cobertura dos IDs, diagrama/rubrica de cada módulo, rede, IAM, HTTP, matriz de confusão, terminal fechado, SOC e busca. Smoke: abrir aula aprofundada, expandir resposta, mudar condição de rede, executar comandos fictícios permitidos e rejeitados, classificar caso SOC, alterar rubrica e confirmar XP anterior. Proibir execução ou requisições arbitrárias, testes contra terceiros, armazenamento de respostas e métricas não verificadas.
