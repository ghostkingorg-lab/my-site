
const startButton = document.getElementById("startButton");

let score = 0;
let gameTime = 20;
let gameInterval;
let starTimer;
let gameEnded = false;

// НАЧАЛО ПРИКЛЮЧЕНИЯ

if (startButton) {
    startButton.addEventListener("click", showGame);
}

// ИГРА 1 — ПОЙМАЙ ЗВЁЗДЫ

function showGame() {
    clearInterval(gameInterval);
    clearInterval(starTimer);

    score = 0;
    gameTime = 20;
    gameEnded = false;

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content">
                <div class="small-text">MINI GAME 01</div>
                <h1>Поймай <span>звёзды!</span></h1>

                <p class="description">
                    У тебя есть 20 секунд!
                    Лови голубые звёздочки,
                    чтобы набрать 10 очков.
                </p>

                <div class="game-info">
                    <div class="info-card">
                        <span>Очки</span>
                        <strong id="score">0</strong>
                    </div>

                    <div class="info-card">
                        <span>Время</span>
                        <strong id="timer">20</strong>
                    </div>
                </div>

                <div class="star-game-area" id="starArea">
                    <p class="game-start-text">Лови звёздочки!</p>
                </div>

                <p class="game-hint">Нажимай на звёзды ✦</p>
            </div>
        </main>
    `;

    startStarGame();
}

function startStarGame() {
    const area = document.getElementById("starArea");

    gameInterval = setInterval(() => {
        if (gameEnded) return;

        gameTime--;
        document.getElementById("timer").textContent = gameTime;

        if (gameTime <= 0) {
            endStarGame();
        }
    }, 1000);

    starTimer = setInterval(() => {
        if (gameEnded || score >= 10) return;

        const star = document.createElement("button");
        star.className = "moving-star";
        star.textContent = "✦";

        const maxX = Math.max(0, area.clientWidth - 45);
        const maxY = Math.max(0, area.clientHeight - 45);

        star.style.left = Math.random() * maxX + "px";
        star.style.top = Math.random() * maxY + "px";

        star.addEventListener("click", () => {
            if (gameEnded) return;

            score++;
            document.getElementById("score").textContent = score;
            star.remove();

            if (score >= 10) {
                endStarGame();
            }
        });

        area.appendChild(star);

        setTimeout(() => star.remove(), 1800);
    }, 700);
}

function endStarGame() {
    if (gameEnded) return;

    gameEnded = true;

    clearInterval(gameInterval);
    clearInterval(starTimer);

    if (score >= 10) {
        document.querySelector(".game-content").innerHTML = `
            <div class="small-text">LEVEL COMPLETED</div>
            <div class="final-gift">🌟</div>

            <h1>Ты справилась!</h1>

            <p class="description">
                Звёзды собраны!
                Но впереди ещё одно испытание...
            </p>

            <button id="continueGame">
                Следующая игра →
            </button>
        `;

        document.getElementById("continueGame")
            .addEventListener("click", showCrystalGame);

    } else {
        document.querySelector(".game-content").innerHTML = `
            <div class="final-gift">💙</div>

            <h1>Попробуем ещё?</h1>

            <p class="description">
                Ты набрала ${score} очков.
                Нужно набрать 10!
            </p>

            <button id="restartGame">
                Играть снова ↻
            </button>
        `;

        document.getElementById("restartGame")
            .addEventListener("click", showGame);
    }
}

// ИГРА 2 — НАЙДИ ОДИНАКОВЫЕ ПАРЫ

function showCrystalGame() {
    const symbols = ["💎", "🌙", "⭐", "🦋", "🌸", "💙"];

    let cards = [...symbols, ...symbols];

    cards.sort(() => Math.random() - 0.5);

    let firstCard = null;
    let secondCard = null;
    let locked = false;
    let matchedPairs = 0;

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content">

                <div class="small-text">MINI GAME 02</div>

                <h1>Найди <span>пары!</span></h1>

                <p class="description">
                    Перед тобой спрятаны 6 пар символов.
                    Найди все одинаковые!
                </p>

                <div class="game-info">
                    <div class="info-card">
                        <span>Найдено пар</span>
                        <strong id="pairsCount">0 / 6</strong>
                    </div>
                </div>

                <div class="crystal-grid" id="crystalGrid"></div>

                <p class="game-hint">
                    Открывай карточки и ищи совпадения ✦
                </p>

            </div>
        </main>
    `;

    const grid = document.getElementById("crystalGrid");

    cards.forEach(symbol => {
        const card = document.createElement("button");

        card.className = "crystal-card";
        card.textContent = "?";

        card.addEventListener("click", () => {
            if (
                locked ||
                card.classList.contains("matched") ||
                card === firstCard
            ) {
                return;
            }

            card.textContent = symbol;
            card.classList.add("flipped");

            if (firstCard === null) {
                firstCard = card;
                return;
            }

            secondCard = card;
            locked = true;

            if (firstCard.textContent === secondCard.textContent) {
                firstCard.classList.add("matched");
                secondCard.classList.add("matched");

                matchedPairs++;

                document.getElementById("pairsCount").textContent =
                    matchedPairs + " / 6";

                firstCard = null;
                secondCard = null;
                locked = false;

                if (matchedPairs === 6) {
                    setTimeout(showQuiz, 1000);
                }

            } else {
                setTimeout(() => {
                    firstCard.textContent = "?";
                    secondCard.textContent = "?";

                    firstCard.classList.remove("flipped");
                    secondCard.classList.remove("flipped");

                    firstCard = null;
                    secondCard = null;
                    locked = false;
                }, 900);
            }
        });

        grid.appendChild(card);
    });
}

// ИГРА 3 — ВИКТОРИНА GENSHIN IMPACT

const questions = [
    {
        question: "Как зовут маленькую спутницу Путешественника?",
        answers: ["Люмин", "Паймон", "Барбара", "Кли"],
        correct: 1,
        explanation: "Паймон сопровождает Путешественника в его приключениях."
    },
    {
        question: "Какой город называют городом свободы?",
        answers: ["Ли Юэ", "Инадзума", "Мондштадт", "Фонтейн"],
        correct: 2,
        explanation: "Мондштадт известен как город свободы."
    },
    {
        question: "Какой элемент использует Венти?",
        answers: ["Гидро", "Пиро", "Электро", "Анемо"],
        correct: 3,
        explanation: "Венти — Анемо Архонт, известный как Барбатос."
    },
    {
        question: "Как зовут Гео Архонта?",
        answers: ["Чжун Ли", "Альбедо", "Тарталья", "Сяо"],
        correct: 0,
        explanation: "Чжун Ли — смертное имя Моракса, Гео Архонта."
    },
    {
        question: "Какой регион связан с Райден Эи?",
        answers: ["Сумеру", "Инадзума", "Натлан", "Фонтейн"],
        correct: 1,
        explanation: "Райден Эи является Электро Архонтом Инадзумы."
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answerLocked = false;

function showQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    renderQuestion();
}

function renderQuestion() {
    answerLocked = false;

    const question = questions[currentQuestion];

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content quiz-content">

                <div class="small-text">GENSHIN IMPACT QUIZ</div>

                <h1>Проверь свои <span>знания!</span></h1>

                <div class="quiz-progress">
                    Вопрос ${currentQuestion + 1} из ${questions.length}
                </div>

                <div class="quiz-score">
                    ⭐ Очки: ${quizScore}
                </div>

                <div class="quiz-question">
                    ${question.question}
                </div>

                <div class="quiz-options" id="quizOptions">
                    ${question.answers.map((answer, index) => `
                        <button class="quiz-option" data-index="${index}">
                            ${answer}
                        </button>
                    `).join("")}
                </div>

                <div id="quizFeedback" class="quiz-feedback"></div>

                <button id="nextQuestion" class="next-question" hidden>
                    Следующий вопрос →
                </button>

            </div>
        </main>
    `;

    document.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(Number(button.dataset.index));
        });
    });

    document.getElementById("nextQuestion")
        .addEventListener("click", nextQuestion);
}

function checkAnswer(selected) {
    if (answerLocked) return;

    answerLocked = true;

    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll(".quiz-option");
    const feedback = document.getElementById("quizFeedback");

    if (selected === question.correct) {
        quizScore++;

        buttons[selected].classList.add("correct");

        feedback.innerHTML = `
            <strong>Правильно! ✨</strong>
            <p>${question.explanation}</p>
        `;
    } else {
        buttons[selected].classList.add("wrong");
        buttons[question.correct].classList.add("correct");

        feedback.innerHTML = `
            <strong>Не совсем! 💙</strong>
            <p>${question.explanation}</p>
        `;
    }

    document.querySelector(".quiz-score").textContent =
        `⭐ Очки: ${quizScore}`;

    const nextButton = document.getElementById("nextQuestion");

    nextButton.hidden = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Посмотреть результат →";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        renderQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    let message = "";

    if (quizScore === 5) {
        message = "Настоящий знаток Тейвата! 🌟";
    } else if (quizScore >= 3) {
        message = "Отличный результат! 💙";
    } else {
        message = "Путешествие только начинается! ✨";
    }

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content">

                <div class="small-text">QUIZ COMPLETED</div>

                <div class="final-gift">🏆</div>

                <h1>Твой <span>результат!</span></h1>

                <div class="quiz-result-score">
                    ${quizScore} / 5
                </div>

                <p class="description">${message}</p>

                <p class="description">
                    Ты прошла викторину Genshin Impact!
                    Но это ещё не последнее испытание...
                </p>

                <button id="finalContinue">
                    Перейти к музыкальной викторине ♫
                </button>

            </div>
        </main>
    `;

    document.getElementById("finalContinue")
        .addEventListener("click", showMusicQuiz);
}

// ИГРА 4 — МУЗЫКАЛЬНАЯ ВИКТОРИНА

const musicQuestions = [
    {
        question: "Да, у меня тоже может есть крылья",
        correct: "Но болит недостаточно сильно",
        options: [
            "Но болит недостаточно сильно",
            "И теперь я вижу свет вдалеке",
            "А за окном начинается новый день",
            "И я лечу навстречу мечте"
        ]
    },
    {
        question: "Я любовь эту буду теплить и вынашивать так",
        correct: "Чтоб она разрослась во мне деревом",
        options: [
            "Чтоб она разрослась во мне деревом",
            "Чтобы однажды забыть обо всём",
            "Пока не исчезнут последние звёзды",
            "И пусть она останется только мечтой"
        ]
    },
    {
        question: "А девочка лежит на асфальте\nЗа страшную свою оплошность\nХочешь знать, какую, нате",
        correct: "Её приговор – пошлость",
        options: [
            "Её приговор – пошлость",
            "И больше никто не услышит её",
            "Но город продолжает жить",
            "А ночь скрывает её следы"
        ]
    }
];

let currentMusicQuestion = 0;
let musicScore = 0;
let musicAnswerLocked = false;
let currentMusicOptions = [];

function showMusicQuiz() {
    currentMusicQuestion = 0;
    musicScore = 0;

    renderMusicQuestion();
}

function renderMusicQuestion() {
    musicAnswerLocked = false;

    const question = musicQuestions[currentMusicQuestion];

    currentMusicOptions = [...question.options];

    for (let i = currentMusicOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [currentMusicOptions[i], currentMusicOptions[j]] =
            [currentMusicOptions[j], currentMusicOptions[i]];
    }

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content quiz-content">

                <div class="small-text">MUSIC QUIZ</div>

                <h1>Продолжи <span>песню!</span></h1>

                <div class="quiz-progress">
                    Вопрос ${currentMusicQuestion + 1} из ${musicQuestions.length}
                </div>

                <div class="quiz-score">
                    🎵 Очки: ${musicScore}
                </div>

                <div class="quiz-question">
                    ${question.question}
                </div>

                <p class="game-hint">
                    Выбери правильное продолжение песни ♫
                </p>

                <div class="quiz-options" id="musicOptions">
                    ${currentMusicOptions.map((answer, index) => `
                        <button class="quiz-option" data-index="${index}">
                            ${answer}
                        </button>
                    `).join("")}
                </div>

                <div id="musicFeedback" class="quiz-feedback"></div>

                <button id="nextMusicQuestion" class="next-question" hidden>
                    Следующий вопрос →
                </button>

            </div>
        </main>
    `;

    document.querySelectorAll("#musicOptions .quiz-option")
        .forEach(button => {
            button.addEventListener("click", () => {
                checkMusicAnswer(Number(button.dataset.index));
            });
        });

    document.getElementById("nextMusicQuestion")
        .addEventListener("click", nextMusicQuestion);
}

function checkMusicAnswer(selected) {
    if (musicAnswerLocked) return;

    musicAnswerLocked = true;

    const question = musicQuestions[currentMusicQuestion];
    const buttons = document.querySelectorAll("#musicOptions .quiz-option");
    const feedback = document.getElementById("musicFeedback");

    const correctIndex = currentMusicOptions.indexOf(question.correct);

    if (currentMusicOptions[selected] === question.correct) {
        musicScore++;

        buttons[selected].classList.add("correct");

        feedback.innerHTML = `
            <strong>Правильно! 🎶</strong>
            <p>Отлично! Ты знаешь эту песню 💙</p>
        `;
    } else {
        buttons[selected].classList.add("wrong");
        buttons[correctIndex].classList.add("correct");

        feedback.innerHTML = `
            <strong>Не совсем! 💙</strong>
            <p>Правильный ответ был выделен выше.</p>
        `;
    }

    document.querySelector(".quiz-score").textContent =
        `🎵 Очки: ${musicScore}`;

    const nextButton = document.getElementById("nextMusicQuestion");

    nextButton.hidden = false;

    if (currentMusicQuestion === musicQuestions.length - 1) {
        nextButton.textContent = "Посмотреть результат →";
    }
}

function nextMusicQuestion() {
    currentMusicQuestion++;

    if (currentMusicQuestion < musicQuestions.length) {
        renderMusicQuestion();
    } else {
        showMusicResult();
    }
}

function showMusicResult() {
    let message = "";

    if (musicScore === 3) {
        message = "Ты знаешь все песни! Настоящий музыкальный эксперт! 🎵";
    } else if (musicScore === 2) {
        message = "Очень хороший результат! 💙";
    } else if (musicScore === 1) {
        message = "Неплохо! Музыкальная память ещё пригодится ✨";
    } else {
        message = "Кажется, пора устроить музыкальный вечер! 🎧";
    }

    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content game-content">

                <div class="small-text">MUSIC QUIZ COMPLETED</div>

                <div class="final-gift">🎧</div>

                <h1>Музыкальный <span>результат!</span></h1>

                <div class="quiz-result-score">
                    ${musicScore} / 3
                </div>

                <p class="description">${message}</p>

                <p class="description">
                    Ты прошла все музыкальные вопросы!
                    Осталось кое-что особенное...
                </p>

                <button id="musicFinalContinue">
                    К последнему сюрпризу ♡
                </button>

            </div>
        </main>
    `;

    document.getElementById("musicFinalContinue")
        .addEventListener("click", showFinal);
}

// ФИНАЛЬНЫЙ СЮРПРИЗ


function showFinal() {
    document.body.innerHTML = `
        <div class="background"></div>
        <div class="stars"></div>

        <main class="main-screen">
            <div class="content final-content">

                <div class="small-text">A LITTLE SURPRISE FOR GABI</div>

                <div class="final-gift">🎁</div>

                <h1>Это ещё <span>не всё...</span></h1>

                <p class="description">
                    Габи, у меня есть для тебя кое-что особенное.
                    И, наверное, самое важное, что я хочу сказать.
                </p>

                <button id="openGift">
                    Открыть сюрприз ♡
                </button>

            </div>
        </main>
    `;

    document.getElementById("openGift").addEventListener("click", () => {
        document.querySelector(".final-content").innerHTML = `
            <div class="small-text">
                JUST FOR YOU, GABI
            </div>

            <div class="final-gift">💙</div>

            <h1>Я люблю <span>тебя!</span></h1>

            <div class="description" style="
                max-width: 650px;
                margin: 20px auto;
                line-height: 1.85;
                text-align: center;
            ">
                <p>
                    Габи, я даже не знаю, с чего начать...
                    Просто хочу сказать, что ты для меня
                    намного важнее, чем можешь себе представить.
                </p>

                <p>
                    Мне очень дороги все наши прогулки.
                    Даже самые обычные дни становятся особенными,
                    когда я провожу их с тобой.
                </p>

                <p>
                    А когда я держу тебя за руку, мне кажется,
                    будто всё вокруг на мгновение замирает.
                    И в этот момент мне больше ничего не нужно.
                </p>

                <p>
                    Я люблю наши разговоры, нашу музыку,
                    наш одинаковый музыкальный вкус,
                    воспоминания о волейболе и все маленькие
                    моменты, которые мы разделили вместе.
                </p>

                <p>
                    Ты иногда бываешь ленивой, ужасно плохо
                    обманываешь, но именно в этом тоже есть
                    что-то такое, что заставляет меня улыбаться.
                </p>

                <p>
                    Я хочу, чтобы ты знала:
                    я люблю именно тебя.
                    Мне не нужен кто-то другой.
                    Ты — человек, которого я выбираю
                    и рядом с которым хочу быть.
                </p>

                <p>
                    Ради твоей улыбки я готов очень многим.
                    Я хочу поддерживать тебя, радовать,
                    проводить с тобой время и делать всё,
                    чтобы ты чувствовала себя любимой.
                </p>

                <p>
                    Спасибо тебе за то, что ты есть.
                    За каждую прогулку, каждую песню,
                    каждую улыбку и каждое воспоминание.
                </p>

                <p style="
                    color: #a6e6ff;
                    font-size: 23px;
                    font-weight: bold;
                    margin-top: 30px;
                ">
                    Я очень сильно тебя люблю, Габи. ♡
                </p>
            </div>

            <div class="bottom-text">
                FOREVER YOURS ♡
            </div>
        `;
    });
}
