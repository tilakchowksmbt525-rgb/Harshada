
const products = [
    {
        id: 1,
        name: "Vitamin C Face Serum",
        category: "Skincare",
        price: 499,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 2,
        name: "Luxury Lipstick",
        category: "Makeup",
        price: 299,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
    },
    {
        id: 3,
        name: "Hydrating Face Cream",
        category: "Skincare",
        price: 599,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500"
    },
    {
        id: 4,
        name: "Hair Nourishing Oil",
        category: "Haircare",
        price: 399,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500"
    },
    {
        id: 5,
        name: "Makeup Foundation",
        category: "Makeup",
        price: 699,
        image: "https://images.unsplash.com/photo-1631214540242-8d9c2a7a6b3d?w=500"
    },
    {
        id: 6,
        name: "Gentle Face Cleanser",
        category: "Skincare",
        price: 349,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500"
    },
    {
        id: 7,
        name: "Hair Care Shampoo",
        category: "Haircare",
        price: 449,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 8,
        name: "Beauty Makeup Kit",
        category: "Makeup",
        price: 899,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500"
    }
];

let cart = [];

const productGrid = document.getElementById("product-grid");

function displayProducts(items) {
    productGrid.innerHTML = "";

    items.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterProducts(category) {
    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

function searchProducts() {
    const query = document.getElementById("search")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    displayProducts(filtered);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("cart-count").innerText = count;
    document.getElementById("cart-total").innerText = total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart-panel")
        .classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with Glow & Glam!");

    cart = [];
    updateCart();
    toggleCart();
}

// Initial display
displayProducts(products);
