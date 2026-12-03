// 1. State (ตัวแปรเก็บจำนวนสินค้า)
let cartCount = 0;

// 2. อ้างอิง Element บนหน้าเว็บ (ปุ่มกดทั้งหมด และตัวเลขบนเมนูตะกร้า)
const buttons = document.querySelectorAll('button');
const cartCountElement = document.getElementById('cart-count');

// 3. วนลูปดักจับการคลิกของปุ่มทุกปุ่ม
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    // บวกจำนวนสินค้าเพิ่ม 1
    cartCount = cartCount + 1;

    // อัปเดตตัวเลขบนแถบเมนูหน้าเว็บจริง (แทนการใช้ alert)
    cartCountElement.textContent = cartCount;

    // เปลี่ยนข้อความบนปุ่มชั่วคราวให้รู้ว่ากดติดแล้ว
    const originalText = button.textContent;
    button.textContent = 'เพิ่มแล้ว ✓';
    button.style.backgroundColor = '#2e7d32'; // เปลี่ยนสีปุ่มเป็นสีเขียว

    // หน่วงเวลา 0.8 วินาที แล้วคืนค่าปุ่มกลับเป็นเหมือนเดิม
    setTimeout(() => {
      button.textContent = originalText;
      button.style.backgroundColor = '#111111';
    }, 800);

    console.log('อัปเดตตะกร้าสำเร็จ จำนวนรวม:', cartCount);
  });
});