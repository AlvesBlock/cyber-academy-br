import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lessons,modules} from '../assets/content.mjs';
import {depth} from '../assets/learning-depth.mjs';
import {projects,simulators,socCases} from '../assets/pedagogy-content.mjs';
import {networkResult,accessResult,httpResult,confusion,terminal,gradeSoc,projectScore} from '../assets/simulator-engine.mjs';
import {search,searchIndex} from '../assets/search.mjs';
import {route} from '../assets/navigation.mjs';
import {lessonDepth} from '../assets/pedagogy-ui.mjs';
test('69 aprofundamentos autorais, exercício e resposta de referência para cada aula',()=>{
 assert.deepEqual(Object.keys(depth).sort(),lessons.map(l=>l.id).sort());
 for(const m of modules)for(const l of m.lessons){const d=depth[l.id];assert.ok(d.theory.length>100&&d.exercise.length>15&&d.solution.length>20);const html=lessonDepth(l.id,m.id);assert.ok(html.includes('Comparar com resposta')&&html.includes('learning-flow')&&html.includes('#projetos/'+m.id))}
});
test('12 diagramas e projetos com quatro critérios de evidência',()=>{
 assert.deepEqual(projects.map(p=>p.id),modules.map(m=>m.id));
 for(const p of projects){assert.equal(p.steps.length,4);assert.equal(p.criteria.length,4);assert.equal(new Set(p.criteria).size,4)}
 assert.deepEqual(projectScore([2,1,0,2]),{points:5,max:8});assert.equal(projectScore([2,2,2,3]),null);assert.equal(projectScore([2]),null);
});
test('rede interrompe na primeira camada falha e respeita as dependências',()=>{
 const good={dns:true,transport:true,tls:true,authorized:true};assert.equal(networkResult(good).message,'200 · resposta fictícia autorizada');
 for(const [i,k] of ['dns','transport','tls','authorized'].entries()){const r=networkResult({...good,[k]:false});assert.equal(r.stages[i].status,'falha');assert.ok(r.stages.slice(i+1).every(s=>s.status==='pendente'))}
});
test('IAM nega menor privilégio, recurso fora do escopo e MFA administrativo ausente',()=>{
 assert.equal(accessResult({role:'student',action:'read',owner:true,mfa:false}).allowed,true);
 for(const x of [{role:'student',action:'write',owner:true,mfa:true},{role:'student',action:'read',owner:false,mfa:true},{role:'teacher',action:'read',owner:false,mfa:true},{role:'admin',action:'admin',owner:true,mfa:false},{role:'visitor',action:'read',owner:true,mfa:true}])assert.equal(accessResult(x).allowed,false);
 assert.equal(accessResult({role:'admin',action:'admin',owner:false,mfa:true}).allowed,true);
});
test('HTTP simulado diferencia autenticação, autorização, método e validação',()=>{
 const g={method:'GET',session:true,owner:true,valid:true};
 assert.equal(httpResult(g).status,200);assert.equal(httpResult({...g,method:'POST'}).status,201);assert.equal(httpResult({...g,session:false}).status,401);assert.equal(httpResult({...g,owner:false}).status,403);assert.equal(httpResult({...g,method:'POST',valid:false}).status,400);assert.equal(httpResult({...g,method:'DELETE'}).status,405);
});
test('métricas de IA e denominadores vazios',()=>{
 assert.deepEqual(confusion({tp:18,fp:6,fn:2,tn:74}),{precision:75,recall:90,accuracy:92,total:100});
 assert.deepEqual(confusion({tp:0,fp:0,fn:0,tn:0}),{precision:null,recall:null,accuracy:null,total:0});
 assert.equal(confusion({tp:-1,fp:1,fn:1,tn:0}),null);
});
test('terminal apenas comandos literais da allowlist sem execução de entrada',()=>{
 assert.ok(terminal('grep AUTH eventos.log').output.includes('09:02'));
 for(const s of ['ls; pwd','cat /etc/passwd','curl https://example.com','help && ls','constructor','__proto__','rm eventos.log'])assert.equal(terminal(s).supported,false);
 assert.equal(terminal('clear').clear,true);
});
test('SOC verifica evidências, classificação e resposta; não premia entradas inválidas',()=>{
 for(const c of Object.values(socCases)){
 assert.equal(gradeSoc(c,{evidence:[...c.required],decision:c.decision,response:c.response}).score,3);
 assert.equal(gradeSoc(c,{evidence:['ZZ'],decision:c.decision,response:c.response}),null);
 assert.equal(gradeSoc(c,{evidence:[...c.required,c.required[0]],decision:c.decision,response:c.response}),null);
 assert.equal(gradeSoc(c,{evidence:c.required.slice(0,2),decision:c.decision,response:'apagar'}).score,1);
 }
});
test('busca, rotas e IDs de simuladores e projetos',()=>{
 assert.equal(simulators.length,8);assert.equal(searchIndex.filter(x=>x.type==='simulator').length,8);assert.equal(searchIndex.filter(x=>x.type==='project').length,12);
 for(const s of simulators){assert.ok(modules.some(m=>m.id===s.module));assert.equal(route('#simuladores/'+s.id).detail,s.id)}
 assert.equal(route('#simuladores/xyz').detail,'');assert.equal(route('#projetos/m12').detail,'m12');assert.ok(search('terminal','simulator').some(x=>x.id==='terminal'));
});
