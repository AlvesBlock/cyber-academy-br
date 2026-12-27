export function loadProgress(storage,key){
 try {const p=JSON.parse(storage.getItem(key)||'{}');return {lessons:Array.isArray(p.lessons)?p.lessons.filter(x=>typeof x==='string'):[],alerts:Array.isArray(p.alerts)?p.alerts.filter(x=>typeof x==='string'):[]}} catch{return {lessons:[],alerts:[]}}
}
export function complete(progress,kind,id){if(!['lessons','alerts'].includes(kind))throw Error('Tipo inválido');return {...progress,[kind]:[...new Set([...progress[kind],id])]}}
export function score(p){return new Set(p.lessons).size*100+new Set(p.alerts).size*50}
