let game = document.getElementById("game");
let player = document.getElementById("player");
let screen1 = document.getElementById("screen1");
let startButton = document.getElementById("startButton");
let musicButton = document.getElementById("musicButton");
let bgMusic = document.getElementById("bgMusic");

/****************************Einführung************************************ */

let musicOn = true;
let spawnTimer;

startButton.addEventListener("click", spielStarten);

function spielStarten() {
    screen1.style.display = "none";
    game.style.display = "block";

    if (musicOn) {
        bgMusic.play();
    }

    spawnTimer = setInterval(spawnItem, 1000);
}

/*********************************Game*************************************** */

// Rudolph zuerst mittig platzieren
player.style.left =
    (game.clientWidth - player.offsetWidth) / 2 + "px";

// Rudolph folgt dem Finger
game.addEventListener("touchmove", (event) => {
    event.preventDefault();

    const gameRect = game.getBoundingClientRect();
    const fingerX = event.touches[0].clientX - gameRect.left;
    const maxX = game.clientWidth - player.offsetWidth;

    let x = fingerX - player.offsetWidth / 2;

    if (x < 0) x = 0;
    if (x > maxX) x = maxX;

    player.style.left = x + "px";
}, { passive: false });

function spawnItem() {
    const item = document.createElement("img");
    item.src = "./Bilder/karotte.svg";
    item.alt = "Karotte";
    item.classList.add("item");

    item.style.left =
        Math.random() * (game.clientWidth - 50) + "px";
    item.style.top = "-50px";

    game.appendChild(item);
    moveItem(item);
}

function moveItem(item) {
    let y = -50;

    const interval = setInterval(() => {
        y += 5;
        item.style.top = y + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        const gefangen =
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top;

        if (gefangen || y > game.clientHeight) {
            item.remove();
            clearInterval(interval);
        }
    }, 20);
}

setInterval(spawnItem, 1000);
