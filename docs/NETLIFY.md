# V1.4 — Netlify Native / Free
Site principal: https://cyber-academy-br.netlify.app/ . GitHub Pages permanece como contingência (origem de armazenamento diferente). Não exigir cadastro para o conteúdo.
## Entrega e gates
| ID | Escopo | Status |
|---|---|---|
| N01 | Build estático com Node 24, assets, headers e contingência | Publicado com deploy ready em 27/12/2026 |
| N02 | SDK oficial Identity, callback, provedores consultados, sessão e logout | Ativação e login Google/GitHub confirmados pelo mantenedor em 27/12/2026; testes de sessão adicionais pendentes |
| N03 | Backup portátil e API protegida de sincronização voluntária | Backup implementado; API desativada até aprovação do banco e homologação |
| N04 | Formulário nativo com honeypot, sem anexos, e-mail opcional | Formulário academy-feedback detectado; submissão real pendente |
| N05 | Canonical, Open Graph, imagem social, sitemap, robots | Implementado |
| N06 | Gates CI, segurança básica, manual de consumo e falhas | Implementado; monitoramento de conta manual |
| N07 | Divulgação gratuita e checklist de lançamento | Texto e roteiro em LAUNCH.md; postagem não realizada |
## Ativação manual (Identity) — concluída pelo mantenedor
Evidência: confirmação de ambos os logins em 27/12/2026, duas contas listadas no painel e sessão autenticada no Android. Não guardar imagens ou e-mails no repositório.
1. Abra https://app.netlify.com/projects/cyber-academy-br/identity e use Enable Identity.
2. Registration: Open, External providers: Google e GitHub. Use a configuração padrão do serviço, sem credenciais próprias se disponível. Não compartilhar segredos.
3. No domínio principal, entre com cada provedor; retorne da OAuth, recarregue, saia e teste uma segunda conta. Confirme isolamento e continuidade como visitante. Habilitar via dashboard é obrigatório: não há API pública de configuração.
4. Provedor não configurado fica oculto; falha do SDK preserva visitante. Não foi projetado fluxo de convite/senha, não faça convites nesta fase. Testar no deploy (Identity não funciona em netlify dev).
## Persistência e créditos
O build não inclui @netlify/database; assim não provisiona automaticamente o banco. A API /api/progress retorna 503 antes de acessar Identity ou DB quando desativada. Nenhuma chamada automática/polling. Para homologar, aprovar consumo de compute/banda, instalar @netlify/database e mover a migração db/migrations para netlify/database/migrations em uma alteração controlada; o SDK de banco provisiona e aplica migrações no deploy. A função usa postgres e NETLIFY_DB_URL, nunca exposto ao navegador. Habilitar ACADEMY_PROGRESS_ENABLED=true em build e functions somente depois de provisionar, validar autenticação, backup/restore, retenção, exclusão e política operacional. O build expõe somente booleano. Testar 2 contas, 2 dispositivos, rejeição sem sessão, origem e limites, concorrência, falhas e restauração. Sem rascunhos remotos; histórico até 10 por prova, correção recalculada, resultados autodeclarados sem autoridade de certificação. Administrador, exclusão e backup remoto são gates pendentes.
## Forms
Form detection já habilitada no projeto. Após deploy verificar Forms > academy-feedback; criar notificação de e-mail se desejado. Testar uma sugestão de homologação, sem dados pessoais, e remover se aprovado. Retenção operacional: revisar periodicamente, remover spam e solicitar exclusão pelo contato. Não agregar dados pessoais em issues.
## V1.5 — Forms de comunidade
Novo academy-community, com honeypot, sem anexos; revisar propostas e denúncias privadas no dashboard. A página de sucesso usa caminho sem extensão. Não há sincronização automática nem novo serviço provisionado. Ver COMMUNITY.md.
## Operação Free
- 300 créditos/mês conforme plano mostrado; revisar Usage & billing da equipe (compartilhado com outros projetos). Sem upgrade ou auto recharge. Monitorar semanalmente no início e diariamente na campanha.
- Um deploy de produção por lote validado; não publicar commits pequenos sequencialmente. CDN estática e sem IA ou scanners remotos; sem banco ou Blobs provisionados.
- Verificar logs e erros no dashboard; PageSpeed Insights/Lighthouse manual. Sem RUM Pro ou tracker adicionado. Se créditos se esgotarem, outros sites da equipe também podem ser afetados; mantenha GitHub Pages como alternativa, exportando/importando progresso manualmente.
- Rollback de código: revert commit pelo GitHub e acompanhar deploy; não restaurar banco automaticamente. Não apagar outras configurações ou sites.
- Headers: nosniff, referrer policy, frame deny, permissions policy; CSP deve ser revisada e testada após OAuth antes de ser restringida.
- Checklist: conteúdos e Pix preservados; mobile/desktop, teclado, login, feedback, links sociais e backup. Sem prometer escala ilimitada ou equivalência acadêmica.
Referências oficiais: https://docs.netlify.com/build/data-and-storage/netlify-database/ ; https://docs.netlify.com/manage/forms/setup/ ; https://docs.netlify.com/manage/security/secure-access-to-sites/identity/ ; https://www.npmjs.com/package/@netlify/identity .

## Evidências locais
Build, gate curricular/avaliativo e 28 testes unitários passaram. E2E Chromium local bloqueado pelo executável ausente (/usr/lib/chromium/chromium); não homologado. Testar em deploy com dispositivo real.

## V2.0.2 — Cache de versões
O smoke no alias principal detectou HTML novo com JavaScript antigo retido no navegador. Entradas app.mjs, style.css e dependência practice-ui.mjs recebem query de versão compatível com Pages. Assets não versionados devem revalidar no navegador; o CDN continua com invalidação automática por deploy. Não limpar localStorage (progresso). Em releases futuras incrementar o identificador das entradas e dependências alteradas, validar em navegador com versão anterior no cache.
