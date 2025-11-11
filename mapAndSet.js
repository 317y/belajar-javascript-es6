const siswa = new Map();

// Gunakan Set untuk daftar pelajaran (unik)
siswa.set('Edy', new Set(['Math', 'English', 'Math']));
siswa.set('Siti', new Set(['Science', 'Math']));

// Tampilkan data
for (const [nama, pelajaran] of siswa) {
  console.log(`${nama} belajar: ${[...pelajaran].join(', ')}`);
}