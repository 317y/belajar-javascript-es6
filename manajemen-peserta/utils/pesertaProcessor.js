// membuat Function dengan default parameter lulus/tidak lulus
export const displayPeserta = (name = "unknown",  score = 0,  status = score >= 80 ? "Lulus" : "Belum Lulus") => {
  return `Nama: ${name}, Score: ${score}, Status: ${status}`;
};

// Destructuring untuk ambil data
export const createPesertaMap = (pesertaList = []) => {
  const pesertaMap = new Map();

  for (const { id, name, email, class: className, score } of pesertaList) {
    pesertaMap.set(email, { id, name, email, class: className, score });
  }

  return pesertaMap;
};

// Ambil unique email
export const getUniqueEmails = (pesertaList = []) => {
  // use set
  const emails = new Set(pesertaList.map(p => p.email));
  // return spread unique email
  return [...emails];
}

// Ambil peserta berdasarkan class
export const getPesertaByClass = (pesertaList = [], className = "") => {
  const result = [];
  /**
   * for of
   * bandingkan apakah kelas data sama dengan kelas yang dicari
   * if true: push datanya
   */
  for (const { id, name, email, class: pesertaClass, score } of pesertaList) {
    if (pesertaClass === className) {
        result.push ({ id, name, email, class: pesertaClass, score})
    }
} 

return result;
}

// buat fungsi untuk ambil peserta unique
export const getUniquePeserta  = (pesertaList = []) => {
  return [...createPesertaMap(pesertaList).values()]
}