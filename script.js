
// Flavora Shopping Cart
let cart = JSON.parse(localStorage.getItem("flavoraCart")) || [];

// Update Cart Count and Total
function updateCart() {

    let count = 0;
    let total = 0;

    cart.forEach(function(item) {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    localStorage.setItem("flavoraCart", JSON.stringify(cart));

    let cartElement = document.getElementById("cart");
    let totalElement = document.getElementById("cart-total");

    if (cartElement) {
        cartElement.textContent = count;
    }

    if (totalElement) {
        totalElement.textContent = total;
    }
}

// Add to Cart
document.querySelectorAll(".add-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.closest(".food-card");

        let name = card.querySelector("h3").textContent;
        let price = Number(button.dataset.price);
        let image = card.querySelector("img").src;

        let existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "Added ✓";

        setTimeout(function() {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});

// Buy Now
document.querySelectorAll(".buy-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.closest(".food-card");

        let name = card.querySelector("h3").textContent;
        let price = Number(button.dataset.price);
        let image = card.querySelector("img").src;

        let existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        updateCart();

        window.location.href = "cart.html";

    });

});

// Category Filter
let categoryButtons = document.querySelectorAll(".category-btn");
let foodCards = document.querySelectorAll(".food-card");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        let category = button.dataset.filter;

        foodCards.forEach(function(card) {

            if (category === "all" ||
                card.dataset.category === category) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// Load saved cart information
updateCart();
