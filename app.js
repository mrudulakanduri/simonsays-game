let gameseq = [];
let userseq = [];

let btns = ["red","blue","yellow","green"];
let started = false;
let level = 0;
let h3=document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started==false){
        started=true;

        levelup();
    }

});
function levelup(){
    userseq = [];
    level++;
    h3.innerText=`level ${level}`;
    let randidx = Math.floor(Math.random()*4);
    let color = btns[randidx];
    let randbtn = document.querySelector(`.${color}`);
    gameseq.push(color);    
     
    gameflash(randbtn);
}
function gameflash(randbtn){
    randbtn.classList.add("flash");
    setTimeout(function(){
        randbtn.classList.remove("flash");},300
    );
}
function userflash(randbtn){
    randbtn.classList.add("userflash");
    setTimeout(function(){
        randbtn.classList.remove("userflash");},300
    );
}
function clickbutton(){
    let btn = this;
    let usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    userflash(btn);
    checkbtn(userseq.length-1);
   

}
let allBtns=document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click",clickbutton);
}
 function checkbtn(idx){
    if(userseq[idx]===gameseq[idx])
    {
         if(userseq.length===gameseq.length){
            setTimeout(levelup,300);
         }    
    } else{
        h3.innerText=`Gameover!!your score is ${level} ..plse select any key to start the game`;
        let body=document.querySelector("body");
        body.classList.add("bodyred");
        setTimeout(function(){
            body.classList.remove("bodyred")
        },1000);

        resetgame();
    }
}
function resetgame(){
    gameseq = [];
    userseq = [];
    level = 0;
    started = false;
}