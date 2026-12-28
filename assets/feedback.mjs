import {modules} from './content.mjs';
import {ORIGIN,PRIORITIES,findLesson} from './engagement.mjs';
const $=id=>document.getElementById(id),official=location.origin===ORIGIN,params=new URLSearchParams(location.search),context=findLesson(params.get('aula'));
const option=(value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o;};
for(const picker of document.querySelectorAll('[data-lesson-picker]')){
 for(const m of modules){const group=document.createElement('optgroup');group.label=m.id.toUpperCase()+' · '+m.title;for(const l of m.lessons)group.append(option(l.id,l.title));picker.append(group)}
 if(context)picker.value=context.lesson.id;
}
for(const [id,label] of PRIORITIES)$('priorityPicker').append(option(id,label));
if(context)$('backAcademy').href='./?aula='+encodeURIComponent(context.lesson.id)+'#aulas';
const fallback=new URL('/feedback.html',ORIGIN);if(context)fallback.searchParams.set('aula',context.lesson.id);if(params.get('modo')==='reportar')fallback.searchParams.set('modo','reportar');if(['#avaliar','#satisfacao','#priorizar','#feedback-geral'].includes(location.hash))fallback.hash=location.hash;$('officialFeedback').href=fallback.href;
for(const id of ['reviewForm','surveyForm','priorityForm','feedbackForm']){
 const form=$(id);form.hidden=!official;form.addEventListener('submit',event=>{if(!official){event.preventDefault();return}if(form.dataset.sending==='true'){event.preventDefault();return}form.dataset.sending='true';form.querySelector('button[type=submit]').disabled=true;});
}
window.addEventListener('pageshow',()=>{for(const id of ['reviewForm','surveyForm','priorityForm','feedbackForm']){const f=$(id);delete f.dataset.sending;f.querySelector('button[type=submit]').disabled=false}});
$('feedbackFallback').hidden=official;
