import {findLesson} from './engagement.mjs';
const valid=xs=>[...new Set((Array.isArray(xs)?xs:[]).filter(x=>typeof x==='string'&&findLesson(x)))];
export function normalizeStudy(s){return {favorites:valid(s?.favorites),recent:valid(s?.recent).slice(0,20)}}
export function readStudy(storage,key){try{return normalizeStudy(JSON.parse(storage.getItem(key+':study:v1')))}catch{return normalizeStudy()}}
export function remember(s,id){s=normalizeStudy(s);return findLesson(id)?{...s,recent:valid([id,...s.recent]).slice(0,20)}:s}
export function toggleFavorite(s,id){s=normalizeStudy(s);if(!findLesson(id))return s;return {...s,favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[id,...s.favorites]}}
