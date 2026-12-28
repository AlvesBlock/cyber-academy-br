import {staticPix} from './pix.mjs';
export const RATE=180;
// Horas estimadas de trabalho futuro, não carga horária do curso ou valores arrecadados.
export const milestones=[
 {version:'1.4',name:'Persistência e gestão acadêmica',hours:64,scope:'Homologação do banco opcional, gestão, auditoria, privacidade e testes pendentes'},
 {version:'1.5',name:'Comunidade e colaboração',hours:48,scope:'Ativação do fórum, moderação operacional, grupos formados e publicação revisada; portal inicial implantado'},
 {version:'2.0',name:'Formação profissional e laboratórios',hours:240,scope:'V2.0 e V2.0.1 publicadas; aprofundamento adicional, laboratórios executáveis e revisão técnica ainda pendentes'},
 {version:'2.1',name:'Certificação verificável',hours:100,scope:'Banco privado de exames, avaliação prática, credenciais e verificação'},
 {version:'2.2',name:'Carreira e acesso mobile',hours:64,scope:'Oportunidades, projetos, diretório e PWA'},
 {version:'3.0',name:'Cyber Range e operações SOC',hours:180,scope:'Isolamento, ambientes controlados, desafios multiusuário e escala'},
 {version:'4.0',name:'Aprendizagem assistida por IA',hours:120,scope:'Tutor, personalização, avaliações e auditoria de maturidade'}
];
export const supportKey='5c90d52c-78df-4392-97af-33eb4262b811';
export const contactUrl='https://chalves.netlify.app/';
export const pixRecipient='CARLOS H ALVES';
export const pixCity='RIO DE JANEIRO';
export const pixPayload=staticPix({key:supportKey,name:pixRecipient,city:pixCity});
export const pixImage='./assets/pix-apoio.svg';
export const totalHours=milestones.reduce((sum,m)=>sum+m.hours,0);
export const totalBudget=totalHours*RATE;
