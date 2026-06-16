// =============================================
// AUTO-INJECT QTY CONTROLLER STYLES (no CSS file change needed)
// Perfectly matched to your existing CSS design system
// =============================================
(function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Same height & border-radius as your .btn-add-to-cart (padding:10px 20px = ~40px tall) */
        .qty-controller {
            display: inline-flex;
            align-items: center;
            border: 2px solid #e23744;
            border-radius: 8px;
            overflow: hidden;
            background: #fff;
            min-width: 115px;
            height: 40px;
            animation: qtyPopIn 0.18s ease;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        @keyframes qtyPopIn {
            from { transform: scale(0.80); opacity: 0; }
            to   { transform: scale(1);   opacity: 1; }
        }

        /* Matches .btn-add-to-cart background, hover, and transition */
        .qty-ctrl-btn {
            background: #e23744;
            color: #fff;
            border: none;
            width: 38px;
            height: 100%;
            font-size: 20px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s;
            flex-shrink: 0;
            padding: 0;
            line-height: 1;
        }

        .qty-ctrl-btn:hover {
            background: #d62839;
        }

        /* Quantity number */
        .qty-ctrl-value {
            flex: 1;
            text-align: center;
            font-size: 15px;
            font-weight: 600;
            color: #e23744;
            user-select: none;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
    `;
    document.head.appendChild(style);
})();

// =============================================
// AUTH GUARD
// =============================================
if (localStorage.getItem("userRole") !== "student") {
    alert("Please Login First");
    window.location.href = "index.html";
}

// =============================================
// SHOW WELCOME NAME
// =============================================
const studentName = localStorage.getItem("studentName") || "Student";
document.getElementById("welcomeText").textContent = "Welcome, " + studentName + "!";

// =============================================
// DEFAULT MENU DATA
// =============================================
const defaultMenu = [
    { id: 1,  name: 'Samosa',        category: 'snacks',      price: 20,  description: 'Crispy golden samosa filled with spiced potatoes',    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80', type: 'veg' },
    { id: 2,  name: 'Bread Pakora',  category: 'snacks',      price: 30,  description: 'Deep fried bread slices with potato filling',           image: 'https://cdn.prod.website-files.com/64931d2aee18510b47f4bb1f/6840b079332c91ced5cb2045_Sandwich-bread-Pakora-Recipe-Cover.jpg', type: 'veg' },
    { id: 3,  name: 'Veg Sandwich',  category: 'snacks',      price: 40,  description: 'Fresh vegetables with mint chutney',                    image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=500&q=80', type: 'veg' },
    { id: 4,  name: 'French Fries',  category: 'snacks',      price: 50,  description: 'Crispy golden fries with ketchup',                      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80', type: 'veg' },
    { id: 5,  name: 'Chole Bhature', category: 'main-course', price: 80,  description: 'Spicy chickpea curry with fluffy bhature',              image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&q=80', type: 'veg' },
    { id: 6,  name: 'Aloo Paratha',  category: 'main-course', price: 60,  description: 'Stuffed flatbread with spiced potatoes',                image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80', type: 'veg' },
    { id: 7,  name: 'Veg Fried Rice',category: 'main-course', price: 90,  description: 'Stir-fried rice with mixed vegetables',                 image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80', type: 'veg' },
    { id: 8,  name: 'Hakka Noodles', category: 'main-course', price: 85,  description: 'Indo-Chinese style stir-fried noodles',                 image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500&q=80', type: 'veg' },
    { id: 9,  name: 'Veg Burger',    category: 'main-course', price: 70,  description: 'Classic burger with veggie patty',                      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', type: 'veg' },
    { id: 10, name: 'Paneer Roll',   category: 'main-course', price: 75,  description: 'Grilled paneer wrapped in soft roti',                   image: 'https://images.unsplash.com/photo-1593252719532-6295e4c4e93c?w=500&q=80', type: 'veg' },
    { id: 11, name: 'Veg Momos',     category: 'snacks',      price: 50,  description: 'Steamed dumplings with vegetable filling',              image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80', type: 'veg' },
    { id: 12, name: 'Masala Chai',   category: 'beverages',   price: 15,  description: 'Traditional Indian spiced tea',                         image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80', type: 'veg' },
    { id: 13, name: 'Cold Coffee',   category: 'beverages',   price: 50,  description: 'Chilled coffee with ice cream',                         image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&q=80', type: 'veg' },
    { id: 14, name: 'Mango Shake',   category: 'beverages',   price: 60,  description: 'Fresh mango blended with milk',                         image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&q=80', type: 'veg' },
    { id: 15, name: 'Soft Drink',    category: 'beverages',   price: 30,  description: 'Chilled carbonated beverages',                          image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&q=80', type: 'veg' },
    { id: 16, name: 'Gulab Jamun',   category: 'desserts',    price: 40,  description: 'Sweet milk solid balls in sugar syrup',                 image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&q=80', type: 'veg' },
    { id: 17, name: 'Ice Cream',     category: 'desserts',    price: 50,  description: 'Assorted flavors of ice cream',                         image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80', type: 'veg' },
    { id: 18, name: 'Brownie',       category: 'desserts',    price: 60,  description: 'Rich chocolate brownie',                                image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=500&q=80', type: 'veg' }
];

// Load menu items (admin can add more via admin panel)
window.menuItems = [];

// =============================================
// CART
// =============================================
let cart = [];

// =============================================
// DISPLAY MENU
// =============================================
function displayMenu(items) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    if (items.length === 0) {
        menuGrid.innerHTML = '<p style="text-align:center;color:#888;padding:40px;grid-column:1/-1;">No items found.</p>';
        return;
    }

    items.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';

        const cartItem = cart.find(i => i.id === item.id);
        const qty = cartItem ? cartItem.quantity : 0;

        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-card-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="menu-card-content">
                <div class="menu-card-header">
                    <h3 class="menu-card-title">${item.name}</h3>
                    <div class="veg-indicator ${item.type || 'veg'}">
                        <div class="veg-dot"></div>
                    </div>
                </div>
                <p class="menu-card-description">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">₹${item.price}</span>
                    ${qty === 0
                        ? `<button class="btn-add-to-cart" onclick="addToCart(${item.id})">Add to Cart</button>`
                        : `<div class="qty-controller" id="qty-ctrl-${item.id}">
                               <button class="qty-ctrl-btn" onclick="decreaseQty(${item.id})">−</button>
                               <span class="qty-ctrl-value">${qty}</span>
                               <button class="qty-ctrl-btn" onclick="increaseQty(${item.id})">+</button>
                           </div>`
                    }
                </div>
            </div>
        `;
        menuGrid.appendChild(menuCard);
    });
}

// =============================================
// REFRESH SINGLE MENU CARD BUTTON (no full re-render)
// =============================================
function refreshMenuCardButton(itemId) {
    const cartItem = cart.find(i => i.id === itemId);
    const qty = cartItem ? cartItem.quantity : 0;

    // Find the card footer that has this item's button or controller
    const allCards = document.querySelectorAll('.menu-card');
    allCards.forEach(card => {
        const hasBtn  = card.querySelector(`[onclick="addToCart(${itemId})"]`);
        const hasCtrl = card.querySelector(`#qty-ctrl-${itemId}`);
        if (!hasBtn && !hasCtrl) return;

        const footer = card.querySelector('.menu-card-footer');
        if (!footer) return;

        const existing = footer.querySelector('.btn-add-to-cart, .qty-controller');

        if (qty === 0) {
            // Switch back to Add to Cart button
            const newBtn = document.createElement('button');
            newBtn.className = 'btn-add-to-cart';
            newBtn.setAttribute('onclick', `addToCart(${itemId})`);
            newBtn.textContent = 'Add to Cart';
            existing?.replaceWith(newBtn);
        } else {
            // Switch to / update the qty controller
            const newCtrl = document.createElement('div');
            newCtrl.className = 'qty-controller';
            newCtrl.id = `qty-ctrl-${itemId}`;
            newCtrl.innerHTML = `
                <button class="qty-ctrl-btn" onclick="decreaseQty(${itemId})">−</button>
                <span class="qty-ctrl-value">${qty}</span>
                <button class="qty-ctrl-btn" onclick="increaseQty(${itemId})">+</button>
            `;
            existing?.replaceWith(newCtrl);
        }
    });
}

// =============================================
// CART FUNCTIONS
// =============================================
function addToCart(itemId) {
    const item = window.menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existing = cart.find(i => i.id === itemId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
    updateCartCount();
    refreshMenuCardButton(itemId);
}

function increaseQty(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += 1;
        updateCart();
        updateCartCount();
        refreshMenuCardButton(itemId);
    }
}

function decreaseQty(itemId) {
    const idx = cart.findIndex(i => i.id === itemId);
    if (idx !== -1) {
        if (cart[idx].quantity > 1) {
            cart[idx].quantity -= 1;
        } else {
            cart.splice(idx, 1);
        }
        updateCart();
        updateCartCount();
        refreshMenuCardButton(itemId);
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalAmount.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/70x70?text=IMG'">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="decreaseSidebarQty(${item.id})">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="increaseSidebarQty(${item.id})">+</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    totalAmount.textContent = total;
}

// Cart SIDEBAR +/- (syncs back to menu card)
function increaseSidebarQty(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += 1;
        updateCart();
        updateCartCount();
        refreshMenuCardButton(itemId);
    }
}

function decreaseSidebarQty(itemId) {
    const idx = cart.findIndex(i => i.id === itemId);
    if (idx !== -1) {
        if (cart[idx].quantity > 1) {
            cart[idx].quantity -= 1;
        } else {
            cart.splice(idx, 1);
        }
        updateCart();
        updateCartCount();
        refreshMenuCardButton(itemId);
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    document.getElementById('cartBadge').textContent = totalItems;
}

// =============================================
// CART SIDEBAR TOGGLE
// =============================================
const cartSidebar = document.getElementById('cartSidebar');
const floatingCart = document.getElementById('floatingCart');
const closeCartBtn = document.getElementById('closeCart');

floatingCart.addEventListener('click', () => cartSidebar.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartSidebar.classList.remove('open'));

document.getElementById('cartNavLink').addEventListener('click', function (e) {
    e.preventDefault();
    cartSidebar.classList.add('open');
});

document.addEventListener('click', function (e) {
    if (cartSidebar.classList.contains('open') &&
        !cartSidebar.contains(e.target) &&
        !floatingCart.contains(e.target)) {
        cartSidebar.classList.remove('open');
    }
});

// =============================================
// FILTER BUTTONS
// =============================================
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {

    button.addEventListener('click', function () {

        filterButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        this.classList.add('active');

        const category =
            this.getAttribute('data-category');

        if (category === 'all') {

            displayMenu(window.menuItems);

        } else {

            const filtered =
                window.menuItems.filter(item =>
                    item.category === category
                );

            console.log("Category:", category);
            console.log("All Items:", window.menuItems);
            console.log("Filtered:", filtered);

            displayMenu(filtered);
        }
    });

});

// =============================================
// SEARCH
// =============================================
document.getElementById('searchInput').addEventListener('input', function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = window.menuItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
    displayMenu(filtered);
});

// =============================================
// PAYMENT POPUP
// =============================================
function openPaymentPopup() {
    document.getElementById("paymentPopup").style.display = "flex";
}

function closePaymentPopup() {
    document.getElementById("paymentPopup").style.display = "none";
}

document.getElementById("checkoutBtn").addEventListener("click", function () {
    const total = document.getElementById("totalAmount").innerText;
    if (total === "0" || cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    cartSidebar.classList.remove('open');
    openPaymentPopup();
});

document.getElementById("paidBtn").addEventListener("click", async function (){
    const utr = prompt("Enter last 4 digits of your Transaction / UTR ID:");

    if (!utr || utr.trim().length < 4) {
        alert("Please enter a valid Transaction ID (at least 4 digits).");
        return;
    }

    const total = document.getElementById("totalAmount").innerText;
    const orderId = "SC" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 1000);

    const order = {
        orderId: orderId,
        studentName: localStorage.getItem("studentName") || "Unknown",
        items: [...cart],
        total: total,
        paymentMethod: "UPI / QR",
        paymentStatus: "Pending Verification",
        utr: utr.trim(),
        status: "Pending",
        orderTime: new Date().toLocaleString()
    };

    try {

    const response = await fetch(
        "http://localhost:5233/api/Orders",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: Number(localStorage.getItem("userId")),
                studentName: localStorage.getItem("userName"),

                totalAmount: Number(total),

                paymentMethod: "UPI / QR",

                paymentStatus: "Pending Verification",

                utr: utr.trim(),

                status: "Pending",

                items: cart.map(item => ({
                    menuItemId: item.id,
                    itemName: item.name,
                    price: item.price,
                    quantity: item.quantity
                }))
            })
        }
    );

    const result = await response.json();

    if (!response.ok) {

        alert("Failed to place order");

        return;
    }

    closePaymentPopup();

    alert(
        "✅ Order Submitted Successfully!\n\nOrder No: "
        + result.orderId
    );

    cart = [];

    updateCart();

    updateCartCount();

    displayMenu(window.menuItems);

}

catch (error) {

    console.error(error);

    alert("Unable to connect to server");

}

    closePaymentPopup();
    alert("✅ Order Submitted Successfully!\nOrder ID: " + orderId + "\n\nWaiting for Admin Payment Verification.");

    cart = [];
    updateCart();
    updateCartCount();
    displayMenu(window.menuItems); // Reset all card buttons back to "Add to Cart"
});

// =============================================
// LOGOUT
// =============================================
document.getElementById('logoutBtn').addEventListener('click', function () {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem("userRole");
        localStorage.removeItem("studentName");
        window.location.href = 'index.html';
    }
});

// // =============================================
// // RELOAD MENU IF ADMIN ADDED ITEMS
// // =============================================
// window.addEventListener("focus", () => {
//     const updated = JSON.parse(localStorage.getItem("menuItems"));
//     if (updated) {
//         menuItems = updated;
//         displayMenu(menuItems);
//     }
// });

// =============================================
// LOAD MENU FROM DATABASE
// =============================================
async function loadMenuFromDatabase() {

    try {

        const response =
            await fetch("http://localhost:5233/api/Menu");

        const data = await response.json();

        window.menuItems = data.map(item => ({
            id: item.id,
            name: item.name,
            category: item.category,
            price: item.price,
            description: item.description,
            image: item.imageUrl,
            type: item.foodType || "veg"
        }));

        displayMenu(window.menuItems);

    }
    catch (error) {

        console.error(error);

        alert("Unable to load menu from server");

    }
}

// =============================================
// INITIAL LOAD
// =============================================
loadMenuFromDatabase();