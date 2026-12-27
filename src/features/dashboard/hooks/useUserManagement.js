import { useState, useEffect, useCallback, useMemo } from "react";
import userService from "../../../services/userService";
import { ROLES, RETRIBUSI_TIMING } from "../../../constants/retribusi";

const INITIAL_USER_FORM = {
  nama: "",
  username: "",
  password: "",
  role: ROLES.PETUGAS,
};

const INITIAL_RESET_FORM = {
  password: "",
  confirmPassword: "",
};

const MIN_PASSWORD_LENGTH = 6;

/**
 * Hook untuk mengelola CRUD akun pengguna khusus Admin:
 * fetch daftar user, pencarian, filter role/status, tambah/edit, reset password, dan soft delete
 */
export function useUserManagement({ enabled = false } = {}) {
  const [usersList, setUsersList] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState("");
  const [usersFeedback, setUsersFeedback] = useState("");
  const [searchUser, setSearchUser] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");

  // Modal Tambah / Edit Pengguna
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userModalMode, setUserModalMode] = useState("create");
  const [editingUserId, setEditingUserId] = useState(null);
  const [userForm, setUserForm] = useState(INITIAL_USER_FORM);
  const [isSubmittingUser, setIsSubmittingUser] = useState(false);
  const [userFormError, setUserFormError] = useState("");
  const [userFormSuccess, setUserFormSuccess] = useState("");

  // Modal Reset Password
  const [resetTargetUser, setResetTargetUser] = useState(null);
  const [resetForm, setResetForm] = useState(INITIAL_RESET_FORM);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [resetError, setResetError] = useState("");
  const [resetSuccess, setResetSuccess] = useState("");

  // Modal Konfirmasi Toggle Status Akun
  const [statusTargetUser, setStatusTargetUser] = useState(null);
  const [isUpdatingUserStatus, setIsUpdatingUserStatus] = useState(false);

  const fetchUsers = useCallback(async () => {
    if (!enabled) return;
    setIsLoadingUsers(true);
    setUsersError("");
    try {
      const response = await userService.getAllUsers();
      setUsersList(response.data || []);
    } catch (err) {
      setUsersError(
        err.response?.data?.message ||
          err.message ||
          "Gagal memuat daftar akun pengguna",
      );
    } finally {
      setIsLoadingUsers(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let isMounted = true;
    (async () => {
      await Promise.resolve();
      if (isMounted) {
        fetchUsers();
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [enabled, fetchUsers]);

  const openCreateUserModal = () => {
    setUserModalMode("create");
    setEditingUserId(null);
    setUserForm(INITIAL_USER_FORM);
    setUserFormError("");
    setUserFormSuccess("");
    setIsUserModalOpen(true);
  };

  const openEditUserModal = (user) => {
    setUserModalMode("edit");
    setEditingUserId(user.id);
    setUserForm({
      nama: user.nama || "",
      username: user.username || "",
      password: "",
      role: user.role || ROLES.PETUGAS,
    });
    setUserFormError("");
    setUserFormSuccess("");
    setIsUserModalOpen(true);
  };

  const closeUserModal = () => {
    setIsUserModalOpen(false);
    setUserFormError("");
    setUserFormSuccess("");
  };

  const handleSubmitUser = async (e) => {
    e.preventDefault();
    setUserFormError("");
    setUserFormSuccess("");

    if (!userForm.nama.trim()) {
      setUserFormError("Nama lengkap wajib diisi");
      return;
    }
    if (!userForm.username.trim()) {
      setUserFormError("Username login wajib diisi");
      return;
    }
    if (
      userModalMode === "create" &&
      userForm.password.length < MIN_PASSWORD_LENGTH
    ) {
      setUserFormError(
        `Kata sandi minimal ${MIN_PASSWORD_LENGTH} karakter`,
      );
      return;
    }

    setIsSubmittingUser(true);

    try {
      if (userModalMode === "edit") {
        await userService.updateUser(editingUserId, {
          nama: userForm.nama.trim(),
          username: userForm.username.trim(),
          role: userForm.role,
        });
        setUserFormSuccess(`Profil akun ${userForm.username.trim()} berhasil diperbarui.`);
      } else {
        await userService.createUser({
          nama: userForm.nama.trim(),
          username: userForm.username.trim(),
          password: userForm.password,
          role: userForm.role,
        });
        setUserFormSuccess(`Akun ${userForm.username.trim()} berhasil ditambahkan.`);
        setUserForm(INITIAL_USER_FORM);
      }

      fetchUsers();
      setTimeout(() => {
        setIsUserModalOpen(false);
        setUserFormSuccess("");
      }, RETRIBUSI_TIMING.SUCCESS_MODAL_TIMEOUT_MS);
    } catch (err) {
      setUserFormError(
        err.response?.data?.message ||
          err.message ||
          "Gagal menyimpan data pengguna.",
      );
    } finally {
      setIsSubmittingUser(false);
    }
  };

  const openResetPasswordModal = (user) => {
    setResetTargetUser(user);
    setResetForm(INITIAL_RESET_FORM);
    setResetError("");
    setResetSuccess("");
  };

  const closeResetPasswordModal = () => {
    setResetTargetUser(null);
    setResetForm(INITIAL_RESET_FORM);
    setResetError("");
    setResetSuccess("");
  };

  const handleSubmitResetPassword = async (e) => {
    e.preventDefault();
    if (!resetTargetUser) return;
    setResetError("");
    setResetSuccess("");

    if (resetForm.password.length < MIN_PASSWORD_LENGTH) {
      setResetError(`Kata sandi baru minimal ${MIN_PASSWORD_LENGTH} karakter`);
      return;
    }
    if (resetForm.password !== resetForm.confirmPassword) {
      setResetError("Konfirmasi kata sandi tidak cocok");
      return;
    }

    setIsResettingPassword(true);
    try {
      await userService.resetPassword(resetTargetUser.id, resetForm.password);
      setResetSuccess(
        `Kata sandi akun ${resetTargetUser.username} berhasil direset.`,
      );
      setResetForm(INITIAL_RESET_FORM);
      setTimeout(() => {
        closeResetPasswordModal();
      }, RETRIBUSI_TIMING.SUCCESS_MODAL_TIMEOUT_MS);
    } catch (err) {
      setResetError(
        err.response?.data?.message ||
          err.message ||
          "Gagal mereset kata sandi pengguna.",
      );
    } finally {
      setIsResettingPassword(false);
    }
  };

  const handleConfirmToggleUserStatus = async () => {
    if (!statusTargetUser) return;
    const isCurrentlyActive = statusTargetUser.is_active !== false;
    const nextStatus = !isCurrentlyActive;

    setIsUpdatingUserStatus(true);
    setUsersError("");
    setUsersFeedback("");

    try {
      await userService.updateUserStatus(statusTargetUser.id, nextStatus);
      setUsersFeedback(
        nextStatus
          ? `Akun ${statusTargetUser.username} berhasil diaktifkan kembali.`
          : `Akun ${statusTargetUser.username} berhasil dinonaktifkan.`,
      );
      setStatusTargetUser(null);
      fetchUsers();
      setTimeout(
        () => setUsersFeedback(""),
        RETRIBUSI_TIMING.SYNC_FEEDBACK_DURATION_MS,
      );
    } catch (err) {
      setUsersError(
        err.response?.data?.message ||
          err.message ||
          "Gagal mengubah status akun pengguna.",
      );
      setStatusTargetUser(null);
    } finally {
      setIsUpdatingUserStatus(false);
    }
  };

  const activeUsersCount = useMemo(() => {
    return usersList.filter((u) => u.is_active !== false).length;
  }, [usersList]);

  const filteredUsers = useMemo(() => {
    const query = searchUser.toLowerCase();
    return usersList.filter((u) => {
      const isActive = u.is_active !== false;
      const matchSearch =
        (u.nama || "").toLowerCase().includes(query) ||
        (u.username || "").toLowerCase().includes(query);
      const matchRole = filterRole === "ALL" || u.role === filterRole;
      const matchStatus =
        filterStatus === "ALL" ||
        (filterStatus === "ACTIVE" ? isActive : !isActive);
      return matchSearch && matchRole && matchStatus;
    });
  }, [usersList, searchUser, filterRole, filterStatus]);

  return {
    usersList,
    activeUsersCount,
    isLoadingUsers,
    usersError,
    setUsersError,
    usersFeedback,
    setUsersFeedback,
    searchUser,
    setSearchUser,
    filterRole,
    setFilterRole,
    filterStatus,
    setFilterStatus,
    filteredUsers,
    isUserModalOpen,
    userModalMode,
    userForm,
    setUserForm,
    isSubmittingUser,
    userFormError,
    setUserFormError,
    userFormSuccess,
    openCreateUserModal,
    openEditUserModal,
    closeUserModal,
    handleSubmitUser,
    resetTargetUser,
    resetForm,
    setResetForm,
    isResettingPassword,
    resetError,
    setResetError,
    resetSuccess,
    openResetPasswordModal,
    closeResetPasswordModal,
    handleSubmitResetPassword,
    statusTargetUser,
    setStatusTargetUser,
    isUpdatingUserStatus,
    handleConfirmToggleUserStatus,
    fetchUsers,
  };
}

export default useUserManagement;
