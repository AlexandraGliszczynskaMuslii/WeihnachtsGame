let game = document.getElementById("game");
let player = document.getElementById("player");
let livesElement = document.getElementById('lives');
let counterElement = document.getElementById('counter');
let spielBeendet = document.getElementById('gameOver');

let counter = 0;
let lives = 3;
let spawnTimer;

function spielStarten() {
    document.getElementById('screen1').style.display = "none";
    game.style.display = 'block';

    spawnTimer = setInterval(spawnItem, 1000);
    updateBlock();
}

game.addEventListener("touchmove", (event) => {
    let gamePosition = game.getBoundingClientRect();
    let playerX = event.touches[0].clientX - gamePosition.left;

    const maxX = game.offsetWidth - player.offsetWidth;
    let x = playerX - player.offsetWidth / 2;

    if (x < 0) {
        x = 0;
    }

    if (x > maxX) {
        x = maxX;
    }

    player.style.left = x + "px";
});

// Eine Karotte erstellen
function spawnItem() {
    const item = document.createElement("img");

    item.src = "./Bilder/karotte.svg";
    item.classList.add("item");

    item.style.left =
        Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";

    game.appendChild(item);

    // Die Karotte nach unten bewegen
    moveItem(item);
}

// Die Karotte nach unten bewegen
function moveItem(item) {
    let y = -50;

    const interval = setInterval(() => {
        y += 5;
        item.style.top = y + "px";

        // Position von Karotte und Rudolph vergleichen
        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        // Prüfen, ob Rudolph die Karotte fängt
        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {
            item.remove();
            clearInterval(interval);
            counter++;
            updateBlock();  
        }
        else if (y > game.offsetHeight) {
            lives--;
            updateBlock();

            item.remove();
            clearInterval(interval);

            if (lives <= 0) {
                spielBeenden();
            }
        }

        // Karotte entfernen, wenn sie unten angekommen ist
        if (y > game.offsetHeight) {
            item.remove();
            clearInterval(interval);
        }
    }, 20);
}

// Alle 1000 Millisekunden eine neue Karotte erstellen
setInterval(spawnItem, 2000);

function updateBlock() {
    counterElement.innerHTML = '<img id="counterKarotte" src="./Bilder/karotte.svg" alt="Karotte">' + counter;
    livesElement.innerHTML = '';

    for (let i = 0; i < 3; i++) {
        let karottenElementLives = document.createElement('img');

        karottenElementLives.src = './Bilder/karotte.svg';
        karottenElementLives.style.width = '30px';

        if (i < lives) {
            karottenElementLives.style.opacity = '1';
        } else {
            karottenElementLives.style.opacity = '0.25';
        }

        livesElement.appendChild(karottenElementLives);
    }
}

function spielBeenden() {
    document.getElementById("game").style.display = "none";
    document.getElementById("screen2").style.display = "flex";
    document.getElementById('finalScore').innerHTML = 'Gefangene Karotten: ' + counter;
    gameRunning = false;

    clearInterval(spawnTimer);

    updateBlock();

}

function erneutSpielen() {
    lives = 3;
    counter = 0;

    updateBlock();

    document.getElementById("screen2").style.display = "none";
    game.style.display = "block";

    gameRunning = true;
    spawnTimer = setInterval(spawnItem, 1000);
}
