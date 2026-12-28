// Modelos fechados, puramente locais. Nenhum shell, conexão, DNS ou requisição real.
export function networkResult({dns,transport,tls,authorized}){
 const stages=[['DNS',dns,'Nome não resolvido'],['Transporte',transport,'Conexão indisponível'],['TLS',tls,'Certificado não validado'],['HTTP',authorized,'403 · autorização negada']];
 const failed=stages.findIndex(s=>!s[1]);
 return {stages:stages.map(([name],i)=>({name,status:failed===-1||i<failed?'ok':i===failed?'falha':'pendente'})),message:failed===-1?'200 · resposta fictícia autorizada':stages[failed][2]};
}
export function accessResult({role,action,owner,mfa}) {
 if(!['visitor','student','teacher','admin'].includes(role)||!['read','write','admin'].includes(action))return {allowed:false,reason:'Entrada inválida.'};
 if(role==='visitor')return {allowed:false,reason:'O recurso exige autenticação.'};
 if(action==='admin')return {allowed:role==='admin'&&mfa,reason:role==='admin'&&mfa?'Papel e MFA atendem à política.':'Operação administrativa exige papel admin e MFA.'};
 if(role==='admin')return {allowed:!!mfa,reason:mfa?'Admin com MFA.':'Admin requer MFA.'};
 if(role==='teacher')return {allowed:!!owner,reason:owner?'Recurso da turma autorizada.':'Recurso fora da turma.'};
 return {allowed:action==='read'&&owner,reason:action==='read'&&owner?'Aluno pode ler o próprio recurso.':'Aluno não pode editar ou ler recurso alheio.'};
}
export function httpResult({session,owner,valid,method}){
 if(!['GET','POST'].includes(method))return {status:405,message:'Método não previsto no contrato.'};
 if(!session)return {status:401,message:'Autenticação necessária.'};
 if(!owner)return {status:403,message:'Objeto fora do escopo autorizado.'};
 if(!valid&&method==='POST')return {status:400,message:'Entrada fora do contrato.'};
 return {status:method==='POST'?201:200,message:method==='POST'?'Registro fictício criado (nenhuma gravação real).':'Objeto sintético autorizado.'};
}
export function confusion({tp,fp,fn,tn}){
 const values=[tp,fp,fn,tn];if(values.some(x=>!Number.isInteger(x)||x<0||x>1000))return null;
 const ratio=(n,d)=>d===0?null:Math.round(n/d*1000)/10;
 return {precision:ratio(tp,tp+fp),recall:ratio(tp,tp+fn),accuracy:ratio(tp+tn,tp+fp+fn+tn),total:tp+fp+fn+tn};
}
const fakeCommands=Object.freeze({
 help:'Comandos disponíveis: help, pwd, ls, whoami, cat inventario.txt, cat eventos.log, cat politica.txt, grep AUTH eventos.log, grep AUDIT eventos.log, clear',
 pwd:'/treino/soc',
 ls:'inventario.txt  eventos.log  politica.txt',
 whoami:'aluno (conta fictícia sem privilégios administrativos)',
 'cat inventario.txt':'portal-a | serviço fictício | responsável: equipe treino\ncoletor-a | leitura de eventos',
 'cat eventos.log':'09:02 AUTH login falhou conta T17\n09:05 AUTH login aceito conta T17\n09:07 AUDIT alteração de papel T17\n09:12 HEALTH serviço normal',
 'cat politica.txt':'Coletor: somente leitura. Mudança de papel exige aprovação. Nunca coloque tokens em logs.',
 'grep AUTH eventos.log':'09:02 AUTH login falhou conta T17\n09:05 AUTH login aceito conta T17',
 'grep AUDIT eventos.log':'09:07 AUDIT alteração de papel T17',
 clear:''
});
export function terminal(command){const key=String(command).trim().replace(/\s+/g,' ');return Object.hasOwn(fakeCommands,key)?{supported:true,clear:key==='clear',output:fakeCommands[key]}:{supported:false,clear:false,output:'Comando indisponível nesta simulação. Digite help.'};}
export function gradeSoc(c,{evidence,decision,response}){
 if(!c||!Array.isArray(evidence)||!['escalar','esperado'].includes(decision)||!['preservar','documentar','apagar'].includes(response))return null;
 const valid=new Set(c.events.map(e=>e[0]));if(evidence.some(x=>!valid.has(x))||new Set(evidence).size!==evidence.length)return null;
 const missing=c.required.filter(x=>!evidence.includes(x)),extra=evidence.filter(x=>!c.required.includes(x));
 const evidenceOk=!missing.length&&!extra.length;
 return {evidenceOk,missing,extra,decisionOk:decision===c.decision,responseOk:response===c.response,score:Number(evidenceOk)+Number(decision===c.decision)+Number(response===c.response)};
}
export function projectScore(values){if(!Array.isArray(values)||values.length!==4||values.some(v=>!Number.isInteger(v)||v<0||v>2))return null;return {points:values.reduce((a,b)=>a+b,0),max:8}}
