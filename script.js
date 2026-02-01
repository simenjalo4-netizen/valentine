const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const teddy = document.getElementById("teddy");

let noCount = 0;

yesBtn.onclick = function () {
    teddy.src = "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif";
    message.innerHTML = "YAY!!! 💖🥰 Best decision ever!";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
};

noBtn.onclick = function () {
    noCount++;

    if (noCount === 1) {
        message.innerHTML = "😢 Are you sure, Panda?";
        teddy.src = "https://media.giphy.com/media/ROF8OQvDmxytW/giphy.gif";
    } else {
        noBtn.style.position = "absolute";
        noBtn.style.left = Math.random() * 80 + "%";
        noBtn.style.top = Math.random() * 80 + "%";
        message.innerHTML = "😈 Hey! Stop pressing no!";
    }
};
