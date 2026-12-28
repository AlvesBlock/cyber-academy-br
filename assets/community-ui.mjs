import {modules} from './content.mjs';
import {categories,projects,groups,opportunities,filterProjects,resolveActivity,publicationAllowed,portfolioText} from './community.mjs';
const $=id=>document.getElementById(id);
const official=location.hostname==='cyber-academy-br.netlify.app';
const form=$('communityForm'), type=$('submissionType'), consent=$('publicConsent');
for(const m of modules){const o=document.createElement('option');o.value=m.id;o.textContent=m.id.toUpperCase()+' · '+m.title;$('communityModule').append(o);}
form.hidden=!official;$('communityFallback').hidden=official;
const node=(tag,content,cls)=>{const n=document.createElement(tag);n.textContent=content;if(cls)n.className=cls;return n};
function selectActivity(typeValue,title=''){
 if(!official){window.location.href='https://cyber-academy-br.netlify.app/comunidade.html#participar';return}
 type.value=typeValue;form.elements.titulo.value=title;
 updateConsent();window.location.hash='participar';form.elements.titulo.focus();
}
function makeCard(item,kind){
 const card=document.createElement('article');card.className='track community-card';
 const label=categories.find(c=>c.id===item.category)?.label||'';
 card.append(node('span',label+(item.level?' · '+item.level:''),'tag'),node('h3',item.title),node('p',item.goal||item.focus));
 if(kind==='projeto'){
  card.append(node('small','Entrega: '+item.deliverable),node('small','Escopo: '+item.scope));
 } else card.append(node('small','Grupo proposto; sem participantes ou agenda confirmados.'));
 const button=node('button',kind==='projeto'?'Tenho interesse no projeto':'Tenho interesse no grupo','secondary');
 button.type='button';button.onclick=()=>{const choice=resolveActivity(item.id);if(choice)selectActivity(choice.type,choice.title)};
 card.append(button);return card;
}
for(const category of categories){const o=node('option',category.label);o.value=category.id;$('projectCategory').append(o)}
function drawProjects(){const items=filterProjects($('projectCategory').value,$('projectSearch').value);$('projectsList').replaceChildren(...items.map(p=>makeCard(p,'projeto')));$('projectCount').textContent=items.length+' projeto(s) proposto(s)';$('noProjects').hidden=items.length>0}
$('projectCategory').onchange=drawProjects;$('projectSearch').oninput=drawProjects;drawProjects();
$('groupsList').replaceChildren(...groups.map(g=>makeCard(g,'grupo')));
$('opportunitiesEmpty').hidden=opportunities.length>0;
for(const item of opportunities){const card=document.createElement('article');card.className='track';card.append(node('h3',item.title),node('p',item.description),node('small','Fonte revisada: '+item.source));const a=node('a','Consultar fonte ↗','secondary');a.href=item.url;a.rel='noopener noreferrer';a.target='_blank';card.append(a);$('opportunitiesList').append(card)}
for(const button of document.querySelectorAll('[data-submission-type]'))button.onclick=()=>selectActivity(button.dataset.submissionType);
function updateConsent(){const complaint=type.value==='denuncia';consent.disabled=complaint;if(complaint)consent.checked=false;$('publicationChoice').hidden=complaint;$('reportGuidance').hidden=!complaint}
type.onchange=updateConsent;updateConsent();
form.addEventListener('submit',event=>{
 if(!official){event.preventDefault();return}
 if(!publicationAllowed(type.value,consent.checked))consent.checked=false;
});
const portfolio=$('portfolioForm');
portfolio.hidden=false;
portfolio.addEventListener('submit',event=>{
 event.preventDefault();
 try{const data=Object.fromEntries(new FormData(portfolio));$('portfolioPreview').value=portfolioText(data);$('portfolioOutput').hidden=false;$('portfolioStatus').textContent='Prévia pronta. Revise antes de baixar ou compartilhar.'}
 catch(error){$('portfolioStatus').textContent=error.message;$('portfolioOutput').hidden=true;$('portfolioPreview').value=''}
});
$('downloadPortfolio').onclick=()=>{const blob=new Blob([$('portfolioPreview').value],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='meu-portfolio-cyber-academy.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('portfolioStatus').textContent='Download solicitado. Nenhum dado foi publicado.'};
$('clearPortfolio').onclick=()=>{portfolio.reset();$('portfolioPreview').value='';$('portfolioOutput').hidden=true;$('portfolioStatus').textContent='Rascunho limpo.'};
