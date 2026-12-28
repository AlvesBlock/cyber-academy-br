import assert from 'node:assert/strict';
import fs from 'node:fs';
import {modules,lessons,games,alerts} from '../assets/content.mjs';
import {startGame,decide,result} from '../assets/game.mjs';
const unique=xs=>assert.equal(new Set(xs).size,xs.length);
unique(modules.map(m=>m.id));unique(lessons.map(l=>l.id));unique(games.map(g=>g.id));unique(alerts.map(a=>a.id));
assert.equal(modules.reduce((n,m)=>n+m.hours,0),360);
for(const m of modules){assert.ok(m.title&&m.desc&&m.project&&m.sources.length&&m.lessons.length>=2);for(const [title,url] of m.sources){assert.ok(title);assert.equal(new URL(url).protocol,'https:')}
 for(const l of m.lessons){assert.ok(l.id&&l.title&&l.objective&&l.example&&l.question&&l.explanation);assert.ok(Array.isArray(l.text)?l.text.length&&l.text.every(t=>t.length>30):l.text.length>30);assert.ok(Number.isInteger(l.answer)&&l.answer>=0&&l.answer<l.options.length);assert.equal(l.options.length,3)}}
for(const g of games){assert.equal(g.rounds.length,3);assert.ok(g.title&&g.brief);let s=startGame();for(const round of g.rounds){assert.equal(round.choices.length,3);for(const c of round.choices){assert.ok(c.label&&c.why);assert.ok(Number.isInteger(c.cost)&&c.cost>=0&&c.cost<=8);assert.ok(Number.isFinite(c.points))};const best=round.choices.reduce((a,b,i)=>b.points>round.choices[a].points?i:a,0);s=decide(g,s,best)}assert.ok(result(g,s).passed,g.id)}
for(const id of ['cia','ethics','identity','soc'])assert.ok(lessons.some(l=>l.id===id));
for(const id of ['a1','a2','a3'])assert.ok(alerts.some(a=>a.id===id));
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const id of ['modulePicker','moduleTitle','lessonList','lesson','gamePicker','gamePanel','gameSummary','alerts','investigation','authDialog','xpCount'])assert.ok(html.includes('id="'+id+'"'),id);
console.log('Gate curricular: '+modules.length+' módulos, '+lessons.length+' aulas, '+games.length+' missões; IDs, gabaritos, fontes, orçamento e contratos HTML válidos.');
const {exams,domains}=await import('../assets/assessment-content.mjs');
const {newAttempt,answer,grade}=await import('../assets/assessment-engine.mjs');
assert.deepEqual(exams.map(e=>e.id),['basic','intermediate','advanced']);
unique(exams.flatMap(e=>e.questions.map(q=>q.id)));
for(const exam of exams){assert.equal(exam.questions.length,20);for(const d of Object.keys(domains))assert.equal(exam.questions.filter(q=>q.domain===d).length,4);let attempt=newAttempt(exam,()=>0);for(const q of exam.questions){assert.ok(modules.some(m=>m.id===q.module)&&q.explanation&&q.prompt);assert.equal(q.options.length,4);unique(q.options);assert.ok(q.options[q.answer]);attempt=answer(exam,attempt,q.id,q.answer)}assert.equal(grade(exam,attempt).percentage,100)}
assert.ok(html.includes('id="assessmentApp"')&&html.includes('href="#avaliacoes"'));
console.log('Gate avaliativo: 3 níveis, 60 questões, 5 competências equilibradas e gabaritos válidos.');
assert.ok(html.includes('id="dashboardApp"')&&html.includes('href="#evolucao"'));
for(const p of ['BACKLOG','AUTH','PERSISTENCE','CERTIFICATION','COMMUNITY'])assert.ok(fs.readFileSync(new URL('../docs/'+p+'.md',import.meta.url),'utf8').length>500);
console.log('Gate V1.3: dashboard, navegação e contratos de evolução presentes.');
const {views,route}=await import('../assets/navigation.mjs');
const {searchIndex}=await import('../assets/search.mjs');
const {glossary}=await import('../assets/glossary.mjs');
for(const v of Object.keys(views))assert.ok(html.includes('data-view="'+v+'"'),v);
unique(searchIndex.map(i=>i.type+':'+i.id));
for(const t of glossary)assert.ok(lessons.some(l=>l.id===t.lesson),t.id);
assert.equal(route('#aulas','?aula=cia').detail,'cia');
console.log('Gate V2.0.2: '+Object.keys(views).length+' áreas, '+searchIndex.length+' itens pesquisáveis, '+glossary.length+' termos e links legados.');
const {depth}=await import('../assets/learning-depth.mjs');
const {projects,simulators,socCases}=await import('../assets/pedagogy-content.mjs');
assert.deepEqual(Object.keys(depth).sort(),lessons.map(l=>l.id).sort());
for(const d of Object.values(depth))assert.ok(d.theory.length>100&&d.exercise&&d.solution);
assert.deepEqual(projects.map(p=>p.id),modules.map(m=>m.id));
for(const p of projects)assert.ok(p.steps.length===4&&p.criteria.length===4);
unique(simulators.map(s=>s.id));
assert.equal(simulators.filter(s=>s.kind==='soc').length,Object.keys(socCases).length);
console.log('Gate V2.0.3: '+Object.keys(depth).length+' aprofundamentos, '+projects.length+' diagramas e rubricas, '+simulators.length+' simuladores locais.');
