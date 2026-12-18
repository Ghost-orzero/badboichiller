
import { auth } from "./firebase.js";

// BADBOICHILLER SHOPPING CART

let cart = [];

const products = [
    { id: 1, name: "Smartphone", price: 250000 },
    { id: 2, name: "Wireless Headphones", price: 35000 },
    { id: 3, name: "Fashion Sneakers", price: 45000 },
    { id: 4, name: "Men's Designer Shirt", price: 25000 },
    { id: 5, name: "Car Accessories", price: 55000 },
    { id: 6, name: "Bluetooth Speaker", price: 40000 }
];

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    if (!cartItems || !cartTotal || !cartCount) return;

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₦${(item.price * item.quantity).toLocaleString()}</span>
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent = "₦" + total.toLocaleString();
    cartCount.textContent = count;
}

async function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    // Wait for Firebase to check the login session.
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user || !user.emailVerified) {
        alert("Please log in with your verified buyer account before purchasing.");
        window.location.href = "buyer-login.html";
        return;
    }

    let message = "Hello BADBOICHILLER! I want to order:\n\n";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        message += `${item.name} x ${item.quantity} = ₦${subtotal.toLocaleString()}\n`;
    });

    message += `\nTOTAL: ₦${total.toLocaleString()}`;
    message += "\n\nPlease tell me how to complete my order.";

    const url = "https://wa.me/2349037093269?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

// Keep existing HTML onclick buttons working.
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.checkoutWhatsApp = checkoutWhatsApp;

// Display the current year.
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
