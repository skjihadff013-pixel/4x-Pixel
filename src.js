const games=[
["Neon Tap","Tap the target as many times as you can in 15 seconds.","speed","🎯","tap"],
["Memory Matrix","Remember the highlighted tiles, then repeat the pattern.","brain","🧠","memory"],
["Quick Math","Solve as many quick sums as possible in 30 seconds.","brain","➗","math"],
["Color Reflex","Tap the color named on screen before time runs out.","speed","🌈","color"],
["Number Rush","Tap numbers from 1 to 15 in order.","arcade","🔢","numbers"],
["Lucky Flip","Flip cards and find matching pairs.","brain","🃏","pairs"],
["Reaction Test","Wait for green, then tap as fast as you can.","speed","⚡","reaction"],
["Target Hunter","Hit the moving target before the timer ends.","arcade","💥","target"],
["Odd One Out","Find the different symbol in the grid.","brain","👀","odd"],
["Word Scramble","Unscramble the mixed-up word.","brain","🔤","word"],
["Bubble Pop","Pop bubbles to build your score.","arcade","🫧","bubble"],
["Shape Match","Choose the shape that matches the prompt.","brain","🔷","shape"],
["Coin Catch","Catch falling coins with your basket.","arcade","🪙","catch"],
["Mini Sudoku","Complete a tiny number puzzle.","brain","▦","sudoku"],
["Direction Dash","Swipe in the direction shown.","speed","↗️","direction"],
["Safe Code","Crack the 3-digit secret code with clues.","brain","🔐","code"],
["Pixel Pong","Keep the ball bouncing with your paddle.","arcade","🏓","pong"],
["Quick Count","Count the symbols before time runs out.","brain","🧮","count"],
["Tap Sequence","Repeat an increasingly long button sequence.","brain","🎼","sequence"],
["Star Catcher","Tap stars as they appear on the board.","arcade","⭐","stars"]
];
let coins=Number(localStorage.getItem("4x-coins")||0),current=null,timer=null,score=0,seconds=0;
const $=s=>document.querySelector(s); $("#coins").textContent=coins;
function earn(n){coins+=n;localStorage.setItem("4x-coins",coins);$("#coins").textContent=coins}
function render(filter="all"){ $("#games").innerHTML=games.filter(g=>filter==="all"||g[2]===filter).map((g,i)=>`<button class="gameCard" data-id="${games.indexOf(g)}"><span class="gameIcon">${g[3]}</span><span class="gameInfo"><b>${g[0]}</b><small>${g[1]}</small><i>${g[2].toUpperCase()}</i></span><span class="arrow">↗</span></button>`).join("");document.querySelectorAll(".gameCard").forEach(b=>b.onclick=()=>openGame(+b.dataset.id))}
render();document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)});
$("#featured").onclick=()=>openGame(0);$("#close").onclick=()=>{clearInterval(timer);$("#modal").classList.add("hidden")};
function openGame(id){current=games[id];score=0;clearInterval(timer);$("#modal").classList.remove("hidden");$("#gameTitle").textContent=current[0];$("#gameType").textContent=current[2]+" GAME";$("#best").textContent=localStorage.getItem("best-"+id)||0;$("#gameStatus").textContent=current[1];start(current[4])}
function finish(msg="Round complete!"){clearInterval(timer);$("#gameStatus").textContent=msg;let old=+(localStorage.getItem("best-"+games.indexOf(current))||0);if(score>old){localStorage.setItem("best-"+games.indexOf(current),score);$("#best").textContent=score}if(score>0)earn(Math.max(1,Math.floor(score/3)))}
function area(html){$("#gameArea").innerHTML=html}
function button(label,fn,cls="playBtn"){let b=document.createElement("button");b.className=cls;b.textContent=label;b.onclick=fn;return b}
function start(type){
 const box=()=>$("#gameArea");
 if(type==="tap"||type==="bubble"||type==="stars"){let left=15;area(`<div class="bigScore" id="score">0</div><p>Tap the target! <span id="time">${left}s</span></p><div id="tapzone" class="tapzone">✦</div>`);$("#tapzone").onclick=()=>{score++;$("#score").textContent=score;$("#tapzone").style.transform=`scale(${.88+Math.random()*.25})`;$("#tapzone").style.left=Math.random()*55+"%";$("#tapzone").style.top=Math.random()*45+"%"};timer=setInterval(()=>{left--;$("#time").textContent=left+"s";if(left<=0)finish(`You scored ${score}!`)},1000)}
 else if(type==="math"||type==="count"){let left=30;let next=()=>{let a=1+Math.floor(Math.random()*20),b=1+Math.floor(Math.random()*20),ans=a+b;area(`<div class="bigScore">${a} + ${b}</div><p>Choose the correct answer · <span id="time">${left}s</span></p><div class="choices"></div>`);[ans,ans+2,Math.max(0,ans-3),ans+5].sort(()=>Math.random()-.5).forEach(v=>box().querySelector(".choices").append(button(v,()=>{if(v===ans)score++;$("#gameStatus").textContent="Score: "+score;next()},"choice")))};next();timer=setInterval(()=>{left--;if($("#time"))$("#time").textContent=left+"s";if(left<=0)finish(`Correct answers: ${score}`)},1000)}
 else if(type==="reaction"){area(`<p>Tap when the panel turns green.</p><button id="react" class="reaction">WAIT…</button>`);let ready=false;let startAt=0;let delay=1200+Math.random()*2500;timer=setTimeout(()=>{ready=true;startAt=Date.now();$("#react").classList.add("go");$("#react").textContent="TAP NOW!"},delay);$("#react").onclick=()=>{if(!ready){finish("Too early! Try again.");return}score=Math.max(1,Math.round(1000/(Date.now()-startAt)));finish(`Reaction score: ${score}`)}}
 else if(type==="numbers"){let nums=[...Array(15)].map((_,i)=>i+1).sort(()=>Math.random()-.5),next=1;area(`<p>Tap numbers in order: <b id="next">1</b></p><div class="numberGrid">${nums.map(n=>`<button class="choice num">${n}</button>`).join("")}</div>`);box().querySelectorAll(".num").forEach(b=>b.onclick=()=>{if(+b.textContent===next){b.disabled=true;next++;score++;$("#next").textContent=next;if(next===16)finish("Perfect sequence!")}else $("#gameStatus").textContent="Find "+next})}
 else if(type==="pairs"||type==="memory"||type==="sequence"){let vals=["◆","●","▲","★","♥","☀"],arr=[...vals,...vals].sort(()=>Math.random()-.5),opened=[],matched=0;area(`<p>Find all matching pairs.</p><div class="pairGrid">${arr.map((v,i)=>`<button class="choice pair" data-v="${v}">?</button>`).join("")}</div>`);box().querySelectorAll(".pair").forEach(b=>b.onclick=()=>{if(b.disabled||opened.length===2)return;b.textContent=b.dataset.v;opened.push(b);if(opened.length===2){if(opened[0].dataset.v===opened[1].dataset.v){opened.forEach(x=>x.disabled=true);matched++;score+=2;opened=[];if(matched===6)finish("All pairs found!")}else setTimeout(()=>{opened.forEach(x=>x.textContent="?");opened=[]},650)}})}
 else if(type==="color"||type==="shape"||type==="odd"){let colors=["RED","BLUE","GREEN","YELLOW"],target=colors[Math.floor(Math.random()*4)];area(`<p>Tap the word: <b>${target}</b></p><div class="choices"></div>`);colors.sort(()=>Math.random()-.5).forEach(c=>box().querySelector(".choices").append(button(c,()=>{if(c===target)score++;target=colors[Math.floor(Math.random()*4)];$("#gameStatus").textContent="Score: "+score;start(type)},"choice")))}
 else if(type==="word"){let words=["PIXEL","ARENA","GAMER","NEXUS","LEVEL"],w=words[Math.floor(Math.random()*words.length)],mix=w.split("").sort(()=>Math.random()-.5).join("");area(`<div class="bigScore">${mix}</div><p>Unscramble the word</p><input id="answer" class="answer" placeholder="Your answer" maxlength="8"><button id="check" class="playBtn">CHECK</button>`);$("#check").onclick=()=>{if($("#answer").value.toUpperCase()===w){score+=5;finish("Correct! +5 points")}else $("#gameStatus").textContent="Not quite. Try again!"}}
 else if(type==="code"||type==="sudoku"){let secret=String(100+Math.floor(Math.random()*900));area(`<div class="bigScore">? ? ?</div><p>Guess the 3-digit code</p><input id="answer" class="answer" inputmode="numeric" maxlength="3" placeholder="000"><button id="check" class="playBtn">UNLOCK</button>`);$("#check").onclick=()=>{let v=$("#answer").value;if(v===secret){score=10;finish("Unlocked! +10 points")}else $("#gameStatus").textContent=[...v].map((x,i)=>x===secret[i]?"✓":"•").join("  ")+" · Correct positions"}}
 else if(type==="target"||type==="catch"||type==="direction"||type==="pong"){let left=15;area(`<div class="bigScore" id="score">0</div><p>Tap the glowing target before time runs out.</p><div class="tapzone" id="tapzone">✦</div><span id="time">${left}s</span>`);$("#tapzone").onclick=()=>{score++;$("#score").textContent=score;$("#tapzone").style.left=Math.random()*55+"%";$("#tapzone").style.top=Math.random()*45+"%"};timer=setInterval(()=>{left--;$("#time").textContent=left+"s";if(left<=0)finish("Targets hit: "+score)},1000)}
}
}
