import {modules,games,alerts} from './content.mjs';
import {labs,resources,realCases} from './practice-content.mjs';
import {exams,domains} from './assessment-content.mjs';
import {glossary} from './glossary.mjs';
import {link} from './navigation.mjs?v=2.0.3';
import {depth} from './learning-depth.mjs';
import {projects,simulators} from './pedagogy-content.mjs';
export const types={module:'Trilhas',lesson:'Aulas',mission:'Missões',lab:'Casos práticos',quiz:'Simulados',soc:'SOC',resource:'Biblioteca',case:'Casos reais',exam:'Avaliações',term:'Glossário',simulator:'Simuladores',project:'Projetos'};
export const normalize=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const index=[];
function add(type,id,title,description,href,extra=''){index.push({type,id,title,description,href,text:normalize([title,description,types[type],extra].flat(Infinity).join(' '))})}
for(const m of modules){
 add('module',m.id,m.title,m.desc,link('aulas',m.lessons[0].id),[m.id,m.level,m.project]);
 for(const l of m.lessons)add('lesson',l.id,l.title,l.objective,link('aulas',l.id),[m.title,m.id,l.text,l.example,l.question,depth[l.id]?.theory,depth[l.id]?.exercise]);
 add('quiz',m.id,'Simulado · '+m.title,'Cinco questões de revisão do módulo.',link('pratica',m.id,'quizzes'),m.lessons.map(l=>[l.title,l.question]));
}
for(const g of games)add('mission',g.id,g.title,g.brief,link('games',g.id),g.rounds.map(r=>r.prompt));
for(const l of labs)add('lab',l.id,l.title,l.brief,link('pratica',l.id,'labs'),[l.evidence,l.questions.map(q=>q.prompt)]);
for(const a of alerts)add('soc',a.id,a.title,'Triagem de alerta sintético · '+a.level,link('lab',a.id),[a.evidence,a.question]);
resources.forEach(([category,title,desc],i)=>add('resource','rec-'+i,title,desc,link('biblioteca','rec-'+i),category));
realCases.forEach(([title,topic,desc],i)=>add('case','case-'+i,title,desc,link('biblioteca','case-'+i),topic));
for(const e of exams)add('exam',e.id,'Avaliação · '+e.title,e.description,link('avaliacoes'),Object.values(domains));
for(const t of glossary)add('term',t.id,t.title,t.description,link('glossario',t.id));
for(const x of simulators)add('simulator',x.id,x.title,x.description,link('simuladores',x.id),[x.module,x.level]);
for(const p of projects){const m=modules.find(m=>m.id===p.id);add('project',p.id,'Projeto · '+m.title,m.project,link('projetos',p.id),p.criteria)}
export const searchIndex=Object.freeze(index);
export function search(query,type=''){
 const q=normalize(String(query).slice(0,120));if(!q)return [];
 const tokens=q.split(' ');
 return index.filter(x=>(!type||x.type===type)&&tokens.every(t=>x.text.includes(t))).map(x=>{const title=normalize(x.title);return {x,score:(title===q?100:0)+(title.includes(q)?30:0)+tokens.filter(t=>title.includes(t)).length*10+(normalize(x.description).includes(q)?4:0)}}).sort((a,b)=>b.score-a.score||a.x.title.localeCompare(b.x.title,'pt-BR')).map(r=>r.x);
}
