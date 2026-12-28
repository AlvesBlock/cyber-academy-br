import {achievementShare,linkedInUrl,lessonUrl,ORIGIN} from './engagement.mjs';
export async function shareContent({title,text,url},status){
 if(navigator.share){try{await navigator.share({title,text,url});status.textContent='Compartilhamento concluído.';return}catch(error){if(error.name==='AbortError'){status.textContent='Compartilhamento cancelado.';return}}}
 try{await navigator.clipboard.writeText(text+'\n'+url);status.textContent='Texto e link copiados. Cole onde quiser.'}catch{status.textContent='Copie o endereço pelo campo de link ou use o botão do LinkedIn.';}
}
export function shareLesson(root,lesson){
 const status=root.querySelector('[data-share-status]');
 root.querySelector('[data-share-lesson]').onclick=()=>shareContent({title:lesson.title,text:'Estou estudando '+lesson.title+' na Cyber Academy Brasil.',url:lessonUrl(lesson.id)},status);
 root.querySelector('[data-linkedin-lesson]').href=linkedInUrl(lessonUrl(lesson.id));
 root.querySelector('[data-lesson-link]').value=lessonUrl(lesson.id);
}
export function bindAchievementShares(root,getProgress){
 for(const btn of root.querySelectorAll('[data-share-award]'))btn.onclick=()=>{const data=achievementShare(getProgress(),btn.dataset.shareAward);if(data)shareContent(data,root.querySelector('[data-award-status]'));};
 for(const btn of root.querySelectorAll('[data-card-award]'))btn.onclick=()=>{const data=achievementShare(getProgress(),btn.dataset.cardAward);if(!data)return;const status=root.querySelector('[data-award-status]');try{const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;const ctx=canvas.getContext('2d');ctx.fillStyle='#091410';ctx.fillRect(0,0,1200,630);ctx.strokeStyle='#5fdda5';ctx.lineWidth=5;ctx.strokeRect(35,35,1130,560);ctx.fillStyle='#5fdda5';ctx.font='bold 34px sans-serif';ctx.fillText('CYBER ACADEMY BRASIL',80,125);ctx.fillStyle='#f0fff7';ctx.font='bold 68px sans-serif';ctx.fillText(btn.dataset.cardAward,80,250,1040);ctx.font='32px sans-serif';ctx.fillText(data.description,80,330,1040);ctx.fillStyle='#a9c6b9';ctx.font='27px sans-serif';ctx.fillText('Marco de aprendizagem autodeclarado · não é certificado',80,440,1040);ctx.fillText(ORIGIN,80,500,1040);canvas.toBlob(blob=>{if(!blob){status.textContent='Não foi possível gerar o cartão.';return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='cyber-academy-conquista.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Cartão gerado. Compartilhe somente se desejar.';},'image/png');}catch{status.textContent='Não foi possível gerar o cartão neste navegador.'}};
}
