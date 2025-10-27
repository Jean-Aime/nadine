let cart = [];
let total = 0;

const products = {
    1: { name: "Silky Straight Extensions", price: 89.99 },
    2: { name: "Bouncy Curls Bundle", price: 94.99 },
    3: { name: "Beach Waves Set", price: 79.99 },
    4: { name: "Volume Boost Pack", price: 69.99 },
    5: { name: "Ombre Highlights", price: 99.99 },
    6: { name: "Platinum Blonde Set", price: 109.99 }
};

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: products[productId].name,
            price: products[productId].price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddedMessage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalElement = document.getElementById('total');
    
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = itemCount;
    
    total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalElement.textContent = total.toFixed(2);
    
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <span style="color: #636e72;">$${item.price.toFixed(2)} each</span>
            </div>
            <div class="quantity-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="margin: 0 10px; font-weight: 600;">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" style="margin-left: 10px; background: #fd79a8; border-radius: 50%; width: 25px; height: 25px;">×</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const orderSummary = cart.map(item => `${item.name} x${item.quantity}`).join('\n');
    alert(`Thank you for your purchase!\n\nOrder Summary:\n${orderSummary}\n\nTotal: $${total.toFixed(2)}\n\nYour premium hair extensions will be shipped within 2-3 business days!\nFree shipping included on orders over $75.`);
    cart = [];
    updateCartDisplay();
    toggleCart();
}

function showAddedMessage() {
    const message = document.createElement('div');
    message.textContent = '✨ Added to cart!';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #6c5ce7;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 25px;
        z-index: 1001;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(108, 92, 231, 0.3);
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(message)) {
                document.body.removeChild(message);
            }
        }, 300);
    }, 2000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}