// Nama class
class Kalkulator {
    // Method utama untuk operasi dasar
    hitung(operasi, a, b) {
        switch (operasi) {
            case 'tambah':
                return a + b;
            case 'kurang':
                return a - b;
            case 'bagi':
                return a / b;
            case 'kali':
                return a * b;
            case 'modulo':
                return a % b;
            default:
                return `Operasi "${operasi}" belum didukung.`;
        }
    }

    // Method tambahan khusus untuk modulo
    modulo(a, b) {
        return a % b;
    }
}

// Export class agar bisa digunakan di file lain
module.exports = Kalkulator;
