import React, { useState } from 'react';
import {
  Layers,
  MapPin,
  CheckCircle2,
  Clock,
  User,
  Truck,
  Plus,
  Play,
  RotateCcw,
  Check,
  XCircle,
  Calendar,
  Compass,
  ArrowRight
} from 'lucide-react';
import {
  Gorevler,
  GorevNoktalari,
  GorevDurumu,
  Araclar,
  Personeller,
  RotaGecmisi
} from '../types';

interface TaskManagerProps {
  gorevler: Gorevler[];
  gorevDurumlari: GorevDurumu[];
  gorevNoktalari: GorevNoktalari[];
  araclar: Araclar[];
  personeller: Personeller[];
  rotaGecmisi: RotaGecmisi[];
  onUpdateTaskStatus: (taskId: number, statusId: number) => void;
  onToggleWaypoint: (wpId: number, visited: boolean) => void;
  onSelectRoute: (routeId: number | null) => void;
  onOpenNewModal: () => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({
  gorevler,
  gorevDurumlari,
  gorevNoktalari,
  araclar,
  personeller,
  rotaGecmisi,
  onUpdateTaskStatus,
  onToggleWaypoint,
  onSelectRoute,
  onOpenNewModal
}) => {
  const [activeStatusFilter, setActiveStatusFilter] = useState<number | 'all'>('all');
  const [expandedTaskId, setExpandedTaskId] = useState<number | null>(gorevler[0]?.id || null);

  const filteredTasks = gorevler.filter(
    (g) => activeStatusFilter === 'all' || g.gorev_durumu_id === activeStatusFilter
  );

  return (
    <div className="space-y-4">
      {/* Top Filter & Actions Bar */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
          <button
            onClick={() => setActiveStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeStatusFilter === 'all'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            Tüm Görevler ({gorevler.length})
          </button>
          {gorevDurumlari.map((st) => {
            const count = gorevler.filter((g) => g.gorev_durumu_id === st.id).length;
            return (
              <button
                key={st.id}
                onClick={() => setActiveStatusFilter(st.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeStatusFilter === st.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-[#0A0C10] text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {st.name} ({count})
              </button>
            );
          })}
        </div>

        <button
          onClick={onOpenNewModal}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Görev Planla</span>
        </button>
      </div>

      {/* Task List and Checkpoint Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Task Cards */}
        <div className="lg:col-span-1 space-y-3">
          {filteredTasks.map((task) => {
            const status = gorevDurumlari.find((s) => s.id === task.gorev_durumu_id);
            const vehicle = araclar.find((a) => a.id === task.arac_id);
            const personnel = personeller.find((p) => p.id === task.sorumlu_personel_id);
            const taskWaypoints = gorevNoktalari.filter((wp) => wp.gorev_id === task.id);
            const completedCount = taskWaypoints.filter((wp) => wp.ziyaret_edildi_mi).length;
            const isSelected = expandedTaskId === task.id;

            return (
              <div
                key={task.id}
                onClick={() => setExpandedTaskId(task.id)}
                className={`bg-[#11141B] border rounded-xl p-4 cursor-pointer transition-all shadow-lg ${
                  isSelected
                    ? 'border-blue-500 ring-2 ring-blue-500/20 bg-[#11141B]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-blue-400">{task.gorev_kodu}</span>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase"
                    style={{
                      backgroundColor: `${status?.color || '#3B82F6'}15`,
                      borderColor: `${status?.color || '#3B82F6'}40`,
                      color: status?.color || '#3B82F6'
                    }}
                  >
                    {status?.name}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-white mb-1.5 line-clamp-1">{task.baslik}</h4>
                <p className="text-xs text-slate-400 mb-3 line-clamp-2">{task.aciklama}</p>

                <div className="space-y-1.5 text-xs text-slate-300 bg-[#0A0C10] p-2.5 rounded-lg border border-slate-800 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1"><Truck className="w-3 h-3 text-blue-400" /> Araç:</span>
                    <span className="font-mono font-semibold text-white">{vehicle?.plaka || 'Belirtilmedi'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1"><User className="w-3 h-3 text-blue-400" /> Sorumlu:</span>
                    <span className="font-semibold text-white">{personnel ? `${personnel.ad} ${personnel.soyad}` : 'Atanmamış'}</span>
                  </div>
                </div>

                {/* Progress bar for waypoints */}
                {taskWaypoints.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                      <span>Durak İlerlemesi</span>
                      <span className="font-mono font-bold text-green-400">
                        {completedCount}/{taskWaypoints.length} (%{Math.round((completedCount / taskWaypoints.length) * 100)})
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#0A0C10] rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-blue-600 transition-all duration-300"
                        style={{ width: `${(completedCount / taskWaypoints.length) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Expanded Task Detail & Waypoints */}
        <div className="lg:col-span-2 space-y-4">
          {expandedTaskId ? (
            (() => {
              const task = gorevler.find((g) => g.id === expandedTaskId);
              if (!task) return null;

              const status = gorevDurumlari.find((s) => s.id === task.gorev_durumu_id);
              const vehicle = araclar.find((a) => a.id === task.arac_id);
              const personnel = personeller.find((p) => p.id === task.sorumlu_personel_id);
              const taskWaypoints = gorevNoktalari.filter((wp) => wp.gorev_id === task.id);
              const associatedRoute = rotaGecmisi.find((r) => r.gorev_id === task.id || r.arac_id === task.arac_id);

              return (
                <div className="bg-[#11141B] border border-slate-800 rounded-xl p-5 shadow-2xl space-y-5">
                  {/* Task Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-blue-400 bg-blue-950/40 px-2 py-0.5 rounded border border-blue-800/60">
                          {task.gorev_kodu}
                        </span>
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded-full border uppercase"
                          style={{
                            backgroundColor: `${status?.color || '#3B82F6'}15`,
                            borderColor: `${status?.color || '#3B82F6'}40`,
                            color: status?.color || '#3B82F6'
                          }}
                        >
                          {status?.name}
                        </span>
                      </div>
                      <h2 className="text-lg font-extrabold text-white">{task.baslik}</h2>
                      <p className="text-xs text-slate-400 mt-1">{task.aciklama}</p>
                    </div>

                    {/* Status Changer Actions */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={() => onUpdateTaskStatus(task.id, 2)}
                        disabled={task.gorev_durumu_id === 2}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          task.gorev_durumu_id === 2
                            ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 cursor-default'
                            : 'bg-[#0A0C10] hover:bg-slate-800 text-slate-300 border border-slate-800'
                        }`}
                      >
                        ▶ Başlat
                      </button>
                      <button
                        onClick={() => onUpdateTaskStatus(task.id, 3)}
                        disabled={task.gorev_durumu_id === 3}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          task.gorev_durumu_id === 3
                            ? 'bg-green-600/20 text-green-400 border border-green-500/40 cursor-default'
                            : 'bg-[#0A0C10] hover:bg-slate-800 text-slate-300 border border-slate-800'
                        }`}
                      >
                        ✓ Tamamla
                      </button>
                      <button
                        onClick={() => onUpdateTaskStatus(task.id, 4)}
                        disabled={task.gorev_durumu_id === 4}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          task.gorev_durumu_id === 4
                            ? 'bg-red-600/20 text-red-400 border border-red-500/40 cursor-default'
                            : 'bg-[#0A0C10] hover:bg-slate-800 text-slate-300 border border-slate-800'
                        }`}
                      >
                        ✕ İptal
                      </button>
                    </div>
                  </div>

                  {/* Task Meta Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#0A0C10] p-3.5 rounded-xl border border-slate-800">
                    <div>
                      <span className="text-slate-500 block text-[11px]">Görevli Araç</span>
                      <span className="font-mono font-bold text-white text-sm">{vehicle?.plaka || '-'}</span>
                      <div className="text-[10px] text-slate-400">{vehicle?.marka} {vehicle?.model}</div>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px]">Sorumlu Personel</span>
                      <span className="font-bold text-white text-sm">{personnel ? `${personnel.ad} ${personnel.soyad}` : '-'}</span>
                      <div className="text-[10px] text-slate-400 font-mono">{personnel?.telefon}</div>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px]">Planlanan Zaman</span>
                      <span className="font-semibold text-slate-200 block font-mono">
                        {new Date(task.planlanan_baslangic).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })} - {new Date(task.planlanan_bitis).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px]">Gerçekleşen</span>
                      <span className="font-semibold text-blue-400 block font-mono">
                        {task.gerceklesen_baslangic ? new Date(task.gerceklesen_baslangic).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) : 'Başlamadı'}
                      </span>
                    </div>
                  </div>

                  {/* Associated Route (rota_gecmisi) banner if available */}
                  {associatedRoute && (
                    <div className="bg-[#0A0C10] border border-blue-900/40 rounded-xl p-3.5 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <Compass className="w-4 h-4 text-blue-400" />
                          <span className="text-xs font-bold text-white font-mono">PostGIS Mekansal Rota İzi Bağlantılı</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                          Toplam Mesafe: <strong className="text-slate-200">{associatedRoute.toplam_mesafe_km} km</strong> • Ort. Hız: <strong className="text-slate-200">{associatedRoute.ortalama_hiz_kmh} km/s</strong>
                        </p>
                      </div>
                      <button
                        onClick={() => onSelectRoute(associatedRoute.id)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-colors flex items-center gap-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Haritada Oynat</span>
                      </button>
                    </div>
                  )}

                  {/* Waypoints List (gorev_noktalari - PostGIS POINT) */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-sm text-white flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-400" />
                        <span>Görev Durakları & Kontrol Noktaları (PostGIS POINT)</span>
                      </h3>
                      <span className="text-xs text-slate-400 font-mono">
                        {taskWaypoints.length} Kontrol Noktası
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {taskWaypoints.map((wp) => {
                        const [lon, lat] = wp.the_geom?.coordinates || [0, 0];
                        return (
                          <div
                            key={wp.id}
                            className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                              wp.ziyaret_edildi_mi
                                ? 'bg-green-950/10 border-green-800/40'
                                : 'bg-[#0A0C10] border-slate-800'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => onToggleWaypoint(wp.id, !wp.ziyaret_edildi_mi)}
                                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs transition-colors shadow ${
                                  wp.ziyaret_edildi_mi
                                    ? 'bg-green-600 text-white'
                                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                }`}
                              >
                                {wp.ziyaret_edildi_mi ? <Check className="w-4 h-4" /> : wp.sira_no}
                              </button>
                              <div>
                                <div className="font-semibold text-xs text-white">{wp.nokta_adi}</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  PostGIS Koordinat: [{lon.toFixed(4)}, {lat.toFixed(4)}] • SRID: 5257
                                </div>
                              </div>
                            </div>

                            <div className="text-right text-xs">
                              {wp.ziyaret_edildi_mi ? (
                                <span className="text-[11px] text-green-400 font-semibold flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Ziyaret Edildi
                                </span>
                              ) : (
                                <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" /> Bekleniyor
                                </span>
                              )}
                              {wp.varis_zamani && (
                                <div className="text-[10px] text-slate-400 font-mono">
                                  Varış: {new Date(wp.varis_zamani).toLocaleTimeString('tr-TR')}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}

                      {taskWaypoints.length === 0 && (
                        <div className="text-center p-6 border border-dashed border-slate-800 rounded-xl text-xs text-slate-500">
                          Bu göreve ait durak tanımlanmamış.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-[#11141B] border border-slate-800 rounded-xl p-12 text-center text-slate-500 text-sm">
              Detayları görmek için sol listeden bir görev seçin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
