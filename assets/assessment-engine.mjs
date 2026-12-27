import {exams,domains} from './assessment-content.mjs';
export const EXAM_VERSION=1;
export const PASS_SCORE=70;
const ids=['basic','intermediate','advanced'];
const known=id=>exams.find(e=>e.id===id);
function permutation(xs,rng){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function newAttempt(exam,rng=Math.random,now=new Date().toISOString()){
 return {version:EXAM_VERSION,examId:exam.id,startedAt:now,order:permutation(exam.questions.map(q=>q.id),rng),optionOrder:Object.fromEntries(exam.questions.map(q=>[q.id,permutation(q.options.map((_,i)=>i),rng)])),answers:{},cursor:0};
}
export function validAttempt(exam,a){if(!exam||!a||a.version!==EXAM_VERSION||a.examId!==exam.id||typeof a.startedAt!=='string'||!Number.isInteger(a.cursor)||a.cursor<0||a.cursor>=exam.questions.length||!Array.isArray(a.order)||a.order.length!==exam.questions.length||new Set(a.order).size!==exam.questions.length||!a.answers||!a.optionOrder)return false;
 return exam.questions.every(q=>a.order.includes(q.id)&&Array.isArray(a.optionOrder[q.id])&&a.optionOrder[q.id].length===q.options.length&&new Set(a.optionOrder[q.id]).size===q.options.length&&a.optionOrder[q.id].every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length))&&Object.entries(a.answers).every(([id,v])=>exam.questions.some(q=>q.id===id&&Number.isInteger(v)&&v>=0&&v<q.options.length))
}
export function answer(exam,a,questionId,option){if(!validAttempt(exam,a)||!exam.questions.some(q=>q.id===questionId&&Number.isInteger(option)&&option>=0&&option<q.options.length))throw Error('Resposta inválida');return {...a,answers:{...a.answers,[questionId]:option}}}
export function answered(a){return Object.keys(a.answers).length}
export function grade(exam,a,now=new Date().toISOString()){
 if(!validAttempt(exam,a)||answered(a)!==exam.questions.length)throw Error('Responda todas as questões antes de entregar a prova.');
 const parts=Object.fromEntries(Object.keys(domains).map(k=>[k,{correct:0,total:0}]));let correct=0;const missed=new Set();
 for(const q of exam.questions){const p=parts[q.domain];p.total++;if(a.answers[q.id]===q.answer){correct++;p.correct++}else missed.add(q.module)}
 const percentage=Math.round(100*correct/exam.questions.length);
 return {version:EXAM_VERSION,examId:exam.id,completedAt:now,correct,total:exam.questions.length,percentage,passed:percentage>=PASS_SCORE,parts,recommendedModules:[...missed],answers:{...a.answers}};
}
export function blankAssessments(){return{drafts:{},history:{basic:[],intermediate:[],advanced:[]}}}
export function loadAssessments(storage,key){const empty=blankAssessments();try{const raw=JSON.parse(storage.getItem(key)||'{}');for(const id of ids){const exam=known(id);if(validAttempt(exam,raw.drafts?.[id]))empty.drafts[id]=raw.drafts[id];const attempts=raw.history?.[id];if(Array.isArray(attempts))empty.history[id]=attempts.filter(r=>r&&r.version===EXAM_VERSION&&r.examId===id&&typeof r.completedAt==='string'&&r.answers&&exam.questions.every(q=>Number.isInteger(r.answers[q.id])&&r.answers[q.id]>=0&&r.answers[q.id]<q.options.length)).slice(0,10).map(r=>{const a=newAttempt(exam,()=>0,r.completedAt);a.answers=r.answers;return grade(exam,a,r.completedAt)})}return empty}catch{return empty}}
export function finish(exam,state,now){const draft=state.drafts[exam.id];const r=grade(exam,draft,now),drafts={...state.drafts};delete drafts[exam.id];return {...state,drafts,history:{...state.history,[exam.id]:[r,...state.history[exam.id]].slice(0,10)}}}
export function demonstratedLevel(state){let achieved=null;for(const id of ids){if(!state.history[id].some(r=>r.passed))break;achieved=id}return achieved}
