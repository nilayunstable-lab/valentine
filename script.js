const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");

let yesSize = 18;

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  yesSize += 6;
  yesBtn.style.fontSize = yesSize + "px";
});

yesBtn.addEventListener("click", () => {
  document.querySelector(".buttons").style.display = "none";
  message.classList.remove("hidden");
  music.play();
});