const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const gifts = [
  {
    icon: "♥",
    eyebrow: "первое письмо · просто потому что ты — это ты",
    title: "Мне нравится именно ты",
    body: "<p>Лиз, знаешь, мне не нужно искать какую-то одну причину, почему ты мне дорога. Мне нравится твой характер — настоящий, со всеми его оттенками. Нравится твоя улыбка и то, как звучит твой смех. Нравится твоя забота и то, что рядом с тобой даже обычный разговор может стать особенным.</p><p>И да, твои маленькие вредности я тоже заметил. 😁 Не думай, что они останутся без внимания! Но даже они — часть тебя, а мне хочется узнавать тебя всё лучше.</p><p>Это письмо не про громкие обещания. Просто хочу, чтобы ты знала: я замечаю в тебе много хорошего и очень ценю, что ты есть в моей жизни.</p>"
  },
  {
    icon: "✦",
    eyebrow: "три обещания · договор без мелкого шрифта",
    title: "Мои маленькие обещания",
    body: "<p><strong>Первое:</strong> при встрече я обязательно обниму тебя крепко-крепко. И, возможно, не сразу захочу отпускать. ❤️</p><p><strong>Второе:</strong> буду стараться чаще радовать тебя — не только по праздникам, а маленькими приятными вещами в обычные дни.</p><p><strong>Третье:</strong> буду напоминать тебе, какая ты особенная, особенно в те дни, когда сама вдруг об этом забудешь.</p><p>Подписано: один очень серьёзный человек. Ну… почти серьёзный. 😁</p>"
  },
  {
    icon: "❄",
    eyebrow: "открой, когда скучаешь по мне",
    title: "Я мысленно рядом",
    body: "<p>Зайка, остановись на секундочку, вдохни и представь, что я рядом. Не нужно сейчас никуда спешить и не нужно притворяться, будто ты совсем не скучаешь.</p><p>Можешь перечитать это письмо, улыбнуться или написать мне всего одно слово. Иногда даже маленькое сообщение помогает почувствовать себя ближе.</p><p>А теперь мысленные обнимашки: крепкие, долгие и с небольшим покачиванием из стороны в сторону. Отказы не принимаются. 🤗</p>"
  },
  {
    icon: "🎁",
    eyebrow: "самый главный сюрприз · письмо в будущее",
    title: "Давай встретим ещё много новых лет",
    body: "<p>Моя любимая Лизочка, с Новым годом! Когда я думаю о наступающем годе, мне хочется загадать не что-то большое и далёкое, а много простых счастливых моментов, которые мы сможем разделить.</p><p>Я рад, что после всего, через что нам пришлось пройти, мы снова выбрали быть вместе. Для меня это не повод считать, что теперь всё должно быть идеально. Это повод бережнее относиться друг к другу, разговаривать, слышать и продолжать узнавать друг друга.</p><p>Я очень хочу, чтобы впереди у нас было больше дней, когда мы можем не смотреть на расстояние в телефоне, а просто быть рядом. Чтобы однажды мы встретились, я обнял тебя, посмотрел в глаза и смог сказать всё это лично.</p><p>Пусть 2027-й будет для тебя добрым, ярким и полным поводов гордиться собой. А я постараюсь быть тем человеком, с которым тебе спокойно, интересно и тепло.</p><p>Спасибо, что ты есть, Лиза. Я люблю тебя и очень жду нашей следующей встречи.</p><p><em>Тот, кто очень ждёт встречи с тобой.</em></p>"
  }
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

// Кнопка начала приключения только прокручивает страницу к подаркам.
$("#startBtn").addEventListener("click", () => {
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

// Новые секреты: пять сердечек, капсула времени и сценарий свидания.
const heartMessages = [
  "Нашла первое! Пусть сегодня у тебя будет хотя бы пять причин улыбнуться. ❤️",
  "Второе сердечко твоё. Напоминаю: твой смех — одна из моих любимых мелодий.",
  "Третье найдено! Даже на расстоянии можно отправить очень крепкое объятие. 🤗",
  "Четвёртое! Желаю тебе в новом году побольше поводов собой гордиться.",
  "Пятое сердечко найдено! Ты прошла охоту. Теперь капсула времени открыта! 🎁"
];
const foundHearts = new Set();
$("[data-heart]").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.heart);
    if (foundHearts.has(index)) return;
    foundHearts.add(index);
    button.classList.add("found");
    button.disabled = true;
    $("small", button).textContent = "♥";
    $("#heartCounter").textContent = foundHearts.size + " / 5";
    $("#heartMessage").textContent = heartMessages[index];
    launchHearts();
    if (foundHearts.size === 5) {
      $("#capsuleBtn").disabled = false;
      $("#capsuleBtn").textContent = "Открыть капсулу времени ♥";
    }
  });
});
$("#capsuleBtn").addEventListener("click", () => {
  if (foundHearts.size !== 5) return;
  $("#modalIcon").textContent = "⌛";
  $("#modalEyebrow").textContent = "капсула времени · 2027";
  modalTitle.textContent = "Открой это пожелание в новом году";
  modalText.innerHTML = "<p>Лизочка, пусть 2027 год будет к тебе добрым. Желаю тебе смелости мечтать, сил добиваться своего и побольше дней, в которых ты чувствуешь себя счастливой.</p><p>Пусть рядом будут люди, с которыми можно смеяться от души, делиться важным и оставаться собой. А я очень хочу, чтобы в этом году у нас стало больше настоящих встреч, тёплых объятий и общих счастливых моментов.</p><p>Если ты читаешь это, знай: я верю, что впереди у нас ещё много хорошего. С любовью и обнимашками. ❤️</p>";
  $("#modalNext").textContent = "Сохраню это в сердце ♥";
  $("#modalNext").onclick = closeModal;
  showModal();
  launchHearts();
});
const dateScenarios = {
  walk: {
    title: "Прогулка под огоньками ✨",
    text: "Представь: мы наконец рядом, вокруг мерцают огоньки, мы гуляем без спешки, смеёмся над всякими мелочами и выбираем самую красивую праздничную улицу. А в конце — долгое-долгое объятие."
  },
  cafe: {
    title: "Уютное кафе и разговоры ☕",
    text: "Мы выбираем уютный столик, берём что-нибудь вкусное и болтаем обо всём подряд. Никаких километров между нами и никаких «плохо слышно» — только ты, я и разговор, который совсем не хочется заканчивать."
  },
  movie: {
    title: "Фильм, плед и вкусняшки 🍿",
    text: "Устраиваем самый уютный вечер: выбираем фильм, запасаемся вкусняшками и спорим, кто выбирает следующую историю. Можно даже уснуть раньше финала — но только если рядом тепло и спокойно."
  }
};
$("[data-date]").forEach((button) => {
  button.addEventListener("click", () => {
    const scenario = dateScenarios[button.dataset.date];
    $("#dateResult").innerHTML = "<strong>" + scenario.title + "</strong><br>" + scenario.text;
    $("[data-date]").forEach((choice) => choice.classList.toggle("selected", choice === button));
  });
});

// Конструктор открытки. Рисунок создаётся локально и не отправляется на сервер.
const cardThemes = {
  rose: { background: ["#3c1736", "#a83f69"], accent: "#ffd6e5", glow: "#ff8db8" },
  gold: { background: ["#281b35", "#9b713b"], accent: "#fff0bc", glow: "#ffd58b" },
  berry: { background: ["#35152c", "#9f3157"], accent: "#ffe0e8", glow: "#ff789f" }
};
let postcardBlob = null;
let postcardUrl = null;
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  const lines = [];
  for (const word of words) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
  return lines.length;
}
function createPostcard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  const theme = cardThemes[$("#cardTheme").value] || cardThemes.rose;
  const wish = $("#cardWish").value;
  const decor = $("#cardDecor").value;
  const signature = $("#cardSignature").value.trim() || "С теплом";
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, theme.background[0]);
  gradient.addColorStop(1, theme.background[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1350);
  const glow = ctx.createRadialGradient(540, 440, 30, 540, 440, 650);
  glow.addColorStop(0, theme.glow + "55");
  glow.addColorStop(1, theme.glow + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.strokeStyle = theme.accent + "88";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 984, 1254);
  ctx.strokeStyle = theme.accent + "55";
  ctx.lineWidth = 2;
  ctx.strokeRect(68, 68, 944, 1214);
  ctx.textAlign = "center";
  ctx.fillStyle = theme.accent;
  ctx.font = "700 30px system-ui, sans-serif";
  ctx.letterSpacing = "9px";
  ctx.fillText("С НОВЫМ 2027 ГОДОМ", 540, 220);
  ctx.letterSpacing = "0px";
  ctx.font = "110px Georgia, serif";
  ctx.shadowColor = theme.glow;
  ctx.shadowBlur = 35;
  ctx.fillText(decor, 540, 440);
  ctx.shadowBlur = 0;
  ctx.font = "600 72px Georgia, serif";
  ctx.fillText("Пусть сбывается", 540, 620);
  ctx.fillText("самое хорошее", 540, 710);
  ctx.fillStyle = "#fff8fb";
  ctx.font = "38px system-ui, sans-serif";
  drawWrappedText(ctx, wish, 540, 850, 790, 58);
  ctx.fillStyle = theme.accent;
  ctx.font = "italic 42px Georgia, serif";
  ctx.fillText(signature, 540, 1110);
  ctx.font = "28px system-ui, sans-serif";
  ctx.fillText("♥   ✦   ♥", 540, 1205);
  canvas.toBlob((blob) => {
    if (!blob) {
      $("#postcardStatus").textContent = "Не получилось создать изображение. Попробуй ещё раз.";
      return;
    }
    postcardBlob = blob;
    if (postcardUrl) URL.revokeObjectURL(postcardUrl);
    postcardUrl = URL.createObjectURL(blob);
    $("#postcardPreview").style.backgroundImage = "url('" + postcardUrl + "')";
    $("#postcardPreview").classList.add("has-image");
    $("#downloadCardBtn").disabled = false;
    $("#shareCardBtn").disabled = false;
    $("#postcardStatus").textContent = "Готово! Открытка создана. Сохрани её или поделись. 💗";
  }, "image/png");
}
$("#makeCardBtn").addEventListener("click", createPostcard);
$("#downloadCardBtn").addEventListener("click", () => {
  if (!postcardUrl) return;
  const link = document.createElement("a");
  link.href = postcardUrl;
  link.download = "otkrytka-dlya-lizy-2027.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  $("#postcardStatus").textContent = "Открытка сохранена. Проверь загрузки или галерею телефона. ❤️";
});
$("#shareCardBtn").addEventListener("click", async () => {
  if (!postcardBlob) return;
  const file = new File([postcardBlob], "otkrytka-dlya-lizy-2027.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
    try {
      await navigator.share({ title: "Новогодняя открытка", text: "Сделано с теплом ❤️", files: [file] });
      $("#postcardStatus").textContent = "Открытка отправлена через меню «Поделиться».";
    } catch (error) {
      if (error.name !== "AbortError") $("#postcardStatus").textContent = "Не удалось открыть меню отправки. Попробуй сохранить открытку.";
    }
  } else {
    $("#postcardStatus").textContent = "На этом устройстве отправка файла недоступна. Сохрани открытку и отправь её из галереи.";
  }
});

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
