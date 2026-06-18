const startBtn = document.getElementById("startBtn");
const landing = document.querySelector(".landing");
const gameScreen = document.getElementById("gameScreen");

const quizIntro = document.getElementById("quizIntro");
const quizBtn = document.getElementById("quizBtn");
const quizScreen = document.getElementById("quizScreen");

const starsContainer = document.getElementById("stars");
const gameArea = document.getElementById("gameArea");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");

const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const quizOptions = document.getElementById("quizOptions");

const confessionScreen = document.getElementById("confessionScreen");
const confessionText = document.getElementById("confessionText");

/* DATA */

let score = 0;
let timeLeft = 30;
let timer = null;
let quizStep = 1;

const answers = {
destination: "",
activity: "",
flower: "",
color: ""
};

/* BACKGROUND STARS */

for(let i = 0; i < 120; i++){

const star = document.createElement("div");

star.classList.add("star");

star.style.left = Math.random() * 100 + "%";
star.style.top = Math.random() * 100 + "%";
star.style.animationDelay = Math.random() * 5 + "s";

starsContainer.appendChild(star);

}

/* START BUTTON */

startBtn.addEventListener("click", () => {

landing.style.display = "none";
gameScreen.style.display = "block";

createStar();
startTimer();

});

/* TIMER */

function startTimer(){

clearInterval(timer);

timer = setInterval(() => {

    timeLeft--;

    timerText.textContent =
    `Waktu: ${timeLeft}`;

    if(timeLeft <= 0){

        clearInterval(timer);

        alert("Waktu habis 😭");

        location.reload();

    }

},1000);

}

/* STAR GAME */

function createStar(){

const star =
document.createElement("div");

star.classList.add("collect-star");

star.innerHTML = "⭐";

star.style.left =
Math.random() * 90 + "%";

star.style.top =
Math.random() * 80 + "%";

star.addEventListener("click", () => {

    score++;

    scoreText.textContent =
    `Skor: ${score} / 15`;

    star.remove();

    if(score >= 15){

        clearInterval(timer);

        gameScreen.style.display = "none";
        quizIntro.style.display = "flex";

        return;

    }

    createStar();

});

gameArea.appendChild(star);

}

/* QUIZ INTRO */

quizBtn.addEventListener("click", () => {

quizIntro.style.display = "none";

quizScreen.style.display = "flex";

activateButtons();

});

/* QUIZ BUTTONS */

function activateButtons(){

document
.querySelectorAll(".answerBtn")
.forEach(btn => {

    btn.onclick = () => {

        handleQuiz(btn.innerText);

    };

});

}

/* QUIZ LOGIC */

function handleQuiz(answer){

if(quizStep === 1){

    answers.destination = answer;

    quizStep = 2;

    questionTitle.textContent =
    "✨ Pertanyaan Kedua";

    questionText.textContent =
    "Aktivitas yang paling kamu suka?";

    quizOptions.innerHTML = `
        <button class="answerBtn">☕ Ngopi Sore</button>
        <button class="answerBtn">🌙 Jalan Malam</button>
        <button class="answerBtn">🎡 Main Bareng</button>
        <button class="answerBtn">🛍️ Shopping</button>
        <button class="answerBtn">🎬 Nonton Film</button>
    `;

    activateButtons();

    return;
}

if(quizStep === 2){

    answers.activity = answer;

    quizStep = 3;

    questionTitle.textContent =
    "🌷 Pertanyaan Ketiga";

    questionText.textContent =
    "Bunga yang paling kamu suka?";

    quizOptions.innerHTML = `
        <button class="answerBtn">🤍 Lily</button>
        <button class="answerBtn">🌹 Mawar</button>
        <button class="answerBtn">🌷 Tulip</button>
        <button class="answerBtn">🌻 Sunflower</button>
        <button class="answerBtn">🌸 Sakura</button>
    `;

    activateButtons();

    return;
}

if(quizStep === 3){

    answers.flower = answer;

    quizStep = 4;

    questionTitle.textContent =
    "🎨 Pertanyaan Keempat";

    questionText.textContent =
    "Warna yang paling kamu suka?";

    quizOptions.innerHTML = `
        <button class="answerBtn">🌸 Pink</button>
        <button class="answerBtn">🤍 Putih</button>
        <button class="answerBtn">💜 Lavender</button>
        <button class="answerBtn">💙 Biru Pastel</button>
        <button class="answerBtn">❤️ Merah</button>
    `;

    activateButtons();

    return;
}

if(quizStep === 4){

    answers.color = answer;

    showFinalPage();

}

}

/* FINAL PAGE */

function showFinalPage(){

questionTitle.textContent =
"✨ Selesai";

questionText.textContent =
"Aku punya sesuatu yang ingin aku tunjukkan padamu ❤️";

quizOptions.innerHTML = `
    <button id="continueBtn">
        Lanjut ❤️
    </button>
`;

document
.getElementById("continueBtn")
.addEventListener("click", () => {

    quizScreen.style.display = "none";

    confessionScreen.style.display = "flex";

    confessionText.innerHTML = `
        Haii ❤️<br><br>

        Dari semua jawabanmu tadi,
        aku jadi tahu beberapa hal tentangmu.<br><br>

        Aku membuat website ini karena ada sesuatu
        yang ingin aku sampaikan.<br><br>

        Aku mulai nyaman sama kamu.<br><br>

        Semakin lama aku mengenalmu,
        semakin aku suka berada di dekatmu.<br><br>

        Jadi aku mau jujur...<br><br>

        Aku suka kamu ❤️<br><br>

        Maukah kamu menjadi pacarku?<br><br>

        <button id="yesBtn">
            💖 Iya, Aku Mau
        </button>

        <button id="maybeBtn">
            🌷 Aku Butuh Waktu
        </button>
    `;

    const yesBtn =
    document.getElementById("yesBtn");

    const maybeBtn =
    document.getElementById("maybeBtn");

    yesBtn.addEventListener("click", () => {

        confessionText.innerHTML = `
            <h2>🎉 YAYYY ❤️</h2>

            <p>
            Kamu baru saja membuatku
            menjadi orang paling bahagia hari ini 😭❤️
            </p>
        `;

    });

    maybeBtn.addEventListener("click", () => {

        confessionText.innerHTML = `
            <h2>🌷 Tidak Apa-Apa</h2>

            <p>
            Aku hanya ingin kamu tahu
            apa yang aku rasakan
            aku menghargai setiap pilihan kamu ❤️
            </p>
        `;

    });

});

}
function typeWriter(element, text, speed = 35){

element.innerHTML = "";

let i = 0;

const typing = setInterval(() => {

    element.innerHTML += text.charAt(i);

    i++;

    if(i >= text.length){

        clearInterval(typing);

    }

}, speed);

}
