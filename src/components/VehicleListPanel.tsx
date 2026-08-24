import React, { useState } from 'react';
import {
  Truck,
  User,
  Gauge,
  Battery,
  Radio,
  Search,
  Filter,
  Navigation,
  MapPin,
  Flame,
  Phone,
  Mail,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle
} from 'lucide-react';
import {
  Araclar,
  Personeller,
  AracDurumu,
  AracTipi,
  AracCanliKonum,
  Gorevler,
  SurucuAracEslesme
} from '../types';

interface VehicleListPanelProps {
  araclar: Araclar[];
  personeller: Personeller[];
  aracTipleri: AracTipi[];
  aracDurumlari: AracDurumu[];
  canliKonumlar: AracCanliKonum[];
  gorevler: Gorevler[];
  eslesmeler: SurucuAracEslesme[];
  selectedVehicleId: number | null;
  onSelectVehicle: (id: number | null) => void;
  onSelectRouteForVehicle?: (vehicleId: number) => void;
  onDeleteVehicle: (id: number) => void;
  onOpenNewModal: () => void;
}

export const VehicleListPanel: React.FC<VehicleListPanelProps> = ({
  araclar,
  personeller,
  aracTipleri,
  aracDurumlari,
  canliKonumlar,
  gorevler,
  eslesmeler,
  selectedVehicleId,
  onSelectVehicle,
  onSelectRouteForVehicle,
  onDeleteVehicle,
  onOpenNewModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<number | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<number | 'all'>('all');

  // Filtered vehicles
  const filteredVehicles = araclar.filter((vehicle) => {
    const pos = canliKonumlar.find((p) => p.arac_id === vehicle.id);
    const driver = personeller.find((p) => {
      const match = eslesmeler.find((m) => m.arac_id === vehicle.id && m.aktif_mi);
      return p.id === (match?.personel_id || pos?.personel_id);
    });

    const searchStr = `${vehicle.plaka} ${vehicle.marka} ${vehicle.model} ${driver?.ad || ''} ${driver?.soyad || ''}`.toLowerCase();
    const matchesSearch = searchStr.includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vehicle.arac_durumu_id === statusFilter;
    const matchesType = typeFilter === 'all' || vehicle.arac_tipi_id === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-4">
      {/* Search & Filter Header */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Plaka, marka, model veya sürücü adı ile ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0A0C10] border border-slate-800 focus:border-blue-500 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="bg-[#0A0C10] border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="all">Tüm Durumlar ({araclar.length})</option>
              {aracDurumlari.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="bg-[#0A0C10] border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="all">Tüm Araç Tipleri</option>
              {aracTipleri.map((tp) => (
                <option key={tp.id} value={tp.id}>
                  {tp.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Vehicle Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVehicles.map((vehicle) => {
          const pos = canliKonumlar.find((p) => p.arac_id === vehicle.id);
          const match = eslesmeler.find((m) => m.arac_id === vehicle.id && m.aktif_mi);
          const driver = personeller.find((p) => {
            const match = eslesmeler.find((m) => m.arac_id === vehicle.id && m.aktif_mi);
            return p.id === (match?.personel_id || pos?.personel_id);
          });
          const status = aracDurumlari.find((s) => s.id === vehicle.arac_durumu_id);
          const type = aracTipleri.find((t) => t.id === vehicle.arac_tipi_id);
          const activeTask = gorevler.find((g) => g.arac_id === vehicle.id && g.gorev_durumu_id === 2);
          const isSelected = selectedVehicleId === vehicle.id;

          const speed = pos?.anlik_hiz || 0;
          const isMoving = speed > 0;
          const isIgnitionOn = pos?.kontak_acik_mi ?? true;

          return (
            <div
              key={vehicle.id}
              className={`bg-[#11141B] border rounded-xl p-4 transition-all shadow-xl hover:shadow-2xl ${
                isSelected
                  ? 'border-blue-500 ring-2 ring-blue-500/20 bg-[#11141B]'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Top: Plate, Type & Status */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white shadow-md ${
                    isMoving ? 'bg-blue-600 shadow-blue-600/30' : isIgnitionOn ? 'bg-amber-600 shadow-amber-600/30' : 'bg-slate-800'
                  }`}>
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white tracking-wide font-mono">{vehicle.plaka}</h3>
                    <p className="text-xs text-slate-400">
                      {vehicle.marka} {vehicle.model} ({vehicle.model_yili})
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border tracking-wide uppercase"
                    style={{
                      backgroundColor: `${status?.color || '#6B7280'}15`,
                      borderColor: `${status?.color || '#6B7280'}40`,
                      color: status?.color || '#6B7280'
                    }}
                  >
                    {status?.name || 'Durum Belirsiz'}
                  </span>
                  <div className="text-[10px] text-slate-500 mt-1 font-mono">{type?.name}</div>
                </div>
              </div>

              {/* Real-time Telemetry Stats Grid */}
              <div className="grid grid-cols-3 gap-2 bg-[#0A0C10] p-2.5 rounded-lg border border-slate-800 mb-3 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] block flex items-center gap-1 font-medium">
                    <Gauge className="w-3 h-3 text-blue-400" /> Hız
                  </span>
                  <span className="font-mono font-bold text-slate-100 text-sm">{speed} <span className="text-[10px] font-normal text-slate-400">km/s</span></span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] block flex items-center gap-1 font-medium">
                    <Flame className="w-3 h-3 text-amber-400" /> Yakıt
                  </span>
                  <span className="font-mono font-bold text-slate-100 text-sm">%{vehicle.yakit_seviyesi_yuzde}</span>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] block flex items-center gap-1 font-medium">
                    <Battery className="w-3 h-3 text-blue-400" /> Akü
                  </span>
                  <span className="font-mono font-bold text-slate-100 text-sm">{pos?.batarya_voltaj || 12.8} <span className="text-[10px] font-normal text-slate-400">V</span></span>
                </div>
              </div>

              {/* Assigned Driver Box */}
              <div className="border border-slate-800 bg-[#0A0C10]/60 rounded-lg p-2.5 mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400 flex items-center gap-1.5 font-medium">
                    <User className="w-3.5 h-3.5 text-blue-400" /> Zimmetli Sürücü:
                  </span>
                  <span className="text-[10px] bg-slate-800/80 text-slate-300 px-1.5 py-0.5 rounded font-mono">
                    {driver?.ehliyet_sinifi ? `Ehliyet: ${driver.ehliyet_sinifi}` : 'Sürücü'}
                  </span>
                </div>
                {driver ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white text-xs">{driver.ad} {driver.soyad}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{driver.telefon}</div>
                    </div>
                    <a
                      href={`tel:${driver.telefon}`}
                      className="p-1.5 rounded-md bg-blue-950 text-blue-300 border border-blue-800 hover:bg-blue-900 transition-colors"
                      title="Sürücüyü Ara"
                    >
                      <Phone className="w-3 h-3" />
                    </a>
                  </div>
                ) : (
                  <div className="text-xs text-amber-400/80 italic">Aktif sürücü atanmamış</div>
                )}
              </div>

              {/* Active Mission / Task */}
              {activeTask ? (
                <div className="bg-blue-950/20 border border-blue-900/40 rounded-lg p-2 mb-3 text-xs">
                  <div className="flex items-center justify-between text-blue-300 font-semibold mb-0.5">
                    <span className="font-mono">🎯 {activeTask.gorev_kodu}</span>
                    <span className="text-[10px] text-green-400 uppercase font-bold">Görevde</span>
                  </div>
                  <p className="text-slate-300 text-[11px] truncate">{activeTask.baslik}</p>
                </div>
              ) : (
                <div className="bg-[#0A0C10]/60 border border-slate-800/80 rounded-lg p-2 mb-3 text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Şu an aktif bir rota görevi bulunmuyor</span>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  onClick={() => onSelectVehicle(vehicle.id)}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Haritada Takip Et</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDeleteVehicle(vehicle.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
                    title="Aracı Sil (Soft-delete)"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredVehicles.length === 0 && (
        <div className="bg-[#11141B] border border-slate-800 rounded-xl p-8 text-center">
          <Truck className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="font-bold text-slate-300 text-base mb-1">Eşleşen Araç Bulunamadı</h3>
          <p className="text-sm text-slate-500 mb-4">Arama kriterlerinizi değiştirin veya yeni araç ekleyin.</p>
          <button
            onClick={onOpenNewModal}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold"
          >
            Yeni Araç Tanımla
          </button>
        </div>
      )}
    </div>
  );
};
