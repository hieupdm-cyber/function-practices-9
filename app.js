/**
 * HỆ THỐNG TÍNH TIỀN TECHMART (LEGACY CODE)
 * LỖI KIẾN TRÚC: Vi phạm nghiêm trọng nguyên lý Single Responsibility (SRP)
 */
// function processOrder(cart, customerType) {
//     // 1. Tính tổng tiền hàng
//     let subtotal = 0;
//     for (let i = 0; i < cart.length; i++) {
//         subtotal += cart[i].price * cart[i].quantity;
//     }

//     // 2. Tính toán giảm giá
//     let discount = 0;
//     if (customerType === "VIP") {
//         discount = subtotal * 0.20; // VIP giảm 20%
//     } else if (customerType === "MEMBER") {
//         discount = subtotal * 0.10; // Member giảm 10%
//     }
//     let totalAfterDiscount = subtotal - discount;

//     // 3. Tính thuế VAT
//     let tax = totalAfterDiscount * 0.10; // Thuế 10%
//     let finalTotal = totalAfterDiscount + tax;

//     // 4. In hóa đơn
//     console.log("--- HÓA ĐƠN TECHMART ---");
//     console.log("Tạm tính: " + subtotal + " VNĐ");
//     console.log("Giảm giá: " + discount + " VNĐ");
//     console.log("Thuế VAT: " + tax + " VNĐ");
//     console.log("TỔNG THANH TOÁN: " + finalTotal + " VNĐ");
//     console.log("------------------------");

//     return finalTotal;
// }

function validateCart(cart) {
    if (!cart || !Array.isArray(cart) || cart.length === 0) {
        return false;
    }

    for (const items of cart) {
        if (validateItem(items) !== true) {
            return false;
        };
    }

    return true;
}

function validateItem(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
        return false;
    }

    if (!item.item || typeof item.item !== "string" || item.item.trim() === "") {
        return false;
    }

    if (!Number.isFinite(item.price) || item.price <= 0 ) {
        return false;
    }

    if (!Number.isFinite(item.quantity) || item.quantity <= 0 ) {
        return false;
    }

    return true;
}
function calculateSubTotal(item) {
    const subTotal = item.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return subTotal;
}

function calculateDiscount(subTotal, tier) {
    let discountAmount = 0;
    switch (tier) {
        case 'VIP':
            discountAmount = subTotal * 0.2;
            break;
        case 'MEMBER':
            discountAmount = subTotal * 0.1;
            break;
    }
    return discountAmount;
}

function calculateTax(total, taxRate) {
    return total * taxRate;
}

function calculateTotal(subTotal, discount) {
    return subTotal - discount;
}

function processOrder(cart, tier, taxRate) {
    const validCart = validateCart(cart);
    if (validCart !== true) {
        return [];
    }
    const subTotal = calculateSubTotal(cart);
    const discount = calculateDiscount(subTotal, tier)
    const total = calculateTotal(subTotal, discount);
    const tax = calculateTax(total, taxRate);
    const finalTotal = total + tax;

    console.log("--- HÓA ĐƠN TECHMART ---");
    console.log("Tạm tính: " + subTotal + " VNĐ");
    console.log("Giảm giá: " + discount + " VNĐ");
    console.log("Thuế VAT: " + tax + " VNĐ");
    console.log("TỔNG THANH TOÁN: " + finalTotal + " VNĐ");
    console.log("------------------------");
    return {subTotal, discount, total, tax, finalTotal};
}

// Dữ liệu chạy thử
// const myCart = [
//     { item: "Laptop", price: 15000000, quantity: 1 },
//     { item: "Chuột", price: 300000, quantity: 2 },
//     { item: "Laptop", price: 15000000, quantity: 5 },
// ];
// console.log(validateCart(myCart));
// processOrder(myCart, "VIP");

// --------- KHU KIỂM THỬ ---------
// const emptyCart = [];

// const result = processOrder(emptyCart, "VIP");

// console.assert(
//     result === undefined,
//     "Test 1 FAILED: Empty cart must be rejected"
// );

// Kết quả Assertion failed: Test 1 FAILED: Empty cart must be rejected since result is undefined

// const largeCart = [
//     { item: "Laptop", price: 15000000, quantity: 1 },
//     { item: "Mouse", price: 300000, quantity: 2 },
//     { item: "Keyboard", price: 800000, quantity: 1 },
//     { item: "Monitor", price: 4000000, quantity: 2 }
// ];

// const result = processOrder(largeCart, "VIP");

// --- HÓA ĐƠN TECHMART ---
// Tạm tính: 24400000 VNĐ
// Giảm giá: 4880000 VNĐ
// Thuế VAT: 1952000 VNĐ
// TỔNG THANH TOÁN: 21472000 VNĐ
// ------------------------

// const cart = [
//     { item: "Laptop", price: 15000000, quantity: 1 },
//     { item: "Mouse", price: 300000, quantity: 2 }
// ];

// const result = processOrder(cart, "VIP", 0.08);

// --- HÓA ĐƠN TECHMART ---
// Tạm tính: 15600000 VNĐ
// Giảm giá: 3120000 VNĐ
// Thuế VAT: 998400 VNĐ
// TỔNG THANH TOÁN: 13478400 VNĐ
// ------------------------
