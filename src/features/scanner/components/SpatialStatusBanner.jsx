import Badge from "../../../components/ui/Badge";
import OfficerRadarMap from "../../../components/map/OfficerRadarMap";
import { RefreshCw, ChevronDown, ChevronUp } from "lucide-react";

/**
 * Komponen banner status telemetri satelit GPS dan mini radar geofence
 */
export default function SpatialStatusBanner({
  location,
  locationStatus,
  isGeoLoading,
  onSync,
  isRadarExpanded,
  onToggleRadar,
  geoError,
}) {
  const dotColor = location
    ? locationStatus?.isAllowed
      ? "bg-emerald-600"
      : "bg-rose-600"
    : "bg-slate-400";

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${dotColor}`} />
          <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
            Status Telemetri Spasial
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onSync}
            disabled={isGeoLoading}
            className="text-[11px] font-mono text-slate-600 hover:text-emerald-700 flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3 w-3 stroke-[1.75] ${isGeoLoading ? "animate-spin text-emerald-700" : ""}`}
            />
            <span>Sync</span>
          </button>

          <button
            type="button"
            onClick={onToggleRadar}
            className="text-slate-500 hover:text-slate-700 p-0.5 cursor-pointer"
            title={isRadarExpanded ? "Tutup Peta Radar" : "Buka Peta Radar"}
          >
            {isRadarExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600 font-medium">Validasi Geofence:</span>
          {locationStatus?.isAllowed ? (
            <Badge variant="success" size="sm">
              Dalam Kawasan Pasar
            </Badge>
          ) : (
            <Badge variant="danger" size="sm">
              Luar Radius Pasar
            </Badge>
          )}
        </div>

        {location ? (
          <div className="text-[11px] font-mono text-slate-500 flex justify-between tabular-nums pt-1 border-t border-slate-100">
            <span>
              Lat/Lng: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </span>
            <span>Akurasi: ±{Math.round(location.accuracy || 0)}m</span>
          </div>
        ) : (
          <p className="text-[11px] text-amber-700 pt-1">
            {geoError || "Memperbarui sinyal koordinat satelit..."}
          </p>
        )}

        {/* Collapsible Radar Mini-Map */}
        {isRadarExpanded && (
          <div className="pt-2">
            <OfficerRadarMap
              location={location}
              isAllowed={locationStatus?.isAllowed}
            />
          </div>
        )}
      </div>
    </div>
  );
}
