import { createContext, useContext, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

/**
 * Helper untuk memeriksa apakah token JWT sudah kedaluwarsa secara mandiri di sisi klien
 */
function isTokenExpired(token) {
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return true;
    const base64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const decoded = JSON.parse(jsonPayload);
    if (!decoded.exp) return false;
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

/**
 * Mengambil sesi autentikasi awal dari localStorage secara sinkron
 */
function getInitialAuthState() {
  try {
    const storedToken = authService.getToken();
    const storedUser = authService.getUser();

    if (storedToken && storedUser) {
      if (isTokenExpired(storedToken)) {
        console.warn("Sesi lokal telah kedaluwarsa. Menghapus sesi...");
        authService.clearSession();
        return { token: null, user: null };
      }
      return { token: storedToken, user: storedUser };
    }
  } catch (error) {
    console.error("Gagal membaca sesi lokal:", error);
    authService.clearSession();
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getInitialAuthState);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fungsi Login
   */
  const login = async (username, password) => {
    setIsLoading(true);
    try {
      const res = await authService.login(username, password);
      const { token: receivedToken, user: receivedUser } = res.data;

      setAuthState({ token: receivedToken, user: receivedUser });
      authService.saveSession(receivedToken, receivedUser);

      return receivedUser;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fungsi Logout
   */
  const logout = () => {
    setAuthState({ token: null, user: null });
    authService.clearSession();
  };

  const value = {
    user: authState.user,
    token: authState.token,
    role: authState.user?.role || null,
    isAuthenticated: Boolean(authState.token && authState.user),
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/* eslint-disable-next-line react-refresh/only-export-components */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return context;
}
