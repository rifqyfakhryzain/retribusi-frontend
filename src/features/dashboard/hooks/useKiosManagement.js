import { useState, useEffect, useCallback, useMemo } from "react";
import kiosService from "../../../services/kiosService";
import { DEFAULT_TARIF_RETRIBUSI } from "../../../constants/retribusi";

const INITIAL_KIOS_FORM = {
  kode_kios: "",
  nama_pemilik: "",
  jenis_dagangan: "",
  lantai: "LANTAI_1",
  tarif_retribusi: DEFAULT_TARIF_RETRIBUSI,
};

/**
 * Hook untuk mengelola katalog kios pedagang, pencarian, filter lantai,
 * modal penerbitan kios baru ber-HMAC, dan modal pratinjau stiker QR
 */
export function useKiosManagement() {
  const [kiosList, setKiosList] = useState([]);
  const [isLoadingKios, setIsLoadingKios] = useState(false);
  const [kiosError, setKiosError] = useState("");
  const [searchKios, setSearchKios] = useState("");
  const [filterLantai, setFilterLantai] = useState("ALL");

  // State Modal Tambah Kios
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newKiosForm, setNewKiosForm] = useState(INITIAL_KIOS_FORM);
  const [isSubmittingKios, setIsSubmittingKios] = useState(false);
  const [addKiosError, setAddKiosError] = useState("");
  const [addKiosSuccess, setAddKiosSuccess] = useState("");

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

  const handleCreateKios = async (e) => {
    e.preventDefault();
    setAddKiosError("");
    setAddKiosSuccess("");

    if (!newKiosForm.kode_kios.trim()) {
      setAddKiosError("Kode kios wajib diisi (Contoh: K-LT1-03)");
      return;
    }
    if (!newKiosForm.nama_pemilik.trim()) {
      setAddKiosError("Nama pemilik lapak wajib diisi");
      return;
    }
    if (!newKiosForm.jenis_dagangan.trim()) {
      setAddKiosError("Jenis dagangan wajib diisi");
      return;
    }
    if (
      !newKiosForm.tarif_retribusi ||
      Number(newKiosForm.tarif_retribusi) <= 0
    ) {
      setAddKiosError(
        "Tarif retribusi harus berupa angka positif (lebih dari 0)",
      );
      return;
    }

    setIsSubmittingKios(true);

    try {
      const res = await kiosService.generateKios(newKiosForm);
      setAddKiosSuccess(
        `Kios ${res.data?.kode_kios} berhasil diterbitkan dengan QR Token HMAC!`,
      );
      setNewKiosForm(INITIAL_KIOS_FORM);
      fetchKios();
      setTimeout(() => {
        setIsAddModalOpen(false);
        setAddKiosSuccess("");
      }, 1500);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Gagal menerbitkan QR kios. Pastikan server backend aktif.";
      setAddKiosError(errorMsg);
    } finally {
      setIsSubmittingKios(false);
    }
  };

  const filteredKios = useMemo(() => {
    return kiosList.filter((k) => {
      const matchSearch =
        k.kode_kios.toLowerCase().includes(searchKios.toLowerCase()) ||
        k.nama_pemilik.toLowerCase().includes(searchKios.toLowerCase()) ||
        k.jenis_dagangan.toLowerCase().includes(searchKios.toLowerCase());
      const matchLantai = filterLantai === "ALL" || k.lantai === filterLantai;
      return matchSearch && matchLantai;
    });
  }, [kiosList, searchKios, filterLantai]);

  return {
    kiosList,
    isLoadingKios,
    kiosError,
    searchKios,
    setSearchKios,
    filterLantai,
    setFilterLantai,
    filteredKios,
    isAddModalOpen,
    setIsAddModalOpen,
    newKiosForm,
    setNewKiosForm,
    isSubmittingKios,
    addKiosError,
    setAddKiosError,
    addKiosSuccess,
    handleCreateKios,
    selectedKios,
    setSelectedKios,
    fetchKios,
  };
}

export default useKiosManagement;
