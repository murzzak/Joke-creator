// JokeBox: joke generation and favorites
const categorySelect = document.getElementById("category");
const jokeForm = document.getElementById("joke-form");
const button = document.getElementById("get-joke-button");
const jokeResult = document.getElementById("joke-result");
const favoriteButton = document.getElementById("favorite-button");
const favoritesList = document.getElementById("favorites-list");
const favoritesCount = document.getElementById("favorites-count");

const STORAGE_KEY = "jokebox-favorites";

let favorites = loadFavorites();
let currentJoke = null;

// Load saved favorites when the page opens.
function loadFavorites() {
    try {
        const savedFavorites = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(savedFavorites) ? savedFavorites : [];
    } catch (error) {
        console.error("Could not load favorites:", error);
        return [];
    }
}

// Save the current favorites array in the browser.
function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

// Build HTML elements safely using textContent.
function showJoke(joke) {
    jokeResult.replaceChildren();

    const card = document.createElement("div");
    card.className = "joke-card";

    const category = document.createElement("span");
    category.className = "joke-category";
    category.textContent = joke.category;

    card.appendChild(category);

    if (joke.type === "twopart") {
        const setup = document.createElement("p");
        setup.className = "joke-setup";
        setup.textContent = joke.setup;

        const delivery = document.createElement("p");
        delivery.className = "joke-delivery";
        delivery.textContent = joke.delivery;

        card.append(setup, delivery);
    } else {
        const text = document.createElement("p");
        text.className = "joke-text";
        text.textContent = joke.text;

        card.appendChild(text);
    }

    jokeResult.appendChild(card);
}

// Request a joke from JokeAPI.
async function getJoke() {
    const selectedCategory = categorySelect.value;

    button.disabled = true;
    favoriteButton.disabled = true;
    favoriteButton.textContent = "Add to Favorites";
    button.querySelector("span").textContent = "Loading...";

    try {
        const response = await fetch(
            `https://v2.jokeapi.dev/joke/${encodeURIComponent(selectedCategory)}?safe-mode`
        );

        if (!response.ok) {
            throw new Error("The joke server returned an error.");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.message || "The API could not find a joke.");
        }

        if (data.type === "single") {
            currentJoke = {
                type: "single",
                text: data.joke,
                category: data.category
            };
        } else {
            currentJoke = {
                type: "twopart",
                setup: data.setup,
                delivery: data.delivery,
                category: data.category
            };
        }

        showJoke(currentJoke);

        const alreadySaved = favorites.some(
            (item) => getJokeText(item) === getJokeText(currentJoke)
        );

        favoriteButton.disabled = alreadySaved;
        favoriteButton.textContent = alreadySaved
            ? "Already Saved"
            : "Add to Favorites";
    } catch (error) {
        console.error("Error fetching joke:", error);
        currentJoke = null;
        jokeResult.textContent = "Something went wrong. Please try again.";
        favoriteButton.disabled = true;
    } finally {
        button.querySelector("span").textContent = "Get another joke";
        button.disabled = false;
    }
}

// Convert either joke format into one comparable text value.
function getJokeText(joke) {
    return joke.type === "single"
        ? joke.text
        : `${joke.setup} ${joke.delivery}`;
}

// Draw the favorites section from the favorites array.
function renderFavorites() {
    favoritesList.replaceChildren();

    favoritesCount.textContent =
        `${favorites.length} ${favorites.length === 1 ? "saved" : "saved"}`;

    if (favorites.length === 0) {
        const empty = document.createElement("div");
        empty.className = "favorites-empty";

        const heart = document.createElement("span");
        heart.className = "favorites-heart";
        heart.textContent = "♡";

        const title = document.createElement("p");
        title.textContent = "No favorites yet";

        const description = document.createElement("span");
        description.textContent = "Your saved jokes will show up here.";

        empty.append(heart, title, description);
        favoritesList.appendChild(empty);
        return;
    }

    favorites.forEach((joke, index) => {
        const item = document.createElement("div");
        item.className = "favorite-item";

        const content = document.createElement("div");
        content.className = "favorite-item-content";

        const category = document.createElement("span");
        category.className = "joke-category";
        category.textContent = joke.category;

        const text = document.createElement("p");
        text.textContent = getJokeText(joke);

        const removeButton = document.createElement("button");
        removeButton.className = "icon-button";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove favorite ${index + 1}`);
        removeButton.addEventListener("click", () => removeFavorite(index));

        content.append(category, text);
        item.append(content, removeButton);
        favoritesList.appendChild(item);
    });
}

// Add the currently displayed joke to favorites.
function addFavorite() {
    if (!currentJoke) return;

    const alreadySaved = favorites.some(
        (item) => getJokeText(item) === getJokeText(currentJoke)
    );

    if (alreadySaved) {
        favoriteButton.textContent = "Already Saved";
        favoriteButton.disabled = true;
        return;
    }

    favorites.push(currentJoke);
    saveFavorites();
    renderFavorites();

    favoriteButton.textContent = "Added!";
    favoriteButton.disabled = true;
}

// Remove a favorite by its position in the array.
function removeFavorite(index) {
    favorites.splice(index, 1);
    saveFavorites();
    renderFavorites();

    if (currentJoke && !favorites.some(
        (item) => getJokeText(item) === getJokeText(currentJoke)
    )) {
        favoriteButton.disabled = false;
        favoriteButton.textContent = "Add to Favorites";
    }
}

// Form submission starts a new joke request.
jokeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    getJoke();
});

favoriteButton.addEventListener("click", addFavorite);

// Display saved jokes immediately on page load.
renderFavorites();
