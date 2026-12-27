import {RATE,milestones,totalHours,totalBudget,supportKey,contactUrl,pixPayload,pixImage} from './support.mjs';
const $=id=>document.getElementById(id);
const currency=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
$('rate').textContent=currency(RATE)+'/h';$('totalHours').textContent=totalHours+' h';$('totalBudget').textContent=currency(totalBudget);
for(const m of milestones){const row=document.createElement('article');row.className='track support-step';const tag=document.createElement('span');tag.className='tag';tag.textContent='V'+m.version+' · ESTIMATIVA';const title=document.createElement('h3');title.textContent=m.name;const scope=document.createElement('p');scope.textContent=m.scope;const budget=document.createElement('div');budget.className='support-budget';const hours=document.createElement('span');hours.textContent=m.hours+' h';const amount=document.createElement('strong');amount.textContent=currency(m.hours*RATE);budget.append(hours,amount);row.append(tag,title,scope,budget);$('supportRoadmap').append(row)}
$('portfolio').href=contactUrl;$('pixKey').value=supportKey;
async function copy(text){try{await navigator.clipboard.writeText(text);$('copyStatus').textContent='Copiado.'}catch{$('copyStatus').textContent='Selecione e copie o texto manualmente.'}}
$('copyKey').onclick=()=>copy(supportKey);
if(pixPayload&&pixImage){$('pixQr').hidden=false;$('pixQr').src=pixImage;$('pixCode').value=pixPayload;$('pixCodeGroup').hidden=false;$('copyPix').onclick=()=>copy(pixPayload);$('qrPending').hidden=true;}
