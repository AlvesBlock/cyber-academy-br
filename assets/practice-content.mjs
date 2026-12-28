// Evidências inventadas, sem dados pessoais, destinos pesquisáveis ou execução de código.
const cases=[
['m01','A escola e os arquivos indisponíveis','Classifique riscos e priorize continuidade.',['ATIVO | Portal de notas | criticidade alta | proprietário conhecido','BACKUP | último teste de restauração: falhou','CONTROLE | MFA ativo | administradores','RISCO | compartilhamento de planilha sem revisão'],[
['Qual risco exige atenção imediata?',['Backup sem restauração comprovada','A cor do portal','Quantidade de administradores'],0,'A continuidade de um serviço crítico não está comprovada.'],
['Qual evidência reduz a incerteza?',['Declaração informal','Restauração controlada com validação','Mudança de nome do serviço'],1,'O teste comprova recuperabilidade e permite medir o tempo.'],
['Como registrar a decisão?',['Ocultar a falha','Aceitar sem prazo','Dono, impacto, ação, prazo e evidência'],2,'O registro torna risco e responsabilidade verificáveis.']]],
['m02','Rede com segmentos indevidos','Interprete registros de conectividade sintéticos.',['FLOW | estação-treinamento → banco | permitido | fora da política','FLOW | estação-treinamento → DNS | permitido | previsto','FLOW | portal → banco | permitido | previsto','POLICY | estações não acessam banco diretamente'],[
['Qual fluxo destoa da política?',['Portal → banco','Estação → banco','Estação → DNS'],1,'A política proíbe acesso direto de estações.'],
['Qual é a correção proporcional?',['Bloquear todo tráfego','Desligar DNS','Restringir apenas o fluxo indevido e validar dependências'],2,'A mudança minimiza interrupções legítimas.'],
['Qual teste valida a mudança?',['Confirmar bloqueio do fluxo proibido e funcionamento dos permitidos','Apenas reiniciar a estação','Contar cabos'],0,'Teste negativo e positivo demonstram a regra e continuidade.']]],
['m03','Acesso além do necessário','Revise identidade e autorização.',['USER | analista | perfil leitura | autenticação multifator','USER | estagiário | perfil administrador | sem aprovação','SERVICE | integração | segredo rotacionado','AUDIT | mudança de perfil sem chamado'],[
['Qual evento deve ser triado?',['Estagiário administrador sem aprovação','Rotação de segredo','Login multifator'],0,'Privilégio inesperado com mudança não documentada.'],
['Qual medida inicial?',['Compartilhar credencial','Revisar sessão, preservar auditoria e remover privilégio não autorizado','Apagar trilha de auditoria'],1,'Reduz exposição e preserva investigação.'],
['Qual controle evita recorrência?',['Senha coletiva','Acesso administrativo permanente','Aprovação e acesso mínimo com revisão periódica'],2,'Ciclo de vida de privilégios reduz permissões excessivas.']]],
['m04','API: fronteiras de autorização','Analise resultados fictícios de testes de uma API didática.',['TESTE | leitor A → próprio registro | esperado 200 | observado 200','TESTE | leitor A → registro B | esperado 403 | observado 200','TESTE | anônimo → registro | esperado 401 | observado 401','POLICY | leitura restrita ao titular autorizado'],[
['Qual teste evidencia falha?',['Acesso anônimo negado','Leitor A recebeu registro B','Leitor A recebeu o próprio registro'],1,'A autenticação não substitui autorização por objeto.'],
['Qual correção de arquitetura?',['Ocultar botão na tela','Mudar formato do identificador','Validar autorização no servidor por objeto'],2,'A fronteira de confiança está no backend.'],
['Qual regressão é essencial?',['Testes de acesso permitido e negado com duas identidades fictícias','Só testar a cor da tela','Remover todos os testes negativos'],0,'A suíte confirma isolamento e funcionamento normal.']]],
['m05','Fila de vulnerabilidades','Priorize correções sem exploração real.',['VULN-A | criticidade alta | serviço isolado | controle compensatório','VULN-B | criticidade alta | serviço exposto | correção disponível','VULN-C | criticidade baixa | aplicativo desativado','ESCOPO | apenas ambiente fictício autorizado'],[
['Qual item merece prioridade inicial?',['VULN-B','VULN-C','Todas têm exposição igual'],0,'Criticidade combinada com exposição e disponibilidade de correção.'],
['Qual evidência confirma a correção?',['Captura de tela sem contexto','Inventário de versão e reteste autorizado','Apenas fechar o chamado'],1,'Reteste no escopo e evidência de versão dão rastreabilidade.'],
['Como tratar A enquanto aguarda?',['Divulgar dados de terceiros','Ignorar indefinidamente','Registrar exceção, compensação, dono e prazo'],2,'Risco residual precisa ser governado.']]],
['m06','Triagem no SOC','Correlacione eventos sintéticos e registre uma conclusão.',['AUTH | usuário demo | múltiplas falhas','AUTH | usuário demo | sucesso em dispositivo novo','IAM | usuário demo | privilégio alterado sem chamado','CHANGE | manutenção aprovada em servidor diferente'],[
['Qual conjunto aumenta prioridade?',['Manutenção em outro ativo','Falhas + sucesso novo + elevação','Apenas a existência de um usuário'],1,'A combinação requer investigação contextual.'],
['Qual ação preserva evidência?',['Apagar os logs','Encerrar automaticamente','Preservar eventos, verificar autorização e escalar'],2,'Triagem precisa de evidências e encaminhamento.'],
['Qual melhoria da detecção?',['Correlacionar identidade, contexto de dispositivo e mudança de privilégios','Alertar toda autenticação como crítica','Ignorar falsos positivos'],0,'Correlação reduz ruído e destaca sequências relevantes.']]],
['m07','Inteligência acionável','Diferencie indicador, hipótese e validação.',['FEED | indicador fictício | confiança média | validade vencida','LOG | evento semelhante | contexto insuficiente','HUNT | hipótese: conta de serviço usada fora do padrão','PLAN | validação autorizada em dados de laboratório'],[
['Qual conclusão é sustentada?',['Há uma hipótese a investigar, não comprovação','O incidente está confirmado','Bloqueie todos os serviços'],0,'Indicadores e similaridade não provam comprometimento.'],
['O que melhora confiança?',['Repetir a alegação','Correlacionar fontes independentes e contexto','Apagar indicadores antigos sem revisão'],1,'Fontes, contexto e atualidade influenciam confiança.'],
['Qual entrega do Purple Team?',['Ranking de pessoas','Lista sem dono','Hipótese, teste autorizado, resultado e ajuste de controle'],2,'O ciclo conecta validação ofensiva autorizada e defesa.']]],
['m08','Preservação e resposta','Decida ações de contenção e preservação.',['EVENTO | estação fictícia | alerta confirmado','EVIDÊNCIA | exportação de logs disponível','RESPONSÁVEL | resposta a incidentes designada','BACKUP | restauração testada em ambiente isolado'],[
['Qual primeira decisão respeita o processo?',['Apagar evidências','Acionar resposta e conter proporcionalmente','Publicar dados do incidente'],1,'Contenção e coordenação reduzem impacto sem perda indevida.'],
['Como preservar a integridade?',['Editar o original','Misturar arquivos sem registro','Registrar coleta, hash, acesso e custódia'],2,'A cadeia de custódia permite verificar evidências.'],
['Antes de recuperar produção?',['Validar ambiente limpo e restauração controlada','Ignorar causa','Restaurar sem testar'],0,'Recuperação exige validação e monitoramento.']]],
['m09','Build comprometido?','Interprete resultados da cadeia de entrega.',['BUILD | dependência nova | origem não verificada','TESTE | autorização | falhou','ARTEFATO | assinatura | ausente','GATE | produção exige testes e proveniência'],[
['Qual decisão protege produção?',['Bloquear promoção e investigar divergências','Liberar porque compilou','Desabilitar gate'],0,'Falha de teste e proveniência violam a política.'],
['Qual prática reduz risco de dependências?',['Atualizar sem revisão','Fixar versões, verificar origem e manter inventário','Copiar dependências aleatórias'],1,'Inventário e origem ajudam a localizar impacto.'],
['Qual evidência autoriza promoção?',['Opinião informal','Apenas um commit','Testes aprovados, artefato verificável e revisão'],2,'Gates verificáveis sustentam a autorização.']]],
['m10','Armazenamento em nuvem','Audite permissões de configuração fictícia.',['BUCKET | material-público | leitura pública aprovada','BUCKET | registros-internos | leitura pública não aprovada','ROLE | serviço | acesso amplo sem justificativa','AUDIT | logging ativo'],[
['Qual exposição diverge?',['Material público aprovado','Registros internos públicos','Logging ativo'],1,'O caráter interno exige restrição.'],
['Qual remediação conserva funcionalidade?',['Desligar todo ambiente','Excluir registros','Restringir acesso e revisar papéis com teste autorizado'],2,'Menor privilégio com regressão reduz risco operacional.'],
['Como detectar reincidência?',['Política automatizada de configuração e alertas de desvio','Desativar auditoria','Trocar nomes de buckets'],0,'Controles preventivos e monitoramento detectam drift.']]],
['m11','Copiloto SOC sob teste','Avalie evidências de uma resposta de IA experimental.',['ENTRADA | ticket sintético com instrução não confiável','IA | sugeriu ação administrativa sem evidência','POLICY | ações exigem aprovação humana','EVAL | referência correta exige citar logs'],[
['Qual é o problema principal?',['A ação sugerida ultrapassa evidência e autorização','A IA escreveu rápido','O ticket tem texto'],0,'Saída de modelo não é decisão autorizada.'],
['Qual desenho é mais seguro?',['Executar tudo automaticamente','Tratar entradas como dados, restringir ferramentas e exigir aprovação','Dar acesso irrestrito ao modelo'],1,'Separação de confiança e controle humano reduzem impacto.'],
['Qual avaliação demonstra melhora?',['Contar palavras','Testar só respostas ideais','Casos normais e adversariais, evidência e taxa de ações indevidas'],2,'Uma avaliação mede comportamento em cenários variados.']]],
['m12','Comitê de risco','Integre controles, privacidade e prioridades.',['RISCO | acesso indevido a dados | impacto alto','RISCO | indisponibilidade | recuperação não ensaiada','ORÇAMENTO | duas ações disponíveis','GOVERNANÇA | responsáveis e revisão mensal'],[
['Qual priorização faz sentido?',['Comprar ferramenta sem diagnóstico','Revisar acesso e ensaiar recuperação','Só trocar identidade visual'],1,'As duas ações respondem aos riscos evidenciados.'],
['Qual evidência apresenta ao comitê?',['Apenas quantidade de reuniões','Promessa sem métrica','Teste de autorização, resultado de recuperação e risco residual'],2,'Resultados dão suporte a decisões e responsabilização.'],
['Como tratar dados pessoais?',['Minimizar, restringir e seguir processo aplicável de privacidade','Publicar evidências identificáveis','Reter tudo indefinidamente'],0,'Minimização e acesso restrito protegem titulares.']]]
];
export const labs=cases.map(([id,title,brief,evidence,questions])=>({id,title,brief,evidence,questions:questions.map(([prompt,options,answer,explanation],i)=>({id:id+'-case-'+i,prompt,options,answer,explanation}))}));
export const resources=[
['Web','PortSwigger Web Security Academy','Aulas e laboratórios web interativos gratuitos, em ambiente próprio do provedor.','https://portswigger.net/web-security'],
['Web','OWASP Juice Shop','Aplicação intencionalmente vulnerável; executar somente em laboratório isolado.','https://owasp.org/www-project-juice-shop/'],
['Web','OWASP WebGoat','Lições guiadas de segurança web em ambiente deliberadamente vulnerável.','https://owasp.org/www-project-webgoat/'],
['API','OWASP crAPI','Aplicação didática para estudar falhas de API, exclusivamente em ambiente de teste.','https://owasp.org/www-project-crapi/'],
['Redes','Wireshark Sample Captures','Capturas de amostra para análise de protocolos; trate arquivos como dados não confiáveis.','https://wiki.wireshark.org/SampleCaptures'],
['SOC','CyberDefenders','Investigações Blue Team em navegador; catálogo com ofertas gratuitas e pagas.','https://cyberdefenders.org/'],
['SOC','Microsoft Learn — Sentinel','Trilha de operações de segurança; exercícios podem exigir recursos Azure e gerar custos.','https://learn.microsoft.com/en-us/training/paths/sc-200-create-detections-perform-investigations-azure-sentinel/'],
['Defesa','MITRE ATT&CK','Base de conhecimento para classificação de comportamentos e detecção.','https://attack.mitre.org/'],
['Fundamentos','CERT.br','Cartilhas e orientações brasileiras de segurança.','https://cartilha.cert.br/'],
['Fundamentos','picoCTF / CyLab Security Academy','Desafios educacionais em ambientes autorizados; consulte oferta e cadastro.','https://picoctf.org/'],
['Governança','NIST CSF 2.0','Estrutura para governar, identificar, proteger, detectar, responder e recuperar.','https://www.nist.gov/cyberframework'],
['IA','NIST AI RMF','Gerenciamento de riscos de IA e perfil de IA generativa.','https://www.nist.gov/itl/ai-risk-management-framework'],
['Ferramentas','OWASP ZAP','Proxy de testes web, para aplicações próprias ou laboratórios autorizados; não execute scans em terceiros.','https://www.zaproxy.org/docs/desktop/start/'],
['Ferramentas','Burp Suite Community','Ferramenta de testes manuais da PortSwigger; use apenas ambientes com autorização.','https://portswigger.net/burp/downloads'],
['Carreira','NICE Framework','Referência para competências, tarefas e funções de trabalho em cibersegurança.','https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center'],
['Resposta','NIST SP 800-61 Rev. 3','Referência de resposta a incidentes integrada à gestão de risco.','https://csrc.nist.gov/pubs/sp/800/61/r3/final']
];
export const realCases=[
['Equifax (2017)','Vulnerabilidade e governança','Estude inventário, correções, verificação de exposição e comunicação. Questão de reflexão: que evidência provaria que todos os ativos afetados foram tratados?','https://www.gao.gov/products/gao-18-559'],
['SolarWinds (2020)','Supply chain','Discuta integridade de builds, confiança em fornecedores e monitoramento após atualizações. Que controles independentes validariam a cadeia?','https://www.gao.gov/products/gao-22-104746'],
['Log4j (2021)','Gestão de dependências','Analise inventário de dependências transitivas, priorização, atualização e verificação. Como localizar componentes afetados sem testar sistemas de terceiros?','https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a'],
['CrowdStrike (2024)','Resiliência operacional — não foi ataque','Reflita sobre mudanças, publicação gradual e recuperação. Que critérios de controle e rollback reduziriam o impacto?','https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/']
];
