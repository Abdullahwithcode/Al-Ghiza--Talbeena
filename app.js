let count = 0;
let selectedPrice = 0; // numeric price in rupees (no commas)

function updateCount() {
    document.getElementById("count").innerHTML = count;
    const totalEl = document.getElementById("total");
    const total = (selectedPrice || 0) * count;
    totalEl.textContent = "Total: Rs." + (total).toLocaleString();
}

function increaseCount() {
    count++;
    updateCount();
}

function decreaseCount() {
    count--;
    if (count < 0) {
        count = 0;
    }
    updateCount();
}

function resetCount() {
    count = 0;
    updateCount();
}

document.getElementById("btnplus").addEventListener("click", increaseCount);
document.getElementById("btnminus").addEventListener("click", decreaseCount);
document.getElementById("btnreset").addEventListener("click", resetCount);

// Read URL params to populate image and price when arriving from product page
function getParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

const imgParam = getParam('img');
const priceParam = getParam('price');

if (imgParam) {
    const imgEl = document.querySelector('.cart-image img');
    if (imgEl) imgEl.src = imgParam;
}

if (priceParam) {
    const rateEl = document.getElementById('rate');
    if (rateEl) rateEl.textContent = priceParam;

    // extract numeric value from price string like "Rs.4,999" or "From Rs.1,599"
    const numeric = parseInt(priceParam.replace(/[^\d]/g, ''), 10) || 0;
    selectedPrice = numeric;
    // initialize displayed total
    document.getElementById('total').textContent = "Total: Rs." + (selectedPrice * count).toLocaleString();
}

function addToCart() {
    if (count <= 0) {
        alert('Quantity must be at least 1');
        return;
    }

    const img = (document.querySelector('.cart-image img') || {}).src || '';
    const priceText = (document.getElementById('rate') || {}).textContent || '';
    const priceNum = selectedPrice || 0;

    const item = { img, priceText, priceNum, qty: count };

    const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const existing = cart.find(i => i.img === img && i.priceNum === priceNum);
    if (existing) {
        existing.qty = (existing.qty || 0) + count;
    } else {
        cart.push(item);
    }
    localStorage.setItem('cartItems', JSON.stringify(cart));

    window.location.href = 'index.html';
}

const addBtn = document.getElementById('btnAddCart');
if (addBtn) addBtn.addEventListener('click', addToCart);
