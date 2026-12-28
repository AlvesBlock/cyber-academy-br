import {test} from 'node:test';
import assert from 'node:assert/strict';
import {route,link,views} from '../assets/navigation.mjs';
import {search,searchIndex,types} from '../assets/search.mjs';
import {glossary} from '../assets/glossary.mjs';
import {findLesson} from '../assets/engagement.mjs';
import {readStudy,remember,toggleFavorite,normalizeStudy} from '../assets/study-state.mjs';
import {lessons,modules,games,alerts} from '../assets/content.mjs';
import {labs,resources,realCases} from '../assets/practice-content.mjs';
import fs from 'node:fs';
test('rotas independentes e compatibilidade com links compartilhados',()=>{
 assert.equal(route('#aulas','?aula=cia').detail,'cia');
 assert.equal(route('#aulas/identity','?aula=cia').detail,'identity');
 assert.deepEqual(route(link('pratica','m06','quizzes')),{view:'pratica',detail:'m06',mode:'quizzes'});
 assert.equal(route(link('pesquisa','proteção / SOC')).detail,'proteção / SOC');
 assert.equal(route('#aulas/unknown').detail,'');
 assert.equal(route('#%E0%A4%A').view,'inicio');assert.equal(route('#toString').view,'inicio');
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const v of Object.keys(views))assert.ok(html.includes('data-view="'+v+'"'));
});
test('índice completo com links válidos e tipos',()=>{
 const expected={module:modules.length,lesson:lessons.length,mission:games.length,lab:labs.length,quiz:modules.length,soc:alerts.length,resource:resources.length,case:realCases.length,exam:3,term:glossary.length};
 for(const [type,n] of Object.entries(expected))assert.equal(searchIndex.filter(x=>x.type===type).length,n);
 for(const i of searchIndex){assert.ok(Object.hasOwn(types,i.type));assert.ok(Object.hasOwn(views,route(i.href).view));}
 for(const t of glossary)assert.ok(findLesson(t.lesson));
});
test('busca sem acentos, filtragem e ranking; sem resultados inválidos',()=>{
 assert.deepEqual(search('autenticação'),search('AUTENTICACAO'));
 assert.equal(search('SIEM','term')[0].id,'siem');assert.equal(search('OWASP','term')[0].id,'owasp');
 assert.ok(search('proteção cibernética').some(r=>r.type==='lesson'));
 assert.ok(search('SOC','lesson').every(r=>r.type==='lesson'));
 assert.deepEqual(search(''),[]);assert.deepEqual(search('zzzxqvneverfound'),[]);
});
test('favoritos e histórico idempotentes, catálogo validado e limite de 20',()=>{
 let s=normalizeStudy({favorites:['cia','cia','invalid'],recent:['invalid','identity']});
 assert.deepEqual(s,{favorites:['cia'],recent:['identity']});
 s=toggleFavorite(s,'cia');assert.deepEqual(s.favorites,[]);
 s=toggleFavorite(s,'soc');assert.deepEqual(s.favorites,['soc']);
 for(const l of lessons)s=remember(s,l.id);assert.equal(s.recent.length,20);
 s=remember(s,s.recent[8]);assert.equal(new Set(s.recent).size,20);
});
test('preferências por identidade, sem tocar no progresso ou em backup',()=>{
 const map=new Map([['a:study:v1',JSON.stringify({favorites:['cia'],recent:['soc']})],['a','untouched'],['b:study:v1','bad json']]);
 const storage={getItem:k=>map.get(k)};assert.deepEqual(readStudy(storage,'a'),{favorites:['cia'],recent:['soc']});assert.deepEqual(readStudy(storage,'b'),{favorites:[],recent:[]});assert.equal(map.get('a'),'untouched');
});
