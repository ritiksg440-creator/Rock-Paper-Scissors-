let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const genCompChoice=()=>{
  const options=["rock","paper","scissors"];
  const randomIdx=Math.floor.(Math.random()*3);
  return options[randomIdx];
};
const drawGame=()=>{
  console.log("game was draw");
  msg.innerText =("Game was draw.Play again!");
};
const showWinner=(username)=>{
  if(username){
    console.log("you win");
    msg.innerText="You fucking win";
  }
  else{
    console.log("you loose");
    msg.innerText="You fucking loose"
  }
};
const playGame=(userChoice)=>{
  console.log("user choice",userChoice);
  const compChoice=getCompChoice();
  console.log("comp choice,",getCompChoice);
  if(userChoice===compChoice){
    drawGame();
  }
  else{
    let userWin=true;
    if(userChoice==="rock"){
      userWin=userChoice==="paper"?false;true;
    }
    else if(userChoice==="paper"){
      userWin=userChoice==="scissors"?false;true;
    }
    else{
      userWin=userChoice==="rock"?false;true;
    }
    showWinner(userWin);
  }
};
choices.forEach((choice)=>{
  choices.addEventListener((click),()=>{
   const userChoice=choice.getAttribute("id");
   playGame(userChoice);
  })
});