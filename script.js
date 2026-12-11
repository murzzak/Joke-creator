const categorySelect = document.getElementById("category");
const button = document.getElementById("get-joke-button");
const jokeResult = document.getElementById("joke-result");
const favoriteButton = document.getElementById("favorite-button");
const jokeForm = document.getElementById("joke-form");
const favoritesList = document.getElementById("favorites-list");
const favoritesCount = document.getElementById("favorites-count");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let currentJoke = "";
// Получение шутки с JokeAPI

function animateJoke() {
    jokeResult.classList.remove("joke-animate");
    void jokeResult.offsetWidth;
    jokeResult.classList.add("joke-animate");
}
async function getJoke() {
    try {
        const selectedCategory = categorySelect.value;
        const response = await fetch(
            `https://v2.jokeapi.dev/joke/${selectedCategory}?safe-mode`
        );
        if (!response.ok) {
            throw new Error("Server error");
        }
        const data = await response.json();
        if (data.error) {
            throw new Error("API error");
        }
        if (data.type === "single") {
            currentJoke = data.joke;
        } else {
            currentJoke = data.setup + " " + data.delivery;
        }
        jokeResult.textContent = currentJoke;
        animateJoke();
        favoriteButton.disabled = false;
    } catch (error) {
        console.error("Error fetching joke:", error);
        jokeResult.textContent = "Something went wrong. Please try again!";
        currentJoke = "";
        favoriteButton.disabled = true;
    } finally {
        button.querySelector("span").textContent = "Get another joke";
        button.disabled = false;
    }
}

// Получение новой шутки при отправке формы
jokeForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    button.querySelector("span").textContent = "Loading...";
    button.disabled = true;
    favoriteButton.disabled = true;
    await getJoke();
});
// Добавление шутки в избранное
favoriteButton.addEventListener("click", function() {
    if (currentJoke === "") {
        return;
    }
    if (favorites.includes(currentJoke)) {
        return;
    }
    favorites.push(currentJoke);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorites();
});

// Отображение избранных шуток
function renderFavorites() {
    favoritesList.innerHTML = "";
    favoritesCount.textContent = favorites.length + " saved";
    if (favorites.length === 0) {
        favoritesList.innerHTML = `
            <div class="favorites-empty">
                <span class="favorites-heart">♡</span>
                <p>No favorites yet</p>
                <span>Your saved jokes will show up here.</span>
            </div>
        `;
        return;
    }
    favorites.forEach(function(joke, index) {
        const item = document.createElement("div");
        item.className = "favorite-item";
        const text = document.createElement("p");
        text.textContent = joke;
        const removeButton = document.createElement("button");
        removeButton.className = "icon-button";
        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.addEventListener("click", function() {
            favorites.splice(index, 1);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            renderFavorites();
        });
        item.appendChild(text);
        item.appendChild(removeButton);
        favoritesList.appendChild(item);
    });
}

// Загрузка избранного при открытии сайта
renderFavorites();
favoriteButton.disabled = true;
// Создание QR-кода для сайта
const siteUrl = "https://murzzak.github.io/Joke-creator/";
const footer = document.querySelector("footer");
if (footer) {
    const qrSection = document.createElement("div");
    qrSection.className = "qr-section";
    const title = document.createElement("p");
    title.textContent = "Scan to visit JokeBox";
    const qrImage = document.createElement("img");
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(siteUrl)}`;
    qrImage.alt = "JokeBox website QR code";
    qrImage.width = 180;
    qrImage.height = 180;
    qrSection.style.textAlign = "center";
    qrSection.style.margin = "25px auto";
    qrSection.appendChild(title);
    qrSection.appendChild(qrImage);
    footer.appendChild(qrSection);
}

// Смена темы
const themeButton = document.createElement("button");

themeButton.id = "theme-toggle";
themeButton.type = "button";

document.body.appendChild(themeButton);

// Загрузка темы
if (localStorage.getItem("jokebox-theme") === "dark") {
    document.body.classList.add("dark-theme");
}

// Смена кнопки
function updateThemeButton() {
    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "☀️ Light theme";
    } else {
        themeButton.textContent = "🌙 Dark theme";
    }
}

updateThemeButton();

//Смена темы
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("jokebox-theme", "dark");
    } else {
        localStorage.setItem("jokebox-theme", "light");
    }

    updateThemeButton();
});
