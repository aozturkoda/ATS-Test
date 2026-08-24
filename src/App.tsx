import React, { useEffect, useState, useRef } from 'react';
import { Header } from './components/Header';
import { GisMap } from './components/GisMap';
import { VehicleListPanel } from './components/VehicleListPanel';
import { TaskManager } from './components/TaskManager';
import { GeofenceManager } from './components/GeofenceManager';
import { AlertsManager } from './components/AlertsManager';
import { FleetOperations } from './components/FleetOperations';
import { SqlSchemaViewer } from './components/SqlSchemaViewer';
import { NewEntityModal } from './components/NewEntityModal';
import { api } from './services/api';
import {
  AracTipi,
  AracDurumu,
  PersonelUnvani,
  GorevDurumu,
  BolgeTipi,
  AlarmTipi,
  Personeller,
  Araclar,
  SurucuAracEslesme,
  Gorevler,
  AracBakimlari,
  YakitAlimlar,
  Alarmlar,
  AracCanliKonum,
  AracKonumGecmisi,
  CalismaBolgeleri,
  RotaGecmisi,
  GorevNoktalari
} from './types';

export function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<
    'map' | 'vehicles' | 'tasks' | 'geofences' | 'alerts' | 'operations' | 'schema'
  >('map');

  // Modals State
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isSchemaModalOpen, setIsSchemaModalOpen] = useState(false);

  // Selection States
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | null>(null);
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

  // Simulation State
  const [isSimulating, setIsSimulating] = useState(true);
  const simTimerRef = useRef<any>(null);

  // Core Data State (Loaded via api.ts)
  const [aracTipleri, setAracTipleri] = useState<AracTipi[]>([]);
  const [aracDurumlari, setAracDurumlari] = useState<AracDurumu[]>([]);
  const [personelUnvanlari, setPersonelUnvanlari] = useState<PersonelUnvani[]>([]);
  const [gorevDurumlari, setGorevDurumlari] = useState<GorevDurumu[]>([]);
  const [bolgeTipleri, setBolgeTipleri] = useState<BolgeTipi[]>([]);
  const [alarmTipleri, setAlarmTipleri] = useState<AlarmTipi[]>([]);

  const [personeller, setPersoneller] = useState<Personeller[]>([]);
  const [araclar, setAraclar] = useState<Araclar[]>([]);
  const [eslesmeler, setEslesmeler] = useState<SurucuAracEslesme[]>([]);
  const [gorevler, setGorevler] = useState<Gorevler[]>([]);
  const [aracBakimlari, setAracBakimlari] = useState<AracBakimlari[]>([]);
  const [yakitAlimlar, setYakitAlimlar] = useState<YakitAlimlar[]>([]);
  const [alarmlar, setAlarmlar] = useState<Alarmlar[]>([]);

  const [canliKonumlar, setCanliKonumlar] = useState<AracCanliKonum[]>([]);
  const [konumGecmisi, setKonumGecmisi] = useState<AracKonumGecmisi[]>([]);
  const [calismaBolgeleri, setCalismaBolgeleri] = useState<CalismaBolgeleri[]>([]);
  const [rotaGecmisi, setRotaGecmisi] = useState<RotaGecmisi[]>([]);
  const [gorevNoktalari, setGorevNoktalari] = useState<GorevNoktalari[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  // Load all initial data from api.ts
  const loadAllData = async () => {
    try {
      const [
        at, ad, pu, gd, bt, alt,
        p, a, es, g, ab, ya, al,
        ck, kg, cb, rg, gn
      ] = await Promise.all([
        api.getAracTipleri(),
        api.getAracDurumlari(),
        api.getPersonelUnvanlari(),
        api.getGorevDurumlari(),
        api.getBolgeTipleri(),
        api.getAlarmTipleri(),
        api.getPersoneller(),
        api.getAraclar(),
        api.getSurucuAracEslesmeleri(),
        api.getGorevler(),
        api.getAracBakimlari(),
        api.getYakitAlimlar(),
        api.getAlarmlar(),
        api.getAracCanliKonumlari(),
        api.getAracKonumGecmisi(),
        api.getCalismaBolgeleri(),
        api.getRotaGecmisi(),
        api.getGorevNoktalari()
      ]);

      setAracTipleri(at);
      setAracDurumlari(ad);
      setPersonelUnvanlari(pu);
      setGorevDurumlari(gd);
      setBolgeTipleri(bt);
      setAlarmTipleri(alt);

      setPersoneller(p);
      setAraclar(a);
      setEslesmeler(es);
      setGorevler(g);
      setAracBakimlari(ab);
      setYakitAlimlar(ya);
      setAlarmlar(al);

      setCanliKonumlar(ck);
      setKonumGecmisi(kg);
      setCalismaBolgeleri(cb);
      setRotaGecmisi(rg);
      setGorevNoktalari(gn);
    } catch (error) {
      console.error('Veriler yüklenirken hata oluştu:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Live GPS Simulation Loop
  useEffect(() => {
    if (!isSimulating) {
      clearInterval(simTimerRef.current);
      return;
    }

    simTimerRef.current = setInterval(async () => {
      setCanliKonumlar((prevPositions) => {
        const updated = prevPositions.map((pos) => {
          if (!pos.the_geom || pos.the_geom.tip !== 'POINT') return pos;
          if (!pos.kontak_acik_mi) return pos;

          const [lon, lat] = pos.the_geom.coordinates;
          // Slight movement simulation
          const headingRad = ((pos.yon_acisi || 0) * Math.PI) / 180;
          const stepSize = (pos.anlik_hiz / 3600) * 0.003; // degrees approx
          const deltaLon = Math.sin(headingRad) * stepSize;
          const deltaLat = Math.cos(headingRad) * stepSize;

          // random small direction drift (-10 to +10 deg)
          const newHeading = ((pos.yon_acisi || 0) + (Math.random() * 10 - 5) + 360) % 360;

          // random speed variation
          let newSpeed = pos.anlik_hiz;
          if (pos.anlik_hiz > 0) {
            newSpeed = Math.max(20, Math.min(105, pos.anlik_hiz + Math.floor(Math.random() * 7 - 3)));
          }

          return {
            ...pos,
            anlik_hiz: newSpeed,
            yon_acisi: Math.round(newHeading),
            the_geom: {
              tip: 'POINT',
              coordinates: [lon + deltaLon, lat + deltaLat]
            },
            konum_zamani: new Date().toISOString()
          };
        });

        // Persist updated positions in background via api
        updated.forEach((u) => {
          api.updateAracCanliKonum(u.id, u);
        });

        return updated;
      });
    }, 3000);

    return () => clearInterval(simTimerRef.current);
  }, [isSimulating]);

  // Handlers
  const handleUpdateTaskStatus = async (taskId: number, statusId: number) => {
    const updated = await api.updateGorev(taskId, {
      gorev_durumu_id: statusId,
      gerceklesen_baslangic: statusId === 2 ? new Date().toISOString() : undefined,
      gerceklesen_bitis: statusId === 3 ? new Date().toISOString() : undefined
    });
    if (updated) {
      setGorevler((prev) => prev.map((g) => (g.id === taskId ? updated : g)));
    }
  };

  const handleToggleWaypoint = async (wpId: number, visited: boolean) => {
    const updated = await api.updateGorevNoktasi(wpId, {
      ziyaret_edildi_mi: visited,
      varis_zamani: visited ? new Date().toISOString() : undefined
    });
    if (updated) {
      setGorevNoktalari((prev) => prev.map((w) => (w.id === wpId ? updated : w)));
    }
  };

  const handleMarkAlarmAsRead = async (alarmId: number) => {
    const updated = await api.updateAlarm(alarmId, { okundu_mu: true });
    if (updated) {
      setAlarmlar((prev) => prev.map((a) => (a.id === alarmId ? updated : a)));
    }
  };

  const handleMarkAllAlarmsAsRead = async () => {
    const unread = alarmlar.filter((a) => !a.okundu_mu);
    for (const a of unread) {
      await api.updateAlarm(a.id, { okundu_mu: true });
    }
    setAlarmlar((prev) => prev.map((a) => ({ ...a, okundu_mu: true })));
  };

  const handleDeleteVehicle = async (id: number) => {
    if (confirm('Bu aracı ve telemetri geçmişini silmek istediğinize emin misiniz?')) {
      await api.deleteArac(id);
      setAraclar((prev) => prev.filter((a) => a.id !== id));
      if (selectedVehicleId === id) setSelectedVehicleId(null);
    }
  };

  const handleDeleteGeofence = async (id: number) => {
    if (confirm('Bu geofence poligon bölgesini silmek istediğinize emin misiniz?')) {
      await api.deleteCalismaBolgesi(id);
      setCalismaBolgeleri((prev) => prev.filter((b) => b.id !== id));
    }
  };

  // Creation Handlers
  const handleCreateVehicle = async (data: any) => {
    const newVehicle = await api.createArac(data);
    setAraclar((prev) => [...prev, newVehicle]);

    // Also create initial live position in Ankara
    const initialPos = await api.createAracCanliKonum({
      arac_id: newVehicle.id,
      personel_id: 1,
      anlik_hiz: 0,
      yon_acisi: 90,
      kontak_acik_mi: true,
      konum_zamani: new Date().toISOString(),
      batarya_voltaj: 12.8,
      uydu_sayisi: 10,
      the_geom: {
        tip: 'POINT',
        coordinates: [32.8542 + (Math.random() * 0.04 - 0.02), 39.9208 + (Math.random() * 0.04 - 0.02)]
      },
      row_status: 1
    });
    setCanliKonumlar((prev) => [...prev, initialPos]);
  };

  const handleCreatePersonnel = async (data: any) => {
    const newPersonnel = await api.createPersonel(data);
    setPersoneller((prev) => [...prev, newPersonnel]);
  };

  const handleCreateTask = async (data: any) => {
    const newTask = await api.createGorev(data);
    setGorevler((prev) => [...prev, newTask]);
  };

  const handleCreateGeofence = async (data: any) => {
    const newZone = await api.createCalismaBolgesi(data);
    setCalismaBolgeleri((prev) => [...prev, newZone]);
  };

  const handleCreateFuelLog = async (data: any) => {
    const newLog = await api.createYakitAlim(data);
    setYakitAlimlar((prev) => [...prev, newLog]);
  };

  const handleCreateMaintenance = async (data: any) => {
    const newLog = await api.createAracBakimi(data);
    setAracBakimlari((prev) => [...prev, newLog]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0C10] flex flex-col items-center justify-center text-slate-300 gap-3">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-mono text-slate-400">Coğrafi Veritabanı ve PostGIS Katmanları Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#E2E8F0] flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Application Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'schema') setIsSchemaModalOpen(true);
        }}
        araclar={araclar}
        personeller={personeller}
        gorevler={gorevler}
        alarmlar={alarmlar}
        isSimulating={isSimulating}
        onToggleSimulation={() => setIsSimulating(!isSimulating)}
        onOpenNewModal={() => setIsNewModalOpen(true)}
        onOpenSchema={() => setIsSchemaModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {activeTab === 'map' && (
          <GisMap
            araclar={araclar}
            personeller={personeller}
            aracTipleri={aracTipleri}
            aracDurumlari={aracDurumlari}
            canliKonumlar={canliKonumlar}
            calismaBolgeleri={calismaBolgeleri}
            rotaGecmisi={rotaGecmisi}
            gorevNoktalari={gorevNoktalari}
            gorevler={gorevler}
            selectedVehicleId={selectedVehicleId}
            onSelectVehicle={(id) => setSelectedVehicleId(id)}
            selectedRouteId={selectedRouteId}
            onSelectRoute={(id) => setSelectedRouteId(id)}
          />
        )}

        {activeTab === 'vehicles' && (
          <VehicleListPanel
            araclar={araclar}
            personeller={personeller}
            aracTipleri={aracTipleri}
            aracDurumlari={aracDurumlari}
            canliKonumlar={canliKonumlar}
            gorevler={gorevler}
            eslesmeler={eslesmeler}
            selectedVehicleId={selectedVehicleId}
            onSelectVehicle={(id) => {
              setSelectedVehicleId(id);
              setActiveTab('map');
            }}
            onDeleteVehicle={handleDeleteVehicle}
            onOpenNewModal={() => setIsNewModalOpen(true)}
          />
        )}

        {activeTab === 'tasks' && (
          <TaskManager
            gorevler={gorevler}
            gorevDurumlari={gorevDurumlari}
            gorevNoktalari={gorevNoktalari}
            araclar={araclar}
            personeller={personeller}
            rotaGecmisi={rotaGecmisi}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onToggleWaypoint={handleToggleWaypoint}
            onSelectRoute={(routeId) => {
              setSelectedRouteId(routeId);
              setActiveTab('map');
            }}
            onOpenNewModal={() => setIsNewModalOpen(true)}
          />
        )}

        {activeTab === 'geofences' && (
          <GeofenceManager
            calismaBolgeleri={calismaBolgeleri}
            bolgeTipleri={bolgeTipleri}
            onDeleteGeofence={handleDeleteGeofence}
            onOpenNewModal={() => setIsNewModalOpen(true)}
            onSelectGeofence={() => {
              setActiveTab('map');
            }}
          />
        )}

        {activeTab === 'alerts' && (
          <AlertsManager
            alarmlar={alarmlar}
            alarmTipleri={alarmTipleri}
            araclar={araclar}
            personeller={personeller}
            onMarkAsRead={handleMarkAlarmAsRead}
            onMarkAllAsRead={handleMarkAllAlarmsAsRead}
          />
        )}

        {activeTab === 'operations' && (
          <FleetOperations
            yakitAlimlar={yakitAlimlar}
            aracBakimlari={aracBakimlari}
            araclar={araclar}
            personeller={personeller}
            onOpenNewModal={() => setIsNewModalOpen(true)}
          />
        )}

        {activeTab === 'schema' && (
          <SqlSchemaViewer onClose={() => setActiveTab('map')} />
        )}
      </main>

      {/* Schema Viewer Full Modal (When opened from Header) */}
      {isSchemaModalOpen && activeTab !== 'schema' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setIsSchemaModalOpen(false)}
                className="bg-[#11141B] hover:bg-slate-800 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-800 transition-colors"
              >
                Kapat ✕
              </button>
            </div>
            <SqlSchemaViewer onClose={() => setIsSchemaModalOpen(false)} />
          </div>
        </div>
      )}

      {/* New Entity Modal */}
      <NewEntityModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        aracTipleri={aracTipleri}
        aracDurumlari={aracDurumlari}
        personelUnvanlari={personelUnvanlari}
        bolgeTipleri={bolgeTipleri}
        araclar={araclar}
        personeller={personeller}
        onCreateVehicle={handleCreateVehicle}
        onCreatePersonnel={handleCreatePersonnel}
        onCreateTask={handleCreateTask}
        onCreateGeofence={handleCreateGeofence}
        onCreateFuelLog={handleCreateFuelLog}
        onCreateMaintenance={handleCreateMaintenance}
      />
    </div>
  );
}

export default App;
