// Catálogo editorial, sem dados de usuários. IDs estáveis; propostas não são grupos formados.
export const categories = Object.freeze([
 {id:'soc',label:'SOC e DFIR'}, {id:'appsec',label:'Web e AppSec'},
 {id:'grc',label:'GRC e identidade'}, {id:'ai',label:'IA e segurança'},
 {id:'fundamentos',label:'Fundamentos e redes'}
]);
export const projects = Object.freeze([
 {id:'soc-triagem',category:'soc',level:'Iniciante',title:'Playbook de triagem SOC',goal:'Classificar alertas fictícios, justificar prioridades e elaborar um fluxo de escalonamento.',deliverable:'Tabela de triagem, playbook e relatório de lições aprendidas.',scope:'Logs sintéticos e incidentes simulados da academia.',study:'SOC'},
 {id:'dfir-timeline',category:'soc',level:'Intermediário',title:'Linha do tempo de um incidente',goal:'Organizar eventos de um cenário fictício, distinguir fatos de hipóteses e propor contenção.',deliverable:'Linha do tempo, evidências redigidas e plano de resposta.',scope:'Dados fictícios; não coletar dados de terceiros.',study:'DFIR'},
 {id:'appsec-review',category:'appsec',level:'Intermediário',title:'Revisão de segurança de uma aplicação local',goal:'Modelar ameaças de um aplicativo de exemplo e propor controles, testes e remediações.',deliverable:'Diagrama, matriz de riscos e checklist de validação.',scope:'Aplicação própria ou laboratório autorizado e isolado.',study:'AppSec'},
 {id:'grc-risco',category:'grc',level:'Iniciante',title:'Plano de segurança de uma organização fictícia',goal:'Identificar ativos, riscos e prioridades de proteção para um pequeno negócio fictício.',deliverable:'Inventário sintético, matriz de riscos e plano de ação.',scope:'Sem informações reais de clientes ou organizações.',study:'GRC'},
 {id:'ai-riscos',category:'ai',level:'Avançado',title:'Avaliação de riscos em um assistente de IA',goal:'Definir critérios de privacidade, confiabilidade e segurança e avaliar respostas de um assistente de exemplo.',deliverable:'Modelo de ameaças, conjunto de testes fictícios e recomendações.',scope:'Dados artificiais; sem segredos ou serviços de terceiros sem autorização.',study:'IA'},
 {id:'rede-mapa',category:'fundamentos',level:'Iniciante',title:'Mapa de rede e controles de defesa',goal:'Planejar a segmentação de uma rede fictícia e justificar controles e monitoramento.',deliverable:'Diagrama de arquitetura, matriz de acesso e checklist de defesa.',scope:'Modelo fictício; nenhum teste em redes externas.',study:'Redes'}
]);
export const groups = Object.freeze([
 {id:'estudo-fundamentos',category:'fundamentos',title:'Fundamentos e redes',focus:'Conceitos, TCP/IP, sistemas e exercícios em pares.'},
 {id:'estudo-soc',category:'soc',title:'SOC e resposta a incidentes',focus:'Triagem de evidências sintéticas, playbooks e retrospectivas.'},
 {id:'estudo-appsec',category:'appsec',title:'Web Security e AppSec',focus:'Modelagem de ameaças, revisão defensiva e laboratórios autorizados.'},
 {id:'estudo-grc',category:'grc',title:'Identidade, risco e governança',focus:'Controles, LGPD, Zero Trust e documentação de riscos.'},
 {id:'estudo-ai',category:'ai',title:'Proteção cibernética com IA',focus:'Avaliação de riscos, privacidade e qualidade de sistemas de IA.'}
]);
// Somente itens revisados editorialmente entram neste array. Nenhum anúncio fictício.
export const opportunities = Object.freeze([]);
export const submissionTypes = Object.freeze(['grupo','projeto','oportunidade','servico','mentoria','sugestao','duvida','experiencia','denuncia']);
export function filterProjects(category='all',query=''){
 const normalized=String(query).normalize('NFD').replace(/\p{Diacritic}/gu,'').trim().toLowerCase();
 return projects.filter(item=>(category==='all'||item.category===category)&&[item.title,item.goal,item.deliverable,item.level,item.study].join(' ').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().includes(normalized));
}
export function resolveActivity(id){
 const project=projects.find(p=>p.id===id);
 if(project)return {type:'projeto',title:project.title};
 const group=groups.find(g=>g.id===id);
 return group?{type:'grupo',title:group.title}:null;
}
export function publicationAllowed(type,consent){
 return submissionTypes.includes(type)&&type!=='denuncia'&&consent===true;
}
const clean=(value,max)=>String(value??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max);
export function publicUrl(value){
 if(!value)return '';
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname&&u.href.length<=400?u.href:''}catch{return ''}
}
export function portfolioText(input){
 const alias=clean(input.alias,80),title=clean(input.title,120);
 if(!alias||!title)throw Error('Informe um nome de exibição e um título.');
 const url=publicUrl(clean(input.url,400));
 if(input.url?.trim()&&!url)throw Error('Informe um endereço HTTPS público válido ou deixe o campo vazio.');
 return [
  'PORTFÓLIO DE APRENDIZAGEM — CYBER ACADEMY BRASIL',
  'Nome de exibição: '+alias,'Projeto: '+title,
  'Competências: '+clean(input.skills,300),'Contexto e objetivo: '+clean(input.context,600),
  'Evidências e resultados: '+clean(input.evidence,600),'Próximos passos: '+clean(input.next,300),
  url?'Referência pública: '+url:'',
  'Registro autodeclarado de aprendizagem. Não é certificado, nota oficial nem endosso da academia.'
 ].filter(Boolean).join('\n\n')+'\n';
}
