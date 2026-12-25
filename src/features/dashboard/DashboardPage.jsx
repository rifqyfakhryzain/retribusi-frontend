import { X } from "lucide-react";
import Alert from "../../components/ui/Alert";
import DashboardLiveMap from "../../components/map/DashboardLiveMap";
import { formatTanggalIndo, getTodayString } from "../../utils/formatters";
import { ROLES } from "../../constants/retribusi";
import { useAuth } from "../../context/AuthContext";
import { useDashboardFilter } from "./hooks/useDashboardFilter";
import { useKiosManagement } from "./hooks/useKiosManagement";
import { useDashboardMonitoring } from "./hooks/useDashboardMonitoring";
import DashboardHeader from "./components/layout/DashboardHeader";
import DashboardSidebar from "./components/layout/DashboardSidebar";
import DateFilterBar from "./components/monitoring/DateFilterBar";
import DashboardStatsGrid from "./components/monitoring/DashboardStatsGrid";
import LiveActivityFeed from "./components/monitoring/LiveActivityFeed";
import TransactionTable from "./components/monitoring/TransactionTable";
import KiosFilterToolbar from "./components/kios/KiosFilterToolbar";
import KiosTable from "./components/kios/KiosTable";
import FraudAuditTable from "./components/fraud/FraudAuditTable";
import KiosStickerModal from "./components/modals/KiosStickerModal";
import KiosFormModal from "./components/modals/KiosFormModal";

/**
 * Halaman Dasbor Pemantauan PT. Bangun Niaga Perkasa (Orchestrator)
 * Menghubungkan telemetri transaksi real-time, audit spasial satelit,
 * katalog kios pedagang (khusus Admin), serta modal penerbitan dan pencetakan stiker QR
 */
export default function DashboardPage() {
  const { user, role, logout } = useAuth();
  const isAdmin = role === ROLES.ADMIN;
  const isKepalaCabang = role === ROLES.KEPALA_CABANG;

  const {
    activeMenu,
    setActiveMenu,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    selectedDate,
    setSelectedDate,
    isToday,
    isYesterday,
    handlePrevDay,
    handleNextDay,
  } = useDashboardFilter();

  const {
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
  } = useKiosManagement();

  const {
    stats,
    transactions,
    rejectedTransactions,
    totalLunasCount,
    belumLunasCount,
    isLoadingMonitoring,
    monitoringError,
    setMonitoringError,
    isSocketConnected,
    realtimeNotification,
    setRealtimeNotification,
    newlyAddedTrxId,
    isSyncing,
    syncFeedback,
    handleManualSync,
  } = useDashboardMonitoring({ selectedDate, kiosList });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* 1. Header Instansi Penuh */}
      <DashboardHeader
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        activeMenu={activeMenu}
        selectedDate={selectedDate}
        isToday={isToday}
        isKepalaCabang={isKepalaCabang}
        isSocketConnected={isSocketConnected}
        syncFeedback={syncFeedback}
        isSyncing={isSyncing}
        isLoadingMonitoring={isLoadingMonitoring}
        onManualSync={() => handleManualSync(fetchKios)}
      />

      {/* 2. Badan Konten: Sidebar Kiri + Ruang Kerja Kanan */}
      <div className="flex-1 flex min-w-0">
        <DashboardSidebar
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          isMobileSidebarOpen={isMobileSidebarOpen}
          setIsMobileSidebarOpen={setIsMobileSidebarOpen}
          isToday={isToday}
          isSocketConnected={isSocketConnected}
          isAdmin={isAdmin}
          kiosCount={kiosList.length}
          rejectedCount={rejectedTransactions.length}
          user={user}
          onLogout={logout}
        />

        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-7xl w-full mx-auto">
          {/* Banner Notifikasi Real-time */}
          {realtimeNotification && (
            <div
              className={`p-3.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                realtimeNotification.type === "SUCCESS"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                  : "bg-rose-50 border-rose-200 text-rose-950"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold text-[10px] px-2 py-0.5 rounded bg-white border border-current">
                  {realtimeNotification.title}
                </span>
                <span className="font-medium">
                  {realtimeNotification.message}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  ({realtimeNotification.time})
                </span>
                {!realtimeNotification.isTodayView && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDate(getTodayString());
                      setRealtimeNotification(null);
                    }}
                    className="ml-2 underline text-emerald-700 font-semibold cursor-pointer"
                  >
                    Beralih ke Hari Ini &rarr;
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setRealtimeNotification(null)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer shrink-0"
                aria-label="Tutup notifikasi"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* VIEW 1: MONITORING LIVE */}
          {activeMenu === "live" && (
            <div className="space-y-5">
              {monitoringError && (
                <Alert
                  variant="error"
                  message={monitoringError}
                  onClose={() => setMonitoringError("")}
                />
              )}

              <DateFilterBar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                isToday={isToday}
                isYesterday={isYesterday}
                onPrevDay={handlePrevDay}
                onNextDay={handleNextDay}
              />

              <DashboardStatsGrid
                stats={stats}
                totalLunasCount={totalLunasCount}
                belumLunasCount={belumLunasCount}
                totalKiosCount={kiosList.length}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7">
                  <DashboardLiveMap
                    transactions={transactions}
                    selectedDate={selectedDate}
                    isToday={isToday}
                    formattedDateText={formatTanggalIndo(selectedDate)}
                  />
                </div>

                <div className="lg:col-span-5">
                  <LiveActivityFeed
                    transactions={transactions}
                    newlyAddedTrxId={newlyAddedTrxId}
                  />
                </div>
              </div>

              <TransactionTable
                transactions={transactions}
                newlyAddedTrxId={newlyAddedTrxId}
              />
            </div>
          )}

          {/* VIEW 2: KATALOG KIOS & QR (Khusus Admin) */}
          {isAdmin && activeMenu === "kios" && (
            <div className="space-y-4">
              {kiosError && <Alert variant="error" message={kiosError} />}

              <KiosFilterToolbar
                searchKios={searchKios}
                setSearchKios={setSearchKios}
                filterLantai={filterLantai}
                setFilterLantai={setFilterLantai}
                onOpenAddModal={() => setIsAddModalOpen(true)}
              />

              <KiosTable
                kiosList={filteredKios}
                isLoading={isLoadingKios}
                onSelectKios={setSelectedKios}
              />
            </div>
          )}

          {/* VIEW 3: LOG AUDIT FRAUD */}
          {activeMenu === "fraud" && (
            <FraudAuditTable
              rejectedTransactions={rejectedTransactions}
              selectedDate={selectedDate}
            />
          )}
        </main>
      </div>

      {/* Modal 1: Preview & Cetak Stiker QR (Khusus Admin) */}
      {isAdmin && (
        <KiosStickerModal
          kios={selectedKios}
          onClose={() => setSelectedKios(null)}
        />
      )}

      {/* Modal 2: Form Registrasi Kios Baru (Khusus Admin) */}
      {isAdmin && (
        <KiosFormModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          form={newKiosForm}
          setForm={setNewKiosForm}
          onSubmit={handleCreateKios}
          isSubmitting={isSubmittingKios}
          error={addKiosError}
          setError={setAddKiosError}
          success={addKiosSuccess}
        />
      )}
    </div>
  );
}
