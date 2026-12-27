import { useState, useEffect, useCallback, useMemo } from "react";
import kiosService from "../../../services/kiosService";
import {
  DEFAULT_TARIF_RETRIBUSI,
  RETRIBUSI_TIMING,
} from "../../../constants/retribusi";

const INITIAL_KIOS_FORM = {
  kode_kios: "",
  nama_pemilik: "",
  jenis_dagangan: "",
  lantai: "LANTAI_1",
  tarif_retribusi: DEFAULT_TARIF_RETRIBUSI,
};

/**
 * Hook untuk mengelola katalog kios pedagang, pencarian, filter lantai/status,
 * penerbitan kios baru, edit data kios, soft delete (is_active), dan pratinjau stiker QR
 */
export function useKiosManagement() {
  const [kiosList, setKiosList] = useState([]);
  const [isLoadingKios, setIsLoadingKios] = useState(false);
  const [kiosError, setKiosError] = useState("");
  const [kiosFeedback, setKiosFeedback] = useState("");
  const [searchKios, setSearchKios] = useState("");
  const [filterLantai, setFilterLantai] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");

  // State Modal Tambah / Edit Kios
  const [isKiosModalOpen, setIsKiosModalOpen] = useState(false);
  const [kiosModalMode, setKiosModalMode] = useState("create");
  const [editingKiosId, setEditingKiosId] = useState(null);
  const [kiosForm, setKiosForm] = useState(INITIAL_KIOS_FORM);
  const [isSubmittingKios, setIsSubmittingKios] = useState(false);
  const [kiosFormError, setKiosFormError] = useState("");
  const [kiosFormSuccess, setKiosFormSuccess] = useState("");

  // State Modal Konfirmasi Toggle Status Kios
  const [statusTargetKios, setStatusTargetKios] = useState(null);
  const [isUpdatingKiosStatus, setIsUpdatingKiosStatus] = useState(false);

  // State Modal Preview / Cetak Stiker QR Kios
  const [selectedKios, setSelectedKios] = useState(null);

  const fetchKios = useCallback(async () => {
    setIsLoadingKios(true);
    setKiosError("");
    try {
      const response = await kiosService.getAllKios();
      setKiosList(response.data || []);
    } catch (err) {
      setKiosError(
        err.response?.data?.message || err.message || "Gagal memuat data kios",
      );
    } finally {
      setIsLoadingKios(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      await Promise.resolve();
      if (isMounted) {
        fetchKios();
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [fetchKios]);

  const openCreateKiosModal = () => {
    setKiosModalMode("create");
    setEditingKiosId(null);
    setKiosForm(INITIAL_KIOS_FORM);
    setKiosFormError("");
    setKiosFormSuccess("");
    setIsKiosModalOpen(true);
  };

  const openEditKiosModal = (kios) => {
    setKiosModalMode("edit");
    setEditingKiosId(kios.id);
    setKiosForm({
      kode_kios: kios.kode_kios || "",
      nama_pemilik: kios.nama_pemilik || "",
      jenis_dagangan: kios.jenis_dagangan || "",
      lantai: kios.lantai || "LANTAI_1",
      tarif_retribusi: Number(kios.tarif_retribusi) || DEFAULT_TARIF_RETRIBUSI,
    });
    setKiosFormError("");
    setKiosFormSuccess("");
    setIsKiosModalOpen(true);
  };

  const closeKiosModal = () => {
    setIsKiosModalOpen(false);
    setKiosFormError("");
    setKiosFormSuccess("");
  };

  const handleSubmitKios = async (e) => {
    e.preventDefault();
    setKiosFormError("");
    setKiosFormSuccess("");

    if (kiosModalMode === "create" && !kiosForm.kode_kios.trim()) {
      setKiosFormError("Kode kios wajib diisi (Contoh: K-LT1-03)");
      return;
    }
    if (!kiosForm.nama_pemilik.trim()) {
      setKiosFormError("Nama pemilik lapak wajib diisi");
      return;
    }
    if (!kiosForm.jenis_dagangan.trim()) {
      setKiosFormError("Jenis dagangan wajib diisi");
      return;
    }
    if (!kiosForm.tarif_retribusi || Number(kiosForm.tarif_retribusi) <= 0) {
      setKiosFormError(
        "Tarif retribusi harus berupa angka positif (lebih dari 0)",
      );
      return;
    }

    setIsSubmittingKios(true);

    try {
      if (kiosModalMode === "edit") {
        const res = await kiosService.updateKios(editingKiosId, {
          nama_pemilik: kiosForm.nama_pemilik.trim(),
          jenis_dagangan: kiosForm.jenis_dagangan.trim(),
          lantai: kiosForm.lantai,
          tarif_retribusi: Number(kiosForm.tarif_retribusi),
        });
        setKiosFormSuccess(
          `Data kios ${res.data?.kode_kios || kiosForm.kode_kios} berhasil diperbarui.`,
        );
      } else {
        const res = await kiosService.generateKios({
          ...kiosForm,
          kode_kios: kiosForm.kode_kios.trim(),
          nama_pemilik: kiosForm.nama_pemilik.trim(),
          jenis_dagangan: kiosForm.jenis_dagangan.trim(),
          tarif_retribusi: Number(kiosForm.tarif_retribusi),
        });
        setKiosFormSuccess(
          `Kios ${res.data?.kode_kios} berhasil diterbitkan dengan QR Token HMAC!`,
        );
        setKiosForm(INITIAL_KIOS_FORM);
      }

      fetchKios();
      setTimeout(() => {
        setIsKiosModalOpen(false);
        setKiosFormSuccess("");
      }, RETRIBUSI_TIMING.SUCCESS_MODAL_TIMEOUT_MS);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Gagal menyimpan data kios. Pastikan server backend aktif.";
      setKiosFormError(errorMsg);
    } finally {
      setIsSubmittingKios(false);
    }
  };

  const handleConfirmToggleKiosStatus = async () => {
    if (!statusTargetKios) return;
    const isCurrentlyActive = statusTargetKios.is_active !== false;
    const nextStatus = !isCurrentlyActive;

    setIsUpdatingKiosStatus(true);
    setKiosError("");
    setKiosFeedback("");

    try {
      await kiosService.updateKiosStatus(statusTargetKios.id, nextStatus);
      setKiosFeedback(
        nextStatus
          ? `Kios ${statusTargetKios.kode_kios} berhasil diaktifkan kembali.`
          : `Kios ${statusTargetKios.kode_kios} berhasil dinonaktifkan (riwayat transaksi tetap aman).`,
      );
      setStatusTargetKios(null);
      fetchKios();
      setTimeout(
        () => setKiosFeedback(""),
        RETRIBUSI_TIMING.SYNC_FEEDBACK_DURATION_MS,
      );
    } catch (err) {
      setKiosError(
        err.response?.data?.message ||
          err.message ||
          "Gagal mengubah status operasional kios.",
      );
      setStatusTargetKios(null);
    } finally {
      setIsUpdatingKiosStatus(false);
    }
  };

  const activeKiosCount = useMemo(() => {
    return kiosList.filter((k) => k.is_active !== false).length;
  }, [kiosList]);

  const filteredKios = useMemo(() => {
    const query = searchKios.toLowerCase();
    return kiosList.filter((k) => {
      const isActive = k.is_active !== false;
      const matchSearch =
        k.kode_kios.toLowerCase().includes(query) ||
        k.nama_pemilik.toLowerCase().includes(query) ||
        k.jenis_dagangan.toLowerCase().includes(query);
      const matchLantai = filterLantai === "ALL" || k.lantai === filterLantai;
      const matchStatus =
        filterStatus === "ALL" ||
        (filterStatus === "ACTIVE" ? isActive : !isActive);
      return matchSearch && matchLantai && matchStatus;
    });
  }, [kiosList, searchKios, filterLantai, filterStatus]);

  return {
    kiosList,
    activeKiosCount,
    isLoadingKios,
    kiosError,
    setKiosError,
    kiosFeedback,
    setKiosFeedback,
    searchKios,
    setSearchKios,
    filterLantai,
    setFilterLantai,
    filterStatus,
    setFilterStatus,
    filteredKios,
    isKiosModalOpen,
    kiosModalMode,
    kiosForm,
    setKiosForm,
    isSubmittingKios,
    kiosFormError,
    setKiosFormError,
    kiosFormSuccess,
    openCreateKiosModal,
    openEditKiosModal,
    closeKiosModal,
    handleSubmitKios,
    statusTargetKios,
    setStatusTargetKios,
    isUpdatingKiosStatus,
    handleConfirmToggleKiosStatus,
    selectedKios,
    setSelectedKios,
    fetchKios,
  };
}

export default useKiosManagement;
