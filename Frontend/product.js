const API_URL = "http://localhost:8080/api/products";

const productsContainer = document.getElementById("products-container");
const productCount = document.getElementById("product-count");
const sortProducts = document.getElementById("sort-products");

let products = [];

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {
        console.error(error);

        productsContainer.innerHTML = `
            <div style="padding:40px;text-align:center;">
                <h2>Unable to load products</h2>
                <p>Please make sure the ShopEase backend is running.</p>
            </div>
        `;
    }
}

function displayProducts(items) {
    productsContainer.innerHTML = "";

    productCount.textContent = `${items.length} Products`;

    if (items.length === 0) {
        productsContainer.innerHTML = `
            <div style="padding:40px;text-align:center;">
                <h2>No products found</h2>
            </div>
        `;
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image-container">
                <span class="new-label">NEW</span>

                <img
                    src="${product.imageUrl || "https://via.placeholder.com/500x600?text=ShopEase"}"
                    alt="${product.name}"
                    class="product-image"
                >

                <button
                    class="wishlist-button"
                    onclick="addToWishlist(${product.id})"
                >
                    ♡
                </button>
            </div>

            <div class="product-info">
                <p class="product-category">
                    ${product.category || ""}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    $${Number(product.price).toFixed(2)}
                </p>

                <button
                    class="view-product-button"
                    onclick="openProduct(${product.id})"
                >
                    VIEW PRODUCT
                </button>
            </div>
        `;

        productsContainer.appendChild(card);
    });
}

function openProduct(id) {
    window.location.href = `product-details.html?id=${id}`;
}

function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (!wishlist.includes(id)) {
        wishlist.push(id);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Product added to wishlist");
    } else {
        alert("Product is already in your wishlist");
    }
}

sortProducts.addEventListener("change", function () {
    let sortedProducts = [...products];

    if (this.value === "low") {
        sortedProducts.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (this.value === "high") {
        sortedProducts.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (this.value === "name") {
        sortedProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    displayProducts(sortedProducts);
});

loadProducts();