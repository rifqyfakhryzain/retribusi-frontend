import api from "./api";

/**
 * Service Modul Manajemen Akun Pengguna (Khusus Admin)
 * Menyediakan pemanggilan API endpoint /api/users.
 * Catatan: Sesuaikan nama field body di sini jika kontrak akhir backend berbeda.
 */
export const userService = {
  /**
   * Mengambil seluruh daftar pengguna beserta status aktifnya
   * @returns {Promise<Object>} Respon API berisi array pengguna
   */
  async getAllUsers() {
    const response = await api.get("/users");
    return response.data;
  },

  /**
   * Menambahkan akun pengguna baru (misal: Petugas Lapangan)
   * @param {Object} userData - { nama, username, password, role }
   * @returns {Promise<Object>} Data pengguna baru
   */
  async createUser(userData) {
    const response = await api.post("/users", userData);
    return response.data;
  },

  /**
   * Memperbarui profil atau role pengguna
   * @param {number|string} id - ID pengguna
   * @param {Object} userData - { nama, username, role }
   * @returns {Promise<Object>} Data pengguna setelah diperbarui
   */
  async updateUser(id, userData) {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  /**
   * Mengubah status aktif/nonaktif akun pengguna (soft delete)
   * @param {number|string} id - ID pengguna
   * @param {boolean} isActive - Status akun baru
   * @returns {Promise<Object>} Data pengguna dengan status terbaru
   */
  async updateUserStatus(id, isActive) {
    const response = await api.patch(`/users/${id}/status`, {
      is_active: isActive,
    });
    return response.data;
  },

  /**
   * Mereset kata sandi akun pengguna
   * @param {number|string} id - ID pengguna
   * @param {string} password - Kata sandi baru
   * @returns {Promise<Object>} Konfirmasi reset kata sandi
   */
  async resetPassword(id, password) {
    const response = await api.patch(`/users/${id}/reset-password`, {
      password,
    });
    return response.data;
  },
};

export default userService;
