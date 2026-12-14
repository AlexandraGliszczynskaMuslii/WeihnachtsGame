let game = document.getElementById("game");
let player = document.getElementById("player");
let livesElement = document.getElementById('lives');
let counterElement = document.getElementById('counter');
let spielBeendet = document.getElementById('gameOver');
let bgMusic = document.getElementById("bgMusic");
let musicButton = document.getElementById("musicButton");

let clickSoundGefangen = document.getElementById('clickAudioGefangen');
let clickSoundVerpasst = document.getElementById('clickAudioVerpasst');

let musikAn = false;
let counter = 0;
let lives;
let spawnTimer;
let spielLaeuft = false;
let grosseKarottenTimer;

function spielStarten() {
    lives = 3;
    counter = 0;
    spielLaeuft = true;

    document.getElementById("screen1").style.display = "none";
    game.style.display = "block";

    updateBlock();
    spawnTimer = setInterval(spawnItem, 1000);

    grosseKarottenTimer = setInterval(grosseKarotteErstellen, 5000);;
}

bgMusic.volume = 0.3;

function musikUmschalten() {
    if (musikAn == false) {
        bgMusic.play();
        musicButton.textContent = "🔈";
        musikAn = true;
    } else {
        bgMusic.pause();
        musicButton.textContent = "🔇";
        musikAn = false;
    }
}
function grosseKarotteErstellen() {
    if (counter >= 50 && spielLaeuft == true) {
        let karotte = document.createElement("img");

        karotte.src = "./Bilder/karotte.svg";
        karotte.alt = "Große Karotte";
        karotte.classList.add("grosseKarotte");

        karotte.style.left =
            Math.random() * (game.offsetWidth - 180) + "px";

        karotte.style.top =
            Math.random() * (game.offsetHeight - 200) + 80 + "px";

        game.appendChild(karotte);

        setTimeout(function () {
            karotte.remove();
        }, 5000);
    }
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

    let specialKarotte = Math.random() < 0.05;

    if (specialKarotte == true) {
        item.src = "./Bilder/goldeneKarotte.svg";
    }

    item.style.left =
        Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";

    game.appendChild(item);

    // Die Karotte nach unten bewegen
    moveItem(item, specialKarotte);
}

// Die Karotte nach unten bewegen
function moveItem(item, specialKarotte) {
    let y = -50;

    let speed = 5;

    const interval = setInterval(() => {
        if (counter >= 110) {
            speed = 18;
        } else if (counter >= 90) {
            speed = 16;
        } else if (counter >= 70) {
            speed = 14;
        } else if (counter >= 50) {
            speed = 12;
        } else if (counter >= 30) {
            speed = 10;
        } else {
            speed = 8;
        }

        y += speed;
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

            if (specialKarotte == true) {
                counter = counter + 10;

                let bonus = document.createElement("div");
                bonus.textContent = "+10";
                bonus.classList.add("bonusText");
                bonus.style.left = item.style.left;
                bonus.style.top = item.style.top;
                game.appendChild(bonus);

                setTimeout(function () {
                    bonus.remove();
                }, 800);
            } else {
                counter++;
            }
            updateBlock();

            if (spielLaeuft == true) {
                clickSoundGefangen.currentTime = 0;
                clickSoundGefangen.play();
            }

        }
        else if (y > game.offsetHeight) {

            if (spielLaeuft == true) {
                clickSoundVerpasst.currentTime = 0;
                clickSoundVerpasst.play();
            }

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

    spielLaeuft = false;
    clearInterval(spawnTimer);

    updateBlock();

    clearInterval(grosseKarottenTimer);

}

function erneutSpielen() {
    lives = 3;
    counter = 0;

    updateBlock();

    document.getElementById("screen2").style.display = "none";
    game.style.display = "block";

    spielLaeuft  = true;
}
