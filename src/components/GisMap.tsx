import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Layers,
  Eye,
  EyeOff,
  Maximize,
  Compass,
  Play,
  Pause,
  RotateCcw,
  Zap,
  BatteryCharging,
  Radio,
  User,
  Shield,
  Gauge
} from 'lucide-react';
import {
  Araclar,
  Personeller,
  AracCanliKonum,
  CalismaBolgeleri,
  RotaGecmisi,
  GorevNoktalari,
  Gorevler,
  AracDurumu,
  AracTipi
} from '../types';

interface GisMapProps {
  araclar: Araclar[];
  personeller: Personeller[];
  aracTipleri: AracTipi[];
  aracDurumlari: AracDurumu[];
  canliKonumlar: AracCanliKonum[];
  calismaBolgeleri: CalismaBolgeleri[];
  rotaGecmisi: RotaGecmisi[];
  gorevNoktalari: GorevNoktalari[];
  gorevler: Gorevler[];
  selectedVehicleId: number | null;
  onSelectVehicle: (id: number | null) => void;
  selectedRouteId: number | null;
  onSelectRoute: (id: number | null) => void;
}

type TileLayerType = 'dark' | 'osm' | 'satellite';

export const GisMap: React.FC<GisMapProps> = ({
  araclar,
  personeller,
  aracTipleri,
  aracDurumlari,
  canliKonumlar,
  calismaBolgeleri,
  rotaGecmisi,
  gorevNoktalari,
  gorevler,
  selectedVehicleId,
  onSelectVehicle,
  selectedRouteId,
  onSelectRoute
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.FeatureGroup | null>(null);
  const polygonsGroupRef = useRef<L.FeatureGroup | null>(null);
  const routesGroupRef = useRef<L.FeatureGroup | null>(null);
  const waypointsGroupRef = useRef<L.FeatureGroup | null>(null);
  const playbackMarkerRef = useRef<L.Marker | null>(null);

  // Map state
  const [currentLayer, setCurrentLayer] = useState<TileLayerType>('dark');
  const [showGeofences, setShowGeofences] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showWaypoints, setShowWaypoints] = useState(true);
  const [showTrafficFilter, setShowTrafficFilter] = useState<'all' | 'moving' | 'idle' | 'stopped'>('all');

  // Route playback state
  const [isPlayingRoute, setIsPlayingRoute] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0); // 0 to 100
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const playbackTimerRef = useRef<any>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Ankara Center default coordinates: [39.9208, 32.8542] (EPSG:4326)
    const map = L.map(mapContainerRef.current, {
      center: [39.9208, 32.8542],
      zoom: 12,
      zoomControl: false,
      attributionControl: true
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Feature groups
    const polygonsGroup = L.featureGroup().addTo(map);
    const routesGroup = L.featureGroup().addTo(map);
    const waypointsGroup = L.featureGroup().addTo(map);
    const markersGroup = L.featureGroup().addTo(map);

    polygonsGroupRef.current = polygonsGroup;
    routesGroupRef.current = routesGroup;
    waypointsGroupRef.current = waypointsGroup;
    markersGroupRef.current = markersGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Base Tile Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    let url = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    let attribution = '&copy; <a href="https://carto.com/">CARTO</a>, &copy; OpenStreetMap';

    if (currentLayer === 'osm') {
      url = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution = '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>';
    } else if (currentLayer === 'satellite') {
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = '&copy; <a href="https://www.esri.com/">Esri</a>, Earthstar Geographics';
    }

    const newTileLayer = L.tileLayer(url, {
      maxZoom: 19,
      attribution
    }).addTo(map);

    tileLayerRef.current = newTileLayer;
  }, [currentLayer]);

  // Render Polygons (calisma_bolgeleri)
  useEffect(() => {
    const group = polygonsGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (!showGeofences) return;

    calismaBolgeleri.forEach((zone) => {
      if (!zone.the_geom || zone.the_geom.tip !== 'POLYGON') return;

      // Leaflet expects [lat, lon], while GeoJSON has [lon, lat]
      const latLngRings = zone.the_geom.coordinates.map((ring) =>
        ring.map((coord) => [coord[1], coord[0]] as [number, number])
      );

      const polygon = L.polygon(latLngRings, {
        color: zone.renk_kodu || '#3B82F6',
        fillColor: zone.renk_kodu || '#3B82F6',
        fillOpacity: 0.18,
        weight: 2,
        dashArray: zone.max_hiz_limiti <= 30 ? '4, 4' : undefined
      });

      polygon.bindPopup(`
        <div class="p-3 text-slate-100 min-w-[200px]">
          <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-2 mb-2">
            <span class="text-xs font-bold text-blue-400">${zone.bolge_kodu}</span>
            <span class="text-[11px] bg-slate-800 text-amber-300 font-semibold px-2 py-0.5 rounded border border-slate-700">
              Hız Limiti: ${zone.max_hiz_limiti} km/s
            </span>
          </div>
          <h4 class="font-bold text-sm text-white mb-1">${zone.bolge_adi}</h4>
          <p class="text-xs text-slate-300 mb-2">${zone.aciklama || 'Belirtilmedi'}</p>
          <div class="text-[10px] text-slate-400 font-mono">
            Mekansal Tip: PostGIS POLYGON (SRID:5257)
          </div>
        </div>
      `);

      group.addLayer(polygon);
    });
  }, [calismaBolgeleri, showGeofences]);

  // Render Routes (rota_gecmisi)
  useEffect(() => {
    const group = routesGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (!showRoutes) return;

    rotaGecmisi.forEach((route) => {
      if (!route.the_geom || route.the_geom.tip !== 'LINESTRING') return;

      const latLngs = route.the_geom.coordinates.map(
        (c) => [c[1], c[0]] as [number, number]
      );

      const isSelected = selectedRouteId === route.id;

      const polyline = L.polyline(latLngs, {
        color: isSelected ? '#38BDF8' : '#6366F1',
        weight: isSelected ? 5 : 3.5,
        opacity: isSelected ? 0.95 : 0.65,
        dashArray: isSelected ? undefined : '5, 8'
      });

      polyline.on('click', () => {
        onSelectRoute(route.id);
      });

      polyline.bindPopup(`
        <div class="p-3 text-slate-100 min-w-[200px]">
          <div class="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
            <span class="text-xs font-bold text-indigo-400">Rota İzi #${route.id}</span>
            <span class="text-[11px] font-semibold text-emerald-400">${route.toplam_mesafe_km} km</span>
          </div>
          <div class="space-y-1 text-xs text-slate-300 mb-2">
            <p>Ort. Hız: <span class="text-white font-bold">${route.ortalama_hiz_kmh} km/s</span></p>
            <p>Başlangıç: ${new Date(route.baslangic_zamani).toLocaleTimeString('tr-TR')}</p>
            <p>Bitiş: ${new Date(route.bitis_zamani).toLocaleTimeString('tr-TR')}</p>
          </div>
          <div class="text-[10px] text-slate-400 font-mono">
            Mekansal Tip: PostGIS LINESTRING (SRID:5257)
          </div>
        </div>
      `);

      group.addLayer(polyline);
    });
  }, [rotaGecmisi, showRoutes, selectedRouteId, onSelectRoute]);

  // Render Waypoints (gorev_noktalari)
  useEffect(() => {
    const group = waypointsGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (!showWaypoints) return;

    gorevNoktalari.forEach((wp) => {
      if (!wp.the_geom || wp.the_geom.tip !== 'POINT') return;

      const [lon, lat] = wp.the_geom.coordinates;
      const isVisited = wp.ziyaret_edildi_mi;

      const customHtml = `
        <div class="relative flex items-center justify-center w-7 h-7 rounded-full shadow-lg ${
          isVisited
            ? 'bg-emerald-600 text-white border-2 border-white'
            : 'bg-indigo-600 text-white border-2 border-indigo-300'
        } font-bold text-xs">
          ${isVisited ? '✓' : wp.sira_no}
        </div>
      `;

      const icon = L.divIcon({
        html: customHtml,
        className: 'custom-wp-icon',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker([lat, lon], { icon });

      marker.bindPopup(`
        <div class="p-3 text-slate-100 min-w-[200px]">
          <div class="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
            <span class="text-xs font-bold text-indigo-400">Durak #${wp.sira_no}</span>
            <span class="text-[11px] px-2 py-0.5 rounded font-semibold ${
              isVisited ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
            }">
              ${isVisited ? 'Tamamlandı' : 'Bekleniyor'}
            </span>
          </div>
          <h4 class="font-bold text-sm text-white mb-1">${wp.nokta_adi}</h4>
          <p class="text-xs text-slate-400 mb-2">${wp.notes || ''}</p>
          <div class="text-[10px] text-slate-400 font-mono">
            Mekansal Tip: PostGIS POINT (SRID:5257)
          </div>
        </div>
      `);

      group.addLayer(marker);
    });
  }, [gorevNoktalari, showWaypoints]);

  // Render Vehicle Markers (arac_canli_konum)
  useEffect(() => {
    const group = markersGroupRef.current;
    if (!group) return;
    group.clearLayers();

    canliKonumlar.forEach((pos) => {
      if (!pos.the_geom || pos.the_geom.tip !== 'POINT') return;

      const vehicle = araclar.find((a) => a.id === pos.arac_id);
      const driver = personeller.find((p) => p.id === pos.personel_id);
      const status = aracDurumlari.find((s) => s.id === vehicle?.arac_durumu_id);
      const vehicleType = aracTipleri.find((t) => t.id === vehicle?.arac_tipi_id);
      const activeTask = gorevler.find(
        (g) => g.arac_id === pos.arac_id && g.gorev_durumu_id === 2
      );

      // Traffic filter
      if (showTrafficFilter === 'moving' && pos.anlik_hiz <= 0) return;
      if (showTrafficFilter === 'idle' && (pos.anlik_hiz > 0 || !pos.kontak_acik_mi)) return;
      if (showTrafficFilter === 'stopped' && pos.kontak_acik_mi) return;

      const [lon, lat] = pos.the_geom.coordinates;
      const isSelected = selectedVehicleId === pos.arac_id;

      // Status color
      let statusBg = 'bg-emerald-500';
      let statusBorder = 'border-emerald-400';
      if (pos.anlik_hiz === 0 && pos.kontak_acik_mi) {
        statusBg = 'bg-amber-500';
        statusBorder = 'border-amber-400';
      } else if (!pos.kontak_acik_mi) {
        statusBg = 'bg-slate-500';
        statusBorder = 'border-slate-400';
      }

      const heading = pos.yon_acisi || 0;

      const markerHtml = `
        <div class="relative group cursor-pointer transition-transform ${
          isSelected ? 'scale-125 z-50' : 'hover:scale-110'
        }">
          ${
            pos.anlik_hiz > 0
              ? `<div class="absolute -inset-1 rounded-full ${statusBg} opacity-40 animate-ping"></div>`
              : ''
          }
          <div class="relative flex items-center justify-center w-9 h-9 rounded-full ${statusBg} ${statusBorder} border-2 text-white shadow-xl shadow-black/60">
            <svg class="w-5 h-5 transition-transform" style="transform: rotate(${heading}deg)" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
            </svg>
          </div>
          <div class="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-sm border border-slate-700 text-[10px] font-bold text-slate-200 px-1.5 py-0.5 rounded shadow whitespace-nowrap">
            ${vehicle?.plaka || 'ARAC'} • ${pos.anlik_hiz} km/s
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'vehicle-div-icon',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -22]
      });

      const marker = L.marker([lat, lon], { icon: customIcon });

      marker.on('click', () => {
        onSelectVehicle(pos.arac_id);
      });

      marker.bindPopup(`
        <div class="p-3.5 text-slate-100 min-w-[260px]">
          <div class="flex items-center justify-between border-b border-slate-700 pb-2 mb-2.5">
            <div>
              <span class="font-extrabold text-sm text-white tracking-wide">${vehicle?.plaka || 'Bilinmeyen Araç'}</span>
              <div class="text-[11px] text-slate-400">${vehicle?.marka} ${vehicle?.model} (${vehicleType?.name || 'Araç'})</div>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
              pos.anlik_hiz > 0 ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
            }">
              ${status?.name || 'Aktif'}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 mb-3 text-xs bg-slate-800/80 p-2 rounded-lg border border-slate-700/60">
            <div>
              <span class="text-slate-400 block text-[10px]">Anlık Hız</span>
              <span class="font-bold text-sm text-emerald-400">${pos.anlik_hiz} km/s</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">Yön Açısı</span>
              <span class="font-bold text-sm text-blue-300">${pos.yon_acisi}°</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">Batarya Voltajı</span>
              <span class="font-medium text-slate-200">${pos.batarya_voltaj} V</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">GPS Uydu Sayısı</span>
              <span class="font-medium text-slate-200">${pos.uydu_sayisi} Uydu</span>
            </div>
          </div>

          <div class="border-t border-slate-800 pt-2 text-xs space-y-1.5">
            <div class="flex items-center gap-1.5 text-slate-300">
              <span class="w-2 h-2 rounded-full bg-blue-400"></span>
              <span class="text-slate-400">Sürücü:</span>
              <span class="font-semibold text-white">${driver ? `${driver.ad} ${driver.soyad}` : 'Atanmamış'}</span>
            </div>
            ${driver?.telefon ? `<div class="text-[11px] text-slate-400 ml-3.5">Tel: ${driver.telefon}</div>` : ''}
            ${
              activeTask
                ? `<div class="bg-indigo-950/60 border border-indigo-800/60 p-1.5 rounded text-[11px] text-indigo-300 mt-2">
                     <strong>Görev:</strong> ${activeTask.baslik}
                   </div>`
                : ''
            }
          </div>

          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-400 font-mono flex justify-between">
            <span>EPSG:4326 (${lon.toFixed(4)}, ${lat.toFixed(4)})</span>
            <span class="text-blue-400">PostGIS POINT</span>
          </div>
        </div>
      `);

      group.addLayer(marker);
    });
  }, [
    canliKonumlar,
    araclar,
    personeller,
    aracDurumlari,
    aracTipleri,
    gorevler,
    selectedVehicleId,
    showTrafficFilter,
    onSelectVehicle
  ]);

  // Center on Selected Vehicle
  useEffect(() => {
    if (!selectedVehicleId || !mapInstanceRef.current) return;
    const pos = canliKonumlar.find((p) => p.arac_id === selectedVehicleId);
    if (pos && pos.the_geom && pos.the_geom.tip === 'POINT') {
      const [lon, lat] = pos.the_geom.coordinates;
      mapInstanceRef.current.flyTo([lat, lon], 14, { duration: 1.2 });
    }
  }, [selectedVehicleId, canliKonumlar]);

  // Fit all bounds
  const handleFitBounds = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const bounds = L.latLngBounds([]);
    canliKonumlar.forEach((p) => {
      if (p.the_geom && p.the_geom.tip === 'POINT') {
        bounds.extend([p.the_geom.coordinates[1], p.the_geom.coordinates[0]]);
      }
    });

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  };

  // Route playback simulation loop
  useEffect(() => {
    const selectedRoute = rotaGecmisi.find((r) => r.id === selectedRouteId);
    if (!selectedRoute || !selectedRoute.the_geom || selectedRoute.the_geom.tip !== 'LINESTRING') {
      if (playbackMarkerRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(playbackMarkerRef.current);
        playbackMarkerRef.current = null;
      }
      return;
    }

    const coords = selectedRoute.the_geom.coordinates;
    if (coords.length < 2) return;

    if (!isPlayingRoute) {
      clearInterval(playbackTimerRef.current);
      return;
    }

    playbackTimerRef.current = setInterval(() => {
      setPlaybackProgress((prev) => {
        if (prev >= 100) {
          setIsPlayingRoute(false);
          return 100;
        }
        return prev + 1 * playbackSpeed;
      });
    }, 100);

    return () => clearInterval(playbackTimerRef.current);
  }, [isPlayingRoute, selectedRouteId, playbackSpeed, rotaGecmisi]);

  // Update route playback marker
  useEffect(() => {
    const selectedRoute = rotaGecmisi.find((r) => r.id === selectedRouteId);
    if (!selectedRoute || !selectedRoute.the_geom || !mapInstanceRef.current) return;

    const coords = selectedRoute.the_geom.coordinates;
    const totalSegments = coords.length - 1;
    const currentSegmentIndex = Math.min(
      Math.floor((playbackProgress / 100) * totalSegments),
      totalSegments - 1
    );

    const start = coords[currentSegmentIndex];
    const end = coords[currentSegmentIndex + 1];
    const segmentProgress = (playbackProgress / 100) * totalSegments - currentSegmentIndex;

    const currentLon = start[0] + (end[0] - start[0]) * segmentProgress;
    const currentLat = start[1] + (end[1] - start[1]) * segmentProgress;

    const playbackHtml = `
      <div class="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500 border-2 border-white shadow-2xl animate-pulse">
        <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
        </svg>
      </div>
    `;

    const icon = L.divIcon({
      html: playbackHtml,
      className: 'playback-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    if (!playbackMarkerRef.current) {
      playbackMarkerRef.current = L.marker([currentLat, currentLon], { icon }).addTo(
        mapInstanceRef.current
      );
    } else {
      playbackMarkerRef.current.setLatLng([currentLat, currentLon]);
    }
  }, [playbackProgress, selectedRouteId, rotaGecmisi]);

  return (
    <div className="relative w-full h-[calc(100vh-140px)] min-h-[500px] bg-[#0A0C10] map-grid overflow-hidden rounded-xl border border-slate-800 shadow-2xl">
      {/* The Leaflet Container */}
      <div id="gis-map-canvas" ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Left Floating GIS Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-auto">
        {/* Layer Switcher Card */}
        <div className="bg-[#11141B]/90 backdrop-blur-md border border-slate-800 rounded-xl p-1.5 shadow-2xl flex items-center gap-1.5">
          <button
            onClick={() => setCurrentLayer('dark')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentLayer === 'dark'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            Koyu GIS
          </button>
          <button
            onClick={() => setCurrentLayer('osm')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentLayer === 'osm'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            Sokak Haritası
          </button>
          <button
            onClick={() => setCurrentLayer('satellite')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentLayer === 'satellite'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            Uydu Görüntüsü
          </button>
        </div>

        {/* Visibility Toggles */}
        <div className="bg-[#11141B]/90 backdrop-blur-md border border-slate-800 rounded-xl p-1.5 shadow-2xl flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setShowGeofences(!showGeofences)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              showGeofences
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Bölgeler ({calismaBolgeleri.length})</span>
          </button>

          <button
            onClick={() => setShowRoutes(!showRoutes)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              showRoutes
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Rotalar ({rotaGecmisi.length})</span>
          </button>

          <button
            onClick={() => setShowWaypoints(!showWaypoints)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              showWaypoints
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                : 'bg-[#0A0C10] text-slate-400 border border-slate-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Duraklar ({gorevNoktalari.length})</span>
          </button>

          <button
            onClick={handleFitBounds}
            title="Tüm araçları kadraja al"
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#0A0C10] hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
          >
            <Maximize className="w-3.5 h-3.5" />
            <span>Kadrajla</span>
          </button>
        </div>
      </div>

      {/* Top Right Vehicle Focus & Traffic Filters */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 pointer-events-auto">
        {/* Traffic Movement Filter */}
        <div className="bg-[#11141B]/90 backdrop-blur-md border border-slate-800 rounded-xl p-1.5 shadow-2xl flex items-center gap-1">
          <button
            onClick={() => setShowTrafficFilter('all')}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              showTrafficFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Tümü ({canliKonumlar.length})
          </button>
          <button
            onClick={() => setShowTrafficFilter('moving')}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              showTrafficFilter === 'moving'
                ? 'bg-green-600/20 text-green-400 border border-green-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hareketli
          </button>
          <button
            onClick={() => setShowTrafficFilter('idle')}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              showTrafficFilter === 'idle'
                ? 'bg-amber-600/20 text-amber-400 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Rölanti
          </button>
          <button
            onClick={() => setShowTrafficFilter('stopped')}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              showTrafficFilter === 'stopped'
                ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Park
          </button>
        </div>
      </div>

      {/* Bottom Floating Route Playback Bar (When Route is Selected) */}
      {selectedRouteId && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-[92%] max-w-2xl bg-[#11141B]/95 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-2xl pointer-events-auto">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></span>
              <span className="text-xs font-bold text-white font-mono">
                ROTA TEKRARI #{selectedRouteId}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 2 : playbackSpeed === 2 ? 5 : 1)}
                className="text-[11px] bg-[#0A0C10] hover:bg-slate-800 text-blue-400 border border-slate-800 px-2 py-0.5 rounded font-mono font-bold"
              >
                {playbackSpeed}x Hız
              </button>
              <button
                onClick={() => onSelectRoute(null)}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Kapat ✕
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlayingRoute(!isPlayingRoute)}
              className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center shadow-lg shadow-blue-600/30 transition-transform active:scale-95"
            >
              {isPlayingRoute ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>

            <button
              onClick={() => {
                setIsPlayingRoute(false);
                setPlaybackProgress(0);
              }}
              className="p-2 rounded-lg bg-[#0A0C10] hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
              title="Başa Sar"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Scrub slider */}
            <div className="flex-1 flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                value={playbackProgress}
                onChange={(e) => {
                  setPlaybackProgress(Number(e.target.value));
                }}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <span className="text-xs font-mono text-blue-400 font-semibold w-12 text-right">
                %{Math.round(playbackProgress)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
