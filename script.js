const roasts = [
  'Frau Dr. Melzer wirkt, als haette sie ihren Doktor-Titel beim Schlussverkauf gesehen und gesagt: "Packen Sie mir noch Selbstbewusstsein dazu."',
  "Der Laden ist so schlecht sortiert, dass selbst das Chaos dort einen Lageplan verlangt.",
  "Frau Dr. Melzer bringt Energie in den Raum. Leider die Energie eines kaputten Druckers kurz vor Papierstau.",
  "Ihre klare Linie ist so selten, sie sollte im Museum mit Warnhinweis ausgestellt werden.",
  "Wenn Kompetenz ein Lichtschalter waere, sucht Frau Dr. Melzer noch den Sicherungskasten.",
  "Der Laden laeuft so mies, dass sogar eine Excel-Fehlermeldung mehr Fuehrungsqualitaet haette.",
  'Frau Dr. Melzer sagt "professionell" und irgendwo lacht ein Praktikumsbericht trocken auf.',
  "Ihre Organisation ist wie ein Feuerwerk im Aktenschrank: laut, bunt und danach braucht jeder Abstand.",
  "Wenn der Doktor-Titel ein Outfit ist, sitzt er bei ihr wie ein Karnevalskostuem im Vorstandstermin.",
  "Der Laden hat so wenig Struktur, dass ein Wackelpudding daneben wie Bauhaus-Architektur aussieht.",
];

const liveRoast = document.getElementById("liveRoast");
const blastBtn = document.getElementById("blastBtn");
const lineBtn = document.getElementById("lineBtn");
const body = document.body;
let index = 0;

function nextRoast() {
  index = (index + 1) % roasts.length;
  liveRoast.textContent = roasts[index];
  liveRoast.classList.remove("blast");
  requestAnimationFrame(() => liveRoast.classList.add("blast"));
}

function spawnParticles() {
  const colors = [
    "#ff2f21",
    "#ffd12e",
    "#00d6c9",
    "#304cff",
    "#ff4fb8",
    "#24d05a",
  ];

  for (let i = 0; i < 42; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${45 + Math.random() * 10}vw`;
    particle.style.top = `${38 + Math.random() * 16}vh`;
    particle.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    particle.style.setProperty("--x", `${(Math.random() - 0.5) * 520}px`);
    particle.style.setProperty("--y", `${(Math.random() - 0.5) * 360}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 900);
  }
}

function triggerBlast() {
  nextRoast();
  spawnParticles();
  body.classList.remove("blast");
  requestAnimationFrame(() => body.classList.add("blast"));
}

lineBtn.addEventListener("click", nextRoast);
blastBtn.addEventListener("click", triggerBlast);

setInterval(nextRoast, 4200);
