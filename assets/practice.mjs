import {modules,lessons,games,alerts} from './content.mjs';
import {labs} from './practice-content.mjs';
export function moduleQuiz(id){const m=modules.find(x=>x.id===id);if(!m)throw Error('Módulo inválido');return Array.from({length:5},(_,i)=>m.lessons[Math.floor(i*(m.lessons.length-1)/4)]).map(l=>({id:l.id,prompt:l.question,options:l.options,answer:l.answer,explanation:l.explanation}));}
export function gradePractice(questions,answers,minimum){const details=questions.map(q=>({id:q.id,correct:Number.isInteger(answers[q.id])&&answers[q.id]===q.answer,answered:Number.isInteger(answers[q.id])&&answers[q.id]>=0&&answers[q.id]<q.options.length}));const correct=details.filter(q=>q.correct).length;return {correct,total:questions.length,finished:details.every(q=>q.answered),passed:details.every(q=>q.answered)&&correct>=minimum,details};}
const count=(p,k,items)=>items.filter(x=>p?.[k]?.includes(x.id)).length;
export function moduleProgress(p,m){const n=count(p,'lessons',m.lessons)+Number(!!p?.games?.includes(m.id))+Number(!!p?.labs?.includes(m.id))+Number(!!p?.quizzes?.includes(m.id));return {done:n,total:m.lessons.length+3};}
export function coverage(p){const completed=count(p,'lessons',lessons)+count(p,'games',games)+count(p,'alerts',alerts)+count(p,'labs',labs)+count(p,'quizzes',modules),total=lessons.length+games.length+alerts.length+labs.length+modules.length;return {completed,total,percent:Math.floor(completed*100/total)};}
export function achievements(p){const c=coverage(p);return [
['Primeiro passo','1 aula concluída','✦',count(p,'lessons',lessons)>=1],
['Fundamentos','M01 completo: aulas, missão, caso e simulado','◈',moduleProgress(p,modules[0]).done===moduleProgress(p,modules[0]).total],
['Investigador','3 casos práticos aprovados','⌕',count(p,'labs',labs)>=3],
['Analista SOC','3 alertas SOC e caso M06 aprovados','◎',count(p,'alerts',alerts)===alerts.length&&!!p?.labs?.includes('m06')],
['Mestre dos simulados','12 simulados de módulo aprovados','✓',count(p,'quizzes',modules)===modules.length],
['Cyber Arena','12 missões aprovadas','⚑',count(p,'games',games)===games.length],
['Bronze','25% das atividades','🥉',c.percent>=25],
['Prata','50% das atividades','🥈',c.percent>=50],
['Ouro','100% das atividades','🥇',c.percent===100]
].map(([title,description,icon,earned])=>({title,description,icon,earned}));}
