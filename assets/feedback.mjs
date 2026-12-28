const official=location.hostname==='cyber-academy-br.netlify.app';
document.getElementById('feedbackForm').hidden=!official;
document.getElementById('feedbackFallback').hidden=official;
