// 1. ชุดข้อมูลสินค้า
const products = [
  {
    id: 1,
    name: 'Oversized Cotton Tee - White',
    price: 490,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
  },
  {
    id: 2,
    name: 'Street Heavyweight Hoodie - Black',
    price: 1290,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500'
  },
  {
    id: 3,
    name: 'Vintage Bomber Jacket',
    price: 1590,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500'
  }
];

// 2. State เก็บรายการสินค้าที่ลูกค้ากดเลือก (เป็น Array)
let cart = [];

// 3. อ้างอิง Element บนหน้าเว็บ
const productList = document.getElementById('product-list');
const cartCountElement = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartLink = document.getElementById('cart-link');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// 4. สร้างการ์ดสินค้าหน้าแรก
products.forEach((item) => {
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

// 5. เพิ่มสินค้าลงใน Array ตะกร้า
function addToCart(productId, buttonElement) {
  const selectedProduct = products.find((p) => p.id === productId);
  cart.push(selectedProduct); // เก็บข้อมูลสินค้าชิ้นนั้นลงตะกร้า
  updateCartUI();

  const originalText = buttonElement.textContent;
  buttonElement.textContent = 'เพิ่มแล้ว ✓';
  buttonElement.style.backgroundColor = '#2e7d32';

  setTimeout(() => {
    buttonElement.textContent = originalText;
    buttonElement.style.backgroundColor = '#111111';
  }, 800);
}

// 6. ลบสินค้าออกจากตะกร้าตามตำแหน่ง (Index)
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// 7. อัปเดตตัวเลขเมนู รายการในหน้าต่าง และคำนวณยอดเงินรวม
function updateCartUI() {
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

  // คำนวณยอดเงินรวมทั้งหมดด้วย reduce
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalElement.textContent = total.toLocaleString();
}

// 8. เปิด / ปิด หน้าต่างตะกร้า และกดยืนยันคำสั่งซื้อ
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