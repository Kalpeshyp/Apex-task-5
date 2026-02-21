// 1. Select Elements
const productContainer = document.getElementById("product-container");
const cartCountElement = document.getElementById("cart-count");
let cart = 0;

// 2. Fetch Data from API (Async/Await for cleaner code)
async function fetchProducts() {
  try {
    // Using FakeStoreAPI for demo data
    const response = await fetch("https://fakestoreapi.com/products?limit=8");
    const products = await response.json();

    // Clear "Loading..." text
    productContainer.innerHTML = "";

    // Render Products
    products.forEach((product) => {
      createProductCard(product);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    productContainer.innerHTML =
      "<p>Failed to load products. Please try again later.</p>";
  }
}

// 3. Helper Function to Create HTML Elements
function createProductCard(product) {
  const card = document.createElement("div");
  card.classList.add("product-card");

  // Optimization: loading="lazy" improves performance
  card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <button class="add-btn" onclick="addToCart('${product.title}')">Add to Cart</button>
    `;

  productContainer.appendChild(card);
}

// 4. Add to Cart Functionality
function addToCart(productName) {
  cart++;
  cartCountElement.innerText = cart;

  // Simple user feedback (alert)
  // In a real app, use a toast notification instead
  alert(`${productName} added to cart!`);
}

// 5. Smooth Scroll Function
function scrollToShop() {
  document
    .getElementById("product-container")
    .scrollIntoView({ behavior: "smooth" });
}

// Initialize the App
fetchProducts();
