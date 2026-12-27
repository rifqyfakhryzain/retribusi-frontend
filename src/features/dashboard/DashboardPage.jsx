import { X } from "lucide-react";
import Alert from "../../components/ui/Alert";
import DashboardLiveMap from "../../components/map/DashboardLiveMap";
import { formatTanggalIndo, getTodayString } from "../../utils/formatters";
import { ROLES } from "../../constants/retribusi";
import { useAuth } from "../../context/AuthContext";
import { useDashboardFilter } from "./hooks/useDashboardFilter";
import { useKiosManagement } from "./hooks/useKiosManagement";
import { useUserManagement } from "./hooks/useUserManagement";
import { useDashboardMonitoring } from "./hooks/useDashboardMonitoring";
import DashboardHeader from "./components/layout/DashboardHeader";
import DashboardSidebar from "./components/layout/DashboardSidebar";
import DateFilterBar from "./components/monitoring/DateFilterBar";
import DashboardStatsGrid from "./components/monitoring/DashboardStatsGrid";
import LiveActivityFeed from "./components/monitoring/LiveActivityFeed";
import TransactionTable from "./components/monitoring/TransactionTable";
import KiosFilterToolbar from "./components/kios/KiosFilterToolbar";
import KiosTable from "./components/kios/KiosTable";
import UserFilterToolbar from "./components/users/UserFilterToolbar";
import UserTable from "./components/users/UserTable";
import FraudAuditTable from "./components/fraud/FraudAuditTable";
import KiosStickerModal from "./components/modals/KiosStickerModal";
import KiosFormModal from "./components/modals/KiosFormModal";
import UserFormModal from "./components/modals/UserFormModal";
import UserResetPasswordModal from "./components/modals/UserResetPasswordModal";
import ConfirmStatusModal from "./components/modals/ConfirmStatusModal";

/**
 * Halaman Dasbor Pemantauan PT. Bangun Niaga Perkasa (Orchestrator)
 * Menghubungkan monitoring real-time, audit spasial satelit,
 * katalog kios (CRUD + soft delete khusus Admin), serta manajemen akun pengguna
 */
export default function DashboardPage() {
  const { user, role, logout } = useAuth();
  const isAdmin = role === ROLES.ADMIN;
  const isKepalaCabang = role === ROLES.KEPALA_CABANG;

  const filter = useDashboardFilter();
  const kios = useKiosManagement();
  const users = useUserManagement({ enabled: isAdmin });
  const monitoring = useDashboardMonitoring({
    selectedDate: filter.selectedDate,
    kiosList: kios.kiosList,
  });

  const handleManualSync = () => {
    monitoring.handleManualSync(() =>
      Promise.all([
        kios.fetchKios(),
        isAdmin ? users.fetchUsers() : Promise.resolve(),
      ]),
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <DashboardHeader
        isMobileSidebarOpen={filter.isMobileSidebarOpen}
        setIsMobileSidebarOpen={filter.setIsMobileSidebarOpen}
        activeMenu={filter.activeMenu}
        selectedDate={filter.selectedDate}
        isToday={filter.isToday}
        isKepalaCabang={isKepalaCabang}
        isSocketConnected={monitoring.isSocketConnected}
        syncFeedback={monitoring.syncFeedback}
        isSyncing={monitoring.isSyncing}
        isLoadingMonitoring={monitoring.isLoadingMonitoring}
        onManualSync={handleManualSync}
      />

      <div className="flex-1 flex min-w-0">
        <DashboardSidebar
          activeMenu={filter.activeMenu}
          setActiveMenu={filter.setActiveMenu}
          isMobileSidebarOpen={filter.isMobileSidebarOpen}
          setIsMobileSidebarOpen={filter.setIsMobileSidebarOpen}
          isToday={filter.isToday}
          isSocketConnected={monitoring.isSocketConnected}
          isAdmin={isAdmin}
          kiosCount={kios.activeKiosCount}
          usersCount={users.activeUsersCount}
          rejectedCount={monitoring.rejectedTransactions.length}
          user={user}
          onLogout={logout}
        />

        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-7xl w-full mx-auto">
          {monitoring.realtimeNotification && (
            <div
              className={`p-3.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                monitoring.realtimeNotification.type === "SUCCESS"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                  : "bg-rose-50 border-rose-200 text-rose-950"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold text-[10px] px-2 py-0.5 rounded bg-white border border-current">
                  {monitoring.realtimeNotification.title}
                </span>
                <span className="font-medium">
                  {monitoring.realtimeNotification.message}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  ({monitoring.realtimeNotification.time})
                </span>
                {!monitoring.realtimeNotification.isTodayView && (
                  <button
                    type="button"
                    onClick={() => {
                      filter.setSelectedDate(getTodayString());
                      monitoring.setRealtimeNotification(null);
                    }}
                    className="ml-2 underline text-emerald-700 font-semibold cursor-pointer"
                  >
                    Beralih ke Hari Ini &rarr;
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => monitoring.setRealtimeNotification(null)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer shrink-0"
                aria-label="Tutup notifikasi"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {filter.activeMenu === "live" && (
            <div className="space-y-5">
              {monitoring.monitoringError && (
                <Alert
                  variant="error"
                  message={monitoring.monitoringError}
                  onClose={() => monitoring.setMonitoringError("")}
                />
              )}

              <DateFilterBar
                selectedDate={filter.selectedDate}
                setSelectedDate={filter.setSelectedDate}
                isToday={filter.isToday}
                isYesterday={filter.isYesterday}
                onPrevDay={filter.handlePrevDay}
                onNextDay={filter.handleNextDay}
              />

              <DashboardStatsGrid
                stats={monitoring.stats}
                totalLunasCount={monitoring.totalLunasCount}
                belumLunasCount={monitoring.belumLunasCount}
                totalKiosCount={kios.activeKiosCount}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7">
                  <DashboardLiveMap
                    transactions={monitoring.transactions}
                    selectedDate={filter.selectedDate}
                    isToday={filter.isToday}
                    formattedDateText={formatTanggalIndo(filter.selectedDate)}
                  />
                </div>

                <div className="lg:col-span-5">
                  <LiveActivityFeed
                    transactions={monitoring.transactions}
                    newlyAddedTrxId={monitoring.newlyAddedTrxId}
                  />
                </div>
              </div>

              <TransactionTable
                transactions={monitoring.transactions}
                newlyAddedTrxId={monitoring.newlyAddedTrxId}
              />
            </div>
          )}

          {isAdmin && filter.activeMenu === "kios" && (
            <div className="space-y-4">
              {kios.kiosError && (
                <Alert
                  variant="error"
                  message={kios.kiosError}
                  onClose={() => kios.setKiosError("")}
                />
              )}
              {kios.kiosFeedback && (
                <Alert
                  variant="success"
                  message={kios.kiosFeedback}
                  onClose={() => kios.setKiosFeedback("")}
                />
              )}

              <KiosFilterToolbar
                searchKios={kios.searchKios}
                setSearchKios={kios.setSearchKios}
                filterLantai={kios.filterLantai}
                setFilterLantai={kios.setFilterLantai}
                filterStatus={kios.filterStatus}
                setFilterStatus={kios.setFilterStatus}
                onOpenAddModal={kios.openCreateKiosModal}
              />

              <KiosTable
                kiosList={kios.filteredKios}
                isLoading={kios.isLoadingKios}
                onSelectKios={kios.setSelectedKios}
                onEditKios={kios.openEditKiosModal}
                onToggleStatus={kios.setStatusTargetKios}
              />
            </div>
          )}

          {isAdmin && filter.activeMenu === "users" && (
            <div className="space-y-4">
              {users.usersError && (
                <Alert
                  variant="error"
                  message={users.usersError}
                  onClose={() => users.setUsersError("")}
                />
              )}
              {users.usersFeedback && (
                <Alert
                  variant="success"
                  message={users.usersFeedback}
                  onClose={() => users.setUsersFeedback("")}
                />
              )}

              <UserFilterToolbar
                searchUser={users.searchUser}
                setSearchUser={users.setSearchUser}
                filterRole={users.filterRole}
                setFilterRole={users.setFilterRole}
                filterStatus={users.filterStatus}
                setFilterStatus={users.setFilterStatus}
                onOpenAddModal={users.openCreateUserModal}
              />

              <UserTable
                usersList={users.filteredUsers}
                isLoading={users.isLoadingUsers}
                currentUserId={user?.id}
                onEditUser={users.openEditUserModal}
                onResetPassword={users.openResetPasswordModal}
                onToggleStatus={users.setStatusTargetUser}
              />
            </div>
          )}

          {filter.activeMenu === "fraud" && (
            <FraudAuditTable
              rejectedTransactions={monitoring.rejectedTransactions}
              selectedDate={filter.selectedDate}
            />
          )}
        </main>
      </div>

      {isAdmin && (
        <>
          <KiosStickerModal
            kios={kios.selectedKios}
            onClose={() => kios.setSelectedKios(null)}
          />

          <KiosFormModal
            isOpen={kios.isKiosModalOpen}
            mode={kios.kiosModalMode}
            onClose={kios.closeKiosModal}
            form={kios.kiosForm}
            setForm={kios.setKiosForm}
            onSubmit={kios.handleSubmitKios}
            isSubmitting={kios.isSubmittingKios}
            error={kios.kiosFormError}
            setError={kios.setKiosFormError}
            success={kios.kiosFormSuccess}
          />

          <ConfirmStatusModal
            isOpen={Boolean(kios.statusTargetKios)}
            onClose={() => kios.setStatusTargetKios(null)}
            onConfirm={kios.handleConfirmToggleKiosStatus}
            isSubmitting={kios.isUpdatingKiosStatus}
            isDeactivating={kios.statusTargetKios?.is_active !== false}
            title={
              kios.statusTargetKios?.is_active !== false
                ? "Nonaktifkan Kios"
                : "Aktifkan Kembali Kios"
            }
            entityLabel={
              kios.statusTargetKios
                ? `${kios.statusTargetKios.kode_kios} — ${kios.statusTargetKios.nama_pemilik}`
                : ""
            }
            description={
              kios.statusTargetKios?.is_active !== false
                ? "Kios akan ditandai nonaktif (soft delete) dan tidak lagi dihitung pada target harian. Riwayat transaksi terdahulu tetap tersimpan aman."
                : "Kios akan diaktifkan kembali dan masuk dalam daftar pemantauan operasional harian."
            }
          />

          <UserFormModal
            isOpen={users.isUserModalOpen}
            mode={users.userModalMode}
            onClose={users.closeUserModal}
            form={users.userForm}
            setForm={users.setUserForm}
            onSubmit={users.handleSubmitUser}
            isSubmitting={users.isSubmittingUser}
            error={users.userFormError}
            setError={users.setUserFormError}
            success={users.userFormSuccess}
          />

          <UserResetPasswordModal
            user={users.resetTargetUser}
            onClose={users.closeResetPasswordModal}
            form={users.resetForm}
            setForm={users.setResetForm}
            onSubmit={users.handleSubmitResetPassword}
            isSubmitting={users.isResettingPassword}
            error={users.resetError}
            setError={users.setResetError}
            success={users.resetSuccess}
          />

          <ConfirmStatusModal
            isOpen={Boolean(users.statusTargetUser)}
            onClose={() => users.setStatusTargetUser(null)}
            onConfirm={users.handleConfirmToggleUserStatus}
            isSubmitting={users.isUpdatingUserStatus}
            isDeactivating={users.statusTargetUser?.is_active !== false}
            title={
              users.statusTargetUser?.is_active !== false
                ? "Nonaktifkan Akun Pengguna"
                : "Aktifkan Kembali Akun"
            }
            entityLabel={
              users.statusTargetUser
                ? `${users.statusTargetUser.nama} (${users.statusTargetUser.username})`
                : ""
            }
            description={
              users.statusTargetUser?.is_active !== false
                ? "Akun tidak akan bisa login ke sistem sampai diaktifkan kembali. Riwayat penagihan petugas tetap tersimpan."
                : "Akun akan kembali dapat login sesuai hak akses perannya."
            }
          />
        </>
      )}
    </div>
  );
}
