import { useState, useEffect } from "react";
import kiosService from "../../../services/kiosService";
import retribusiService from "../../../services/retribusiService";
import { formatRupiah, formatTanggalIndo, formatWaktuWIB } from "../../../utils/formatters";
import { VIBRATION_PATTERNS } from "../../../constants/retribusi";

/**
 * Hook untuk mengelola alur pemindaian QR stiker lapak, verifikasi kriptografi,
 * konfirmasi pelunasan retribusi, dan riwayat shift petugas.
 */
export function useScannerFlow({ location, getCurrentPosition }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [currentQrToken, setCurrentQrToken] = useState("");
  const [scannedGps, setScannedGps] = useState(null);
  const [fraudWarning, setFraudWarning] = useState("");
  const [successPaymentMessage, setSuccessPaymentMessage] = useState("");
  const [sessionScans, setSessionScans] = useState([]);

  const todayFormatted = formatTanggalIndo(new Date());

  const totalNominalHariIni = sessionScans.reduce(
    (acc, curr) => acc + (Number(curr.tarif) || 0),
    0,
  );

  // Ambil riwayat setoran petugas hari ini
  useEffect(() => {
    let isMounted = true;

    const fetchHistory = async () => {
      try {
        const res = await retribusiService.getRiwayatPetugas();
        if (isMounted && res.data) {
          const formatted = res.data.map((item) => ({
            id: item.id,
            kode_kios: item.kode_kios,
            nama_pemilik: item.nama_pemilik,
            lantai: item.lantai,
            tarif: item.nominal,
            is_basement: item.is_basement_bypass,
            is_geofence_valid: item.is_geofence_valid,
            gps: {
              latitude: item.latitude,
              longitude: item.longitude,
              accuracy: item.accuracy,
            },
            waktu: formatWaktuWIB(item.created_at),
          }));
          setSessionScans(formatted);
        }
      } catch (err) {
        console.warn("Gagal memuat riwayat awal petugas:", err.message);
      }
    };

    fetchHistory();

    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Menangani deteksi QR code oleh kamera
   */
  const handleQrDetected = async (decodedText) => {
    if (isProcessing) return;

    setIsProcessing(true);
    setFraudWarning("");
    setSuccessPaymentMessage("");
    setCurrentQrToken(decodedText);

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(VIBRATION_PATTERNS.SUCCESS);
    }

    try {
      let currentCoords = null;
      try {
        currentCoords = await getCurrentPosition();
      } catch (gpsErr) {
        console.warn("GPS gagal ditarik:", gpsErr.message);
      }
      setScannedGps(currentCoords);

      const response = await kiosService.verifyQr(decodedText);
      setScanResult(response.data);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Gagal memverifikasi keaslian QR Code";
      setFraudWarning(errorMessage);

      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(VIBRATION_PATTERNS.ERROR);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Mengonfirmasi pelunasan setoran retribusi pedagang
   */
  const handleConfirmPayment = async () => {
    if (!scanResult || !currentQrToken) return;

    setIsProcessing(true);
    setFraudWarning("");
    setSuccessPaymentMessage("");

    try {
      let coords = scannedGps || location;
      if (!coords) {
        try {
          coords = await getCurrentPosition();
          setScannedGps(coords);
        } catch (e) {
          console.warn("Gagal mendapatkan koordinat terbaru:", e);
        }
      }

      const payload = {
        qr_token: currentQrToken,
        latitude: coords?.latitude || 0,
        longitude: coords?.longitude || 0,
        accuracy: coords?.accuracy || 0,
      };

      const res = await retribusiService.bayarRetribusi(payload);
      const trx = res.data;

      const newRecord = {
        id: trx.id,
        kode_kios: trx.kode_kios,
        nama_pemilik: trx.nama_pemilik,
        lantai: trx.lantai,
        tarif: trx.nominal,
        is_basement: trx.is_basement_bypass,
        is_geofence_valid: trx.is_geofence_valid,
        gps: {
          latitude: trx.latitude,
          longitude: trx.longitude,
          accuracy: trx.accuracy,
        },
        waktu: formatWaktuWIB(trx.created_at),
      };

      setSessionScans((prev) => [newRecord, ...prev]);

      const flagInfo = trx.is_basement_bypass
        ? "Bypass Basement Sah"
        : "Geofence Valid";

      setSuccessPaymentMessage(
        `Retribusi ${trx.kode_kios} (${formatRupiah(trx.nominal)}) BERHASIL DISAHKAN (${flagInfo})`,
      );

      setScanResult(null);
      setCurrentQrToken("");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Gagal memproses setoran retribusi";
      setFraudWarning(errorMessage);

      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(VIBRATION_PATTERNS.ERROR);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const closeScanResult = () => {
    setScanResult(null);
    setCurrentQrToken("");
  };

  return {
    isProcessing,
    scanResult,
    fraudWarning,
    setFraudWarning,
    successPaymentMessage,
    setSuccessPaymentMessage,
    sessionScans,
    totalNominalHariIni,
    todayFormatted,
    handleQrDetected,
    handleConfirmPayment,
    closeScanResult,
  };
}

export default useScannerFlow;
