// Public catalog links and private feedback contracts. Never include identity or grades.
import {modules} from './content.mjs';
import {achievements} from './practice.mjs';
export const ORIGIN='https://cyber-academy-br.netlify.app';
export const PRIORITIES=Object.freeze([
 ['conteudo','Mais conteúdo e casos reais'],['labs','Laboratórios executáveis isolados'],
 ['certificacao','Certificação verificável'],['comunidade','Comunidade e mentorias'],
 ['mobile','Experiência mobile e acessibilidade'],['ia','Tutor de IA'],['sincronizacao','Sincronização entre dispositivos']
]);
export function findLesson(id){for(const m of modules){const lesson=m.lessons.find(l=>l.id===id);if(lesson)return {module:m,lesson};}return null;}
export function lessonUrl(id){if(!findLesson(id))throw Error('Aula inválida');return ORIGIN+'/?aula='+encodeURIComponent(id)+'#aulas';}
export function lessonFeedbackUrl(id,mode='avaliar'){if(!findLesson(id))throw Error('Aula inválida');return './feedback.html?aula='+encodeURIComponent(id)+(mode==='reportar'?'&modo=reportar':'')+(mode==='reportar'?'#feedback-geral':'#avaliar');}
export function achievementShare(progress,title){const a=achievements(progress).find(x=>x.title===title&&x.earned);if(!a)return null;return {title:'Cyber Academy Brasil — '+a.title,text:'Conquistei '+a.title+' na Cyber Academy Brasil: '+a.description+'. Marco de aprendizagem autodeclarado, não certificado profissional.',url:ORIGIN+'/#conquistas',description:a.description};}
export function linkedInUrl(url){const u=new URL(url);if(u.origin!==ORIGIN)throw Error('Link externo não permitido');return 'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(u.href);}
export function summarizeResponses({reviews=[],surveys=[],votes=[]}={}){
 const byLesson=new Map(),priorities=Object.fromEntries(PRIORITIES.map(([id])=>[id,0]));let total=0,sum=0,promoters=0,detractors=0,npsCount=0,satisfaction=0,satisfactionCount=0;
 const number=(v,min,max)=>{if(typeof v!=='number'&&!(typeof v==='string'&&/^\d+$/.test(v)))return null;const n=Number(v);return Number.isInteger(n)&&n>=min&&n<=max?n:null;};
 for(const raw of reviews){const row=raw?.data||raw;if(!row||!findLesson(row.aula)||number(row.estrelas,1,5)===null||!['facil','adequada','dificil'].includes(row.dificuldade))continue;const value=Number(row.estrelas),old=byLesson.get(row.aula)||{id:row.aula,count:0,sum:0,facil:0,adequada:0,dificil:0};old.count++;old.sum+=value;old[row.dificuldade]++;byLesson.set(row.aula,old);total++;sum+=value;}
 for(const raw of surveys){const row=raw?.data||raw;if(!row)continue;const s=number(row.satisfacao,1,5),n=number(row.nps,0,10);if(s!==null){satisfactionCount++;satisfaction+=s}if(n!==null){npsCount++;if(n>=9)promoters++;if(n<=6)detractors++}}
 for(const raw of votes){const row=raw?.data||raw;if(row&&Object.hasOwn(priorities,row.prioridade))priorities[row.prioridade]++;}
 return {reviewCount:total,meanStars:total?Math.round(sum/total*100)/100:null,lessons:[...byLesson.values()].map(({sum,...r})=>({...r,meanStars:Math.round(sum/r.count*100)/100})),surveyCount:npsCount,nps:npsCount?Math.round(100*(promoters-detractors)/npsCount):null,meanSatisfaction:satisfactionCount?Math.round(satisfaction/satisfactionCount*100)/100:null,votes:priorities,voteCount:Object.values(priorities).reduce((a,b)=>a+b,0)};
}
