/**
 * Utilitas pemformatan mata uang, tanggal, dan waktu untuk aplikasi e-Retribusi
 */

/**
 * Format angka ke mata uang Rupiah
 * @param {number|string} amount - Nominal angka
 * @param {boolean} [withPrefix=true] - Menambahkan awalan "Rp "
 * @returns {string} Contoh: "Rp 5.000" atau "5.000"
 */
export function formatRupiah(amount, withPrefix = true) {
  const num = Number(amount) || 0;
  const formatted = num.toLocaleString("id-ID");
  return withPrefix ? `Rp ${formatted}` : formatted;
}

/**
 * Mengambil string tanggal hari ini dengan format YYYY-MM-DD (WIB/Lokal)
 * @returns {string} Contoh: "2026-11-29"
 */
export function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Mengambil string tanggal kemarin dengan format YYYY-MM-DD
 * @returns {string} Contoh: "2026-11-28"
 */
export function getYesterdayString() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Menghitung tanggal sebelum atau sesudah dari tanggal acuan (offset hari)
 * @param {string} dateStr - Tanggal format YYYY-MM-DD
 * @param {number} offsetDays - Nilai pergeseran hari (-1 untuk H-1, 1 untuk H+1)
 * @returns {string} Contoh: "2026-11-30"
 */
export function getAdjacentDayString(dateStr, offsetDays) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const target = new Date(y, m - 1, d);
  target.setDate(target.getDate() + offsetDays);
  const newY = target.getFullYear();
  const newM = String(target.getMonth() + 1).padStart(2, "0");
  const newD = String(target.getDate()).padStart(2, "0");
  return `${newY}-${newM}-${newD}`;
}

/**
 * Format tanggal ke bahasa Indonesia lengkap (hari, tanggal bulan tahun)
 * @param {string|Date} input - String YYYY-MM-DD atau objek Date
 * @returns {string} Contoh: "Minggu, 29 November 2026"
 */
export function formatTanggalIndo(input) {
  if (!input) return "";
  let date;
  if (typeof input === "string" && input.includes("-") && input.length === 10) {
    const [year, month, day] = input.split("-").map(Number);
    date = new Date(year, month - 1, day);
  } else {
    date = new Date(input);
  }
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Format tanggal ke versi ringkas (tanggal bln tahun)
 * @param {string|Date} input - String YYYY-MM-DD atau objek Date
 * @returns {string} Contoh: "29 Nov 2026"
 */
export function formatTanggalSingkat(input) {
  if (!input) return "";
  let date;
  if (typeof input === "string" && input.includes("-") && input.length === 10) {
    const [year, month, day] = input.split("-").map(Number);
    date = new Date(year, month - 1, day);
  } else {
    date = new Date(input);
  }
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format waktu ke jam:menit:detik WIB
 * @param {string|Date} input - ISO timestamp atau objek Date
 * @returns {string} Contoh: "14:30:25"
 */
export function formatWaktuWIB(input) {
  if (!input) return "";
  const date = new Date(input);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
