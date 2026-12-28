# Spec V1.5 (C01 / C02 inicial)
- Objetivo: portal único como ponto de entrada à colaboração; integração externa por links, não SSO.
- Contexto: login Google/GitHub confirmado pelo mantenedor, imagens de confirmação em 27/12/2026; não guardar e-mails ou prints no Git.
- Escopo: catálogo de propostas originais, moderação via Forms, portfólio privado/exportável, mural editorial, documentação e governança.
- Fora de escopo: implantação de banco, diretório público automático, chat, transações, autenticação nova, publicação sem consentimento, oferta de emprego.
- Contratos: assets/community.mjs, /comunidade.html, academy-community, /comunidade-enviado. IDs do currículo e chaves de usuário intocados.
- Segurança: formulário privado, consentimento separado, denúncias não publicáveis, sem anexos ou dados OAuth, limites de campos no cliente, revisão humana obrigatória. Sem execução de código externo.
- Aceite local: filtros, modelo de interesse, exportação segura, anti-spam, fallback, ausência de oportunidades fictícias e build allowlist.
- Aceite externo: detecção do Forms, envio real, verificação do fórum e categorias. GitHub Discussions requer configuração administrativa. D04 permanece bloqueio para perfis públicos centralizados.
- Licença: propostas didáticas autorais, sem copiar material protegido. Testes regressivos não alteram as avaliações ou Pix.
