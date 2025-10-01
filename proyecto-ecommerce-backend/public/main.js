const productList = document.getElementById('product-list');

// Mostrar productos
const fetchProducts = async () => {
  try {
    const res = await fetch('/api/products');
    const products = await res.json();

    productList.innerHTML = '';
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price}</p>
        <p>Stock: ${product.stock}</p>
        <p>Categoria: ${product.category}</p>
        <button onclick="addToCart('${product.id}', 1)">Agregar al carrito</button>
      `;
      productList.appendChild(card);
    });
  } catch (error) {
    console.error('Error cargando productos:', error);
    productList.innerHTML = '<p>Error cargando productos</p>';
  }
};

// Agregar al carrito
const addToCart = async (productId, quantity) => {
  const token = localStorage.getItem('token');
  if (!token) return alert('Debes iniciar sesión');

  try {
    const res = await fetch('/api/carts/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ productId, quantity })
    });

    const data = await res.json();
    if (res.ok) alert('Producto agregado al carrito');
    else alert(data.message || 'Error agregando al carrito');
  } catch (error) {
    console.error(error);
  }
};

fetchProducts();


