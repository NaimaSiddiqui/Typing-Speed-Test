let startTime = null;
let timer = 0;

const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const speedDisplay = document.getElementById("speed");
const sentence = document.getElementById("sentence").innerText;

input.addEventListener("input", () => {
  if (!startTime) {
    startTime = new Date();
    setInterval(updateTime, 1000);
  }

  let typedText = input.value;
  let words = typedText.trim().split(" ").length;
  let minutes = timer / 60;
  let speed = Math.round(words / minutes);

  if (minutes > 0) {
    speedDisplay.innerText = speed;
  }
});

function updateTime() {
  timer++;
  timeDisplay.innerText = timer;
}
