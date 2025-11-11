async function ambilDataPengguna() {
  try {
    console.log("⏳ Mengambil data dari API...");

    //const response = await fetch('https://jsonplaceholder.typicode.com/users');

    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Data pengguna berhasil diambil:");
    console.log(data);

  } catch (error) {
    console.error("❌ Terjadi kesalahan:", error.message);
  } finally {
    console.log("✨ Selesai memproses API.");
  }
}

ambilDataPengguna();
