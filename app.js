// JavaScript for ShopEase E-commerce Website

let cartCount = 0;

// Select all "Add to Cart" buttons
const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Cart count span
const cartCountSpan = document.getElementById("cart-count");

// Add click event to each button
addToCartButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartCountSpan.textContent = cartCount;
    alert("Item added to cart!");
  });
});

// Dark mode toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}