# JokeBox — Need a laugh? 😄

**JokeBox** is a clean, responsive single-page web application that delivers instant humor on demand. Users can filter jokes by category, fetch safe-mode jokes via an external REST API, and save their favorite ones locally in their browser.

---

## ✨ Features

* **Category Filtering:** Choose from 7 distinct categories (`Any`, `Programming`, `Misc`, `Dark`, `Pun`, `Spooky`, and `Christmas`).
* **Real-Time Joke Generation:** Fetches both single-line and two-part (`setup` + `delivery`) jokes asynchronously using `fetch()` and `async/await`.
* **Safe Mode Enabled:** Automatically appends `?safe-mode` to API requests to filter out explicit content.
* **Favorites Management:** Save your favorite jokes with a single click and remove them anytime.
* **Persistent Storage:** Uses the browser's `localStorage` so saved jokes remain available even after refreshing or closing the tab.
* **Responsive & Accessible UI:** Built with semantic HTML5, custom CSS variables, smooth scrolling, reduced-motion support, and ARIA live regions.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure (`header`, `main`, `section`, `footer`), accessible form controls, and ARIA attributes.
* **CSS3:** Custom properties (`:root`), CSS Grid & Flexbox layouts, responsive media queries, and subtle radial background gradients.
* **Vanilla JavaScript (ES6+):** DOM manipulation, asynchronous API calls (`Fetch API`), event handling, and `localStorage` persistence.
* **External API:** [JokeAPI v2](https://v2.jokeapi.dev/) (`https://v2.jokeapi.dev/joke/{category}?safe-mode`).

---

## 📂 Project Structure

```text
jokebox/
├── index.html      # Main HTML document and UI layout
├── style.css       # Styling, color palette, typography, and responsive rules
├── script.js       # API integration, DOM updates, and localStorage logic
└── README.md       # Project documentation
```

---

## 🚀 Getting Started

No build tools, bundlers, or package installations are required to run this project.

1. **Clone or download** the repository to your local machine:
   ```bash
   git clone https://github.com/your-username/jokebox.git
   ```
2. **Navigate** to the project folder:
   ```bash
   cd jokebox
   ```
3. **Open `index.html`** in any modern web browser (Chrome, Firefox, Edge, Safari) or launch it using a local development server such as VS Code **Live Server**.

---

## 🔌 API Integration Overview

JokeBox communicates with **JokeAPI v2** via a `GET` request:

```javascript
const response = await fetch(
  `https://v2.jokeapi.dev/joke/${selectedCategory}?safe-mode`
);
```

* If `data.type === "single"`, the app displays `data.joke`.
* If `data.type === "twopart"`, the app combines `data.setup` and `data.delivery`.

---

## 🎨 Color Palette

| Role | Hex Code |
| :--- | :--- |
| Page Background | `#F3F4F8` |
| Surface / Cards | `#FFFFFF` |
| Primary Accent (Purple) | `#7057E8` |
| Primary Text | `#25243A` |
| Secondary Text | `#68677A` |

---

## 📄 License

This project was created for educational purposes. Feel free to fork, modify, and use it!