
const button = document.getElementById("myButton");
const greeting = document.getElementById("greeting");

button.addEventListener("click", function () {

    greeting.style.display = "block";

    button.style.display = "none";

});

// Создание падающего снега

const snow = document.getElementById("snow");

for (let i = 0; i < 50; i++) {

    const flake = document.createElement("div");

    flake.classList.add("snowflake");
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (10 + Math.random() * 15) + "px";
    flake.style.opacity = Math.random();
    flake.style.animationDuration = (5 + Math.random() * 10) + "s";
    flake.style.animationDelay = Math.random() * 10 + "s";

    snow.appendChild(flake);

}
