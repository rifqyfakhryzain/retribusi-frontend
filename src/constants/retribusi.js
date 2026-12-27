/**
 * Konstanta operasional sistem retribusi, role RBAC, interval waktu, dan toleransi spasial
 */

export const ROLES = {
  ADMIN: "ADMIN",
  KEPALA_CABANG: "KEPALA_CABANG",
  PETUGAS: "PETUGAS",
};

export const DASHBOARD_ROLES = [ROLES.ADMIN, ROLES.KEPALA_CABANG];

export const ROLE_LABELS = {
  [ROLES.ADMIN]: "Administrator",
  [ROLES.KEPALA_CABANG]: "Kepala Cabang",
  [ROLES.PETUGAS]: "Petugas Lapangan",
};

export const ROLE_OPTIONS = [
  { value: ROLES.PETUGAS, label: "Petugas Lapangan" },
  { value: ROLES.ADMIN, label: "Administrator" },
  { value: ROLES.KEPALA_CABANG, label: "Kepala Cabang" },
];

export const FILTER_STATUS_OPTIONS = [
  { value: "ALL", label: "Semua Status" },
  { value: "ACTIVE", label: "Aktif" },
  { value: "INACTIVE", label: "Nonaktif" },
];

export const RETRIBUSI_TIMING = {
  HEARTBEAT_INTERVAL_MS: 12000,
  ROW_HIGHLIGHT_DURATION_MS: 2500,
  SYNC_FEEDBACK_DURATION_MS: 3500,
  SUCCESS_MODAL_TIMEOUT_MS: 1500,
};

export const DEFAULT_TARIF_RETRIBUSI = 5000;

export const ZONA_LANTAI_OPTIONS = [
  { value: "LANTAI_1", label: "Lantai 1 - Sektor Sayur / Kering" },
  { value: "LANTAI_2", label: "Lantai 2 - Sektor Pakaian / Tekstil" },
  { value: "BASEMENT", label: "Basement - Sektor Basah (Blindspot Satelit)" },
];

export const FILTER_LANTAI_OPTIONS = [
  { value: "ALL", label: "Semua Lantai" },
  { value: "BASEMENT", label: "Basement (Blindspot)" },
  { value: "LANTAI_1", label: "Lantai 1" },
  { value: "LANTAI_2", label: "Lantai 2" },
];

export const GPS_CONFIG = {
  ACCURACY_THRESHOLD_GOOD: 10,
  ACCURACY_THRESHOLD_MEDIUM: 20,
  DECIMAL_PRECISION: 5,
};

export const VIBRATION_PATTERNS = {
  SUCCESS: 80,
  ERROR: [100, 100, 200],
};
