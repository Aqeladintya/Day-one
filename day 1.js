

















const TotalPrice= 210000;
const isMember= true
const minPurchase = 300000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (TotalPrice >= minPurchase && isMember === true) {
    discount = 0.05;
    deduction = TotalPrice * discount;
    totalPayment = TotalPrice - deduction;
} else if ( totalPrice >= minPurchase && isMember === false) {
discount = 0.03;
deduction = totalPrice * discount;
totalPayment = totalPrice - deduction;
] else {
    discount = 0;
    deduction = totalPrice * discount
    totalPayment = totalPrice - deduction;
}

console.log(`
    Total Belanja : ${total price} \n
    Diskon: ${discount}% \n
    potongan : ${deduction}
    Total Bayar: ${totalPayment}
    `);

 


