const typeLine = document.getElementById("typeLine");
const card = document.getElementById("sorryCard");
const floatingHearts = document.getElementById("floatingHearts");
const burstLayer = document.getElementById("burstLayer");
const forgiveBtn = document.getElementById("forgiveBtn");
const replayBtn = document.getElementById("replayBtn");
const promiseText = document.getElementById("promiseText");

const message = "From my heart: I am truly sorry, Amrit.";
let charIndex = 0;

function typeWriter() {
  if (charIndex <= message.length) {
    typeLine.textContent = message.slice(0, charIndex);
    charIndex += 1;
    setTimeout(typeWriter, 55);
  }
}

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.bottom = "-30px";
  heart.style.background = `hsl(${Math.random() * 30 + 10} 95% ${Math.random() * 20 + 58}%)`;
  heart.style.opacity = "0";
  heart.style.animationDuration = `${Math.random() * 5 + 5}s`;
  heart.style.width = `${Math.random() * 10 + 12}px`;

  floatingHearts.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

function heartBurst(x, y) {
  for (let i = 0; i < 46; i += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";

    const angle = (Math.PI * 2 * i) / 46;
    const distance = Math.random() * 130 + 40;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--tx", `${tx}px`);
    spark.style.setProperty("--ty", `${ty}px`);
    spark.style.background = `hsl(${Math.random() * 30 + 10} 96% ${Math.random() * 20 + 56}%)`;

    burstLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 1100);
  }
}

function replayTypeLine() {
  charIndex = 0;
  typeLine.textContent = "";
  typeWriter();
}

forgiveBtn.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  heartBurst(cx, cy);
  promiseText.classList.add("show");

  card.animate(
    [
      { transform: "translateY(0) scale(1)" },
      { transform: "translateY(-3px) scale(1.01)" },
      { transform: "translateY(0) scale(1)" },
    ],
    {
      duration: 420,
      easing: "ease-out",
    }
  );
});

replayBtn.addEventListener("click", () => {
  replayTypeLine();
  promiseText.classList.remove("show");
  heartBurst(window.innerWidth / 2, window.innerHeight / 2);
});

card.addEventListener("mousemove", (event) => {
  const rect = card.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width;
  const py = (event.clientY - rect.top) / rect.height;

  const rotateY = (px - 0.5) * 8;
  const rotateX = (0.5 - py) * 8;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
});

setInterval(createHeart, 520);
typeWriter();
