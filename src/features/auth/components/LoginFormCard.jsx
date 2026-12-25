import { User, Lock, Zap } from "lucide-react";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Alert from "../../../components/ui/Alert";

/**
 * Kartu form otentikasi login dengan header branding dan tombol akses cepat pengujian
 */
export default function LoginFormCard({
  username,
  setUsername,
  password,
  setPassword,
  loading,
  errorMsg,
  setErrorMsg,
  handleSubmit,
  setQuickCredentials,
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 font-sans text-slate-900">
      {/* Header Branding */}
      <div className="w-full max-w-sm mx-auto pt-6 sm:pt-10 flex items-center justify-center gap-3 text-center">
        <div>
          <h1 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            PT. Bangun Niaga Perkasa
          </h1>
          <p className="text-sm font-semibold text-slate-900">
            Sistem Monitoring Retribusi Pasar Cicalengka
          </p>
        </div>
      </div>

      {/* Centered Form Wrapper */}
      <div className="flex-1 flex items-center justify-center py-6">
        <div className="w-full max-w-sm bg-white rounded-lg border border-slate-200 shadow-xs p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Masuk ke Sistem
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Gunakan kredensial resmi PT. Bangun Niaga Perkasa untuk Admin, Kepala Cabang, atau Petugas Lapangan.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <Alert
                variant="error"
                message={errorMsg}
                onClose={() => setErrorMsg("")}
              />
            )}

            <Input
              label="Username / ID Petugas"
              id="username"
              name="username"
              placeholder="Masukkan username ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={User}
              autoComplete="username"
              autoFocus
              required
            />

            <Input
              label="Kata Sandi"
              id="password"
              name="password"
              type="password"
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              autoComplete="current-password"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-semibold text-sm h-11"
              isLoading={loading}
            >
              Masuk ke Aplikasi
            </Button>
          </form>

          {/* Quick Demo Credentials */}
          <div className="border-t border-slate-200 pt-5 mt-6">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2.5">
              <Zap className="h-3.5 w-3.5 text-emerald-600 stroke-[1.75]" />
              <span className="font-medium">Akses Cepat Pengujian:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setQuickCredentials("admin_cicalengka", "admincicalengka")
                }
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-md text-left hover:bg-emerald-50/50 hover:border-emerald-300 transition-colors cursor-pointer group"
              >
                <span className="text-xs font-semibold text-slate-800 block group-hover:text-emerald-800">
                  Admin
                </span>
                <span className="text-[11px] font-mono text-slate-500 block">
                  admin_cicalengka
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuickCredentials("kepala_cabang", "kepalacabang123")
                }
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-md text-left hover:bg-emerald-50/50 hover:border-emerald-300 transition-colors cursor-pointer group"
              >
                <span className="text-xs font-semibold text-slate-800 block group-hover:text-emerald-800">
                  Kepala Cabang
                </span>
                <span className="text-[11px] font-mono text-slate-500 block">
                  kepala_cabang
                </span>
              </button>

              <button
                type="button"
                onClick={() => setQuickCredentials("petugas", "petugas123")}
                className="p-2.5 sm:col-span-2 bg-slate-50 border border-slate-200 rounded-md text-left hover:bg-emerald-50/50 hover:border-emerald-300 transition-colors cursor-pointer group"
              >
                <span className="text-xs font-semibold text-slate-800 block group-hover:text-emerald-800">
                  Petugas Lapangan
                </span>
                <span className="text-[11px] font-mono text-slate-500 block">
                  petugas
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 pb-4">
        Sistem Monitoring e-Retribusi &bull; PT. Bangun Niaga Perkasa
      </div>
    </div>
  );
}
