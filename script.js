
const cards = [...document.querySelectorAll(".music-card")];
const heartButtons = document.querySelectorAll(".heart-button");
const favoriteHeader = document.getElementById("favoriteHeader");
const favoriteCount = document.getElementById("favoriteCount");
const favoritesPanel = document.getElementById("favoritesPanel");
const favoritesList = document.getElementById("favoritesList");
const closeFavorites = document.getElementById("closeFavorites");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");
const menuButton = document.getElementById("menuButton");
const navigation = document.querySelector(".navigation");

let favorites = [];
let currentFilter = "all";

function updateFavorites() {
    favoriteCount.textContent = favorites.length;

    heartButtons.forEach(button => {
        const active = favorites.includes(button.dataset.id);
        button.classList.toggle("active", active);
        button.textContent = active ? "♥" : "♡";
    });

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-favorites">Hozircha sevimli qo‘shiqlar yo‘q.</p>';
        return;
    }

    favorites.forEach(id => {
        const card = document.querySelector(`[data-id="${id}"]`).closest(".music-card");
        const name = card.querySelector("h3").textContent;
        const artist = card.querySelector(".artist").textContent;

        const item = document.createElement("div");
        item.className = "favorite-item";
        item.innerHTML = `
            <div>
                <strong>${name}</strong>
                <small>${artist}</small>
            </div>
            <button class="remove-favorite" data-remove="${id}">♥</button>
        `;
        favoritesList.appendChild(item);
    });
}

heartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const id = button.dataset.id;

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        updateFavorites();
    });
});

favoriteHeader.addEventListener("click", () => {
    favoritesPanel.classList.toggle("open");
});

closeFavorites.addEventListener("click", () => {
    favoritesPanel.classList.remove("open");
});

favoritesList.addEventListener("click", event => {
    const id = event.target.dataset.remove;

    if (id) {
        favorites = favorites.filter(item => item !== id);
        updateFavorites();
    }
});

function filterSongs() {
    const search = searchInput.value.toLowerCase();
    let visible = 0;

    cards.forEach(card => {
        const title = card.dataset.title.toLowerCase();
        const language = card.dataset.language;
        const matchesSearch = title.includes(search);
        const matchesFilter = currentFilter === "all" || language === currentFilter;
        const show = matchesSearch && matchesFilter;

        card.style.display = show ? "" : "none";

        if (show) visible++;
    });

    noResults.style.display = visible ? "none" : "block";
}

searchInput.addEventListener("input", filterSongs);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentFilter = button.dataset.filter;
        filterSongs();
    });
});

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("show");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navigation.classList.remove("show"));
});

document.addEventListener("click", event => {
    if (!favoritesPanel.contains(event.target) && !favoriteHeader.contains(event.target)) {
        favoritesPanel.classList.remove("open");
    }
});

updateFavorites();
