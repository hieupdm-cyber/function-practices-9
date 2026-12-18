/**
 * HỆ THỐNG TÍNH TIỀN TECHMART (LEGACY CODE)
 * LỖI KIẾN TRÚC: Vi phạm nghiêm trọng nguyên lý Single Responsibility (SRP)
 */
function processOrder(cart, customerType) {
    // 1. Tính tổng tiền hàng
    let subtotal = 0;
    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
    }

    // 2. Tính toán giảm giá
    let discount = 0;
    if (customerType === "VIP") {
        discount = subtotal * 0.20; // VIP giảm 20%
    } else if (customerType === "MEMBER") {
        discount = subtotal * 0.10; // Member giảm 10%
    }
    let totalAfterDiscount = subtotal - discount;

    // 3. Tính thuế VAT
    let tax = totalAfterDiscount * 0.10; // Thuế 10%
    let finalTotal = totalAfterDiscount + tax;

    // 4. In hóa đơn
    console.log("--- HÓA ĐƠN TECHMART ---");
    console.log("Tạm tính: " + subtotal + " VNĐ");
    console.log("Giảm giá: " + discount + " VNĐ");
    console.log("Thuế VAT: " + tax + " VNĐ");
    console.log("TỔNG THANH TOÁN: " + finalTotal + " VNĐ");
    console.log("------------------------");

    return finalTotal;
}

// Dữ liệu chạy thử
const myCart = [
    { item: "Laptop", price: 15000000, quantity: 1 },
    { item: "Chuột", price: 300000, quantity: 2 }
];
processOrder(myCart, "VIP");