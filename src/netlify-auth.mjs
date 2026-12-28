import {getSettings,getUser,handleAuthCallback,onAuthChange,oauthLogin,logout} from '@netlify/identity';
export async function connectNetlify(onChange){
 const settings=await getSettings();
 await handleAuthCallback();
 const notify=u=>onChange(u?{uid:'netlify:'+u.id,displayName:u.name,email:u.email}:null);
 notify(await getUser());
 onAuthChange((event,u)=>notify(u));
 const providers=['google','github'].filter(p=>settings.providers?.[p]===true);
 return {providers,cloud:__ACADEMY_CLOUD__,login:p=>{if(!providers.includes(p))throw Error('Provedor indisponível');return oauthLogin(p)},logout};
}
