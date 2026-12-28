# Persistência acadêmica — desenho aprovado para investigação
## Fronteira atual
V1.3A usa localStorage, sem envio de progresso para servidor. Chaves existentes por visitor/UID e :assessments:v1 preservadas. O dashboard deriva métricas de IDs curriculares válidos e resultados recalculados. Importação explícita copia somente aulas/missões/SOC do visitante para a conta; não apaga origem nem importa provas/rascunhos. Dados locais são autodeclarados, manipuláveis e não servem à certificação.

## Proposta para V1.3B–1.4
Google Sheets privado, mantido pelo administrador, Apps Script como adaptador/API se o spike D01 comprovar segurança e funcionamento real com Pages. Nenhuma planilha compartilhada publicamente, nenhum endpoint sem autenticação. Não confundir Sheets com banco transacional. Se restrições de CORS, credenciais, quotas ou revogação impedirem o fluxo seguro, usar uma API intermediária com verificação oficial de tokens e adapter Sheets ou Firestore; decisão documentada, sem desativar verificações.

| Aba | Colunas mínimas propostas |
|---|---|
| usuarios | uid, nome opcional, created_at, updated_at, consent_version |
| progresso | uid, schema_version, lesson_ids, game_ids, alert_ids, revision, updated_at |
| avaliacoes | uid, attempt_id, version, exam_id, completed_at, answers_json, result_json, kind=diagnostico |
| rascunhos | uid, exam_id, version, draft_json, revision, updated_at |
| projetos | uid, project_id, status, evidence_ref (sem conteúdo sensível), updated_at |
| certificados | credential_id, uid, exam_version, issued_at, status, public_projection (somente opt-in) |
| auditoria | event_id, actor_uid, action, time, result (sem tokens, respostas privadas ou segredos) |

Campos derivados (XP, competências) calculados, não aceitos como autoridade. Planilha não guarda senhas, refresh tokens, ID tokens, chaves privadas, credenciais OAuth ou documentos civis. Textos não confiáveis não podem virar fórmulas: preferir escrita RAW/validação e escape de exportações. Histórico limitado; definir retenção e direitos de exclusão antes de produção.

## Contrato candidato
Envelope JSON versionado: operation, requestId, schemaVersion, payload. Operações: progress.read, progress.merge, assessments.read, assessments.upsert, privacy.export, privacy.delete (etapa própria). O token deve trafegar somente por HTTPS (preferência Authorization; se Apps Script não expuser headers, estudar envelope POST sem logs de corpo, nunca URL ou query). O UID vem exclusivamente de token verificado, não do payload. Verificar assinatura, issuer, audience, exp, sub, revogação conforme risco e estado da conta. Usar SDK Admin em API intermediária quando necessário; não usar decodificação JWT como verificação. Nenhum CORS curinga como mecanismo de autorização. Limite de campos, tamanho, frequência e allowlist de operações; erros genéricos sem dados pessoais; timestamps do servidor e idempotência por requestId; lock de escrita e revisão no Sheets. Planilha isolada, uso de conta de serviço/identidade delegada mínima conforme solução. Credenciais somente em ambiente seguro.

## Gates D01/D02
1. Testar transporte Pages → endpoint, HTTPS, preflight/redirect, mobile, retorno real, sem modo no-cors (resposta opaca não prova gravação).
2. Testar tokens falsos, expirados, projeto errado, revogação, usuário A tentando ler/gravar B e operação administrativa sem privilégio. Negar todos.
3. Testar gravações concorrentes, repetição, IDs inválidos, fórmulas, payload além do limite, quotas, timeout, retomada e resposta idempotente.
4. Fazer ensaio de recuperação e migração, registrar métricas de volume/latência/erros sem PII; não prometer custo zero ou sincronização antes da homologação.
5. Adapter isolado do domínio; manter histórico local em falta de rede, comunicar pendência; merge monotônico de conclusões e preservar rascunhos conflitantes.
6. Certificação exige banco/gabarito privados e serviço confiável; não confiar em resultado do cliente nem liberar credencial com dados migrados.

Referências: https://firebase.google.com/docs/auth/admin/verify-id-tokens ; https://developers.google.com/apps-script/guides/web ; https://developers.google.com/apps-script/guides/services/quotas . Não há implantação de Apps Script nem planilha criada nesta etapa.

## V1.4 — decisão atual
O desenho Sheets anterior permanece como histórico. Netlify principal: backup local JSON validado, união monotônica, histórico diagnóstico recalculado; API POST /api/progress com getUser oficial e origem explícita, limite 64 KiB, no-store e transação por UID. DB não provisionado e API desativada. Rascunhos locais; administração e retenção/restore pendentes. [NETLIFY.md](NETLIFY.md).

## V2.0
Campos labs e quizzes (IDs m01–m12) acrescentados ao progresso local e ao backup v1, validados pelo catálogo. Arquivos antigos migram sem perder XP ou histórico. Importação voluntária também inclui conclusões novas; respostas e rascunhos dos casos e simulados não são persistidos. Medalhas e percentual são derivados, não dados de autoridade. Banco permanece desativado.

## V2.0.2 — Preferências de navegação
A chave por identidade `cyberacademy:v1:visitor:study:v1` ou `cyberacademy:v1:account:UID:study:v1` guarda favoritos e até 20 aulas recentes, validados contra o catálogo. Não há importação automática entre contas, telemetria, backup ou sincronização desses dados; o progresso e as provas mantêm seus contratos anteriores.
