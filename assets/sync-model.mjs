import {mergeProgress} from './dashboard.mjs';
import {exams} from './assessment-content.mjs';
import {blankAssessments,loadAssessments} from './assessment-engine.mjs';
export const MAX_BYTES=65536;
export function normalizeSnapshot(raw){
 const clean=blankAssessments();
 const history=raw?.history;
 for(const e of exams){
  const source=Array.isArray(history?.[e.id])?history[e.id].slice(0,10):[];
  clean.history[e.id]=source.filter(r=>r&&typeof r.completedAt==='string'&&r.completedAt.length<=30&&Number.isFinite(Date.parse(r.completedAt))).map(r=>({version:r.version,examId:r.examId,completedAt:new Date(r.completedAt).toISOString(),answers:Object.fromEntries(e.questions.map(q=>[q.id,r.answers?.[q.id]]))}));
 }
 const corrected=loadAssessments({getItem:()=>JSON.stringify(clean)},'history');
 const p={};for(const k of ['lessons','games','alerts','labs','quizzes'])p[k]=Array.isArray(raw?.progress?.[k])?raw.progress[k].filter(x=>typeof x==='string').slice(0,1000):[];
 return {version:1,progress:mergeProgress({},p),history:corrected.history};
}
export function mergeSnapshots(a,b){
 a=normalizeSnapshot(a);b=normalizeSnapshot(b);
 const history={};
 for(const e of exams){
  const by=new Map();
  for(const r of [...a.history[e.id],...b.history[e.id]]){const key=r.completedAt+'|'+JSON.stringify(e.questions.map(q=>r.answers[q.id]));by.set(key,r)}
  history[e.id]=[...by.values()].sort((x,y)=>y.completedAt.localeCompare(x.completedAt)||JSON.stringify(x.answers).localeCompare(JSON.stringify(y.answers))).slice(0,10);
 }
 return {version:1,progress:mergeProgress(a.progress,b.progress),history};
}
