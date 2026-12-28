# Ativação de identidade digital (Firebase)
Estado: SDK preparado; assets/config.mjs contém null enquanto não houver configuração real. Login nunca é simulado. V1.3A permite estudo e dashboard local sem conta. Login não ativa sincronização em nuvem automaticamente.

## Passos do mantenedor
1. Abra https://console.firebase.google.com/ e crie projeto próprio (ex.: cyber-academy-br, se disponível). Analytics é opcional; não é necessário billing para começar com os provedores sociais padrão. Não crie Firestore nesta etapa; estamos investigando Sheets.
2. Configurações do projeto > Geral > Seus aplicativos > ícone Web (</>) > registre `Cyber Academy Brasil`. Hosting Firebase não necessário. Copie o objeto **firebaseConfig** do SDK web (apiKey, authDomain, projectId, appId e demais campos públicos fornecidos), não arquivos de conta de serviço. Ele é configuração de cliente, não uma credencial administrativa; proteja quotas e regras e não use a API key como autenticação.
3. Authentication > Get started > Sign-in method: habilite Google, escolha nome público e e-mail de suporte, salve.
4. Authentication > Settings > Authorized domains: adicione `alvesblock.github.io` (sem https e sem caminho). Use projeto separado para ambiente local/staging; não adicione localhost à produção.
5. GitHub: https://github.com/settings/developers > OAuth Apps > New OAuth App. Nome Cyber Academy Brasil; Homepage URL `https://alvesblock.github.io/cyber-academy-br/`; Authorization callback URL copie exatamente o exibido no Firebase, normalmente `https://PROJECT_ID.firebaseapp.com/__/auth/handler`.
6. Gere Client Secret e informe Client ID e Client Secret **diretamente** no Firebase Authentication > GitHub; habilite o provedor. Nunca envie segredo por chat, Git, screenshots ou frontend. Não solicitar escopos de repositórios.
7. Envie ao mantenedor/desenvolvedor somente o firebaseConfig público e confirmação dos domínios/provedores. Substituir `null` em assets/config.mjs, revisar diff, executar gates e publicar. Não inventar credenciais.

## Aceite real I03
- Logar com Google e GitHub em desktop e mobile, inclusive Chrome Android; refresh restaura usuário; logout volta a visitante; credenciais de outro método não são fundidas automaticamente.
- Testar popup cancelado/bloqueado, provedor desligado, domínio não autorizado, rede indisponível. Não usar redirect sem verificar requisitos de domínios e armazenamento de navegadores. Se necessário, desenhar método alternativo após teste.
- Duas contas reais de teste não se misturam; validar isolamento de UI e importação consentida de progresso de visitante (só conclusões, não provas). Logout não apaga histórico local. LocalStorage não constitui fronteira contra pessoa com acesso ao dispositivo.
- Antes de sincronizar, exigir verificação de token e autorização server-side descritas em PERSISTENCE.md; login social não é comprovação civil.
- Revisar suporte, privacidade, exclusão de conta e quotas. Sem ativação de produção até homologação.

Fontes: https://firebase.google.com/docs/auth/web/google-signin ; https://firebase.google.com/docs/auth/web/github-auth ; https://firebase.google.com/docs/auth/faq-and-troubleshooting ; https://firebase.google.com/docs/auth/admin/verify-id-tokens .

## V1.4 — decisão atual
Netlify Identity é o provedor principal, SDK oficial 2.0.1, consulta de configurações e callback OAuth. Ativação manual e teste real em [NETLIFY.md](NETLIFY.md). Firebase permanece opcional na contingência. Prefixo de identidade netlify: evita colisão com UIDs históricos.

### Homologação inicial
27/12/2026: o mantenedor confirmou login Google e GitHub no deploy e apresentou conta conectada no Android, com duas identidades distintas no dashboard. Testes completos de refresh, logout, falhas e isolamento remoto seguem pendentes. Nenhum dado de conta foi versionado.
