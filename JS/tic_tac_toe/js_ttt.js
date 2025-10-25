let bt = document.querySelectorAll(".box");
let popUp = document.querySelector(".popUpMsg");
let msg = document.querySelector(".msg");
let rst = document.querySelector(".reset");
let newGame = document.querySelector(".newgame");

let turnO = true;
let gameConti = true;
let draw = 0;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const showWinner = (turnO) => {
    msg.innerText = `Congratulation, Winner is ${turnO? "X": "O"}`;
    popUp.classList.remove("hide");
}

const checkWinner = (turnO) => {
    for (let pattern of winPattern) {
        let posVal1 = bt[pattern[0]].innerText;
        let posVal2 = bt[pattern[1]].innerText;
        let posVal3 = bt[pattern[2]].innerText;

        if (posVal1 != "") {
            if (posVal1 == posVal2 && posVal2 == posVal3) {
                showWinner(turnO);
                return true;
            }
        }
    }
    return false;
}

bt.forEach((box) => {
    box.addEventListener("click", () => {
        if (!gameConti) return;

        if (turnO) {
            box.innerText = "O";
            box.style.color = "#fac748";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#f88dad";
            turnO = true;
        }
        box.disabled = true;
        draw++;
        if (draw == 9) {
            msg.innerText = `It's a draw`;
            popUp.classList.remove("hide");
        }

        if (checkWinner(turnO)) {
            gameConti = false;
        }
    });
});

if (draw == 9) {
    msg.innerText = `It's a draw`;
    popUp.classList.remove("hide");
}

const enableBt = () => {
    for (let b of bt) {
        b.disabled = false;
        b.innerText = "";
    }
};

const restGame = () => {
    turnO = true;
    gameConti = true;
    draw = 0;
    enableBt();
    popUp.classList.add("hide");
};

rst.addEventListener("click", restGame);
newGame.addEventListener("click", restGame);
