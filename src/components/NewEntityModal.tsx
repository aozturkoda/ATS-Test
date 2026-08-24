import React, { useState } from 'react';
import {
  X,
  Truck,
  User,
  Layers,
  Shield,
  Fuel,
  Wrench,
  Save,
  MapPin
} from 'lucide-react';
import {
  AracTipi,
  AracDurumu,
  PersonelUnvani,
  GorevDurumu,
  BolgeTipi,
  Araclar,
  Personeller
} from '../types';

interface NewEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  aracTipleri: AracTipi[];
  aracDurumlari: AracDurumu[];
  personelUnvanlari: PersonelUnvani[];
  bolgeTipleri: BolgeTipi[];
  araclar: Araclar[];
  personeller: Personeller[];
  onCreateVehicle: (data: any) => Promise<void>;
  onCreatePersonnel: (data: any) => Promise<void>;
  onCreateTask: (data: any) => Promise<void>;
  onCreateGeofence: (data: any) => Promise<void>;
  onCreateFuelLog: (data: any) => Promise<void>;
  onCreateMaintenance: (data: any) => Promise<void>;
}

type EntityTab = 'vehicle' | 'personnel' | 'task' | 'geofence' | 'fuel' | 'maintenance';

export const NewEntityModal: React.FC<NewEntityModalProps> = ({
  isOpen,
  onClose,
  aracTipleri,
  aracDurumlari,
  personelUnvanlari,
  bolgeTipleri,
  araclar,
  personeller,
  onCreateVehicle,
  onCreatePersonnel,
  onCreateTask,
  onCreateGeofence,
  onCreateFuelLog,
  onCreateMaintenance
}) => {
  const [activeTab, setActiveTab] = useState<EntityTab>('vehicle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  // 1. Vehicle form
  const [vPlaka, setVPlaka] = useState('');
  const [vMarka, setVMarka] = useState('');
  const [vModel, setVModel] = useState('');
  const [vModelYili, setVModelYili] = useState(2023);
  const [vCihazImei, setVCihazImei] = useState('');
  const [vAracTipiId, setVAracTipiId] = useState(1);
  const [vAracDurumuId, setVAracDurumuId] = useState(1);
  const [vNotes, setVNotes] = useState('');

  // 2. Personnel form
  const [pAd, setPAd] = useState('');
  const [pSoyad, setPSoyad] = useState('');
  const [pTcKimlik, setPTcKimlik] = useState('');
  const [pTelefon, setPTelefon] = useState('+90 5');
  const [pEmail, setPEmail] = useState('');
  const [pEhliyetSinifi, setPEhliyetSinifi] = useState('B');
  const [pUnvanId, setPUnvanId] = useState(1);
  const [pNotes, setPNotes] = useState('');

  // 3. Task form
  const [tBaslik, setTBaslik] = useState('');
  const [tGorevKodu, setTGorevKodu] = useState('GRV-' + Math.floor(1000 + Math.random() * 9000));
  const [tAciklama, setTAciklama] = useState('');
  const [tAracId, setTAracId] = useState(araclar[0]?.id || 1);
  const [tPersonelId, setTPersonelId] = useState(personeller[0]?.id || 1);
  const [tPlanlananBaslangic, setTPlanlananBaslangic] = useState(
    new Date().toISOString().slice(0, 16)
  );
  const [tPlanlananBitis, setTPlanlananBitis] = useState(
    new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 16)
  );

  // 4. Geofence form
  const [gBolgeAdi, setGBolgeAdi] = useState('');
  const [gBolgeKodu, setGBolgeKodu] = useState('GEO-' + Math.floor(100 + Math.random() * 900));
  const [gBolgeTipiId, setGBolgeTipiId] = useState(1);
  const [gRenkKodu, setGRenkKodu] = useState('#3B82F6');
  const [gMaxHizLimiti, setGMaxHizLimiti] = useState(50);
  const [gAciklama, setGAciklama] = useState('');
  const [gCoordinatesJson, setGCoordinatesJson] = useState(
    '[[32.8400, 39.9200], [32.8600, 39.9200], [32.8600, 39.9350], [32.8400, 39.9350], [32.8400, 39.9200]]'
  );

  // 5. Fuel form
  const [fAracId, setFAracId] = useState(araclar[0]?.id || 1);
  const [fPersonelId, setFPersonelId] = useState(personeller[0]?.id || 1);
  const [fAlinanLitre, setFAlinanLitre] = useState(45);
  const [fBirimFiyat, setFBirimFiyat] = useState(42.5);
  const [fIstasyonAdi, setFIstasyonAdi] = useState('Opet - Ankara');
  const [fKmSayaci, setFKmSayaci] = useState(55000);

  // 6. Maintenance form
  const [mAracId, setMAracId] = useState(araclar[0]?.id || 1);
  const [mBakimTuru, setMBakimTuru] = useState('Periyodik 15.000 KM Bakımı');
  const [mServisAdi, setMServisAdi] = useState('Yetkili Servis');
  const [mMaliyet, setMMaliyet] = useState(3500);
  const [mKmBilgisi, setMKmBilgisi] = useState(45000);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (activeTab === 'vehicle') {
        await onCreateVehicle({
          plaka: vPlaka.toUpperCase(),
          marka: vMarka,
          model: vModel,
          model_yili: Number(vModelYili),
          cihaz_imei: vCihazImei || '86420104' + Math.floor(1000000 + Math.random() * 9000000),
          guncel_km: 12000,
          yakit_seviyesi_yuzde: 85,
          arac_tipi_id: Number(vAracTipiId),
          arac_durumu_id: Number(vAracDurumuId),
          notes: vNotes,
          row_status: 1
        });
      } else if (activeTab === 'personnel') {
        await onCreatePersonnel({
          ad: pAd,
          soyad: pSoyad,
          tc_kimlik: pTcKimlik,
          telefon: pTelefon,
          email: pEmail,
          ehliyet_sinifi: pEhliyetSinifi,
          unvan_id: Number(pUnvanId),
          notes: pNotes,
          row_status: 1
        });
      } else if (activeTab === 'task') {
        await onCreateTask({
          gorev_kodu: tGorevKodu,
          baslik: tBaslik,
          aciklama: tAciklama,
          arac_id: Number(tAracId),
          sorumlu_personel_id: Number(tPersonelId),
          gorev_durumu_id: 1, // Planlandı
          planlanan_baslangic: new Date(tPlanlananBaslangic).toISOString(),
          planlanan_bitis: new Date(tPlanlananBitis).toISOString(),
          row_status: 1
        });
      } else if (activeTab === 'geofence') {
        let coords = JSON.parse(gCoordinatesJson);
        await onCreateGeofence({
          bolge_adi: gBolgeAdi,
          bolge_kodu: gBolgeKodu,
          bolge_tipi_id: Number(gBolgeTipiId),
          renk_kodu: gRenkKodu,
          max_hiz_limiti: Number(gMaxHizLimiti),
          aciklama: gAciklama,
          the_geom: {
            tip: 'POLYGON',
            coordinates: [coords]
          },
          row_status: 1
        });
      } else if (activeTab === 'fuel') {
        await onCreateFuelLog({
          arac_id: Number(fAracId),
          personel_id: Number(fPersonelId),
          yakit_tarihi: new Date().toISOString(),
          alinan_litre: Number(fAlinanLitre),
          birim_fiyat: Number(fBirimFiyat),
          toplam_tutar: Number((fAlinanLitre * fBirimFiyat).toFixed(2)),
          istasyon_adi: fIstasyonAdi,
          km_sayaci: Number(fKmSayaci),
          row_status: 1
        });
      } else if (activeTab === 'maintenance') {
        await onCreateMaintenance({
          arac_id: Number(mAracId),
          bakim_turu: mBakimTuru,
          servis_adi: mServisAdi,
          bakim_tarihi: new Date().toISOString(),
          maliyet: Number(mMaliyet),
          km_bilgisi: Number(mKmBilgisi),
          row_status: 1
        });
      }
      onClose();
    } catch (err) {
      console.error(err);
      alert('Kayıt oluşturulurken hata oluştu. Lütfen form alanlarını kontrol edin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#11141B] border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0A0C10]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              +
            </div>
            <div>
              <h2 className="font-bold text-white text-base">Sisteme Yeni Kayıt Ekle</h2>
              <p className="text-xs text-slate-400 font-mono">PostGIS SRID:5257 Uyumlu Veritabanı Formu</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-[#0A0C10] px-6 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('vehicle')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'vehicle'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Truck className="w-4 h-4" /> Araç Ekle
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('personnel')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'personnel'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" /> Personel Ekle
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('task')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'task'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" /> Görev & Rota
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('geofence')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'geofence'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" /> Geofence Poligonu
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('fuel')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'fuel'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Fuel className="w-4 h-4" /> Yakıt İkmal
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('maintenance')}
            className={`flex items-center gap-1.5 py-3 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'maintenance'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wrench className="w-4 h-4" /> Servis & Bakım
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {/* VEHICLE FORM */}
          {activeTab === 'vehicle' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Plaka (Örn: 06 TR 889)</label>
                  <input
                    type="text"
                    required
                    placeholder="06 XYZ 999"
                    value={vPlaka}
                    onChange={(e) => setVPlaka(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 uppercase font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Marka</label>
                  <input
                    type="text"
                    required
                    placeholder="Ford / Mercedes / Toyota"
                    value={vMarka}
                    onChange={(e) => setVMarka(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Model</label>
                  <input
                    type="text"
                    required
                    placeholder="Transit / Sprinter / Hilux"
                    value={vModel}
                    onChange={(e) => setVModel(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Model Yılı</label>
                  <input
                    type="number"
                    value={vModelYili}
                    onChange={(e) => setVModelYili(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Araç Tipi</label>
                  <select
                    value={vAracTipiId}
                    onChange={(e) => setVAracTipiId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {aracTipleri.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Araç Durumu</label>
                  <select
                    value={vAracDurumuId}
                    onChange={(e) => setVAracDurumuId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {aracDurumlari.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Notlar</label>
                <textarea
                  rows={2}
                  value={vNotes}
                  onChange={(e) => setVNotes(e.target.value)}
                  placeholder="Ek filo veya donanım bilgisi..."
                  className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* PERSONNEL FORM */}
          {activeTab === 'personnel' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Ad</label>
                  <input
                    type="text"
                    required
                    placeholder="Ahmet"
                    value={pAd}
                    onChange={(e) => setPAd(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Soyad</label>
                  <input
                    type="text"
                    required
                    placeholder="Yılmaz"
                    value={pSoyad}
                    onChange={(e) => setPSoyad(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">TC Kimlik No</label>
                  <input
                    type="text"
                    maxLength={11}
                    placeholder="12345678901"
                    value={pTcKimlik}
                    onChange={(e) => setPTcKimlik(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Telefon Numarası</label>
                  <input
                    type="tel"
                    required
                    placeholder="+90 5xx xxx xx xx"
                    value={pTelefon}
                    onChange={(e) => setPTelefon(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Ehliyet Sınıfı</label>
                  <select
                    value={pEhliyetSinifi}
                    onChange={(e) => setPEhliyetSinifi(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    <option value="B">B - Otomobil</option>
                    <option value="C">C - Kamyon</option>
                    <option value="CE">CE - Tır / Çekici</option>
                    <option value="D">D - Otobüs / Minibüs</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Unvan</label>
                  <select
                    value={pUnvanId}
                    onChange={(e) => setPUnvanId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {personelUnvanlari.map((u) => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TASK FORM */}
          {activeTab === 'task' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Görev Kodu</label>
                  <input
                    type="text"
                    value={tGorevKodu}
                    onChange={(e) => setTGorevKodu(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Görev Başlığı</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Kızılay Dağıtım Rotası"
                    value={tBaslik}
                    onChange={(e) => setTBaslik(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Atanan Araç</label>
                  <select
                    value={tAracId}
                    onChange={(e) => setTAracId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  >
                    {araclar.map((a) => (
                      <option key={a.id} value={a.id}>{a.plaka} - {a.marka} {a.model}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Sorumlu Personel</label>
                  <select
                    value={tPersonelId}
                    onChange={(e) => setTPersonelId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {personeller.map((p) => (
                      <option key={p.id} value={p.id}>{p.ad} {p.soyad} ({p.telefon})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Planlanan Başlangıç</label>
                  <input
                    type="datetime-local"
                    value={tPlanlananBaslangic}
                    onChange={(e) => setTPlanlananBaslangic(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Planlanan Bitiş</label>
                  <input
                    type="datetime-local"
                    value={tPlanlananBitis}
                    onChange={(e) => setTPlanlananBitis(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Görev Detayları / Açıklama</label>
                <textarea
                  rows={2}
                  value={tAciklama}
                  onChange={(e) => setTAciklama(e.target.value)}
                  placeholder="Teslimat noktaları, müşteri talimatları..."
                  className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* GEOFENCE POLYGON FORM */}
          {activeTab === 'geofence' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Bölge Adı</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Söğütözü Lojistik Sahası"
                    value={gBolgeAdi}
                    onChange={(e) => setGBolgeAdi(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Bölge Kodu</label>
                  <input
                    type="text"
                    value={gBolgeKodu}
                    onChange={(e) => setGBolgeKodu(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Bölge Tipi</label>
                  <select
                    value={gBolgeTipiId}
                    onChange={(e) => setGBolgeTipiId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {bolgeTipleri.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Maksimum Hız Limiti (km/s)</label>
                  <input
                    type="number"
                    value={gMaxHizLimiti}
                    onChange={(e) => setGMaxHizLimiti(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Harita Renk Kodu</label>
                  <input
                    type="color"
                    value={gRenkKodu}
                    onChange={(e) => setGRenkKodu(e.target.value)}
                    className="w-full h-10 bg-[#0A0C10] border border-slate-800 rounded-lg p-1 text-white cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">
                  PostGIS POLYGON Koordinatları ([[Boylam, Enlem], ...])
                </label>
                <textarea
                  rows={3}
                  value={gCoordinatesJson}
                  onChange={(e) => setGCoordinatesJson(e.target.value)}
                  className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-cyan-300 font-mono outline-none focus:border-blue-500"
                />
                <span className="text-[10px] text-slate-500 font-mono">
                  WGS84 EPSG:4326 koordinatları otomatik olarak SRID 5257 yerel projeksiyonuna dönüştürülür.
                </span>
              </div>
            </div>
          )}

          {/* FUEL LOG FORM */}
          {activeTab === 'fuel' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Araç</label>
                  <select
                    value={fAracId}
                    onChange={(e) => setFAracId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  >
                    {araclar.map((a) => (
                      <option key={a.id} value={a.id}>{a.plaka}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Personel</label>
                  <select
                    value={fPersonelId}
                    onChange={(e) => setFPersonelId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  >
                    {personeller.map((p) => (
                      <option key={p.id} value={p.id}>{p.ad} {p.soyad}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Alınan Litre</label>
                  <input
                    type="number"
                    step="0.1"
                    value={fAlinanLitre}
                    onChange={(e) => setFAlinanLitre(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Litre Fiyatı (₺)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={fBirimFiyat}
                    onChange={(e) => setFBirimFiyat(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">İstasyon Adı</label>
                  <input
                    type="text"
                    value={fIstasyonAdi}
                    onChange={(e) => setFIstasyonAdi(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">KM Sayacı</label>
                  <input
                    type="number"
                    value={fKmSayaci}
                    onChange={(e) => setFKmSayaci(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* MAINTENANCE FORM */}
          {activeTab === 'maintenance' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Araç</label>
                  <select
                    value={mAracId}
                    onChange={(e) => setMAracId(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  >
                    {araclar.map((a) => (
                      <option key={a.id} value={a.id}>{a.plaka}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Bakım Türü</label>
                  <input
                    type="text"
                    required
                    value={mBakimTuru}
                    onChange={(e) => setMBakimTuru(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Servis / Atölye</label>
                  <input
                    type="text"
                    required
                    value={mServisAdi}
                    onChange={(e) => setMServisAdi(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Maliyet Tutarı (₺)</label>
                  <input
                    type="number"
                    value={mMaliyet}
                    onChange={(e) => setMMaliyet(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Araç KM Bilgisi</label>
                  <input
                    type="number"
                    value={mKmBilgisi}
                    onChange={(e) => setMKmBilgisi(Number(e.target.value))}
                    className="w-full bg-[#0A0C10] border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#0A0C10] hover:bg-slate-800 text-slate-300 font-semibold border border-slate-800 transition-colors"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/30 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Kaydediliyor...' : 'Kaydet'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
