// Global State
let products = JSON.parse(localStorage.getItem('products')) || [
    { id: 1, name: "Skanndinav Tipli Kreslo", price: 210, img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500" },
    { id: 2, name: "Qızılı Masa Çırağı", price: 55, img: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=500" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Elementləri seçirik
const productList = document.getElementById('product-list');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountLabel = document.getElementById('cart-count');

// 1. Məhsulları Ekrana Çıxarmaq
function displayProducts() {
    productList.innerHTML = '';
    products.forEach(p => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <div class="card-info">
                    <h3>${p.name}</h3>
                    <p>${p.price} AZN</p>
                </div>
                <div class="card-buttons">
                    <button onclick="addToCart(${p.id})">Səbətə at</button>
                    <button class="btn-delete" onclick="deleteProduct(${p.id})">Məhsulu Sil</button>
                </div>
            </div>
        `;
    });
}

// 2. Yeni Məhsul Əlavə Etmək
document.getElementById('add-p-btn').addEventListener('click', () => {
    const name = document.getElementById('new-p-name').value;
    const price = document.getElementById('new-p-price').value;
    const img = document.getElementById('new-p-img').value;

    if (name && price) {
        const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            img: img || "https://via.placeholder.com/250x220?text=Decoriva"
        };
        products.push(newProduct);
        saveAndRefresh();
        // İnputları təmizlə
        document.getElementById('new-p-name').value = '';
        document.getElementById('new-p-price').value = '';
        document.getElementById('new-p-img').value = '';
    } else {
        alert("Zəhmət olmasa Ad və Qiymət daxil edin.");
    }
});

// 3. Məhsul Silmək
function deleteProduct(id) {
    if (confirm("Bu məhsulu siyahıdan silmək istəyirsiniz?")) {
        products = products.filter(p => p.id !== id);
        saveAndRefresh();
    }
}

function saveAndRefresh() {
    localStorage.setItem('products', JSON.stringify(products));
    displayProducts();
}

// 4. Səbət Funksiyaları
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    localStorage.setItem('cart', JSON.stringify(cart));
    cartCountLabel.innerText = cart.length;
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div style="background:#eee; padding:10px; margin-bottom:5px; border-radius:5px; display:flex; justify-content:space-between;">
            ${item.name} - ${item.price} AZN
            <button onclick="removeFromCart(${index})" style="background:red; padding:2px 5px;">X</button>
        </div>
    `).join('');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

document.getElementById('clear-cart').addEventListener('click', () => {
    cart = [];
    updateCartUI();
});

// 5. Giriş (Login) Sistemi
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('user-email').value;
    const pass = document.getElementById('user-pass').value;
    
    if (pass.length >= 8) {
        localStorage.setItem('userEmail', email);
        location.reload();
    } else {
        document.getElementById('pass-error').style.display = 'block';
    }
});

function checkUser() {
    const email = localStorage.getItem('userEmail');
    if (email) {
        document.getElementById('user-display').innerHTML = `
            <span>${email}</span>
            <button onclick="logout()" style="margin-left:10px; background:red;">Çıxış</button>
        `;
    }
}

function logout() {
    localStorage.removeItem('userEmail');
    location.reload();
}

// 6. İnteraktiv Effektlər
document.getElementById('bg-color-picker').addEventListener('input', (e) => {
    document.body.style.backgroundColor = e.target.value;
});

document.getElementById('feedback-text').addEventListener('input', (e) => {
    document.getElementById('char-counter').innerText = e.target.value.length;
});

document.getElementById('greet-btn').addEventListener('click', () => {
    const uName = prompt("Adınız nədir?");
    if (uName) document.getElementById('welcome-msg').innerText = `Xoş gəldin, ${uName}!`;
});

// Səhifə yüklənəndə
window.onload = () => {
    displayProducts();
    updateCartUI();
    checkUser();
};