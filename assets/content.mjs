export {modules, tracks, lessons, games} from './curriculum.mjs';
export const alerts=[
 {id:'a1',title:'Autenticação atípica',level:'ALTO',evidence:'AMBIENTE FICTÍCIO\n08:50 | 19 falhas de autenticação | conta aluno-17\n08:55 | autenticação bem-sucedida | dispositivo desconhecido\n08:56 | alteração de perfil | conta aluno-17',question:'Os eventos juntos exigem investigação?',answer:'Investigar',why:'A combinação de falhas, acesso novo e alteração de perfil justifica triagem.'},
 {id:'a2',title:'Atualização programada',level:'INFORMATIVO',evidence:'AMBIENTE FICTÍCIO\n11:00 | instalação de pacote\n11:01 | reinício de serviço\nJANELA AUTORIZADA: 11:00–11:30\nCHAMADO: MAN-2026-031',question:'Com aprovação de mudança confirmada, qual classificação inicial?',answer:'Esperado',why:'A atividade coincide com a mudança autorizada; registre a evidência.'},
 {id:'a3',title:'Alteração de arquivo',level:'MÉDIO',evidence:'AMBIENTE FICTÍCIO\n14:03 | configuração modificada\n14:03 | usuário serviço-web\nRegistro de manutenção: não localizado',question:'Há contexto suficiente para encerrar?',answer:'Investigar',why:'Sem evidência de autorização, vale investigar a alteração.'}
];
