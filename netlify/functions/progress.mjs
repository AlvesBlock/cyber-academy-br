import {getUser} from '@netlify/identity';
import postgres from 'postgres';
import {MAX_BYTES,normalizeSnapshot,mergeSnapshots} from '../../assets/sync-model.mjs';
let sql;
const response=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export function makeHandler({enabled,identity,merge,origin='https://cyber-academy-br.netlify.app'}){
 return async req=>{
  if(!enabled())return response(503,{error:'Sincronização desativada'});
  if(req.method!=='POST')return response(405,{error:'Método não permitido'});
  if(req.headers.get('origin')!==origin)return response(403,{error:'Origem não autorizada'});
  try{
   const user=await identity();if(!user?.id)return response(401,{error:'Sessão necessária'});
   if(!req.headers.get('content-type')?.startsWith('application/json'))return response(415,{error:'Formato inválido'});
   const declared=Number(req.headers.get('content-length')||0);if(declared>MAX_BYTES)return response(413,{error:'Limite excedido'});
   const reader=req.body?.getReader();if(!reader)return response(400,{error:'Dados inválidos'});
   let total=0;const decoder=new TextDecoder();let body='';
   while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BYTES){await reader.cancel();return response(413,{error:'Limite excedido'})}body+=decoder.decode(value,{stream:true})}body+=decoder.decode();
   let raw;try{raw=JSON.parse(body)}catch{return response(400,{error:'JSON inválido'})}
   if(raw?.version!==1||!raw.progress||!raw.history||Object.hasOwn(raw,'uid'))return response(400,{error:'Contrato inválido'});
   const snapshot=await merge(user.id,normalizeSnapshot(raw));
   return response(200,snapshot);
  }catch{return response(503,{error:'Sincronização indisponível; dados locais preservados'})}
 };
}
async function merge(uid,incoming){
 sql??=postgres(process.env.NETLIFY_DB_URL,{max:1,idle_timeout:10,connect_timeout:5});
 return sql.begin(async tx=>{
  await tx`INSERT INTO academic_progress(uid,snapshot) VALUES (${uid},${tx.json(normalizeSnapshot({}))}) ON CONFLICT(uid) DO NOTHING`;
  const [row]=await tx`SELECT snapshot FROM academic_progress WHERE uid=${uid} FOR UPDATE`;
  const snapshot=mergeSnapshots(row.snapshot,incoming);
  await tx`UPDATE academic_progress SET snapshot=${tx.json(snapshot)},updated_at=now() WHERE uid=${uid}`;
  return snapshot;
 });
}
export default makeHandler({enabled:()=>process.env.ACADEMY_PROGRESS_ENABLED==='true'&&!!process.env.NETLIFY_DB_URL,identity:getUser,merge});
export const config={path:'/api/progress'};
