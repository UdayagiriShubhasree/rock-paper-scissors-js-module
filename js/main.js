const pcScoreEl=document.getElementById('pcScore');
const playerScoreEl=document.getElementById('playerScore');
const resultText=document.getElementById('resultText');
const resultSection=document.getElementById('resultSection');

let score=JSON.parse(localStorage.getItem('rpsScore'))||{pc:0,player:0};
updateScore();

document.querySelectorAll('.choice').forEach(btn=>{
btn.addEventListener('click',()=>{
const player=btn.dataset.choice;
const pc=randomChoice();
const result=winner(player,pc);

if(result==='win'){score.player++;showResult('YOU WIN');}
else if(result==='lose'){score.pc++;showResult('YOU LOST');}
else{showResult('DRAW');}

localStorage.setItem('rpsScore',JSON.stringify(score));
updateScore();
});
});

function randomChoice(){
const opts=['rock','paper','scissors'];
return opts[Math.floor(Math.random()*3)];
}

function winner(p,c){
if(p===c)return 'draw';
if((p==='rock'&&c==='scissors')||(p==='paper'&&c==='rock')||(p==='scissors'&&c==='paper'))return 'win';
return 'lose';
}

function updateScore(){
pcScoreEl.textContent=score.pc;
playerScoreEl.textContent=score.player;
}

function showResult(text){
resultText.textContent=text;
resultSection.classList.remove('hidden');
}

document.getElementById('playAgain').onclick=()=>{
resultSection.classList.add('hidden');
};

// Rules modal
const modal=document.getElementById('rulesModal');
document.getElementById('rulesBtn').onclick=()=>modal.classList.remove('hidden');
document.getElementById('closeRules').onclick=()=>modal.classList.add('hidden');
