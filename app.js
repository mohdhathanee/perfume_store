// app.js

document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    updateCartIcon();
});

function loadFeaturedProducts() {
    const grid = document.getElementById('featured-products');
    if (!grid) return; // Not on homepage or element missing

    // Get first 4 products for featured section
    const featured = products.slice(0, 4);

    grid.innerHTML = featured.map(product => `
        <div class="product-card">
            <a href="product.html?id=${product.id}" style="text-decoration: none; color: inherit; display: block;">
                <div class="product-image-container">
                    <!-- Using a colored div as placeholder if image fails, or the image itself -->
                     <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://placehold.co/300x300?text=Perfume'">
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                </div>
            </a>
            <div style="padding: 0 16px 16px; text-align: center;">
                 <button class="btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartIcon();
        alert(`${product.name} added to cart!`);
    }
}

function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const countBadge = document.querySelector('.cart-count');
    if (countBadge) {
        countBadge.innerText = count;
    }
}
