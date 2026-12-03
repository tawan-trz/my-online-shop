// 1. ชุดข้อมูลสินค้า (Array of Objects) จำลองข้อมูลจากฐานข้อมูล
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

// 2. State เก็บจำนวนสินค้าและยอดเงินรวม
let cartCount = 0;
let totalPrice = 0;

// 3. อ้างอิง Element บนหน้าเว็บ
const productList = document.getElementById('product-list');
const cartCountElement = document.getElementById('cart-count');

// 4. วนลูปอ่านข้อมูลสินค้าทีละชิ้น แล้วสร้างการ์ด HTML อัตโนมัติ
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

// 5. ฟังก์ชันทำงานเมื่อกดปุ่มเพิ่มลงตะกร้า
function addToCart(productId, buttonElement) {
  // ค้นหาข้อมูลสินค้าที่ตรงกับ id ที่ถูกกด
  const selectedProduct = products.find((p) => p.id === productId);

  cartCount += 1;
  totalPrice += selectedProduct.price;

  // อัปเดตตัวเลขบนแถบเมนู
  cartCountElement.textContent = cartCount;

  // เปลี่ยนสถานะปุ่มชั่วคราว
  const originalText = buttonElement.textContent;
  buttonElement.textContent = 'เพิ่มแล้ว ✓';
  buttonElement.style.backgroundColor = '#2e7d32';

  setTimeout(() => {
    buttonElement.textContent = originalText;
    buttonElement.style.backgroundColor = '#111111';
  }, 800);

  console.log(`เพิ่ม: ${selectedProduct.name} | รวม ${cartCount} ชิ้น | ยอดเงินรวม: ${totalPrice.toLocaleString()} บาท`);
}