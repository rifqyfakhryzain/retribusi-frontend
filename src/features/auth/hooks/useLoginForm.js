import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { DASHBOARD_ROLES } from "../../../constants/retribusi";

/**
 * Hook untuk mengelola input otentikasi, validasi kredensial, submit login,
 * serta pengisian otomatis kredensial pengujian (quick demo)
 */
export function useLoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!username.trim()) {
      setErrorMsg("Username ID wajib diisi");
      return;
    }
    if (!password) {
      setErrorMsg("Password wajib diisi");
      return;
    }

    try {
      setLoading(true);
      const user = await login(username, password);

      if (DASHBOARD_ROLES.includes(user.role)) {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/scanner", { replace: true });
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Gagal melakukan otentikasi ke server";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const setQuickCredentials = (u, p) => {
    setUsername(u);
    setPassword(p);
    setErrorMsg("");
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    loading,
    errorMsg,
    setErrorMsg,
    handleSubmit,
    setQuickCredentials,
  };
}

export default useLoginForm;
