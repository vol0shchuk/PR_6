let cart = {};
let currentProduct = null;
let currentPrice = 0;

function addToCartModal(name, price) {
    currentProduct = name;
    currentPrice = price;
    document.getElementById('modalQty').style.display = "flex";
}

function confirmAdd() {
    let qty = parseInt(document.getElementById('qtyInput').value);

    if (!cart[currentProduct]) {
        cart[currentProduct] = { price: currentPrice, qty: qty };
    } else {
        cart[currentProduct].qty += qty;
    }

    updateCartCount();
    closeModal('modalQty');
    document.getElementById('modalAdded').style.display = "flex";
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = Object.keys(cart).length;
}

function openCart() {
    if (Object.keys(cart).length === 0) {
        document.getElementById('modalEmpty').style.display = "flex";
        return;
    }

    document.getElementById('productsPage').style.display = "none";
    document.getElementById('cartPage').style.display = "block";

    let cartDiv = document.getElementById('cartItems');
    cartDiv.innerHTML = "";

    for (let name in cart) {
        let item = cart[name];
        cartDiv.innerHTML += `
            <div class="cart-item">
                <h3>${name}</h3>
                <p>Ціна: ${item.price} грн</p>
                <p>Кількість: ${item.qty}</p>
                <p>Сума: ${item.price * item.qty} грн</p>
            </div>
        `;
    }
}

function goBack() {
    document.getElementById('cartPage').style.display = "none";
    document.getElementById('productsPage').style.display = "block";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}
