# Login social
1. Crie um projeto Firebase sob a conta do mantenedor, registre um Web App e habilite Authentication.
2. Habilite Google (selecione e-mail de suporte). Em GitHub Settings > Developer settings > OAuth Apps, crie um OAuth App para a academia, com URL pública do site e o callback fornecido pelo Firebase, no formato https://PROJECT_ID.firebaseapp.com/__/auth/handler.
3. Insira Client ID e Client Secret do GitHub apenas no painel Firebase, nunca em código, commits ou mensagens. Habilite o provedor GitHub no Firebase.
4. Em Authentication > Settings > Authorized domains, adicione alvesblock.github.io; use projeto separado para desenvolvimento local.
5. Copie somente o objeto público firebaseConfig do Web App para assets/config.mjs, substituindo null. O SDK é carregado sob demanda da CDN oficial. A integração solicita somente o login, sem escopos extras. Se popup bloquear em mobile, informe o aluno e teste o fluxo em aparelhos reais antes de declarar suporte.
6. Teste Google e GitHub, restauração após refresh, logout, erro/cancelamento de popup e conta com e-mail coincidente. O Firebase exige tratamento explícito de vinculação se houver colisão; não mescle identidades automaticamente. As contas são persistidas pelo SDK; progresso continua local por UID (sem sincronização). Não habilite Firestore até criar regras de acesso por UID e testes de isolamento.
7. Revise políticas de privacidade, exclusão de contas e canal de suporte antes de anunciar login em produção. Verifique cotas e termos do provedor.

Referências: https://firebase.google.com/docs/auth/web/google-signin e https://firebase.google.com/docs/auth/web/github-auth
