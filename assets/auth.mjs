import {firebaseConfig} from './config.mjs';
export async function connectAuth(onChange){
 if(!firebaseConfig?.apiKey || !firebaseConfig?.authDomain || !firebaseConfig?.projectId || !firebaseConfig?.appId)return null;
 const [{initializeApp},sdk]=await Promise.all([
  import('https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js')
 ]);
 const auth=sdk.getAuth(initializeApp(firebaseConfig));
 await sdk.setPersistence(auth,sdk.browserLocalPersistence);
 sdk.onAuthStateChanged(auth,onChange);
 return {login:provider=>sdk.signInWithPopup(auth,provider==='google'?new sdk.GoogleAuthProvider():new sdk.GithubAuthProvider()),logout:()=>sdk.signOut(auth)};
}
