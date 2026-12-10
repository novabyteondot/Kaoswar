// Complete 18-Kaoser roster in exact roster order with verified in-game attributes
const kaosers = [
  { name: "Averno", emoji: "🗡️", summary: "Close-range brawler. 7 hits unlock a massive 40% HP strike. Hard-hitting Apocalypse.", role: "DPS", archetype: "Brawler", range: "Short", realm: "Underworld Realm", nature: "Demon", variant: "Aberrant", difficulty: "Hard" },
  { name: "Bomba", emoji: "💣", summary: "Holds the ground. Enemies inside the zone get slower. Allies get faster.", role: "Control", archetype: "Zone control", range: "Long", realm: "Halloween Realm", nature: "Human", variant: "Pure", difficulty: "Easy" },
  { name: "Bruja", emoji: "🧙‍♀️", summary: "Strips defenses and massively boosts ally magic. Apocalypse turns the map to night.", role: "Tank", archetype: "Zone control", range: "Medium", realm: "Underworld Realm", nature: "Demon", variant: "Aberrant", difficulty: "Medium" },
  { name: "Electra", emoji: "⚡", summary: "Long-range precision sniper who locks down lanes from extreme distance.", role: "DPS", archetype: "Sniper", range: "Extreme", realm: "Technology Realm", nature: "Human", variant: "Augmented", difficulty: "Medium" },
  { name: "Escuda", emoji: "🛡️", summary: "Frontline defender who shields allies and blocks incoming enemy projectiles.", role: "Tank", archetype: "Projectile protector", range: "Medium", realm: "Technology Realm", nature: "Human", variant: "Augmented", difficulty: "Easy" },
  { name: "Lele", emoji: "🌀", summary: "Opens tactical portals to reposition allies and outmaneuver the enemy squad.", role: "Support", archetype: "Portal summoner", range: "Medium", realm: "Underworld Realm", nature: "Lunar", variant: "Pure", difficulty: "Easy" },
  { name: "Lobo", emoji: "🐺", summary: "Gets faster the more Karma he builds. Area speed boost for allies.", role: "DPS", archetype: "Brawler", range: "Short", realm: "Halloween Realm", nature: "Human", variant: "Lycanthrope", difficulty: "Medium" },
  { name: "Mate", emoji: "👻", summary: "Commands spectral zones to disrupt enemy positioning and lock down the Grey Tower.", role: "Control", archetype: "Zone control", range: "Medium", realm: "Halloween Realm", nature: "Human", variant: "Ánima", difficulty: "Easy" },
  { name: "Mekara", emoji: "🤖", summary: "Releases a robot that fights to protect her.", role: "Support", archetype: "Summoner", range: "Medium", realm: "Technology Realm", nature: "Human", variant: "Pure", difficulty: "Easy" },
  { name: "Michi", emoji: "🐱", summary: "Builds relentless stacking damage over prolonged fights to shred targets from afar.", role: "DPS", archetype: "Stacking damage", range: "Long", realm: "Superhero Realm", nature: "Aniforme", variant: "Feline", difficulty: "Easy" },
  { name: "Mikelo", emoji: "⚙️", summary: "Deploys mechanical traps across the battlefield to punish reckless advances.", role: "Control", archetype: "Trapper", range: "Medium", realm: "Technology Realm", nature: "Meca", variant: "Pure", difficulty: "Medium" },
  { name: "Momia", emoji: "🏺", summary: "Durable frontline trapper who ensnares enemies and anchors team fights.", role: "Tank", archetype: "Trapper", range: "Medium", realm: "Halloween Realm", nature: "Human", variant: "Ánima", difficulty: "Hard" },
  { name: "Principe", emoji: "👑", summary: "Steals Karma from the enemy team and redistributes it to allies.", role: "Support", archetype: "Karma support", range: "Long", realm: "Underworld Realm", nature: "Demon", variant: "Pure", difficulty: "Hard" },
  { name: "Rayo", emoji: "🌩️", summary: "Lightning bolt that hits every enemy on the map.", role: "Control", archetype: "Ranged control", range: "Long", realm: "Technology Realm", nature: "Human", variant: "Pure", difficulty: "Easy" },
  { name: "Sana", emoji: "🦇", summary: "Strikes from the shadows to burst down isolated targets before vanishing.", role: "DPS", archetype: "Ambush assassin", range: "Short", realm: "Halloween Realm", nature: "Ánima", variant: "Pure", difficulty: "Hard" },
  { name: "Super", emoji: "🦸", summary: "Cleanses debuffs and empowers allies in the thick of close-quarters combat.", role: "Support", archetype: "Purifying support", range: "Melee", realm: "Superhero Realm", nature: "Human", variant: "Pure", difficulty: "Medium" },
  { name: "Trapito", emoji: "🧸", summary: "Casts eerie voodoo hexes and blessings from afar to swing battles in your favor.", role: "Support", archetype: "Voodoo support", range: "Long", realm: "Toy Realm", nature: "Ánima", variant: "Toy", difficulty: "Medium" },
  { name: "Zalema", emoji: "🌿", summary: "Heals her minions and all allied minions on the field.", role: "Control", archetype: "Summoner", range: "Medium", realm: "Underworld Realm", nature: "Demon", variant: "Pure", difficulty: "Hard" }
];

const gridEl = document.getElementById("kaosers-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modalBackdrop = document.getElementById("kaoser-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");

// Render Kaoser cards filtered by selected role.
function renderKaosers(roleFilter = "All") {
  const filtered = roleFilter === "All" ? kaosers : kaosers.filter((kaoser) => kaoser.role === roleFilter);

  gridEl.innerHTML = filtered.map((kaoser) => {
    const index = kaosers.indexOf(kaoser);
    const number = String(index + 1).padStart(2, "0");
    return `
      <button class="kaoser-card" type="button" data-index="${index}" aria-label="Inspect ${kaoser.name} attributes">
        <div class="kaoser-emoji">${kaoser.emoji}</div>
        <div class="kaoser-body">
          <div class="kaoser-top">
            <h4>${kaoser.name}</h4>
            <span class="kaoser-index">#${number}</span>
          </div>
          <div class="kaoser-badges">
            <span class="pill">${kaoser.role}</span>
            <span class="pill pill-diff">${kaoser.difficulty}</span>
          </div>
          <p>${kaoser.summary}</p>
          <span class="inspect-hint">View Kaoser type →</span>
        </div>
      </button>
    `;
  }).join("");

  gridEl.querySelectorAll(".kaoser-card").forEach((card) => {
    card.addEventListener("click", () => openModal(Number(card.dataset.index)));
  });
}

// Populate and display the in-game Kaoser type modal.
function openModal(index) {
  const kaoser = kaosers[index];
  if (!kaoser) return;

  document.getElementById("modal-kaoser-emoji").textContent = kaoser.emoji;
  document.getElementById("modal-kaoser-name").textContent = `${kaoser.name} — Kaoser type`;
  document.getElementById("modal-kaoser-sub").textContent = `${kaoser.realm} • ${kaoser.archetype}`;
  document.getElementById("modal-kaoser-desc").textContent = kaoser.summary;

  const rows = [
    ["Role", kaoser.role],
    ["Archetype", kaoser.archetype],
    ["Range", kaoser.range],
    ["Realm", kaoser.realm],
    ["Nature", kaoser.nature],
    ["Variant", kaoser.variant],
    ["Difficulty", kaoser.difficulty]
  ];

  document.getElementById("modal-attr-list").innerHTML = rows.map(([label, value]) => `
    <div class="attr-row">
      <span class="attr-label">${label}:</span>
      <span class="attr-val">${value}</span>
    </div>
  `).join("");

  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
}

filterBtns.forEach((button) => {
  button.addEventListener("click", () => {
    filterBtns.forEach((filterButton) => filterButton.classList.remove("active"));
    button.classList.add("active");
    renderKaosers(button.dataset.role);
  });
});

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

renderKaosers();
