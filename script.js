// 🔧 PERSONALIZÁ ACÁ
const PERSON_NAME = "Luca"; // <-- cambiá el nombre

const noPhrases = [
  "¿Segura? 😶",
  "Pensalo de nuevo… 🥺",
  "Dale, no seas mala 😭",
  "Te juro que va a estar lindo 😌",
  "El NO no es una opción 😈",
  "Última chance… o no 😏",
  "Bueno, ya fue: decí que sí 💖"
];

const nameEl = document.getElementById("name");
const questionEl = document.getElementById("question");
const subtitleEl = document.getElementById("subtitle");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const hint = document.getElementById("hint");

nameEl.textContent = PERSON_NAME;

let noCount = 0;
let yesScale = 1;

function randomPositionWithin(container, element) {
  const rect = container.getBoundingClientRect();
  const elRect = element.getBoundingClientRect();

  const padding = 10;
  const maxX = rect.width - elRect.width - padding;
  const maxY = rect.height - elRect.height - padding;

  const x = Math.max(padding, Math.random() * maxX);
  const y = Math.max(padding, Math.random() * maxY);

  element.style.left = `${x}px`;
  element.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", () => {
  const container = document.querySelector(".buttons");
  randomPositionWithin(container, noBtn);
});

noBtn.addEventListener("click", () => {
  noCount++;
  const phrase = noPhrases[Math.min(noCount - 1, noPhrases.length - 1)];
  subtitleEl.textContent = phrase;

  yesScale = Math.min(yesScale + 0.12, 1.9);
  yesBtn.style.transform = `scale(${yesScale})`;

  hint.textContent = `Intento #${noCount}: seguimos esperando el Sí 😌`;
});

yesBtn.addEventListener("click", () => {
  result.classList.remove("hidden");
  subtitleEl.textContent = "Excelente decisión 😍";
  yesBtn.disabled = true;
  noBtn.disabled = true;
  questionEl.textContent = `Listo, ${PERSON_NAME}: ya sos mi San Valentín 💘`;
  hint.textContent = "Mandame un mensaje así lo cerramos con un beso.";
});
