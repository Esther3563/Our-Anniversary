
const startButton = document.querySelector("#start-button");
const gameArea = document.querySelector("#game-area");
const scoreText = document.querySelector("#score");
const timerText = document.querySelector("#timer");
const message = document.querySelector("#message");

let score = 0;
let time = 30;
let gameRunning = false;

let countdown;
let heartSpawner;


// START THE GAME

startButton.addEventListener("click", function() {

    if (gameRunning) return;

    score = 0;
    time = 30;
    gameRunning = true;

    scoreText.textContent = "Score: " + score;
    timerText.textContent = "Time: " + time;
    message.textContent = "";
    gameArea.innerHTML = "";

    startButton.textContent = "Playing...";
    startButton.disabled = true;

    heartSpawner = setInterval(createHeart, 700);

    countdown = setInterval(function() {

        time--;

        timerText.textContent = "Time: " + time;

        if (time <= 0) {
            endGame();
        }

    }, 1000);

});


// CREATE HEARTS

function createHeart() {

    if (!gameRunning) return;

    const heart = document.createElement("button");

    heart.textContent = "♥";
    heart.classList.add("heart");

    const maxX = gameArea.clientWidth - 40;
    const maxY = gameArea.clientHeight - 40;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    heart.style.left = randomX + "px";
    heart.style.top = randomY + "px";

    gameArea.appendChild(heart);

    heart.addEventListener("click", function() {

        if (!gameRunning) return;

        score++;

        scoreText.textContent = "Score: " + score;

        heart.remove();

    });

}


// END THE GAME

function endGame() {

    gameRunning = false;

    clearInterval(countdown);
    clearInterval(heartSpawner);

    gameArea.innerHTML = "";

    startButton.disabled = false;
    startButton.textContent = "Play again";

    message.innerHTML = `

        <div class="final-message">

            <h2>Grattis, du klarade spelet! ♡</h2>

            <h3>Ett år med dig</h3>

            <p>
            Tack för ett helt fantastiskt år tillsammans.
            Tack för alla skratt, alla fina stunder,
            alla minnen och för att du alltid lyckas
            göra mina dagar lite bättre.
            </p>

            <p>
            Det här året har betytt så otroligt mycket
            för mig. Jag är så tacksam för att jag får
            dela min vardag med dig, lära känna dig mer
            och skapa ännu fler minnen tillsammans.
            </p>

            <p>
            Jag vet att allt inte alltid är perfekt,
            men jag skulle ändå välja dig om och om igen.
            Jag ser fram emot allt vi har framför oss
            och alla små och stora äventyr som väntar.
            </p>

            <h3>Tack för vårt första år.
            Jag älskar dig. ♡</h3>

            <p>Första året av många fler.</p>

            <p>Du fick ${score} poäng! ♡</p>

        </div>

    `;

}
