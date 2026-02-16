const rock =document.getElementById("rock");
const paper =document.getElementById("paper");
const scissors =document.getElementById("scissors");

const userScore = document.getElementById("user-scored")  //edited the variable name to userScore as it's used later in the code
const computerScore = document.getElementById("computer-scored") 

const result = document.getElementById("result");
const scoreboard =document.getElementById("score-board"); //changed query selector to getElementById

let user = 0;
let computer = 0;
let roundresult = 0;

let userhand;
let computerhand;

function ComputerChoice() {
  let   randomnumber = Math.floor(Math.random()* 3);

        if (randomnumber === 0) {
           computerhand="rock";
        }

        else if(randomnumber ===1){
            computerhand="paper";

     }
       else if(randomnumber ===2){
            computerhand="scissors";

       } 
    }
    
    function calculateresult() {

if(
    (userhand ==="rock"&& computerhand ==="scissors") ||
     (userhand ==="paper"&& computerhand ==="rock") ||
      (userhand ==="scissors"&& computerhand ==="paper") 
     )

{
           user++;
           userScore.innerHTML =user;  //edited innerHtml to innerHTML
           result.innerHTML =userhand +"beats" + computerhand +"you win!";  //edited innerHtml to innerHTML
           roundresult ="user win!";

}

    else if(


 (computerhand ==="rock"&& userhand ==="scissors") ||
     (computerhand ==="paper"&& userhand ==="rock") ||
      (computerhand ==="scissors"&& userhand ==="paper") 

    ){



           computer++;
           computerScore.innerHTML =computer;  //put the value of computer instead of user
           result.innerHTML =computerhand +"beats" + userhand +"you lose!"; //edited innerHtml to innerHTML
           roundresult ="computer win!"; //edited this string it had = inside the quotes

    }
         else{

    result.innerHTML ="it is a draw!" //edited innerHtml to innerHTML
    roundresult ="draw";

  }
   }

   function changcolor(){
                  if(roundresult ==="user win!"){
                scoreboard.style.backgroundColor ="green"; // style and backgroundColor spelling edited

  }


    else if(roundresult ==="computer win!"){
              
                scoreboard.style.backgroundColor ="red";  // style and backgroundColor spelling edited

  }

  else if(roundresult ==="draw"){

                    scoreboard.style.backgroundColor ="blue";  // style and backgroundColor spelling edited


         }
  }


   
             rock.addEventListener("click",()=>{
            userhand="rock";
            ComputerChoice();
            calculateresult();
            changcolor();

             })


              paper.addEventListener("click",()=>{
            userhand="paper";
            ComputerChoice();
            calculateresult();
            changcolor();

             })

              scissors.addEventListener("click",()=>{
            userhand="scissors";
            ComputerChoice();
            calculateresult();
            changcolor();

             })

             
