# V1.5 — Comunidade e colaboração

## Entrega
Portal /comunidade.html com navegação no site principal e no GitHub Pages. Cinco grupos propostos (sem turmas ou horários inventados), seis projetos originais com entregáveis e escopo autorizado, filtros por área e busca, gerador de portfólio textual no navegador, mural editorial inicialmente vazio, captação de interesse, oportunidades, serviços, mentorias, sugestões e denúncias privadas via Netlify Forms. Sem chat próprio, marketplace, ranking, perfil público automático, integração de conta com GitHub ou banco novo. As contas Google/GitHub da academia foram testadas pelo mantenedor em 27/12/2026; o cadastro de outro usuário no fórum exige conta GitHub.

## Operação do fórum
O conector GitHub disponível permite editar arquivos/commits, mas não habilita Discussions. Tentativa de acessar configurações no navegador remoto encontrou sessão deslogada/404. Mantenedor: https://github.com/AlvesBlock/cyber-academy-br/settings → General → Features → Discussions. Depois, confirme que https://github.com/AlvesBlock/cyber-academy-br/discussions abre para visitantes e configure categorias:
- Anúncios (anúncios da moderação), Apresentações, Dúvidas (Q&A), SOC/DFIR, Web/AppSec, IA/GRC, Projetos e Carreira.
- Fixe boas-vindas, escopo autorizado, código de conduta e informações de denúncia.
- Defina moderadores, revise spam, faça remoção/redação, documente decisões e ofereça recurso privado. Não alegar moderação 24h.
Referência: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository

## Revisão de propostas
1. Netlify → Forms → academy-community; confira categoria e antispam. Submissão privada não representa adesão confirmada ou publicação.
2. Nunca transfira denúncia, e-mail, identidade interna, notas, histórico ou dado sensível para GitHub. Se necessário, peça informação mínima pelo canal autorizado, não publique de forma automática.
3. Para uma oportunidade verificar a fonte HTTPS oficial, atualidade, legitimidade, ausência de cobrança antecipada, pertinência e consentimento expresso de publicação. Redigir dados pessoais de terceiros. Registrar revisão e data em controle privado; divulgar apenas título, resumo, fonte pública e link aprovado. Atualize opportunities em assets/community.mjs por PR e gate de revisão. Não há anúncios iniciais, anúncios fictícios, compromisso de emprego ou endosso.
4. Para grupo/projeto, reunir interessados de maneira consentida; confirmar horário, responsável e escopo antes de anunciar. Não mostrar contagem ou status de grupo se não houver evidência.
5. Oferecer remoção e recurso pelo formulário privado; revisar dados periodicamente e excluir dados desnecessários de acordo com a política. Retenção, administração e exclusão em nuvem continuam gates D04; não há garantia de resposta.
6. Honeypot e Akismet mitigam spam, não substituem moderação; a opção de publicação no navegador é informativa e **não** é fronteira de segurança. A moderação deve rejeitar publicação de denúncias mesmo se um POST manipulado marcar a opção.

## Portfólio
Apelido escolhido manualmente, projeto, competências autodeclaradas, contexto, evidências autorizadas, próximos passos e link HTTPS opcional. Nenhum nome de OAuth, nota ou XP inserido automaticamente. Prévia e arquivo .txt sem backend, localStorage ou envio. Sem certificação; exposição pública depende exclusivamente de decisão consciente do estudante. Perfil público centralizado fica condicionado à persistência e administração seguras.

## Aceite
- Busca por texto/área e seleção de interesse; formulários estáticos reconhecidos pela Netlify; redirecionamento de sucesso, fallback Pages, campos limitados, consentimento e honeypot.
- Portfólio valida campos e URL, mantém texto sem HTML executável e não envia informações.
- Link e templates GitHub, código de conduta e guia de contribuição; ativação real do Discussions e categorias dependem do mantenedor.
- Teste real de envio e notificação mediante homologação, sem fabricar dados de usuários ou vagas.
- Monitorar créditos de produção e submissões. Nenhum plano pago, banco, integração ou polling novo.

## V2.0.1
Dúvidas por módulo e experiências podem ser enviadas em privado para revisão. Template público learning-question.yml permite conversa em GitHub Issues, com conta GitHub própria e consentimento para publicação pública. Não equivale a chat ou fórum integrado. Denúncias continuam privadas. Discussions ainda requer ativação administrativa e categorias; não declarar fórum operacional sem confirmação. Prioridades são consulta privada via feedback.html; não há votação única nem resultado público automático.
