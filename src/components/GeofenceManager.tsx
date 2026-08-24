import React, { useState } from 'react';
import {
  Shield,
  MapPin,
  Plus,
  Trash2,
  Gauge,
  Layers,
  Code2,
  CheckCircle,
  AlertOctagon,
  Eye
} from 'lucide-react';
import { CalismaBolgeleri, BolgeTipi } from '../types';

interface GeofenceManagerProps {
  calismaBolgeleri: CalismaBolgeleri[];
  bolgeTipleri: BolgeTipi[];
  onDeleteGeofence: (id: number) => void;
  onOpenNewModal: () => void;
  onSelectGeofence?: (id: number) => void;
}

export const GeofenceManager: React.FC<GeofenceManagerProps> = ({
  calismaBolgeleri,
  bolgeTipleri,
  onDeleteGeofence,
  onOpenNewModal,
  onSelectGeofence
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<number | null>(
    calismaBolgeleri[0]?.id || null
  );

  return (
    <div className="space-y-4">
      {/* Header Summary */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <span>Mekansal Çalışma Bölgeleri (Geofence Poligonları)</span>
          </h2>
          <p className="text-xs text-slate-400">
            PostGIS POLYGON geometrisi ile tanımlı operasyonel sahalar, hız limitleri ve güvenlik alanları.
          </p>
        </div>

        <button
          onClick={onOpenNewModal}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Bölge / Poligon Tanımla</span>
        </button>
      </div>

      {/* Grid of Geofences */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Side: Geofence List */}
        <div className="space-y-3">
          {calismaBolgeleri.map((zone) => {
            const zoneType = bolgeTipleri.find((t) => t.id === zone.bolge_tipi_id);
            const isSelected = selectedZoneId === zone.id;
            const vertexCount = zone.the_geom?.coordinates?.[0]?.length || 0;

            return (
              <div
                key={zone.id}
                onClick={() => {
                  setSelectedZoneId(zone.id);
                  if (onSelectGeofence) onSelectGeofence(zone.id);
                }}
                className={`bg-[#11141B] border rounded-xl p-4 cursor-pointer transition-all shadow-lg ${
                  isSelected
                    ? 'border-blue-500 ring-2 ring-blue-500/20 bg-[#11141B]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: zone.renk_kodu || '#3B82F6' }}
                    />
                    <span className="font-mono text-xs font-bold text-white">{zone.bolge_kodu}</span>
                  </div>
                  <span className="text-[10px] bg-[#0A0C10] text-slate-300 px-2 py-0.5 rounded border border-slate-800 font-semibold font-mono">
                    {zoneType?.name || 'Bölge'}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-white mb-1">{zone.bolge_adi}</h3>
                <p className="text-xs text-slate-400 mb-3 line-clamp-2">{zone.aciklama}</p>

                <div className="flex items-center justify-between text-xs bg-[#0A0C10] p-2.5 rounded-lg border border-slate-800">
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <Gauge className="w-3.5 h-3.5" />
                    <span className="font-mono font-bold">{zone.max_hiz_limiti} km/s Max</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {vertexCount} Köşe Noktası
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Selected Geofence Polygon Geometry Details */}
        <div className="lg:col-span-2">
          {selectedZoneId ? (
            (() => {
              const zone = calismaBolgeleri.find((z) => z.id === selectedZoneId);
              if (!zone) return null;
              const zoneType = bolgeTipleri.find((t) => t.id === zone.bolge_tipi_id);
              const rings = zone.the_geom?.coordinates || [];

              return (
                <div className="bg-[#11141B] border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="w-4 h-4 rounded-md border border-white/20 shadow"
                          style={{ backgroundColor: zone.renk_kodu || '#3B82F6' }}
                        />
                        <span className="font-mono text-sm font-bold text-white">{zone.bolge_kodu}</span>
                        <span className="text-xs bg-blue-950/40 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-800/60 font-semibold font-mono">
                          {zoneType?.name}
                        </span>
                      </div>
                      <h2 className="text-lg font-extrabold text-white">{zone.bolge_adi}</h2>
                      <p className="text-xs text-slate-400 mt-1">{zone.aciklama || 'Açıklama belirtilmedi'}</p>
                    </div>

                    <button
                      onClick={() => onDeleteGeofence(zone.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/30 hover:bg-red-900/40 text-red-400 border border-red-800/40 text-xs font-semibold transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Bölgeyi Sil</span>
                    </button>
                  </div>

                  {/* Rules and Limitations */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#0A0C10] p-3 rounded-xl border border-slate-800">
                    <div>
                      <span className="text-slate-500 block text-[11px]">Hız Sınırı Kuralı</span>
                      <span className="font-mono font-bold text-amber-400 text-sm">{zone.max_hiz_limiti} km/s</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px]">PostGIS SRID</span>
                      <span className="font-mono font-bold text-white text-sm">EPSG: 5257</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px]">Mekansal Nesne</span>
                      <span className="font-mono font-bold text-blue-400 text-sm">POLYGON (2D)</span>
                    </div>
                  </div>

                  {/* Polygon Vertices Coordinate Table */}
                  <div>
                    <h3 className="font-bold text-xs text-slate-300 mb-2 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-blue-400" />
                      <span>Poligon Köşe Koordinatları (WGS84 EPSG:4326 / SRID:5257 Dönüşümü)</span>
                    </h3>

                    <div className="bg-[#0A0C10] rounded-xl border border-slate-800 overflow-hidden font-mono text-xs max-h-48 overflow-y-auto">
                      <table className="w-full text-left">
                        <thead className="bg-[#11141B] text-slate-400 text-[11px] border-b border-slate-800">
                          <tr>
                            <th className="py-2 px-3">No</th>
                            <th className="py-2 px-3">Boylam (Longitude X)</th>
                            <th className="py-2 px-3">Enlem (Latitude Y)</th>
                            <th className="py-2 px-3">Projeksiyon</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-slate-300">
                          {rings[0]?.map((vertex, idx) => (
                            <tr key={idx} className="hover:bg-slate-800/40">
                              <td className="py-1.5 px-3 font-bold text-blue-400 font-mono">#{idx + 1}</td>
                              <td className="py-1.5 px-3 text-green-400 font-mono">{vertex[0].toFixed(6)}° E</td>
                              <td className="py-1.5 px-3 text-blue-300 font-mono">{vertex[1].toFixed(6)}° N</td>
                              <td className="py-1.5 px-3 text-slate-500 text-[10px] font-mono">ST_Transform(4326, 5257)</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SQL Equivalent snippet preview */}
                  <div className="bg-[#0A0C10] p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-400">
                    <span className="text-blue-400">-- PostGIS Mekansal Sorgu Temsili:</span>
                    <pre className="text-slate-300 mt-1 whitespace-pre-wrap">
                      {`SELECT ST_Contains(the_geom, ST_Transform(ST_SetSRID(ST_MakePoint(32.85, 39.92), 4326), 5257)) AS arac_bolgede_mi FROM calisma_bolgeleri WHERE id = ${zone.id};`}
                    </pre>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-[#11141B] border border-slate-800 rounded-xl p-12 text-center text-slate-500 text-sm">
              Detayları görmek için bir bölge seçin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
