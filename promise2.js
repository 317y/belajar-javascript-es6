// Ambil data dari API publik
fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    // Pastikan respon berhasil
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json(); // ubah hasil ke JSON
  })
  .then(data => {
    console.log("Data pengguna:", data);
  })
  .catch(error => {
    console.error("Terjadi kesalahan:", error.message);
  });

