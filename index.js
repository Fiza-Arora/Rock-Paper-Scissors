let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

let genCompChoice = ()=>{
    let options = ["rock","paper","scissors"]
let randIdx = Math.floor(Math.random() * options.length);
return options[randIdx];
};

const drawGame = ()=>{
msg.innerText = "It's a draw. Play again";
msg.style.backgroundColor = "#1d3557";
}

let showWinner = (userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
       userScorePara.innerText = userScore;
        msg.innerText = `You win! your ${userChoice} beats ${compChoice}.`;
        msg.style.backgroundColor = "green";
    } else{
       compScore++;
       compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}.`;
        msg.style.backgroundColor = "red";
    }
}

let playGame = (userChoice)=>{

// comp choice
 let compChoice = genCompChoice();

 if(userChoice === compChoice){
    drawGame();
 } else{
    let userWin = true;
    if(userChoice === "rock"){
        // comp choice paper,scissors
        userWin = compChoice === "paper"? false : true;
    }  else if(userChoice === "paper"){
        // comp choice rock,scissors
        userWin = compChoice === "scissors"? false : true;

    } else{
        // comp choice  rock,paper
       userWin = compChoice === "rock"? false : true;
    };

     showWinner(userWin,userChoice,compChoice);
 };

};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice = choice.getAttribute("id");
        // console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
});