let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");

const playGame=(userChoice)=>{
  console.log("user choice",userChoice);
}
choices.forEach((choice)=>{
  choices.addEventListener((click),()=>{
   const userChoice=choice.getAttribute("id"); 
  })
})