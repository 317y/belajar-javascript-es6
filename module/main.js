const { Kalkulator } = require('./class.js');

const kalkulator = new Kalkulator();

console.log(kalkulator.hitung('tambah', 10, 3));  // 13
console.log(kalkulator.modulo(10, 3));            // 1
