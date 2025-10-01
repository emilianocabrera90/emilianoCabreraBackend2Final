const cartContainer = document.getElementById('cart-container');
const purchaseBtn = document.getElementById('purchase-btn');

const fetchCart = async () => {
  const token = localStorage.getItem('token');
  if (!token) return alert('Debes iniciar sesión');

  try {
    const res = await fetch('/api/carts/current', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const cart = await res.json();

    cartContainer.innerHTML = '';
    if (!cart || cart.products.length === 0) {
      cartContainer.innerHTML = '<p>El carrito está vacío</p>';
      return;
    }

    cart.products.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <span>${item.product.title} x ${item.quantity}</span>
        <span>$${item.product.price * item.quantity}</span>
      `;
      cartContainer.appendChild(div);
    });
  } catch (error) {
    console.error(error);
  }
};

const purchaseCart = async () => {
  const token = localStorage.getItem('token');
  if (!token) return alert('Debes iniciar sesión');

  try {
    const res = await fetch('/api/carts/purchase', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({})
    });

    const data = await res.json();
    if (res.ok) {
      alert(`Compra exitosa! Ticket: ${data.ticket.code}`);
      fetchCart();
    } else {
      alert(data.message || 'Error comprando carrito');
    }
  } catch (error) {
    console.error(error);
  }
};

purchaseBtn.addEventListener('click', purchaseCart);
fetchCart();

