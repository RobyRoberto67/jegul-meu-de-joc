
const games = [
    {
        id: 1,
        name: "Cyberpunk 2077",
        category: "RPG",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?w=600"
    },
    {
        id: 2,
        name: "Red Dead Redemption 2",
        category: "Adventure",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600"
    },
    {
        id: 3,
        name: "Elden Ring",
        category: "RPG",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600"
    },
    {
        id: 4,
        name: "EA Sports FC",
        category: "Sport",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600"
    },
    {
        id: 5,
        name: "GTA V",
        category: "Action",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600"
    },
    {
        id: 6,
        name: "God of War",
        category: "Adventure",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=600"
    }
];

let cart = [];

function displayGames(list) {
    const container = document.getElementById("games-container");

    container.innerHTML = list.map(game => `
        <div class="game-card">
            <img src="${game.image}" alt="${game.name}">
            <div class="game-info">
                <h3>${game.name}</h3>
                <p class="category">${game.category}</p>
                <div class="price">${game.price.toFixed(2)} €</div>
                <button class="add-btn" onclick="addToCart(${game.id})">
                    Adaugă în coș
                </button>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const game = games.find(g => g.id === id);
    cart.push(game);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;

    const items = document.getElementById("cart-items");

    items.innerHTML = cart.map((game, index) => `
        <div class="cart-row">
            <span>${game.name}</span>
            <span>${game.price.toFixed(2)} €</span>
            <button onclick="removeFromCart(${index})">✕</button>
        </div>
    `).join("");

    const total = cart.reduce((sum, game) => sum + game.price, 0);

    document.getElementById("total").textContent = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function filterGames(category) {
    const filtered = category === "all"
        ? games
        : games.filter(game => game.category === category);

    displayGames(filtered);
}

function searchGames() {
    const query = document.getElementById("search").value.toLowerCase();

    const filtered = games.filter(game =>
        game.name.toLowerCase().includes(query)
    );

    displayGames(filtered);
}

function checkout() {
    if (cart.length === 0) {
        alert("Coșul este gol!");
        return;
    }

    alert("Pentru a accepta plăți reale, trebuie conectat un procesator de plăți.");
}

displayGames(games);
