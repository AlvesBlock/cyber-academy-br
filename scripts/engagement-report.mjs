// Offline report for manually reviewed Netlify exports. Never commit raw exports.
import {readFileSync} from 'node:fs';
import {summarizeResponses} from '../assets/engagement.mjs';
export function parseCsv(text){
 const rows=[];let row=[],value='',quoted=false;
 const finish=()=>{row.push(value);if(row.some(x=>x!==''))rows.push(row);row=[];value='';};
 text=String(text).replace(/^\uFEFF/,'');
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(quoted){if(c==='"'){if(text[i+1]==='"'){value+='"';i++}else quoted=false}else value+=c;continue;}
  if(c==='"'&&value===''){quoted=true;continue;}
  if(c===','){row.push(value);value='';continue;}
  if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;finish();continue;}
  value+=c;
 }
 if(quoted)throw Error('CSV inválido');
 if(row.length||value)finish();
 const headers=rows.shift()||[];
 return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h.trim(),r[i]??''])));
}
function read(path){if(!path||path==='-')return [];const raw=readFileSync(path,'utf8');if(path.endsWith('.json')){const value=JSON.parse(raw);if(!Array.isArray(value))throw Error('JSON deve ser uma lista');return value;}return parseCsv(raw)}
if(process.argv[1]?.endsWith('engagement-report.mjs')){
 const [, ,reviews,surveys,votes]=process.argv;
 if(!reviews||!surveys||!votes){console.error('Uso: node scripts/engagement-report.mjs avaliacoes.csv pesquisa.csv prioridades.csv (use - se não houver exportação)');process.exitCode=1;}
 else{try{const clean=rows=>rows.filter(raw=>{const row=raw?.data||raw;return row?.consentimento==='sim'&&!String(row.comentario||'').startsWith('[HOMOLOGACAO]');});console.log(JSON.stringify(summarizeResponses({reviews:clean(read(reviews)),surveys:clean(read(surveys)),votes:clean(read(votes))}),null,2));}catch{console.error('Não foi possível ler os arquivos de entrada. Use exportações revisadas CSV ou lista JSON.');process.exitCode=1;}}
}
