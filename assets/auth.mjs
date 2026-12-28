import {firebaseConfig} from './config.mjs';
export async function connectAuth(onChange){
 if(location.hostname==='cyber-academy-br.netlify.app'){const {connectNetlify}=await import('./netlify-auth.mjs');return connectNetlify(onChange)}
 if(!firebaseConfig?.apiKey || !firebaseConfig?.authDomain || !firebaseConfig?.projectId || !firebaseConfig?.appId)return null;
 const [{initializeApp},sdk]=await Promise.all([
  import('https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js')
 ]);
 const auth=sdk.getAuth(initializeApp(firebaseConfig));
 await sdk.setPersistence(auth,sdk.browserLocalPersistence);
 sdk.onAuthStateChanged(auth,onChange);
 return {providers:['google','github'],login:provider=>sdk.signInWithPopup(auth,provider==='google'?new sdk.GoogleAuthProvider():new sdk.GithubAuthProvider()),logout:()=>sdk.signOut(auth)};
}
export function authErrorMessage(error){switch(error?.code){case 'auth/popup-closed-by-user':case 'auth/cancelled-popup-request':return 'Entrada cancelada. Você pode continuar estudando.';case 'auth/popup-blocked':return 'O navegador bloqueou a janela de login. Permita pop-ups para este site e tente novamente.';case 'auth/unauthorized-domain':return 'Domínio não autorizado no Firebase. Avise o mantenedor.';case 'auth/operation-not-allowed':return 'Este provedor ainda não está habilitado. Avise o mantenedor.';case 'auth/account-exists-with-different-credential':return 'Já existe uma conta com outro método de entrada. Entre pelo método original; as contas não são unidas automaticamente.';case 'auth/network-request-failed':return 'Falha de conexão. Tente novamente quando estiver online.';default:return 'Não foi possível autenticar. Tente novamente ou continue como visitante.'}}
