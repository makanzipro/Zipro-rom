let allGames = [];
let activeFilter = "Tous";
const grid = document.getElementById("gameGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

async function loadGames() {
  try {
    const response = await fetch("games.json");
    if (!response.ok) throw new Error("Impossible de charger games.json");
    allGames = await response.json();
    renderGames();
  } catch (error) {
    resultCount.textContent = "Erreur de chargement du catalogue";
    emptyState.hidden = false;
    emptyState.textContent = "Vérifie que games.json est bien présent à la racine du projet.";
  }
}

function renderGames() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = allGames.filter(game => {
    const categoryMatch = activeFilter === "Tous" || game.platform === activeFilter;
    const searchMatch = `${game.title} ${game.platform} ${game.description}`.toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });

  grid.innerHTML = visible.map(game => `
    <article class="game-card">
      <div class="cover"><img src="${escapeHtml(game.image)}" alt="Jaquette de ${escapeHtml(game.title)}" loading="lazy"></div>
      <div class="game-info">
        <span class="platform">${escapeHtml(game.platform)}</span>
        <h3>${escapeHtml(game.title)}</h3>
        <p>${escapeHtml(game.description)}</p>
        <button class="download-btn" ${game.downloadUrl ? `data-url="${escapeHtml(game.downloadUrl)}"` : "disabled"}>
          ${game.downloadUrl ? "Télécharger ↗" : "Lien à ajouter"}
        </button>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${visible.length} jeu(x)`;
  emptyState.hidden = visible.length !== 0;
  grid.querySelectorAll("[data-url]").forEach(button => {
    button.addEventListener("click", () => {
      const url = button.getAttribute("data-url");
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".category-card").forEach(item => item.classList.toggle("active", item === button));
    renderGames();
  });
});
searchInput.addEventListener("input", renderGames);
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.getElementById("year").textContent = new Date().getFullYear();
loadGames();
