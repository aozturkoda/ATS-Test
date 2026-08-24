import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle,
  Clock,
  Truck,
  User,
  Gauge,
  Filter,
  Check,
  CheckCheck,
  Zap,
  Info
} from 'lucide-react';
import { Alarmlar, AlarmTipi, Araclar, Personeller } from '../types';

interface AlertsManagerProps {
  alarmlar: Alarmlar[];
  alarmTipleri: AlarmTipi[];
  araclar: Araclar[];
  personeller: Personeller[];
  onMarkAsRead: (alarmId: number) => void;
  onMarkAllAsRead: () => void;
}

export const AlertsManager: React.FC<AlertsManagerProps> = ({
  alarmlar,
  alarmTipleri,
  araclar,
  personeller,
  onMarkAsRead,
  onMarkAllAsRead
}) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterRead, setFilterRead] = useState<'all' | 'unread' | 'read'>('all');

  const filteredAlarmlar = alarmlar.filter((alarm) => {
    const type = alarmTipleri.find((t) => t.id === alarm.alarm_tipi_id);
    const matchesSeverity = filterSeverity === 'all' || type?.severity === filterSeverity;
    const matchesRead =
      filterRead === 'all' ||
      (filterRead === 'unread' && !alarm.okundu_mu) ||
      (filterRead === 'read' && alarm.okundu_mu);

    return matchesSeverity && matchesRead;
  });

  const unreadCount = alarmlar.filter((a) => !a.okundu_mu).length;

  const getSeverityBadge = (severity: string | undefined) => {
    switch (severity) {
      case 'CRITICAL':
        return {
          bg: 'bg-red-950/40 text-red-400 border-red-800/60',
          label: 'Kritik İhlal',
          dot: 'bg-red-500'
        };
      case 'HIGH':
        return {
          bg: 'bg-orange-950/40 text-orange-400 border-orange-800/60',
          label: 'Yüksek Öncelik',
          dot: 'bg-orange-500'
        };
      case 'MEDIUM':
        return {
          bg: 'bg-amber-950/40 text-amber-400 border-amber-800/60',
          label: 'Orta Öncelik',
          dot: 'bg-amber-500'
        };
      default:
        return {
          bg: 'bg-slate-800/60 text-slate-300 border-slate-700',
          label: 'Düşük / Bilgi',
          dot: 'bg-slate-400'
        };
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              <span>Canlı Güvenlik & Telemetri Alarmları</span>
            </h2>
            {unreadCount > 0 && (
              <span className="bg-red-500/15 text-red-400 border border-red-500/30 text-xs font-bold px-2 py-0.5 rounded-full font-mono">
                {unreadCount} Okunmamış
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Hız aşımı, yetkisiz bölge ihlali, agresif sürüş ve aşırı rölanti kayıtları.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A0C10] hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition-colors"
            >
              <CheckCheck className="w-4 h-4 text-green-400" />
              <span>Tümünü Okundu İşaretle</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#11141B] border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 font-medium">Önem Derecesi:</span>
          {['all', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                filterSeverity === sev
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-[#0A0C10] text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {sev === 'all' ? 'Tümü' : sev}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-medium">Durum:</span>
          <button
            onClick={() => setFilterRead('all')}
            className={`px-2.5 py-1 rounded-lg font-semibold ${
              filterRead === 'all' ? 'bg-blue-600 text-white' : 'bg-[#0A0C10] text-slate-400 border border-slate-800'
            }`}
          >
            Hepsi
          </button>
          <button
            onClick={() => setFilterRead('unread')}
            className={`px-2.5 py-1 rounded-lg font-semibold ${
              filterRead === 'unread' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'bg-[#0A0C10] text-slate-400 border border-slate-800'
            }`}
          >
            Okunmamış
          </button>
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {filteredAlarmlar.map((alarm) => {
          const type = alarmTipleri.find((t) => t.id === alarm.alarm_tipi_id);
          const vehicle = araclar.find((a) => a.id === alarm.arac_id);
          const personnel = personeller.find((p) => p.id === alarm.personel_id);
          const badge = getSeverityBadge(type?.severity);

          return (
            <div
              key={alarm.id}
              className={`p-4 rounded-xl border transition-all shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                !alarm.okundu_mu
                  ? 'bg-[#11141B] border-red-900/40 ring-1 ring-red-500/20'
                  : 'bg-[#11141B]/80 border-slate-800/80 opacity-80'
              }`}
            >
              {/* Left Info */}
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 uppercase font-mono ${badge.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${badge.dot} animate-pulse`} />
                    {badge.label}
                  </span>
                  <span className="font-bold text-sm text-white">{type?.name}</span>
                  <span className="text-slate-500 text-xs flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" />
                    {new Date(alarm.alarm_zamani).toLocaleString('tr-TR')}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{alarm.aciklama}</p>

                {/* Target context */}
                <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
                  <span className="flex items-center gap-1 text-slate-200 font-semibold font-mono">
                    <Truck className="w-3.5 h-3.5 text-blue-400" />
                    {vehicle?.plaka || 'Bilinmeyen Plaka'}
                  </span>
                  {personnel && (
                    <span className="flex items-center gap-1 text-slate-200">
                      <User className="w-3.5 h-3.5 text-blue-400" />
                      {personnel.ad} {personnel.soyad}
                    </span>
                  )}
                  {alarm.hiz_kmh > 0 && (
                    <span className="flex items-center gap-1 text-amber-400 font-mono font-bold">
                      <Gauge className="w-3.5 h-3.5" />
                      {alarm.hiz_kmh} km/s
                    </span>
                  )}
                </div>
              </div>

              {/* Right Action */}
              <div className="self-end sm:self-center">
                {!alarm.okundu_mu ? (
                  <button
                    onClick={() => onMarkAsRead(alarm.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-semibold shadow transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Okundu</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 font-semibold">
                    <CheckCheck className="w-3.5 h-3.5 text-green-500" /> İncelendi
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {filteredAlarmlar.length === 0 && (
          <div className="bg-[#11141B] border border-slate-800 rounded-xl p-12 text-center">
            <CheckCircle className="w-12 h-12 text-green-500/80 mx-auto mb-3" />
            <h3 className="font-bold text-slate-200 text-base mb-1">Güvenlik İhlali Yok</h3>
            <p className="text-xs text-slate-400">Seçilen filtrede kayıtlı herhangi bir alarm bulunmamaktadır.</p>
          </div>
        )}
      </div>
    </div>
  );
};
