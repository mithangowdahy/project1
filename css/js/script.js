// Shopping Cart
let cart = [];

// Add product to cart
function addToCart(productName) {
    cart.push(productName);

    alert(productName + " has been added to your cart!");

    console.log("Cart:", cart);
}

// Show cart items
function viewCart() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Items in Cart:\n\n" + cart.join("\n"));
    }
}

// Clear cart
function clearCart() {
    cart = [];
    alert("Cart has been cleared!");
}

// Contact Form Validation
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;

            if (name === "" || email === "") {
                alert("Please fill in all required fields.");
                return;
            }

            alert("Thank you, " + name + "! Your message has been sent.");

            form.reset();

        });

    }

});

// Shop Now Button
function shopNow() {
    window.location.href = "products.html";
}