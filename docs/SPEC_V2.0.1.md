# V2.0.1 — experiência e engajamento (28/12/2026)
## Objetivo e escopo
Converter feedback voluntário em insumos para evolução do currículo. Todas as 69 aulas têm links estáveis e ações de avaliar, reportar e compartilhar. Sem alterar IDs, XP, autenticação, avaliações, progresso ou backup.
## Contratos
- academy-lesson-review: aula (ID canônico), estrelas (1–5), dificuldade (facil/adequada/dificil), comentario opcional (1000), consentimento. Nenhuma identificação acadêmica.
- academy-survey: satisfacao (1–5), nps (0–10), dificuldade e comentario opcionais, consentimento. Sem PII solicitada.
- academy-roadmap-vote: prioridade da lista fechada, comentario opcional, consentimento. Consulta não representativa, não há voto único verificado.
- academy-feedback preservado (categoria, mensagem, e-mail opcional, consentimento), com aula opcional. academy-community preservado, com modulo opcional e categorias duvida e experiencia.
- Formulários estáticos detectáveis, POST /obrigado ou /comunidade-enviado, honeypot, validação HTML, fallback oficial fora da Netlify. Campos recebem dados não confiáveis: moderação valida novamente, nunca publica automaticamente. Sem rastreadores, novo banco, login obrigatório ou automações pagas.
- Cartões PNG gerados localmente somente para conquista obtida, sem identidade/nota/XP; indicam autodeclaração, não certificado. LinkedIn compartilha link público, não cria postagem automaticamente. Compartilhamento nativo ou clipboard. Links de aula usam somente ID do catálogo.
- Página sobre.html com SEO e chamada à formação. Dúvidas privadas por módulo e experiência revisada; template GitHub Issues público como alternativa ao Discussions, que depende de configuração administrativa.
## Métricas de manutenção (offline)
Exportar **somente submissões verificadas e revisadas** pelo painel Netlify Forms; manter CSV/JSON privados fora do repositório. Excluir testes, spam e duplicatas óbvias antes da análise. O script ignora campos de texto e PII, consentimento inválido e registros com comentário prefixado [HOMOLOGACAO]; valida IDs, limites e escolhas.
```sh
node scripts/engagement-report.mjs /caminho/privado/avaliacoes.csv /caminho/privado/pesquisa.csv /caminho/privado/prioridades.csv
```
Use `-` para fonte vazia; JSON também aceita lista de registros ou objetos data. Retorna quantidade de respostas, médias de estrelas e satisfação, dificuldade por aula e NPS = 100 × (promotores 9–10 menos detratores 0–6) / total válido, prioridades. Sem registros: médias e NPS nulos. Não é número de usuários únicos, taxa de retenção nem representatividade. Nenhum dado é publicado, nenhum token ou credencial necessário. Monitorar Forms > Usage e consumo de créditos; análises de tráfego individuais não foram adicionadas.
## Aceite
Gate de currículo e regressão, todos os formulários registrados, links diretos corretos, feedback sem dados da conta, ação apenas por clique, cartão somente desbloqueado, NPS 0 aceito, nenhuma métrica fictícia. Teste de envio real identificado como [HOMOLOGACAO], se possível; verificar painel/spam e documentar sem afirmar homologação de notificações. Revisão mobile e acessibilidade completa permanecem abertas.
## Operação
Netlify: Forms > Submission notifications > Add notification, selecionar e-mail de membro ativo da equipe e verified submissions. Não configurar destinatário por inferência. Discussões: GitHub Settings > General > Features > Discussions; configurar categorias e moderação. Links oficiais: https://docs.netlify.com/manage/forms/notifications/ ; https://docs.netlify.com/manage/forms/submissions/ ; https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository
