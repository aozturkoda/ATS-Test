import React, { useState } from 'react';
import {
  Fuel,
  Wrench,
  Plus,
  TrendingUp,
  CreditCard,
  Truck,
  User,
  Calendar,
  DollarSign,
  Gauge
} from 'lucide-react';
import { YakitAlimlar, AracBakimlari, Araclar, Personeller } from '../types';

interface FleetOperationsProps {
  yakitAlimlar: YakitAlimlar[];
  aracBakimlari: AracBakimlari[];
  araclar: Araclar[];
  personeller: Personeller[];
  onOpenNewModal: () => void;
}

export const FleetOperations: React.FC<FleetOperationsProps> = ({
  yakitAlimlar,
  aracBakimlari,
  araclar,
  personeller,
  onOpenNewModal
}) => {
  const [activeTab, setActiveTab] = useState<'fuel' | 'maintenance'>('fuel');

  const totalFuelCost = yakitAlimlar.reduce((acc, curr) => acc + Number(curr.toplam_tutar), 0);
  const totalFuelLiters = yakitAlimlar.reduce((acc, curr) => acc + Number(curr.alinan_litre), 0);
  const totalMaintenanceCost = aracBakimlari.reduce((acc, curr) => acc + Number(curr.maliyet), 0);

  return (
    <div className="space-y-4">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Toplam Yakıt Maliyeti</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
              <Fuel className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            {totalFuelCost.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            Toplam {totalFuelLiters.toFixed(1)} Litre Alım
          </p>
        </div>

        <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Servis & Bakım Harcaması</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Wrench className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            {totalMaintenanceCost.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            {aracBakimlari.length} Servis İşlemi Kayıtlı
          </p>
        </div>

        <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Toplam Filo İşletme Gideri</span>
            <div className="w-8 h-8 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center border border-green-500/20">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-green-400 font-mono">
            {(totalFuelCost + totalMaintenanceCost).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Yakıt + Yetkili Servis Bakımları
          </p>
        </div>
      </div>

      {/* Tab Switcher and Action */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('fuel')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'fuel'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Fuel className="w-4 h-4" />
            <span>Yakıt İkmal Kayıtları ({yakitAlimlar.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('maintenance')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'maintenance'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Periyodik & Ağır Bakımlar ({aracBakimlari.length})</span>
          </button>
        </div>

        <button
          onClick={onOpenNewModal}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{activeTab === 'fuel' ? 'Yakıt Fişi Ekle' : 'Bakım Kaydı Ekle'}</span>
        </button>
      </div>

      {/* Fuel Table */}
      {activeTab === 'fuel' && (
        <div className="bg-[#11141B] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#0A0C10] text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800 font-mono">
                <tr>
                  <th className="py-3 px-4">Tarih</th>
                  <th className="py-3 px-4">Araç Plaka</th>
                  <th className="py-3 px-4">Alım Yapan Personel</th>
                  <th className="py-3 px-4">İstasyon</th>
                  <th className="py-3 px-4">Litre</th>
                  <th className="py-3 px-4">Birim Fiyat</th>
                  <th className="py-3 px-4">Toplam Tutar</th>
                  <th className="py-3 px-4">KM Sayacı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {yakitAlimlar.map((item) => {
                  const vehicle = araclar.find((a) => a.id === item.arac_id);
                  const personnel = personeller.find((p) => p.id === item.personel_id);

                  return (
                    <tr key={item.id} className="hover:bg-slate-800/40">
                      <td className="py-3 px-4 whitespace-nowrap text-slate-400">
                        {new Date(item.yakit_tarihi).toLocaleDateString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 font-bold text-white whitespace-nowrap font-mono">
                        {vehicle?.plaka || '-'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-slate-300 font-sans">
                        {personnel ? `${personnel.ad} ${personnel.soyad}` : '-'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-sans text-slate-300">{item.istasyon_adi}</td>
                      <td className="py-3 px-4 font-semibold text-amber-400 whitespace-nowrap">
                        {item.alinan_litre} L
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">{item.birim_fiyat} ₺</td>
                      <td className="py-3 px-4 font-bold text-green-400 whitespace-nowrap">
                        {Number(item.toplam_tutar).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">
                        {item.km_sayaci.toLocaleString('tr-TR')} km
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Maintenance Table */}
      {activeTab === 'maintenance' && (
        <div className="bg-[#11141B] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#0A0C10] text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800 font-mono">
                <tr>
                  <th className="py-3 px-4">Bakım Tarihi</th>
                  <th className="py-3 px-4">Araç Plaka</th>
                  <th className="py-3 px-4">Bakım Türü</th>
                  <th className="py-3 px-4">Servis Adı</th>
                  <th className="py-3 px-4">KM Bilgisi</th>
                  <th className="py-3 px-4">Maliyet</th>
                  <th className="py-3 px-4">Notlar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {aracBakimlari.map((item) => {
                  const vehicle = araclar.find((a) => a.id === item.arac_id);

                  return (
                    <tr key={item.id} className="hover:bg-slate-800/40">
                      <td className="py-3 px-4 whitespace-nowrap text-slate-400">
                        {new Date(item.bakim_tarihi).toLocaleDateString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 font-bold text-white whitespace-nowrap font-mono">
                        {vehicle?.plaka || '-'}
                      </td>
                      <td className="py-3 px-4 font-semibold text-blue-400 whitespace-nowrap font-sans">
                        {item.bakim_turu}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-sans text-slate-300">{item.servis_adi}</td>
                      <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">
                        {item.km_bilgisi.toLocaleString('tr-TR')} km
                      </td>
                      <td className="py-3 px-4 font-bold text-green-400 whitespace-nowrap">
                        {Number(item.maliyet).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                      </td>
                      <td className="py-3 px-4 text-slate-400 font-sans">{item.notes || '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
