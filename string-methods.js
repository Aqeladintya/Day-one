// METHOD : Code siap pakai, berfungsi untuk manipulasi data

// STRING METHODS
// Slice
// .slice(startIndex, endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(0, 5)); // slice index ke 0 sampai index ke-4 --->'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai index ke-6 --->'em   '
console.log(description.slice(8, 4)); // Output nya kosong karena startIdex tidak boleh lebih besar dari endIndex
console.log(description.slice(0, 1000));

// substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";

phoneNumber = "628135792468";
let lastThreeDigits = phoneNumber.length - 3;
let result = phoneNumber.substring(0, lastThreeDigits) + "***";
console.log(tresult);
