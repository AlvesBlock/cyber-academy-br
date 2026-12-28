const kinds=['lessons','alerts','games','labs','quizzes'];
function normalize(p){return Object.fromEntries(kinds.map(k=>[k,[...new Set(Array.isArray(p?.[k])?p[k].filter(x=>typeof x==='string'):[])]]))}
export function loadProgress(storage,key){try{return normalize(JSON.parse(storage.getItem(key)||'{}'))}catch{return normalize({})}}
export function complete(progress,kind,id){if(!kinds.includes(kind)||typeof id!=='string')throw Error('Tipo inválido');const p=normalize(progress);return {...p,[kind]:[...new Set([...p[kind],id])]}}
export function score(p){p=normalize(p);return p.lessons.length*100+p.alerts.length*50+p.games.length*150+p.labs.length*200+p.quizzes.length*100}
