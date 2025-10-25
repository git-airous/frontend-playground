let bt = document.querySelectorAll(".box");
let count1 = document.querySelector(".count1");
let count2 = document.querySelector(".count2");
let txt = document.querySelector(".msg_txt");
let msg = document.querySelector(".msg");

let yourPt = 0;
let compPt = 0;

const user_win = () => {
    txt.innerText = "You Win!";
    msg.style.backgroundColor = "green";
    yourPt++;
};

const comp_win = () => {
    txt.innerText = "Comp Wins!";
    msg.style.backgroundColor = "red";
    compPt++;
};

bt.forEach((box, idx) => {
    box.addEventListener('click', () => {
        let compChoice = (Math.floor(Math.random() * 10)) % 3;
        console.log("comp choice: ", compChoice);

        if (compChoice == idx) {
            txt.innerText = "Draw!";
            msg.style.backgroundColor = "grey";
        }
        else if (compChoice == 0) {
            if (idx == 1) {
                user_win();
            }
            else {
                comp_win();
            }
        }
        else if (compChoice == 1) {
            if (idx == 2) {
                user_win();
            }
            else {
                comp_win();
            }
        }
        else {
            if (idx == 0) {
                user_win();
            }
            else {
                comp_win();
            }
        }
        count1.innerHTML = `${yourPt}<br>You`;
        count2.innerHTML = `${compPt}<br>Comp`;
    });
});