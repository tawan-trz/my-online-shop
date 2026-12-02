// 1. State (ตัวแปรเก็บสถานะปัจจุบันของตะกร้า)
let cartCount = 0;

// 2. เลือกปุ่มทั้งหมดในหน้าเว็บมาเก็บไว้
const buttons = document.querySelectorAll('button');

// 3. วนลูปติดตัวดักจับเหตุการณ์ (Event Listener) ให้ปุ่มทุกปุ่ม
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    // เพิ่มจำนวนสินค้าทีละ 1
    cartCount = cartCount + 1;
    
    // แสดงค่าใน Console (เอาไว้ฝึกเช็กค่าเบื้องหลัง)
    console.log('จำนวนสินค้าในตะกร้าตอนนี้:', cartCount);
    
    // แจ้งเตือนผู้ใช้
    alert(`เพิ่มสินค้าลงตะกร้าแล้ว! (รวมทั้งหมด ${cartCount} ชิ้น)`);
  });
});