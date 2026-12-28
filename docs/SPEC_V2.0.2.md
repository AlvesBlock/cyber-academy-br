# V2.0.2 — Arquitetura de informação e navegação
Objetivo: transformar a longa página em um ambiente virtual de aprendizagem com áreas independentes, sem frameworks nem serviços adicionais no plano Free.

- Navegação interna por hash: início, evolução, trilhas, aulas/ID, prática/módulo/modo, games/ID, SOC/ID, avaliações, conquistas, biblioteca/recurso, glossário/termo, participação e pesquisa/consulta.
- Somente a área selecionada fica visível; histórico do navegador e refresh preservam o endereço. Links publicados anteriormente (?aula=ID#aulas) continuam válidos. A arquitetura é uma SPA estática, não páginas HTML indexáveis por aula; título dinâmico e canonical da home.
- Menu lateral desktop, menu expansível mobile e busca global no cabeçalho. A busca é local, tolera ausência de acentos, tem filtro por categoria, correspondência de termos e ranking por título. Não indexa gabaritos das provas nem dados pessoais.
- Catálogo original permanece: módulos, aulas, missões, casos sintéticos, simulados, alertas SOC, recursos, cases reais, três avaliações e 32 conceitos de glossário. Termos remetem às aulas e aulas aos conceitos de seu módulo.
- Favoritos e últimas 20 aulas consultadas por identidade em chave separada :study:v1; não alteram conclusão, XP ou notas, não integram backup/sincronização. Retomada no painel.
- Sem mudança em Identity, formulários, banco, preços, certificados ou comunidade. Não executa ferramentas reais. Sem dependências novas.
- Aceite: testes de rotas, índice, ranking, compatibilidade, preferências por identidade; build e gate curricular; smoke visual em produção quando disponível. A revisão WCAG completa e indexação individual continuam em backlog.
