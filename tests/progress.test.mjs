import test from 'node:test';import assert from 'node:assert/strict';
import {complete,loadProgress,score} from '../assets/progress.mjs';
import {tracks,lessons,alerts} from '../assets/content.mjs';
test('idempotência do XP',()=>{let p=loadProgress({getItem:()=>null},'x');p=complete(p,'lessons','cia');p=complete(p,'lessons','cia');p=complete(p,'alerts','a1');assert.equal(score(p),150)});
test('armazenamento inválido',()=>assert.deepEqual(loadProgress({getItem:()=>'{x'},'x'),{lessons:[],alerts:[],games:[],labs:[],quizzes:[]}));
test('separação das contas',()=>{const s={getItem:k=>k==='visitor'?'{"lessons":["cia"]}':null};assert.equal(score(loadProgress(s,'visitor')),100);assert.equal(score(loadProgress(s,'user')),0)});
test('conteúdo sem IDs duplicados e gabaritos válidos',()=>{assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);for(const l of lessons)assert.ok(l.options[l.answer]);assert.equal(new Set(alerts.map(a=>a.id)).size,alerts.length);assert.ok(tracks.some(t=>t.ready))});
