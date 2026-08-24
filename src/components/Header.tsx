import React from 'react';
import {
  Navigation,
  Truck,
  Users,
  ShieldAlert,
  Layers,
  MapPin,
  Fuel,
  Database,
  Play,
  Square,
  Activity,
  Plus
} from 'lucide-react';
import { Alarmlar, Araclar, Personeller, Gorevler } from '../types';

interface HeaderProps {
  activeTab: 'map' | 'vehicles' | 'tasks' | 'geofences' | 'alerts' | 'operations' | 'schema';
  setActiveTab: (tab: 'map' | 'vehicles' | 'tasks' | 'geofences' | 'alerts' | 'operations' | 'schema') => void;
  araclar: Araclar[];
  personeller: Personeller[];
  gorevler: Gorevler[];
  alarmlar: Alarmlar[];
  isSimulating: boolean;
  onToggleSimulation: () => void;
  onOpenNewModal: () => void;
  onOpenSchema: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  araclar,
  personeller,
  gorevler,
  alarmlar,
  isSimulating,
  onToggleSimulation,
  onOpenNewModal,
  onOpenSchema,
}) => {
  const unreadAlerts = alarmlar.filter((a) => !a.okundu_mu).length;
  const activeVehicles = araclar.filter((a) => a.arac_durumu_id === 1 || a.arac_durumu_id === 2).length;
  const activeTasks = gorevler.filter((g) => g.gorev_durumu_id === 2).length;

  return (
    <header id="app-header" className="bg-[#11141B] border-b border-slate-800 sticky top-0 z-50 shrink-0">
      {/* Top Brand & Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/30">
            V
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>V-TRACK</span>
                <span className="text-blue-500 font-extrabold">PRO</span>
              </h1>
              <div className="px-2.5 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">
                  Sistem Aktif
                </span>
              </div>
              <span className="hidden md:inline-block bg-slate-800/80 text-slate-400 border border-slate-700/60 text-[10px] font-mono px-2 py-0.5 rounded">
                SRID: 5257 (PostGIS)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Coğrafi Personel, Araç Telemetrisi & Geofence Yönetimi
            </p>
          </div>
        </div>

        {/* Live Status Indicators */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Active Vehicles Metric */}
          <div className="flex items-center gap-2 bg-[#0A0C10] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
            <Truck className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-slate-400">Aktif Filo:</span>
            <span className="font-mono font-bold text-white">{activeVehicles}/{araclar.length}</span>
          </div>

          {/* Personnel Metric */}
          <div className="flex items-center gap-2 bg-[#0A0C10] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Personel:</span>
            <span className="font-mono font-bold text-white">{personeller.length}</span>
          </div>

          {/* Active Tasks Metric */}
          <div className="flex items-center gap-2 bg-[#0A0C10] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300">
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">Görev:</span>
            <span className="font-mono font-bold text-blue-400">{activeTasks}</span>
          </div>

          {/* Simulation Toggle */}
          <button
            id="btn-toggle-simulation"
            onClick={onToggleSimulation}
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all border ${
              isSimulating
                ? 'bg-blue-600/10 text-blue-400 border-blue-500/30 hover:bg-blue-600/20'
                : 'bg-[#0A0C10] text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            {isSimulating ? (
              <>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span>Canlı GPS Yayını</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current text-slate-400" />
                <span>Simülasyonu Başlat</span>
              </>
            )}
          </button>

          {/* Quick Create Action */}
          <button
            id="btn-quick-new"
            onClick={onOpenNewModal}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Yeni Kayıt</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between border-t border-slate-800 overflow-x-auto scrollbar-hide">
        <nav className="flex space-x-1 py-1">
          <button
            id="nav-tab-map"
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'map'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Canlı Harita & Telemetri</span>
          </button>

          <button
            id="nav-tab-vehicles"
            onClick={() => setActiveTab('vehicles')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'vehicles'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Araç & Personel Filosu</span>
          </button>

          <button
            id="nav-tab-tasks"
            onClick={() => setActiveTab('tasks')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'tasks'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Saha Görevleri & Rotalar</span>
          </button>

          <button
            id="nav-tab-geofences"
            onClick={() => setActiveTab('geofences')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'geofences'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Çalışma Bölgeleri (Geofence)</span>
          </button>

          <button
            id="nav-tab-alerts"
            onClick={() => setActiveTab('alerts')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap relative ${
              activeTab === 'alerts'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Alarmlar & Olaylar</span>
            {unreadAlerts > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-red-600 text-white rounded-full text-[10px] font-bold">
                {unreadAlerts}
              </span>
            )}
          </button>

          <button
            id="nav-tab-operations"
            onClick={() => setActiveTab('operations')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'operations'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Fuel className="w-3.5 h-3.5" />
            <span>Yakıt & Bakım</span>
          </button>
        </nav>

        {/* Database / SQL Explorer Button */}
        <div className="py-1">
          <button
            id="btn-view-schema"
            onClick={onOpenSchema}
            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 bg-blue-950/40 hover:bg-blue-900/50 border border-blue-800/50 px-2.5 py-1.5 rounded-lg transition-colors font-medium"
          >
            <Database className="w-3.5 h-3.5" />
            <span>PostgreSQL / PostGIS Şeması</span>
          </button>
        </div>
      </div>
    </header>
  );
};

