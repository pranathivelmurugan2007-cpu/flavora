
let cart = JSON.parse(localStorage.getItem("flavoraCart")) || [];

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let subtotal = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add your favourite food from our menu.</p>
            </div>
        `;

        document.getElementById("subtotal").textContent = 0;
        document.getElementById("delivery").textContent = 0;
        document.getElementById("total").textContent = 0;
        return;
    }

    cart.forEach(function(item, index) {

        subtotal += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-details">

                    <h3>${item.name}</h3>

                    <p class="cart-price">₹${item.price}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${index}, -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                    </div>

                    <button class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;

    });

    let delivery = subtotal >= 500 ? 0 : 30;

    document.getElementById("subtotal").textContent = subtotal;
    document.getElementById("delivery").textContent = delivery;
    document.getElementById("total").textContent = subtotal + delivery;

    localStorage.setItem("flavoraCart", JSON.stringify(cart));
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("flavoraCart", JSON.stringify(cart));

    displayCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("flavoraCart", JSON.stringify(cart));

    displayCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = document.getElementById("total").textContent;

    alert("Thank you for ordering from Flavora! Your total is ₹" + total);

    cart = [];

    localStorage.setItem("flavoraCart", JSON.stringify(cart));

    displayCart();

}

displayCart();
