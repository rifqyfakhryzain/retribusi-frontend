import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import useGeolocation from "../../hooks/useGeolocation";
import { evaluateOfficerLocation } from "../../utils/geofence";
import Html5QrScanner from "../../components/scanner/Html5QrScanner";
import Alert from "../../components/ui/Alert";
import useScannerFlow from "./hooks/useScannerFlow";
import ScannerHeader from "./components/ScannerHeader";
import SpatialStatusBanner from "./components/SpatialStatusBanner";
import ScannerSessionHistory from "./components/ScannerSessionHistory";
import PaymentConfirmModal from "./components/PaymentConfirmModal";
import { QrCode } from "lucide-react";

/**
 * Halaman Pemindai Retribusi Petugas Lapangan (Orchestrator)
 * Menghubungkan telemetri satelit GPS, radar spasial, pemindai kamera QR,
 * serta alur konfirmasi pelunasan retribusi harian pedagang.
 */
export default function ScannerPage() {
  const { user, logout } = useAuth();
  const {
    location,
    error: geoError,
    isLoading: isGeoLoading,
    getCurrentPosition,
  } = useGeolocation();

  const [isRadarExpanded, setIsRadarExpanded] = useState(true);

  const {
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
  } = useScannerFlow({ location, getCurrentPosition });

  const locationStatus = evaluateOfficerLocation(
    location?.latitude,
    location?.longitude,
    location?.accuracy,
  );

  useEffect(() => {
    getCurrentPosition().catch((err) => {
      console.warn("GPS awal belum aktif:", err.message);
    });
  }, [getCurrentPosition]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <div className="max-w-md w-full mx-auto min-h-screen flex flex-col bg-slate-50 border-x border-slate-200/60 shadow-xs">
        {/* Topbar Navigasi & Telemetri */}
        <ScannerHeader
          user={user}
          location={location}
          gpsAccuracy={location?.accuracy || 0}
          onLogout={logout}
        />

        {/* Konten Utama */}
        <main className="flex-1 p-3.5 space-y-3.5">
          {successPaymentMessage && (
            <Alert
              variant="success"
              title="Transaksi Berhasil"
              message={successPaymentMessage}
              onClose={() => setSuccessPaymentMessage("")}
            />
          )}

          {fraudWarning && (
            <Alert
              variant="error"
              title="Peringatan Validasi Sistem"
              message={fraudWarning}
              onClose={() => setFraudWarning("")}
            />
          )}

          {/* Banner Telemetri Spasial & Radar Map */}
          <SpatialStatusBanner
            location={location}
            locationStatus={locationStatus}
            isGeoLoading={isGeoLoading}
            onSync={() => getCurrentPosition()}
            isRadarExpanded={isRadarExpanded}
            onToggleRadar={() => setIsRadarExpanded(!isRadarExpanded)}
            geoError={geoError}
          />

          {/* Viewfinder Kamera Pemindai QR */}
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden p-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-100">
              <div className="flex items-center gap-1.5 font-semibold text-slate-800 uppercase tracking-wider">
                <QrCode className="h-4 w-4 text-emerald-700 stroke-[1.75]" />
                <span>Pemindai Stiker Lapak</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                WebRTC Camera
              </span>
            </div>

            <Html5QrScanner
              onScanSuccess={handleQrDetected}
              isPaused={isProcessing || Boolean(scanResult)}
            />

            {location && (
              <p className="text-[11px] font-mono text-slate-500 text-center tabular-nums pt-1">
                GPS: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)} (&plusmn;
                {Math.round(location.accuracy || 0)}m)
              </p>
            )}
          </div>

          {/* Rekapitulasi Kas & Riwayat Transaksi Shift */}
          <ScannerSessionHistory
            sessionScans={sessionScans}
            totalNominalHariIni={totalNominalHariIni}
            todayFormatted={todayFormatted}
          />
        </main>
      </div>

      {/* Modal Tagihan & Konfirmasi Pelunasan */}
      <PaymentConfirmModal
        scanResult={scanResult}
        isProcessing={isProcessing}
        onConfirm={handleConfirmPayment}
        onClose={closeScanResult}
        location={location}
      />
    </div>
  );
}
