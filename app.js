(() => {
  const nameInput = document.getElementById("nameInput");
  const greetBtn = document.getElementById("greetBtn");
  const greetOutput = document.getElementById("greetOutput");
  const effectsLayer = document.getElementById("effectsLayer");

  const palette = ["#22c55e", "#06b6d4", "#f97316", "#eab308", "#f43f5e", "#a78bfa"];
  let activeCleanup = null;

  function clearActiveEffect() {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
    effectsLayer.innerHTML = "";
  }

  function scheduleCleanup(nodes, timeoutMs) {
    const timer = setTimeout(() => {
      nodes.forEach((n) => n.remove());
      if (activeCleanup) {
        activeCleanup = null;
      }
    }, timeoutMs);

    activeCleanup = () => {
      clearTimeout(timer);
      nodes.forEach((n) => n.remove());
    };
  }

  function runConfetti() {
    const pieces = [];
    for (let i = 0; i < 70; i += 1) {
      const piece = document.createElement("span");
      piece.className = "effect-piece confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = palette[i % palette.length];
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      piece.style.transform = `translateY(-15vh) rotate(${Math.random() * 360}deg)`;
      effectsLayer.appendChild(piece);
      pieces.push(piece);
    }
    scheduleCleanup(pieces, 1600);
  }

  function runPartyPopper() {
    const originX = 50;
    const originY = 62;
    const pieces = [];

    for (let i = 0; i < 48; i += 1) {
      const particle = document.createElement("span");
      const angle = (Math.PI * 2 * i) / 48;
      const distance = 110 + Math.random() * 180;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;

      particle.className = "effect-piece popper-piece";
      particle.style.left = `${originX}vw`;
      particle.style.top = `${originY}vh`;
      particle.style.setProperty("--dx", `${dx}px`);
      particle.style.setProperty("--dy", `${dy}px`);
      particle.style.background = palette[Math.floor(Math.random() * palette.length)];
      particle.style.animationDelay = `${Math.random() * 0.08}s`;

      effectsLayer.appendChild(particle);
      pieces.push(particle);
    }

    scheduleCleanup(pieces, 1200);
  }

  function runGlowingBurst() {
    const rings = [];
    for (let i = 0; i < 6; i += 1) {
      const ring = document.createElement("span");
      ring.className = "effect-piece burst-ring";
      ring.style.left = "50%";
      ring.style.top = "50%";
      ring.style.borderColor = palette[i % palette.length];
      ring.style.animationDelay = `${i * 0.08}s`;
      effectsLayer.appendChild(ring);
      rings.push(ring);
    }

    scheduleCleanup(rings, 1400);
  }

  const effects = [runConfetti, runPartyPopper, runGlowingBurst];

  function greet() {
    const rawName = nameInput.value.trim();
    greetOutput.textContent = rawName ? `Hello ${rawName}` : "Hello";

    clearActiveEffect();
    const effect = effects[Math.floor(Math.random() * effects.length)];
    effect();
  }

  greetBtn.addEventListener("click", greet);
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      greet();
    }
  });
})();
