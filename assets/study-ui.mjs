import {findLesson} from './engagement.mjs';
import {glossary} from './glossary.mjs';
import {search,types,normalize} from './search.mjs?v=2.0.3';
import {link} from './navigation.mjs?v=2.0.3';
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderShelf(root,s){
 const entries=ids=>ids.map(id=>{const f=findLesson(id);return f?'<li><a href="'+link('aulas',id)+'">'+E(f.lesson.title)+' <small>'+E(f.module.id.toUpperCase())+'</small></a></li>':''}).join('');
 const list=(ids,empty)=>ids.length?'<ul class="study-list">'+entries(ids)+'</ul>':'<p>'+empty+'</p>';
 root.innerHTML='<article class="study-resume"><div><h3>Seu espaço de estudo</h3><p>'+(s.recent.length?'Última aula: '+E(findLesson(s.recent[0]).lesson.title):'Escolha uma aula e construa seu percurso.')+'</p></div><a class="primary" href="'+link('aulas',s.recent[0]||'intro')+'">'+(s.recent.length?'Continuar última aula':'Começar a estudar')+' →</a></article><div class="study-shelf"><article class="lesson-panel"><h3>Favoritos · '+s.favorites.length+'</h3>'+list(s.favorites,'Marque aulas com a estrela para encontrá-las aqui.')+'</article><article class="lesson-panel"><h3>Aulas recentes</h3>'+list(s.recent,'O histórico começa ao abrir uma aula.')+'</article></div><p class="muted">Favoritos e histórico de navegação são locais e separados por conta; não fazem parte do backup ou da sincronização.</p>';
}
export function relatedTerms(module){return glossary.filter(t=>module.lessons.some(l=>l.id===t.lesson)).map(t=>'<a class="term-chip" href="'+link('glossario',t.id)+'">'+E(t.title)+'</a>').join('')}
export function renderGlossary(root,query=''){const q=normalize(query);root.innerHTML=glossary.filter(t=>normalize(t.title+' '+t.description).includes(q)).map(t=>'<article class="track" id="term-'+E(t.id)+'" tabindex="-1"><h3>'+E(t.title)+'</h3><p>'+E(t.description)+'</p><a href="'+link('aulas',t.lesson)+'" class="secondary">Aula relacionada →</a></article>').join('')||'<p>Nenhum termo encontrado.</p>'}
export function renderSearch(root,status,query,type){const rows=search(query,type);status.textContent=query?rows.length+' resultado(s) para “'+query+'”.':'Digite um assunto na busca acima. Experimente SOC, LGPD, OWASP ou autenticação.';root.innerHTML=rows.map(r=>'<article class="search-result"><small>'+E(types[r.type])+'</small><h3><a href="'+E(r.href)+'">'+E(r.title)+' →</a></h3><p>'+E(r.description)+'</p></article>').join('')||(query?'<p>Não encontramos correspondências. Tente um termo mais amplo ou altere o filtro.</p>':'')}
