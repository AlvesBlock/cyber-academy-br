# Ambiente de prática e pesquisa
## Cyber Lab interno
Dados fictícios, filtro textual local, decisão e justificativa imediata após submissão. Nenhum shell, scanner ou requisição a alvos. M01 inventário/risco; M02 fluxo de rede; M03 acesso; M04 API e autorização; M05 priorização; M06 correlação SOC; M07 inteligência; M08 custódia; M09 pipeline; M10 permissões cloud; M11 IA segura; M12 governança. Evidência, hipótese e ação proporcional, com 3/3 para aprovação. O aluno pode repetir.
## Laboratórios externos (curadoria, não espelhamento)
- PortSwigger Web Security Academy (web): https://portswigger.net/web-security
- OWASP Juice Shop, WebGoat e crAPI (aplicações intencionalmente vulneráveis): https://owasp.org/www-project-juice-shop/ ; https://owasp.org/www-project-webgoat/ ; https://owasp.org/www-project-crapi/
- Wireshark (capturas amostrais): https://wiki.wireshark.org/SampleCaptures
- ZAP e Burp Community (ferramentas manuais em escopo autorizado): https://www.zaproxy.org/docs/desktop/start/ ; https://portswigger.net/burp/downloads
- SOC: https://cyberdefenders.org/ ; https://learn.microsoft.com/en-us/training/paths/sc-200-create-detections-perform-investigations-azure-sentinel/
- CTI: https://attack.mitre.org/ ; fundamentos: https://cartilha.cert.br/ ; desafios: https://picoctf.org/
- Governança: https://www.nist.gov/cyberframework ; IA: https://www.nist.gov/itl/ai-risk-management-framework ; carreira: https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center ; resposta: https://csrc.nist.gov/pubs/sp/800/61/r3/final
Acesso, licenças, cadastro e custos dependem do provedor. Links oficiais; nada copiado, incorporado ou executado. Materiais consultados em 28/12/2026.
## Casos documentados
Equifax: https://www.gao.gov/products/gao-18-559 ; SolarWinds: https://www.gao.gov/products/gao-22-104746 ; Log4j: https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a ; CrowdStrike: https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/ (falha operacional, não ataque). Reflexões sobre defesa, evidências e recuperação.
## Checklist de laboratório local futuro
Autorização por escrito e escopo definido; ambientes deliberadamente vulneráveis não expostos à internet; rede isolada e sem acesso a ativos corporativos; dados sintéticos; usar documentação oficial e verificar licença antes de copiar; snapshot limpo, reset/remoção, limitação de recursos e relatório de evidências redigidas. Não usar produção, terceiros ou dados reais. Implementação e teste de ambientes reais isolados permanecem em backlog L01/S02.

## V2.0.3 — Simuladores interativos
Oito experiências sem requisição externa, todas com dados fictícios, recomeçáveis. Rede: DNS e camadas dependentes; IAM: identidade/papel/MFA/recurso; HTTP: status e autorização; IA: matriz de confusão; terminal: catálogo literal, apenas leitura fictícia, sem interpretação de shell ou acesso a arquivos reais. SOC avançado: três cenários de identidade, mudança autorizada e integridade, com seleção de evidências, classificação, ação e correção. Projetos têm autoavaliação por critérios; respostas discursivas, terminal e simulações não são persistidos, enviados ou computados no XP atual.
