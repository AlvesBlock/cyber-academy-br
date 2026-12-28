import {modules,games,alerts} from './content.mjs';
import {projects,simulators} from './pedagogy-content.mjs';
import {findLesson} from './engagement.mjs';
export const views={inicio:'Início',evolucao:'Minha evolução',trilhas:'Trilhas',aulas:'Aulas',pratica:'Cyber Lab',games:'Cyber Arena',lab:'SOC',avaliacoes:'Avaliações',conquistas:'Conquistas',biblioteca:'Biblioteca',glossario:'Glossário',pesquisa:'Pesquisa',participacao:'Participação',simuladores:'Simuladores',projetos:'Projetos'};
export function route(hash='',query=''){
 const [raw='',...parts]=hash.replace(/^#/,'').split('/');
 const view=Object.hasOwn(views,raw)?raw:(!raw&&findLesson(new URLSearchParams(query).get('aula'))?'aulas':'inicio');
 let detail='';try{detail=decodeURIComponent(parts[0]||'').slice(0,120)}catch{}
 const mode=parts[1]==='quizzes'?'quizzes':'labs';
 if(view==='aulas'){if(!detail)detail=new URLSearchParams(query).get('aula')||'';if(!findLesson(detail))detail=''}
 if(view==='games'&&!games.some(g=>g.id===detail))detail='';
 if(view==='pratica'&&!modules.some(m=>m.id===detail))detail='';
 if(view==='lab'&&!alerts.some(a=>a.id===detail))detail='';
 if(view==='simuladores'&&!simulators.some(x=>x.id===detail))detail='';
 if(view==='projetos'&&!projects.some(x=>x.id===detail))detail='';
 return {view,detail,mode};
}
export function link(view,detail='',mode=''){return '#'+view+(detail?'/'+encodeURIComponent(detail):'')+(mode?'/'+mode:'')}
