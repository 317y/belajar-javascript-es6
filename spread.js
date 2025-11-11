const user = { nama: "Edy", umur: 30 };
const detail = { pekerjaan: "DevOps", skill: "FullStack" };
const kantor = { kampus: "PSSN", kota: "Bogor" };

const profil = { ...user, ...detail, ...kantor };
console.log(profil);