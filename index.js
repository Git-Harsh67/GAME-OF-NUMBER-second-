const rollButton1 = document.getElementsByClassName("rollBtn1")[0]
const rollButton2 = document.getElementsByClassName("rollBtn2")[0]
// console.log(rollButton1, rollButton2);
const name1 = document.getElementsByClassName("player1Name")[0]
const name2 = document.getElementsByClassName("player2Name")[0]
const scoreOne = document.getElementsByClassName("score1")[0]
const scoreTwo = document.getElementsByClassName("score2")[0]
const winner = document.getElementById("winner")
// console.log(scoreOne,scoreTwo);

let usrName1 = prompt("Player 1, what is your name")
let usrName2 = prompt("Player 2, what is your name")

function toAddName() {

    if (usrName1) {
        usrName1 = usrName1[0].toUpperCase() + usrName1.slice(1);
    }
    else {
        usrName1 = "Player 1";
    }

    if (usrName2) {
        usrName2 = usrName2[0].toUpperCase() + usrName2.slice(1);
    }
    else {
        usrName2 = "Player 2";
    }
    name1.innerHTML = usrName1;
    name2.innerHTML = usrName2;

}
toAddName();

function randomNum() {
    return Math.floor(Math.random() * 6 + 1)
}
// console.log(randomNum());

let score_1 = 0 
let score_2 = 0 

rollButton1.addEventListener("click", function () {

    let sumOfNum = randomNum()
    score_1 += sumOfNum
    scoreOne.innerHTML = score_1
    toCheckWinner()
})
rollButton2.addEventListener("click", function () {

    let sumOfNum = randomNum()
    score_2 += sumOfNum
    scoreTwo.innerHTML = score_2
    toCheckWinner()
})


function toCheckWinner() {
    if (score_1 >= 20) {
        winner.innerHTML= usrName1+" is the winner"
        document.getElementById("container").style.height= "300px"
    }

    else if (score_2 >= 20) {
        winner.innerHTML= usrName2+" is the winner"
        document.getElementById("container").style.height= "300px"
    }
    
}






