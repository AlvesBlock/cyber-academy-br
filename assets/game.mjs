export const START_BUDGET=8;
export const PASS_POINTS=75;
export function startGame(){return {round:0,budget:START_BUDGET,points:0,history:[]}}
export function decide(game,state,index){
 if(state.round>=game.rounds.length)throw Error('Missão finalizada');
 const choice=game.rounds[state.round].choices[index];
 if(!choice||choice.cost>state.budget)throw Error('Decisão indisponível');
 return {round:state.round+1,budget:state.budget-choice.cost,points:state.points+choice.points,history:[...state.history,{...choice}]}
}
export function result(game,state){return {finished:state.round===game.rounds.length,passed:state.round===game.rounds.length&&state.points>=PASS_POINTS&&state.budget>=0}}
