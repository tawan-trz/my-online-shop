// 1. ชุดข้อมูลสินค้า (เพิ่ม property 'category' เพื่อระบุหมวดหมู่)
const products = [
  {
    id: 1,
    name: 'Oversized Cotton Tee - White',
    price: 490,
    category: 'tee',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
  },
  {
    id: 2,
    name: 'Street Heavyweight Hoodie - Black',
    price: 1290,
    category: 'hoodie',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500'
  },
  {
    id: 3,
    name: 'Vintage Bomber Jacket',
    price: 1590,
    category: 'jacket',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500'
  }
];

// 2. State เก็บรายการตะกร้า, หมวดหมู่ที่เลือก และคำค้นหาปัจจุบัน
let cart = JSON.parse(localStorage.getItem('trz_cart')) || [];
let currentCategory = 'all';
let currentSearch = '';

// 3. อ้างอิง Element บนหน้าเว็บ
const productList = document.getElementById('product-list');
const cartCountElement = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartLink = document.getElementById('cart-link');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

// 4. ฟังก์ชันแสดงรายการสินค้าตามเงื่อนไขการค้นหาและหมวดหมู่
function renderProducts() {
  productList.innerHTML = '';

  // กรองสินค้าให้ตรงทั้งหมวดหมู่และคำค้นหา
  const filteredProducts = products.filter((item) => {
    const matchCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (filteredProducts.length === 0) {
    productList.innerHTML = '<p style="color:#777; grid-column: 1/-1; text-align:center; padding: 20px;">ไม่พบสินค้าที่ตรงกับการค้นหา</p>';
    return;
  }

  filteredProducts.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div>
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>ราคา: ${item.price.toLocaleString()} บาท</p>
      </div>
      <button onclick="addToCart(${item.id}, this)">เพิ่มลงตะกร้า</button>
    `;

    productList.appendChild(card);
  });
}

// 5. ดักจับการพิมพ์ในช่องค้นหา (ทำงานทันทีทุกตัวอักษรที่พิมพ์)
searchInput.addEventListener('input', (e) => {
  currentSearch = e.target.value;
  renderProducts();
});

// 6. ดักจับการกดปุ่มเลือกหมวดหมู่
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // สลับไฮไลต์สีดำไปยังปุ่มที่เพิ่งกด
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

// 7. ระบบตะกร้าสินค้า (เพิ่ม / ลบ / คำนวณยอด)
function addToCart(productId, buttonElement) {
  const selectedProduct = products.find((p) => p.id === productId);
  cart.push(selectedProduct);
  updateCartUI();

  const originalText = buttonElement.textContent;
  buttonElement.textContent = 'เพิ่มแล้ว ✓';
  buttonElement.style.backgroundColor = '#2e7d32';

  setTimeout(() => {
    buttonElement.textContent = originalText;
    buttonElement.style.backgroundColor = '#111111';
  }, 800);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  localStorage.setItem('trz_cart', JSON.stringify(cart));
  cartCountElement.textContent = cart.length;
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align:center; color:#777;">ยังไม่มีสินค้าในตะกร้า</p>';
    cartTotalElement.textContent = '0';
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div style="font-size: 14px; color: #555;">${item.price.toLocaleString()} บาท</div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">ลบ</button>
    `;
    cartItemsContainer.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalElement.textContent = total.toLocaleString();
}

cartLink.addEventListener('click', (e) => {
  e.preventDefault();
  updateCartUI();
  cartModal.classList.remove('hidden');
});

closeCartBtn.addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  alert(`สั่งซื้อสำเร็จ! ยอดชำระทั้งหมด ${cartTotalElement.textContent} บาท ขอบคุณที่ใช้บริการ TRZ STUDIO`);
  cart = [];
  updateCartUI();
  cartModal.classList.add('hidden');
});

// 8. สั่งวาดสินค้าครั้งแรกตอนเปิดหน้าเว็บ
renderProducts();
updateCartUI();