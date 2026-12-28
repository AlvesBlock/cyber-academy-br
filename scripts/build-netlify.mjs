import {cp,mkdir,rm} from 'node:fs/promises';
import {build} from 'esbuild';
await rm('dist',{recursive:true,force:true});
await mkdir('dist/assets',{recursive:true});
for(const file of ['index.html','contribuir.html','privacy.html','feedback.html','obrigado.html','comunidade.html','comunidade-enviado.html','sobre.html','robots.txt','sitemap.xml'])await cp(file,'dist/'+file);
await cp('assets','dist/assets',{recursive:true});
await build({entryPoints:['src/netlify-auth.mjs'],outfile:'dist/assets/netlify-auth.mjs',format:'esm',bundle:true,minify:true,platform:'browser',define:{__ACADEMY_CLOUD__:JSON.stringify(process.env.ACADEMY_PROGRESS_ENABLED==='true')}});
console.log('Build: pacote público estático, sem docs, código de servidor ou segredos.');
