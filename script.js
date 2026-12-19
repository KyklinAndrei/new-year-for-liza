const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const gifts = [
  { icon: "♥", eyebrow: "маленькое признание", title: "Ты — моё любимое чудо", body: "Лизочка, мне нравится твой характер, твоя улыбка и смех, твоя забота и то, какая ты настоящая. Даже твои милые вредности — да, я включил их в список, смирись 😁. Я очень ценю тебя. И хочу, чтобы ты никогда не сомневалась: ты для меня особенная." },
  { icon: "✦", eyebrow: "три обещания", title: "Я постараюсь, честно", body: "<p>♥ Обязательно крепко обниму тебя при встрече.</p><p>♥ Буду стараться чаще радовать тебя.</p><p>♥ Буду напоминать, какая ты особенная.</p><p>И да, пункт про обнимашки я считаю самым важным. Тут без обсуждений.</p>" },
  { icon: "❄", eyebrow: "открой, когда скучаешь по мне", title: "Маленькое напоминание", body: "Если вдруг соскучишься, представь, что я сейчас рядом, улыбаюсь тебе и говорю: «Эй, зайка, всё хорошо. Я здесь, я думаю о тебе и очень хочу поскорее увидеться». Расстояние — это километры на карте, а не то, насколько человек дорог." },
  { icon: "🎁", eyebrow: "самый главный сюрприз", title: "Моей любимой Лизочке", body: "<p>Лизочка, я хочу, чтобы ты знала, как сильно я тебя люблю и ценю. Мне дорого всё, что связано с тобой: твой характер, твой смех, твоя забота и даже те моменты, когда ты немного вредничаешь. 😁</p><p>Мы уже виделись, и я очень хочу снова оказаться рядом с тобой. Хочу обнять тебя крепко-крепко и не думать о расстоянии хотя бы в этот момент.</p><p>Я рад, что мы выбрали быть вместе. Не обещаю, что каждый день будет идеальным, но обещаю стараться, беречь наши чувства и делать всё, чтобы у нас было больше счастливых моментов.</p><p>Пусть 2027 год принесёт нам больше улыбок, тёплых разговоров и, самое главное, настоящих встреч. Я очень жду того дня, когда смогу сказать всё это не через экран.</p><p>С Новым годом, моё солнышко. Ты очень-очень дорога мне. ❤️</p><p><em>Тот, кто очень ждёт встречи с тобой.</em></p>" }
];

const modal = $("#giftModal");
const modalTitle = $("#modalTitle");
const modalText = $("#modalText");
const openedGifts = new Set();
const giftModalCard = $(".modal-card");
let lastFocused = null;

function showModal() {
  lastFocused = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".modal-close").focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}
function launchHearts() {
  for (let i = 0; i < 22; i += 1) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > 0.35 ? "♥" : "✦";
    heart.className = "burst-heart";
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = `${45 + Math.random() * 20}%`;
    heart.style.setProperty("--dx", `${Math.random() * 240 - 120}px`);
    heart.style.setProperty("--dy", `${-80 - Math.random() * 180}px`);
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1500);
  }
}
function openGift(index) {
  if (index === 3 && ![0, 1, 2].every((item) => openedGifts.has(item))) {
    $("#modalIcon").textContent = "🔒";
    $("#modalEyebrow").textContent = "маленькая интрига";
    modalTitle.textContent = "Секрет пока подождёт ✨";
    modalText.innerHTML = "<p>Сначала открой три предыдущих подарка, котёнок. Самый главный сюрприз я приберёг напоследок. 😉</p>";
    $("#modalNext").textContent = "Поняла ♥";
    $("#modalNext").onclick = closeModal;
    showModal();
    return;
  }
  const gift = gifts[index];
  openedGifts.add(index);
  $("#modalIcon").textContent = gift.icon;
  $("#modalEyebrow").textContent = gift.eyebrow;
  modalTitle.textContent = gift.title;
  modalText.innerHTML = gift.body;
  $("#modalNext").textContent = index === 3 ? "Обнять тебя мысленно ♥" : "Мне нравится ♥";
  $("#modalNext").onclick = closeModal;

  const card = $(`[data-gift="${index}"]`);
  if (card) {
    card.classList.add("is-opened");
    $("small", card).textContent = "Уже открыто ♥";
  }
  if (index === 3) {
    $("#finalGiftBtn").textContent = "Письмо уже открыто ♥";
    $("#giftHint").textContent = "Самое главное письмо теперь твоё. ❤️";
    launchHearts();
  }
  showModal();
}

$$('[data-gift]').forEach((button) => {
  button.addEventListener("click", () => openGift(Number(button.dataset.gift)));
});
$$('[data-close]').forEach((button) => button.addEventListener("click", closeModal));
$("#finalGiftBtn").addEventListener("click", () => openGift(3));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  if (event.key === "Tab" && modal.classList.contains("open")) {
    const focusable = $$('button:not([disabled])', giftModalCard);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

// Оригинальная мелодия с колокольчиками синтезируется прямо в браузере.
// Не нужны внешние аудиофайлы или музыкальные сервисы.
const soundToggle = $("#soundToggle");
let musicOn = false;
let musicContext = null;
let musicTimer = null;
let noteIndex = 0;
const melody = [659.25, 783.99, 987.77, 783.99, 659.25, 523.25, 587.33, 659.25, 783.99, 880, 987.77, 880, 783.99, 659.25, 587.33, 523.25];
function playBell(frequency, startAt) {
  if (!musicContext) return;
  const master = musicContext.createGain();
  master.gain.setValueAtTime(0.0001, startAt);
  master.gain.exponentialRampToValueAtTime(0.12, startAt + 0.018);
  master.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.72);
  master.connect(musicContext.destination);
  [1, 2.01, 3.92].forEach((partial, index) => {
    const oscillator = musicContext.createOscillator();
    const partialGain = musicContext.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency * partial;
    partialGain.gain.value = index === 0 ? 1 : (index === 1 ? 0.22 : 0.08);
    oscillator.connect(partialGain);
    partialGain.connect(master);
    oscillator.start(startAt);
    oscillator.stop(startAt + 0.76);
  });
}
async function startMusic() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error("Web Audio is not supported");
    if (!musicContext) musicContext = new AudioContextClass();
    await musicContext.resume();
    if (musicTimer) window.clearInterval(musicTimer);
    noteIndex = 0;
    playBell(melody[noteIndex++], musicContext.currentTime + 0.03);
    musicTimer = window.setInterval(() => {
      if (!musicContext || musicContext.state !== "running") return;
      playBell(melody[noteIndex % melody.length], musicContext.currentTime + 0.02);
      noteIndex += 1;
    }, 360);
    musicOn = true;
    soundToggle.setAttribute("aria-pressed", "true");
    soundToggle.setAttribute("aria-label", "Выключить музыку");
    $("#soundLabel").textContent = "Музыка включена";
  } catch (error) {
    $("#soundLabel").textContent = "Музыка недоступна";
  }
}
async function stopMusic() {
  if (musicTimer) window.clearInterval(musicTimer);
  musicTimer = null;
  musicOn = false;
  if (musicContext && musicContext.state === "running") await musicContext.suspend();
  soundToggle.setAttribute("aria-pressed", "false");
  soundToggle.setAttribute("aria-label", "Включить музыку");
  $("#soundLabel").textContent = "Музыка";
}
soundToggle.addEventListener("click", () => {
  if (musicOn) stopMusic();
  else startMusic();
});
$("#startBtn").addEventListener("click", () => {
  if (!musicOn) startMusic();
  $("#gifts").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// Таймер использует локальную временную зону устройства посетителя.
function updateCountdown() {
  const now = new Date();
  const newYear = new Date(2027, 0, 1, 0, 0, 0, 0);
  const difference = Math.max(0, newYear.getTime() - now.getTime());
  const day = 86400000, hour = 3600000, minute = 60000;
  const values = [Math.floor(difference / day), Math.floor((difference % day) / hour), Math.floor((difference % hour) / minute), Math.floor((difference % minute) / 1000)];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => { $(`#${id}`).textContent = String(values[index]).padStart(2, "0"); });
  if (difference === 0) $("#countdownMessage").textContent = "С Новым 2027 годом, моя Лизочка! Пусть он будет счастливым. ❤️";
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Небольшой вопрос с доброй подколкой.
$$('[data-answer]').forEach((button) => button.addEventListener("click", () => {
  const result = $("#gameResult");
  if (button.dataset.answer === "right") {
    result.textContent = "Правильно! И это обещание я собираюсь выполнить при первой возможности. ❤️";
    launchHearts();
  } else {
    result.textContent = "Хитрый ответ, но нет 😁 Попробуй ещё раз, солнышко!";
  }
}));

// Плавное появление блоков, с отключением при reduced motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  $$('.reveal:not(.is-visible)').forEach((element) => observer.observe(element));
} else {
  $$('.reveal').forEach((element) => element.classList.add("is-visible"));
}

// Лёгкий снегопад реагирует на движение мыши или касание.
const canvas = $("#snow");
const context = canvas.getContext("2d");
let width = 0, height = 0;
let flakes = [];
let pointer = { x: -1000, y: -1000 };
function resizeSnow() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  width = window.innerWidth;
  height = window.innerHeight;
  flakes = Array.from({ length: Math.min(85, Math.floor(width / 6)) }, () => ({ x: Math.random() * width, y: Math.random() * height, radius: 1 + Math.random() * 2.2, speed: 0.35 + Math.random() * 0.8, alpha: 0.25 + Math.random() * 0.55, phase: Math.random() * 6 }));
}
window.addEventListener("resize", resizeSnow);
resizeSnow();
window.addEventListener("pointermove", (event) => { pointer = { x: event.clientX, y: event.clientY }; }, { passive: true });
function drawSnow() {
  context.clearRect(0, 0, width, height);
  flakes.forEach((flake) => {
    if (!reduceMotion) {
      flake.y += flake.speed;
      flake.x += Math.sin(flake.phase += 0.01) * 0.25;
    }
    const dx = flake.x - pointer.x, dy = flake.y - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 95 && distance > 0 && !reduceMotion) {
      flake.x += (dx / distance) * 1.1;
      flake.y += (dy / distance) * 1.1;
    }
    context.globalAlpha = flake.alpha;
    context.fillStyle = "#fff4fa";
    context.beginPath();
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    context.fill();
    if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
    if (flake.x < -5) flake.x = width + 5;
    if (flake.x > width + 5) flake.x = -5;
  });
  context.globalAlpha = 1;
  if (!reduceMotion) window.requestAnimationFrame(drawSnow);
}
drawSnow();
