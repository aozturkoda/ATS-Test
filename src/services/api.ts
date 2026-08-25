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
  GorevNoktalari,
} from '../types';

// Storage Helper for persistence (Oda Platform askicbs_ standard)
const STORAGE_PREFIX = 'cografi_takip_askicbs_v2_';

function getStored<T>(key: string, defaultVal: T[]): T[] {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return defaultVal;
}

function saveStored<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

// ------------------------------------------------------------------------------
// Initial Data Seed matching Oda Platform askicbs_* SQL Schema
// ------------------------------------------------------------------------------

// 1. askicbs_arac_tipi
const initialAracTipleri: AracTipi[] = [
  { id: 1, name: 'Saha Kamyoneti', code: 'KAMYONET', rank: 1, icon: 'truck', notes: '4x4 Arazi Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Personel Servis Minibüsü', code: 'MINIBUS', rank: 2, icon: 'bus', notes: '16+1 Koltuklu Servis', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Hafif Ticari Araç', code: 'TICARI', rank: 3, icon: 'van', notes: 'Ekip ve Malzeme Taşıma', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Binek Hizmet Aracı', code: 'BINEK', rank: 4, icon: 'car', notes: 'Saha Denetim ve Yönetim', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 2. askicbs_arac_durumu
const initialAracDurumlari: AracDurumu[] = [
  { id: 1, name: 'Hareket Halinde', code: 'HAREKET', color: '#10B981', rank: 1, icon: 'navigation', notes: 'Araç seyir halinde', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Rölantide / Duraklamada', code: 'ROLANTI', color: '#F59E0B', rank: 2, icon: 'pause-circle', notes: 'Kontak açık duruyor', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Park Halinde', code: 'PARK', color: '#6B7280', rank: 3, icon: 'square', notes: 'Kontak kapalı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Bakımda', code: 'BAKIM', color: '#EF4444', rank: 4, icon: 'wrench', notes: 'Yetkili serviste', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 3. askicbs_personel_unvani
const initialPersonelUnvanlari: PersonelUnvani[] = [
  { id: 1, name: 'Kıdemli Saha Mühendisi', code: 'MUHENDIS', rank: 1, icon: 'award', notes: 'Saha operasyon yöneticisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Profesyonel Sürücü', code: 'SURUCU', rank: 2, icon: 'steering-wheel', notes: 'Ağır ve hafif taşıt sürücüsü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Saha Teknisyeni', code: 'TEKNISYEN', rank: 3, icon: 'tool', notes: 'Bakım onarım uzmanı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Lojistik Sorumlusu', code: 'LOJISTIK', rank: 4, icon: 'package', notes: 'Filo ve sevkiyat planlama', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 4. askicbs_gorev_durumu
const initialGorevDurumlari: GorevDurumu[] = [
  { id: 1, name: 'Planlandı', code: 'PLANLANDI', color: '#3B82F6', rank: 1, icon: 'clock', notes: 'Görev atanmayı bekliyor', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Devam Ediyor', code: 'DEVAM', color: '#10B981', rank: 2, icon: 'play', notes: 'Saha ekibi görev sahasında', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Tamamlandı', code: 'TAMAMLANDI', color: '#6366F1', rank: 3, icon: 'check-circle', notes: 'Görev hedeflerine ulaşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'İptal Edildi', code: 'IPTAL', color: '#EF4444', rank: 4, icon: 'x-circle', notes: 'Operasyonel sebeple iptal edildi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 5. askicbs_bolge_tipi
const initialBolgeTipleri: BolgeTipi[] = [
  { id: 1, name: 'Operasyon Sahası', code: 'OPERASYON', rank: 1, icon: 'map-pin', notes: 'Aktif çalışma alanı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Merkez Garaj / Kampüs', code: 'GARAJ', rank: 2, icon: 'home', notes: 'Araç park ve bakım sahası', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Yasaklı / Hız Sınırlı Alan', code: 'YASAKLI', rank: 3, icon: 'shield-alert', notes: 'İzin gerektiren özel güvenlik bölgesi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Müşteri Teslimat Noktası', code: 'TESLIMAT', rank: 4, icon: 'check-square', notes: 'Proje teslim sahası', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 6. askicbs_alarm_tipi
const initialAlarmTipleri: AlarmTipi[] = [
  { id: 1, name: 'Hız Sınırı Aşımı', code: 'HIZ_ASIMI', severity: 'HIGH', rank: 1, icon: 'gauge', notes: 'Belirlenen hız limiti aşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Bölge Dışı İhlali', code: 'BOLGE_IHLALI', severity: 'CRITICAL', rank: 2, icon: 'shield-x', notes: 'Tanımlı çalışma alanı dışına çıkıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Ani Fren ve İvmelenme', code: 'SERT_SURUS', severity: 'MEDIUM', rank: 3, icon: 'alert-triangle', notes: 'Agresif sürüş algılandı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Uzun Süreli Rölanti', code: 'UZUN_ROLANTI', severity: 'LOW', rank: 4, icon: 'coffee', notes: 'Yakıt tasarruf limitleri aşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 7. askicbs_personeller
const initialPersoneller: Personeller[] = [
  { id: 1, name: 'Ahmet Yılmaz', ad: 'Ahmet', soyad: 'Yılmaz', tc_kimlik: '10293847561', telefon: '+90 532 111 2233', email: 'ahmet.yilmaz@sirket.com', ehliyet_sinifi: 'E', unvan_id: 2, docs: 'DOC-PER-001', gis_feature_entity: 'personnel_profile', gis_feature_id: 101, datevalue: '2026-08-24T07:30:00Z', notes: 'SRC Belgeli Usta Şoför', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Mehmet Kaya', ad: 'Mehmet', soyad: 'Kaya', tc_kimlik: '29384756102', telefon: '+90 533 222 3344', email: 'mehmet.kaya@sirket.com', ehliyet_sinifi: 'B', unvan_id: 1, docs: 'DOC-PER-002', gis_feature_entity: 'personnel_profile', gis_feature_id: 102, datevalue: '2026-08-24T08:15:00Z', notes: 'Elektrik-Elektronik Saha Mühendisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Canan Demir', ad: 'Canan', soyad: 'Demir', tc_kimlik: '38475610293', telefon: '+90 535 333 4455', email: 'canan.demir@sirket.com', ehliyet_sinifi: 'B', unvan_id: 3, docs: 'DOC-PER-003', gis_feature_entity: 'personnel_profile', gis_feature_id: 103, datevalue: '2026-08-24T08:00:00Z', notes: 'Şebeke & Altyapı Teknisyeni', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Emre Şahin', ad: 'Emre', soyad: 'Şahin', tc_kimlik: '47561029384', telefon: '+90 536 444 5566', email: 'emre.sahin@sirket.com', ehliyet_sinifi: 'D', unvan_id: 2, docs: 'DOC-PER-004', gis_feature_entity: 'personnel_profile', gis_feature_id: 104, datevalue: '2026-08-24T06:45:00Z', notes: 'Servis ve Personel Taşıma Şoförü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 5, name: 'Zeynep Öztürk', ad: 'Zeynep', soyad: 'Öztürk', tc_kimlik: '56102938475', telefon: '+90 537 555 6677', email: 'zeynep.ozturk@sirket.com', ehliyet_sinifi: 'B', unvan_id: 4, docs: 'DOC-PER-005', gis_feature_entity: 'personnel_profile', gis_feature_id: 105, datevalue: '2026-08-24T09:00:00Z', notes: 'Saha Lojistik ve Koordinatörü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 8. askicbs_araclar
const initialAraclar: Araclar[] = [
  { id: 1, name: '06 TR 101 - Ford Ranger', plaka: '06 TR 101', marka: 'Ford', model: 'Ranger 4x4', model_yili: 2023, cihaz_imei: '863920194820192', guncel_km: 45200, yakit_seviyesi_yuzde: 78, arac_tipi_id: 1, arac_durumu_id: 1, docs: 'DOC-ARC-101', gis_feature_entity: 'vehicle_asset', gis_feature_id: 201, datevalue: '2026-08-24T07:30:00Z', notes: 'Saha Denetim Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: '06 TK 202 - Mercedes Sprinter', plaka: '06 TK 202', marka: 'Mercedes-Benz', model: 'Sprinter', model_yili: 2022, cihaz_imei: '863920194820193', guncel_km: 89400, yakit_seviyesi_yuzde: 62, arac_tipi_id: 2, arac_durumu_id: 1, docs: 'DOC-ARC-202', gis_feature_entity: 'vehicle_asset', gis_feature_id: 202, datevalue: '2026-08-24T06:45:00Z', notes: 'Kuzey Hat Servis Minibüsü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: '06 AR 303 - VW Caddy', plaka: '06 AR 303', marka: 'Volkswagen', model: 'Caddy Maxi', model_yili: 2024, cihaz_imei: '863920194820194', guncel_km: 18500, yakit_seviyesi_yuzde: 91, arac_tipi_id: 3, arac_durumu_id: 2, docs: 'DOC-ARC-303', gis_feature_entity: 'vehicle_asset', gis_feature_id: 203, datevalue: '2026-08-24T08:00:00Z', notes: 'Arıza Müdahale & Malzeme Ekibi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: '06 FL 404 - Toyota Hilux', plaka: '06 FL 404', marka: 'Toyota', model: 'Hilux Adventure', model_yili: 2023, cihaz_imei: '863920194820195', guncel_km: 38900, yakit_seviyesi_yuzde: 45, arac_tipi_id: 1, arac_durumu_id: 3, docs: 'DOC-ARC-404', gis_feature_entity: 'vehicle_asset', gis_feature_id: 204, datevalue: '2026-08-24T09:30:00Z', notes: 'Şantiye Ağır Saha Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 5, name: '06 PL 505 - Renault Megane', plaka: '06 PL 505', marka: 'Renault', model: 'Megane Sedan', model_yili: 2023, cihaz_imei: '863920194820196', guncel_km: 52100, yakit_seviyesi_yuzde: 83, arac_tipi_id: 4, arac_durumu_id: 1, docs: 'DOC-ARC-505', gis_feature_entity: 'vehicle_asset', gis_feature_id: 205, datevalue: '2026-08-24T08:15:00Z', notes: 'Proje Koordinatör Hizmet Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 9. askicbs_surucu_arac_eslesme
const initialSurucuAracEslesme: SurucuAracEslesme[] = [
  { id: 1, name: 'Ahmet Yılmaz -> 06 TR 101', personel_id: 1, arac_id: 1, baslangic_zamani: '2026-08-24T07:30:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-01', gis_feature_entity: 'driver_assignment', gis_feature_id: 301, datevalue: '2026-08-24T07:30:00Z', notes: 'Sabah saha devriyesi için zimmetlendi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Emre Şahin -> 06 TK 202', personel_id: 4, arac_id: 2, baslangic_zamani: '2026-08-24T06:45:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-02', gis_feature_entity: 'driver_assignment', gis_feature_id: 302, datevalue: '2026-08-24T06:45:00Z', notes: 'Personel ring servisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Canan Demir -> 06 AR 303', personel_id: 3, arac_id: 3, baslangic_zamani: '2026-08-24T08:00:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-03', gis_feature_entity: 'driver_assignment', gis_feature_id: 303, datevalue: '2026-08-24T08:00:00Z', notes: 'Arıza onarım çağrısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Mehmet Kaya -> 06 PL 505', personel_id: 2, arac_id: 5, baslangic_zamani: '2026-08-24T08:15:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-04', gis_feature_entity: 'driver_assignment', gis_feature_id: 304, datevalue: '2026-08-24T08:15:00Z', notes: 'Şantiye denetim ve inceleme görevi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 10. askicbs_gorevler
const initialGorevler: Gorevler[] = [
  { id: 1, name: 'GRV-2026-081 - Kuzey Güzergahı', gorev_kodu: 'GRV-2026-081', baslik: 'Kuzey Güzergahı Saha Denetimi', aciklama: 'Çankaya - Eryaman aksında altyapı istasyon kontrolü', arac_id: 1, sorumlu_personel_id: 1, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T08:00:00Z', planlanan_bitis: '2026-08-24T16:00:00Z', gerceklesen_baslangic: '2026-08-24T08:10:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-081', gis_feature_entity: 'field_mission', gis_feature_id: 401, datevalue: '2026-08-24T08:00:00Z', notes: 'Yüksek öncelikli denetim', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'GRV-2026-082 - Merkez Ring', gorev_kodu: 'GRV-2026-082', baslik: 'Merkez Kampüs Personel Ringi', aciklama: 'Sabah ve akşam personel taşıma servisi', arac_id: 2, sorumlu_personel_id: 4, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T07:00:00Z', planlanan_bitis: '2026-08-24T18:30:00Z', gerceklesen_baslangic: '2026-08-24T07:00:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-082', gis_feature_entity: 'field_mission', gis_feature_id: 402, datevalue: '2026-08-24T07:00:00Z', notes: 'Günlük rutin servis', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'GRV-2026-083 - Trafo Bakım', gorev_kodu: 'GRV-2026-083', baslik: 'Batı Trafo İstasyonu Acil Bakım', aciklama: 'Arızalı pano değişimi ve jeneratör testi', arac_id: 3, sorumlu_personel_id: 3, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T09:30:00Z', planlanan_bitis: '2026-08-24T13:00:00Z', gerceklesen_baslangic: '2026-08-24T09:45:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-083', gis_feature_entity: 'field_mission', gis_feature_id: 403, datevalue: '2026-08-24T09:30:00Z', notes: 'Teknik arıza çağrısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'GRV-2026-084 - Depo Kontrol', gorev_kodu: 'GRV-2026-084', baslik: 'Gölbaşı Lojistik Depo Kontrolü', aciklama: 'Malzeme sevkiyat denetimi ve sayım', arac_id: 5, sorumlu_personel_id: 2, gorev_durumu_id: 1, planlanan_baslangic: '2026-08-24T14:00:00Z', planlanan_bitis: '2026-08-24T18:00:00Z', gerceklesen_baslangic: null, gerceklesen_bitis: null, docs: 'DOC-GRV-084', gis_feature_entity: 'field_mission', gis_feature_id: 404, datevalue: '2026-08-24T14:00:00Z', notes: 'Öğleden sonra planı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 11. askicbs_arac_bakimlari
const initialAracBakimlari: AracBakimlari[] = [
  { id: 1, name: 'Bakım 40K - 06 TR 101', arac_id: 1, bakim_turu: '40.000 KM Periyodik Bakım', servis_adi: 'Ford Yetkili Servis', bakim_tarihi: '2026-07-15T10:00:00Z', maliyet: 14500.0, km_bilgisi: 40150, docs: 'DOC-BKM-01', gis_feature_entity: 'maintenance_record', gis_feature_id: 501, datevalue: '2026-07-15T10:00:00Z', notes: 'Yağ ve filtre değişimi yapıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Fren Değişimi - 06 TK 202', arac_id: 2, bakim_turu: 'Fren Balata & Disk Değişimi', servis_adi: 'Mercedes Yetkili Servis', bakim_tarihi: '2026-06-20T14:30:00Z', maliyet: 22800.0, km_bilgisi: 85000, docs: 'DOC-BKM-02', gis_feature_entity: 'maintenance_record', gis_feature_id: 502, datevalue: '2026-06-20T14:30:00Z', notes: 'Tüm aks balataları yenilendi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Arazi Bakımı - 06 FL 404', arac_id: 4, bakim_turu: 'Ağır Arazi Bakım Paketi', servis_adi: 'Toyota Plaza Servis', bakim_tarihi: '2026-08-01T09:00:00Z', maliyet: 18900.0, km_bilgisi: 37000, docs: 'DOC-BKM-03', gis_feature_entity: 'maintenance_record', gis_feature_id: 503, datevalue: '2026-08-01T09:00:00Z', notes: 'Süspansiyon ve diferansiyel yağı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 12. askicbs_yakit_alimlar
const initialYakitAlimlar: YakitAlimlar[] = [
  { id: 1, name: 'Yakıt İkmal - 06 TR 101', arac_id: 1, personel_id: 1, yakit_tarihi: '2026-08-22T08:30:00Z', alinan_litre: 65.4, birim_fiyat: 44.5, toplam_tutar: 2910.3, istasyon_adi: 'Petrol Ofisi Söğütözü', km_sayaci: 44800, docs: 'DOC-YKT-01', gis_feature_entity: 'fuel_transaction', gis_feature_id: 601, datevalue: '2026-08-22T08:30:00Z', notes: 'Taşıt tanıma ile alındı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Yakıt İkmal - 06 TK 202', arac_id: 2, personel_id: 4, yakit_tarihi: '2026-08-23T17:15:00Z', alinan_litre: 78.0, birim_fiyat: 44.5, toplam_tutar: 3471.0, istasyon_adi: 'Shell Eskişehir Yolu', km_sayaci: 89100, docs: 'DOC-YKT-02', gis_feature_entity: 'fuel_transaction', gis_feature_id: 602, datevalue: '2026-08-23T17:15:00Z', notes: 'Depo tam dolduruldu', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Yakıt İkmal - 06 AR 303', arac_id: 3, personel_id: 3, yakit_tarihi: '2026-08-21T12:00:00Z', alinan_litre: 45.0, birim_fiyat: 44.5, toplam_tutar: 2002.5, istasyon_adi: 'Opet İncek Bulvarı', km_sayaci: 18200, docs: 'DOC-YKT-03', gis_feature_entity: 'fuel_transaction', gis_feature_id: 603, datevalue: '2026-08-21T12:00:00Z', notes: 'Rutin yakıt ikmali', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 13. askicbs_alarmlar
const initialAlarmlar: Alarmlar[] = [
  { id: 1, name: 'Hız İhlali - 06 TR 101', arac_id: 1, personel_id: 1, alarm_tipi_id: 1, alarm_zamani: '2026-08-24T09:12:00Z', hiz_kmh: 98, aciklama: 'Şehir içi hız limiti (80 km/h) aşıldı', okundu_mu: false, docs: 'DOC-ALM-01', gis_feature_entity: 'security_alert', gis_feature_id: 701, datevalue: '2026-08-24T09:12:00Z', notes: 'Eskişehir Yolu mevkiinde hız uyarısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Sert Fren - 06 AR 303', arac_id: 3, personel_id: 3, alarm_tipi_id: 3, alarm_zamani: '2026-08-24T09:45:00Z', hiz_kmh: 42, aciklama: 'Kavşakta ani fren yapıldı', okundu_mu: true, docs: 'DOC-ALM-02', gis_feature_entity: 'security_alert', gis_feature_id: 702, datevalue: '2026-08-24T09:45:00Z', notes: 'Trafik ışığında ani duruş', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Uzun Rölanti - 06 TK 202', arac_id: 2, personel_id: 4, alarm_tipi_id: 4, alarm_zamani: '2026-08-24T08:20:00Z', hiz_kmh: 0, aciklama: 'Duraklama noktasında 15 dk üzeri rölanti', okundu_mu: false, docs: 'DOC-ALM-03', gis_feature_entity: 'security_alert', gis_feature_id: 703, datevalue: '2026-08-24T08:20:00Z', notes: 'Yolcu bekleme alanında açık kontak', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 14. askicbs_arac_canli_konum
const initialAracCanliKonum: AracCanliKonum[] = [
  {
    id: 1,
    arac_id: 1,
    personel_id: 1,
    anlik_hiz: 64,
    yon_acisi: 45,
    kontak_acik_mi: true,
    konum_zamani: '2026-08-24T10:10:00Z',
    batarya_voltaj: 13.8,
    uydu_sayisi: 14,
    data_quality: 98,
    status_code: 'LIVE_TRACKING',
    docs: 'DOC-GPS-01',
    oda_angle: 45.0,
    oda_base_elevation: 892.4,
    node_type_code: 'VEHICLE_NODE',
    the_geom: { tip: 'POINT', coordinates: [32.8542, 39.9208] },
    notes: 'Kızılay Meydanı batı istikameti',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 2,
    arac_id: 2,
    personel_id: 4,
    anlik_hiz: 52,
    yon_acisi: 120,
    kontak_acik_mi: true,
    konum_zamani: '2026-08-24T10:10:05Z',
    batarya_voltaj: 13.6,
    uydu_sayisi: 12,
    data_quality: 95,
    status_code: 'LIVE_TRACKING',
    docs: 'DOC-GPS-02',
    oda_angle: 120.0,
    oda_base_elevation: 875.1,
    node_type_code: 'VEHICLE_NODE',
    the_geom: { tip: 'POINT', coordinates: [32.7845, 39.9056] },
    notes: 'Söğütözü - Çukurambar güzergahı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 3,
    arac_id: 3,
    personel_id: 3,
    anlik_hiz: 0,
    yon_acisi: 270,
    kontak_acik_mi: true,
    konum_zamani: '2026-08-24T10:09:50Z',
    batarya_voltaj: 12.6,
    uydu_sayisi: 11,
    data_quality: 99,
    status_code: 'IDLE_TRACKING',
    docs: 'DOC-GPS-03',
    oda_angle: 270.0,
    oda_base_elevation: 940.0,
    node_type_code: 'VEHICLE_NODE',
    the_geom: { tip: 'POINT', coordinates: [32.735, 39.871] },
    notes: 'Bilkent Teknokent park yeri',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 4,
    arac_id: 4,
    personel_id: null,
    anlik_hiz: 0,
    yon_acisi: 0,
    kontak_acik_mi: false,
    konum_zamani: '2026-08-24T09:30:00Z',
    batarya_voltaj: 12.4,
    uydu_sayisi: 9,
    data_quality: 90,
    status_code: 'PARKED_OFFLINE',
    docs: 'DOC-GPS-04',
    oda_angle: 0.0,
    oda_base_elevation: 860.2,
    node_type_code: 'VEHICLE_NODE',
    the_geom: { tip: 'POINT', coordinates: [32.825, 39.948] },
    notes: 'Merkez Şantiye Garajı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 5,
    arac_id: 5,
    personel_id: 2,
    anlik_hiz: 78,
    yon_acisi: 180,
    kontak_acik_mi: true,
    konum_zamani: '2026-08-24T10:10:12Z',
    batarya_voltaj: 14.1,
    uydu_sayisi: 16,
    data_quality: 100,
    status_code: 'LIVE_TRACKING',
    docs: 'DOC-GPS-05',
    oda_angle: 180.0,
    oda_base_elevation: 1020.5,
    node_type_code: 'VEHICLE_NODE',
    the_geom: { tip: 'POINT', coordinates: [32.833, 39.815] },
    notes: 'İncek Bulvarı güney yönü',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  }
];

// 15. askicbs_arac_konum_gecmisi
const initialAracKonumGecmisi: AracKonumGecmisi[] = [
  { id: 1, arac_id: 1, personel_id: 1, anlik_hiz: 45, yon_acisi: 40, kontak_acik_mi: true, kayit_zamani: '2026-08-24T09:55:00Z', data_quality: 98, status_code: 'LOG_POINT', docs: 'DOC-HIST-01', oda_angle: 40.0, oda_base_elevation: 885.0, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.83, 39.91] }, notes: 'Geçmiş nokta 1', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, arac_id: 1, personel_id: 1, anlik_hiz: 58, yon_acisi: 42, kontak_acik_mi: true, kayit_zamani: '2026-08-24T10:00:00Z', data_quality: 99, status_code: 'LOG_POINT', docs: 'DOC-HIST-02', oda_angle: 42.0, oda_base_elevation: 889.5, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.842, 39.915] }, notes: 'Geçmiş nokta 2', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, arac_id: 1, personel_id: 1, anlik_hiz: 64, yon_acisi: 45, kontak_acik_mi: true, kayit_zamani: '2026-08-24T10:10:00Z', data_quality: 100, status_code: 'LOG_POINT', docs: 'DOC-HIST-03', oda_angle: 45.0, oda_base_elevation: 892.4, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.8542, 39.9208] }, notes: 'Geçmiş nokta 3', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 16. askicbs_calisma_bolgeleri
const initialCalismaBolgeleri: CalismaBolgeleri[] = [
  {
    id: 1,
    bolge_adi: 'Merkez Operasyon Bölgesi',
    bolge_kodu: 'BLG-MRKZ',
    bolge_tipi_id: 1,
    renk_kodu: '#3B82F6',
    max_hiz_limiti: 70,
    aciklama: 'Çankaya - Kızılay ana çalışma alanı',
    data_quality: 100,
    status_code: 'ACTIVE_GEOFENCE',
    docs: 'DOC-GEO-01',
    area: 7850000.5,
    perimeter: 11200.0,
    oda_base_elevation: 890.0,
    the_geom: {
      tip: 'POLYGON',
      coordinates: [
        [
          [32.84, 39.91],
          [32.87, 39.91],
          [32.87, 39.935],
          [32.84, 39.935],
          [32.84, 39.91]
        ]
      ]
    },
    notes: 'Ana operasyon poligonu',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 2,
    bolge_adi: 'Batı Şantiye Sahası',
    bolge_kodu: 'BLG-BATI',
    bolge_tipi_id: 1,
    renk_kodu: '#10B981',
    max_hiz_limiti: 50,
    aciklama: 'Eskişehir Yolu - Bilkent çalışma sahası',
    data_quality: 100,
    status_code: 'ACTIVE_GEOFENCE',
    docs: 'DOC-GEO-02',
    area: 12400000.0,
    perimeter: 14600.0,
    oda_base_elevation: 930.0,
    the_geom: {
      tip: 'POLYGON',
      coordinates: [
        [
          [32.72, 39.86],
          [32.76, 39.86],
          [32.76, 39.89],
          [32.72, 39.89],
          [32.72, 39.86]
        ]
      ]
    },
    notes: 'Şantiye ve depo alanı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 3,
    bolge_adi: 'Merkez Garaj Güvenlik Alanı',
    bolge_kodu: 'BLG-GRJ',
    bolge_tipi_id: 2,
    renk_kodu: '#F59E0B',
    max_hiz_limiti: 30,
    aciklama: 'Araç park ve lojistik merkez alanı',
    data_quality: 100,
    status_code: 'ACTIVE_GEOFENCE',
    docs: 'DOC-GEO-03',
    area: 3150000.0,
    perimeter: 7800.0,
    oda_base_elevation: 865.0,
    the_geom: {
      tip: 'POLYGON',
      coordinates: [
        [
          [32.815, 39.94],
          [32.835, 39.94],
          [32.835, 39.955],
          [32.815, 39.955],
          [32.815, 39.94]
        ]
      ]
    },
    notes: 'Maksimum 30 kmh hız sınırı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  }
];

// 17. askicbs_rota_gecmisi
const initialRotaGecmisi: RotaGecmisi[] = [
  {
    id: 1,
    arac_id: 1,
    gorev_id: 1,
    toplam_mesafe_km: 14.8,
    ortalama_hiz_kmh: 52,
    baslangic_zamani: '2026-08-24T08:30:00Z',
    bitis_zamani: '2026-08-24T09:15:00Z',
    data_quality: 99,
    status_code: 'RECORDED_ROUTE',
    docs: 'DOC-ROTA-01',
    length: 14820.0,
    slope: 2.4,
    oda_from_elevation: 875.0,
    oda_to_elevation: 892.4,
    the_geom: {
      tip: 'LINESTRING',
      coordinates: [
        [32.81, 39.9],
        [32.825, 39.908],
        [32.842, 39.915],
        [32.8542, 39.9208]
      ]
    },
    notes: 'Sabah denetim rota izi',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 2,
    arac_id: 2,
    gorev_id: 2,
    toplam_mesafe_km: 22.4,
    ortalama_hiz_kmh: 46,
    baslangic_zamani: '2026-08-24T07:15:00Z',
    bitis_zamani: '2026-08-24T08:05:00Z',
    data_quality: 98,
    status_code: 'RECORDED_ROUTE',
    docs: 'DOC-ROTA-02',
    length: 22450.0,
    slope: 1.8,
    oda_from_elevation: 910.0,
    oda_to_elevation: 875.1,
    the_geom: {
      tip: 'LINESTRING',
      coordinates: [
        [32.74, 39.88],
        [32.76, 39.895],
        [32.7845, 39.9056]
      ]
    },
    notes: 'Servis ring güzergahı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  }
];

// 18. askicbs_gorev_noktalari
const initialGorevNoktalari: GorevNoktalari[] = [
  {
    id: 1,
    gorev_id: 1,
    sira_no: 1,
    nokta_adi: 'Çankaya Altyapı İstasyonu',
    varis_zamani: '2026-08-24T08:45:00Z',
    ayrilis_zamani: '2026-08-24T09:10:00Z',
    ziyaret_edildi_mi: true,
    data_quality: 100,
    status_code: 'COMPLETED',
    docs: 'DOC-WP-01',
    oda_angle: 0.0,
    oda_base_elevation: 889.5,
    node_type_code: 'WAYPOINT',
    the_geom: { tip: 'POINT', coordinates: [32.842, 39.915] },
    notes: '1. Kontrol noktası tamamlandı',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 2,
    gorev_id: 1,
    sira_no: 2,
    nokta_adi: 'Kızılay Bölge Dağıtım Panosu',
    varis_zamani: null,
    ayrilis_zamani: null,
    ziyaret_edildi_mi: false,
    data_quality: 100,
    status_code: 'PENDING',
    docs: 'DOC-WP-02',
    oda_angle: 0.0,
    oda_base_elevation: 892.4,
    node_type_code: 'WAYPOINT',
    the_geom: { tip: 'POINT', coordinates: [32.8542, 39.9208] },
    notes: '2. Kontrol noktası hedefi',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  },
  {
    id: 3,
    gorev_id: 3,
    sira_no: 1,
    nokta_adi: 'Bilkent Batı Trafo Sahası',
    varis_zamani: '2026-08-24T10:05:00Z',
    ayrilis_zamani: null,
    ziyaret_edildi_mi: true,
    data_quality: 100,
    status_code: 'IN_PROGRESS',
    docs: 'DOC-WP-03',
    oda_angle: 0.0,
    oda_base_elevation: 940.0,
    node_type_code: 'WAYPOINT',
    the_geom: { tip: 'POINT', coordinates: [32.735, 39.871] },
    notes: 'Arıza müdahalesi devam ediyor',
    row_status: 1,
    create_uid: 1,
    create_date: '2026-08-24T03:00:00Z',
    write_uid: 1,
    write_date: '2026-08-24T03:00:00Z'
  }
];

// Helper to simulate asynchronous backend call delay
const simulateDelay = async <T>(data: T): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, 30));
  return data;
};

// ------------------------------------------------------------------------------
// CRUD Methods for all 18 Oda Tables (askicbs_*)
// ------------------------------------------------------------------------------

// 1. askicbs_arac_tipi
export async function getAracTipleri(): Promise<AracTipi[]> {
  const items = getStored<AracTipi>('askicbs_arac_tipi', initialAracTipleri);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAracTipi = getAracTipleri;

export async function getAracTipiById(id: number): Promise<AracTipi | null> {
  const items = await getAracTipleri();
  return items.find((i) => i.id === id) || null;
}

export async function createAracTipi(data: Omit<AracTipi, 'id'>): Promise<AracTipi> {
  const items = getStored<AracTipi>('askicbs_arac_tipi', initialAracTipleri);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AracTipi = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_arac_tipi', items);
  return simulateDelay(newItem);
}

export async function updateAracTipi(id: number, data: Partial<AracTipi>): Promise<AracTipi> {
  const items = getStored<AracTipi>('askicbs_arac_tipi', initialAracTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_arac_tipi', items);
  return simulateDelay(items[index]);
}

export async function deleteAracTipi(id: number): Promise<boolean> {
  const items = getStored<AracTipi>('askicbs_arac_tipi', initialAracTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_arac_tipi', items);
  return simulateDelay(true);
}

// 2. askicbs_arac_durumu
export async function getAracDurumlari(): Promise<AracDurumu[]> {
  const items = getStored<AracDurumu>('askicbs_arac_durumu', initialAracDurumlari);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAracDurumu = getAracDurumlari;

export async function getAracDurumuById(id: number): Promise<AracDurumu | null> {
  const items = await getAracDurumlari();
  return items.find((i) => i.id === id) || null;
}

export async function createAracDurumu(data: Omit<AracDurumu, 'id'>): Promise<AracDurumu> {
  const items = getStored<AracDurumu>('askicbs_arac_durumu', initialAracDurumlari);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AracDurumu = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_arac_durumu', items);
  return simulateDelay(newItem);
}

export async function updateAracDurumu(id: number, data: Partial<AracDurumu>): Promise<AracDurumu> {
  const items = getStored<AracDurumu>('askicbs_arac_durumu', initialAracDurumlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_arac_durumu', items);
  return simulateDelay(items[index]);
}

export async function deleteAracDurumu(id: number): Promise<boolean> {
  const items = getStored<AracDurumu>('askicbs_arac_durumu', initialAracDurumlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_arac_durumu', items);
  return simulateDelay(true);
}

// 3. askicbs_personel_unvani
export async function getPersonelUnvanlari(): Promise<PersonelUnvani[]> {
  const items = getStored<PersonelUnvani>('askicbs_personel_unvani', initialPersonelUnvanlari);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsPersonelUnvani = getPersonelUnvanlari;

export async function getPersonelUnvaniById(id: number): Promise<PersonelUnvani | null> {
  const items = await getPersonelUnvanlari();
  return items.find((i) => i.id === id) || null;
}

export async function createPersonelUnvani(data: Omit<PersonelUnvani, 'id'>): Promise<PersonelUnvani> {
  const items = getStored<PersonelUnvani>('askicbs_personel_unvani', initialPersonelUnvanlari);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: PersonelUnvani = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_personel_unvani', items);
  return simulateDelay(newItem);
}

export async function updatePersonelUnvani(id: number, data: Partial<PersonelUnvani>): Promise<PersonelUnvani> {
  const items = getStored<PersonelUnvani>('askicbs_personel_unvani', initialPersonelUnvanlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_personel_unvani', items);
  return simulateDelay(items[index]);
}

export async function deletePersonelUnvani(id: number): Promise<boolean> {
  const items = getStored<PersonelUnvani>('askicbs_personel_unvani', initialPersonelUnvanlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_personel_unvani', items);
  return simulateDelay(true);
}

// 4. askicbs_gorev_durumu
export async function getGorevDurumlari(): Promise<GorevDurumu[]> {
  const items = getStored<GorevDurumu>('askicbs_gorev_durumu', initialGorevDurumlari);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsGorevDurumu = getGorevDurumlari;

export async function getGorevDurumuById(id: number): Promise<GorevDurumu | null> {
  const items = await getGorevDurumlari();
  return items.find((i) => i.id === id) || null;
}

export async function createGorevDurumu(data: Omit<GorevDurumu, 'id'>): Promise<GorevDurumu> {
  const items = getStored<GorevDurumu>('askicbs_gorev_durumu', initialGorevDurumlari);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: GorevDurumu = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_gorev_durumu', items);
  return simulateDelay(newItem);
}

export async function updateGorevDurumu(id: number, data: Partial<GorevDurumu>): Promise<GorevDurumu> {
  const items = getStored<GorevDurumu>('askicbs_gorev_durumu', initialGorevDurumlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_gorev_durumu', items);
  return simulateDelay(items[index]);
}

export async function deleteGorevDurumu(id: number): Promise<boolean> {
  const items = getStored<GorevDurumu>('askicbs_gorev_durumu', initialGorevDurumlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_gorev_durumu', items);
  return simulateDelay(true);
}

// 5. askicbs_bolge_tipi
export async function getBolgeTipleri(): Promise<BolgeTipi[]> {
  const items = getStored<BolgeTipi>('askicbs_bolge_tipi', initialBolgeTipleri);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsBolgeTipi = getBolgeTipleri;

export async function getBolgeTipiById(id: number): Promise<BolgeTipi | null> {
  const items = await getBolgeTipleri();
  return items.find((i) => i.id === id) || null;
}

export async function createBolgeTipi(data: Omit<BolgeTipi, 'id'>): Promise<BolgeTipi> {
  const items = getStored<BolgeTipi>('askicbs_bolge_tipi', initialBolgeTipleri);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: BolgeTipi = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_bolge_tipi', items);
  return simulateDelay(newItem);
}

export async function updateBolgeTipi(id: number, data: Partial<BolgeTipi>): Promise<BolgeTipi> {
  const items = getStored<BolgeTipi>('askicbs_bolge_tipi', initialBolgeTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_bolge_tipi', items);
  return simulateDelay(items[index]);
}

export async function deleteBolgeTipi(id: number): Promise<boolean> {
  const items = getStored<BolgeTipi>('askicbs_bolge_tipi', initialBolgeTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_bolge_tipi', items);
  return simulateDelay(true);
}

// 6. askicbs_alarm_tipi
export async function getAlarmTipleri(): Promise<AlarmTipi[]> {
  const items = getStored<AlarmTipi>('askicbs_alarm_tipi', initialAlarmTipleri);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAlarmTipi = getAlarmTipleri;

export async function getAlarmTipiById(id: number): Promise<AlarmTipi | null> {
  const items = await getAlarmTipleri();
  return items.find((i) => i.id === id) || null;
}

export async function createAlarmTipi(data: Omit<AlarmTipi, 'id'>): Promise<AlarmTipi> {
  const items = getStored<AlarmTipi>('askicbs_alarm_tipi', initialAlarmTipleri);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AlarmTipi = {
    ...data,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_alarm_tipi', items);
  return simulateDelay(newItem);
}

export async function updateAlarmTipi(id: number, data: Partial<AlarmTipi>): Promise<AlarmTipi> {
  const items = getStored<AlarmTipi>('askicbs_alarm_tipi', initialAlarmTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_alarm_tipi', items);
  return simulateDelay(items[index]);
}

export async function deleteAlarmTipi(id: number): Promise<boolean> {
  const items = getStored<AlarmTipi>('askicbs_alarm_tipi', initialAlarmTipleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_alarm_tipi', items);
  return simulateDelay(true);
}

// 7. askicbs_personeller
export async function getPersoneller(): Promise<Personeller[]> {
  const items = getStored<Personeller>('askicbs_personeller', initialPersoneller);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsPersoneller = getPersoneller;

export async function getPersonelById(id: number): Promise<Personeller | null> {
  const items = await getPersoneller();
  return items.find((i) => i.id === id) || null;
}

export async function createPersonel(data: Omit<Personeller, 'id'>): Promise<Personeller> {
  const items = getStored<Personeller>('askicbs_personeller', initialPersoneller);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const fullName = data.name || `${data.ad} ${data.soyad}`.trim();
  const newItem: Personeller = {
    ...data,
    name: fullName,
    docs: data.docs || `DOC-PER-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'personnel_profile',
    gis_feature_id: data.gis_feature_id || 100 + nextId,
    datevalue: data.datevalue || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_personeller', items);
  return simulateDelay(newItem);
}

export async function updatePersonel(id: number, data: Partial<Personeller>): Promise<Personeller> {
  const items = getStored<Personeller>('askicbs_personeller', initialPersoneller);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_personeller', items);
  return simulateDelay(items[index]);
}

export async function deletePersonel(id: number): Promise<boolean> {
  const items = getStored<Personeller>('askicbs_personeller', initialPersoneller);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_personeller', items);
  return simulateDelay(true);
}

// 8. askicbs_araclar
export async function getAraclar(): Promise<Araclar[]> {
  const items = getStored<Araclar>('askicbs_araclar', initialAraclar);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAraclar = getAraclar;

export async function getAracById(id: number): Promise<Araclar | null> {
  const items = await getAraclar();
  return items.find((i) => i.id === id) || null;
}

export async function createArac(data: Omit<Araclar, 'id'>): Promise<Araclar> {
  const items = getStored<Araclar>('askicbs_araclar', initialAraclar);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const fullName = data.name || `${data.plaka} - ${data.marka} ${data.model}`.trim();
  const newItem: Araclar = {
    ...data,
    name: fullName,
    docs: data.docs || `DOC-ARC-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'vehicle_asset',
    gis_feature_id: data.gis_feature_id || 200 + nextId,
    datevalue: data.datevalue || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_araclar', items);
  return simulateDelay(newItem);
}

export async function updateArac(id: number, data: Partial<Araclar>): Promise<Araclar> {
  const items = getStored<Araclar>('askicbs_araclar', initialAraclar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_araclar', items);
  return simulateDelay(items[index]);
}

export async function deleteArac(id: number): Promise<boolean> {
  const items = getStored<Araclar>('askicbs_araclar', initialAraclar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_araclar', items);
  return simulateDelay(true);
}

// 9. askicbs_surucu_arac_eslesme
export async function getSurucuAracEslesmeleri(): Promise<SurucuAracEslesme[]> {
  const items = getStored<SurucuAracEslesme>('askicbs_surucu_arac_eslesme', initialSurucuAracEslesme);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsSurucuAracEslesme = getSurucuAracEslesmeleri;

export async function getSurucuAracEslesmeById(id: number): Promise<SurucuAracEslesme | null> {
  const items = await getSurucuAracEslesmeleri();
  return items.find((i) => i.id === id) || null;
}

export async function createSurucuAracEslesme(data: Omit<SurucuAracEslesme, 'id'>): Promise<SurucuAracEslesme> {
  const items = getStored<SurucuAracEslesme>('askicbs_surucu_arac_eslesme', initialSurucuAracEslesme);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: SurucuAracEslesme = {
    ...data,
    name: data.name || `Eşleşme #${nextId}`,
    docs: data.docs || `DOC-ESL-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'driver_assignment',
    gis_feature_id: data.gis_feature_id || 300 + nextId,
    datevalue: data.datevalue || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_surucu_arac_eslesme', items);
  return simulateDelay(newItem);
}

export async function updateSurucuAracEslesme(id: number, data: Partial<SurucuAracEslesme>): Promise<SurucuAracEslesme> {
  const items = getStored<SurucuAracEslesme>('askicbs_surucu_arac_eslesme', initialSurucuAracEslesme);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_surucu_arac_eslesme', items);
  return simulateDelay(items[index]);
}

export async function deleteSurucuAracEslesme(id: number): Promise<boolean> {
  const items = getStored<SurucuAracEslesme>('askicbs_surucu_arac_eslesme', initialSurucuAracEslesme);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_surucu_arac_eslesme', items);
  return simulateDelay(true);
}

// 10. askicbs_gorevler
export async function getGorevler(): Promise<Gorevler[]> {
  const items = getStored<Gorevler>('askicbs_gorevler', initialGorevler);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsGorevler = getGorevler;

export async function getGorevById(id: number): Promise<Gorevler | null> {
  const items = await getGorevler();
  return items.find((i) => i.id === id) || null;
}

export async function createGorev(data: Omit<Gorevler, 'id'>): Promise<Gorevler> {
  const items = getStored<Gorevler>('askicbs_gorevler', initialGorevler);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: Gorevler = {
    ...data,
    name: data.name || `${data.gorev_kodu} - ${data.baslik}`,
    docs: data.docs || `DOC-GRV-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'field_mission',
    gis_feature_id: data.gis_feature_id || 400 + nextId,
    datevalue: data.datevalue || data.planlanan_baslangic || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_gorevler', items);
  return simulateDelay(newItem);
}

export async function updateGorev(id: number, data: Partial<Gorevler>): Promise<Gorevler> {
  const items = getStored<Gorevler>('askicbs_gorevler', initialGorevler);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_gorevler', items);
  return simulateDelay(items[index]);
}

export async function deleteGorev(id: number): Promise<boolean> {
  const items = getStored<Gorevler>('askicbs_gorevler', initialGorevler);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_gorevler', items);
  return simulateDelay(true);
}

// 11. askicbs_arac_bakimlari
export async function getAracBakimlari(): Promise<AracBakimlari[]> {
  const items = getStored<AracBakimlari>('askicbs_arac_bakimlari', initialAracBakimlari);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAracBakimlari = getAracBakimlari;

export async function getAracBakimiById(id: number): Promise<AracBakimlari | null> {
  const items = await getAracBakimlari();
  return items.find((i) => i.id === id) || null;
}

export async function createAracBakimi(data: Omit<AracBakimlari, 'id'>): Promise<AracBakimlari> {
  const items = getStored<AracBakimlari>('askicbs_arac_bakimlari', initialAracBakimlari);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AracBakimlari = {
    ...data,
    name: data.name || `${data.bakim_turu} - ${data.servis_adi}`,
    docs: data.docs || `DOC-BKM-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'maintenance_record',
    gis_feature_id: data.gis_feature_id || 500 + nextId,
    datevalue: data.datevalue || data.bakim_tarihi || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_arac_bakimlari', items);
  return simulateDelay(newItem);
}

export async function updateAracBakimi(id: number, data: Partial<AracBakimlari>): Promise<AracBakimlari> {
  const items = getStored<AracBakimlari>('askicbs_arac_bakimlari', initialAracBakimlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_arac_bakimlari', items);
  return simulateDelay(items[index]);
}

export async function deleteAracBakimi(id: number): Promise<boolean> {
  const items = getStored<AracBakimlari>('askicbs_arac_bakimlari', initialAracBakimlari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_arac_bakimlari', items);
  return simulateDelay(true);
}

// 12. askicbs_yakit_alimlar
export async function getYakitAlimlar(): Promise<YakitAlimlar[]> {
  const items = getStored<YakitAlimlar>('askicbs_yakit_alimlar', initialYakitAlimlar);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsYakitAlimlar = getYakitAlimlar;

export async function getYakitAlimById(id: number): Promise<YakitAlimlar | null> {
  const items = await getYakitAlimlar();
  return items.find((i) => i.id === id) || null;
}

export async function createYakitAlim(data: Omit<YakitAlimlar, 'id'>): Promise<YakitAlimlar> {
  const items = getStored<YakitAlimlar>('askicbs_yakit_alimlar', initialYakitAlimlar);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: YakitAlimlar = {
    ...data,
    name: data.name || `Yakıt İkmal #${nextId} - ${data.istasyon_adi}`,
    docs: data.docs || `DOC-YKT-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'fuel_transaction',
    gis_feature_id: data.gis_feature_id || 600 + nextId,
    datevalue: data.datevalue || data.yakit_tarihi || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_yakit_alimlar', items);
  return simulateDelay(newItem);
}

export async function updateYakitAlim(id: number, data: Partial<YakitAlimlar>): Promise<YakitAlimlar> {
  const items = getStored<YakitAlimlar>('askicbs_yakit_alimlar', initialYakitAlimlar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_yakit_alimlar', items);
  return simulateDelay(items[index]);
}

export async function deleteYakitAlim(id: number): Promise<boolean> {
  const items = getStored<YakitAlimlar>('askicbs_yakit_alimlar', initialYakitAlimlar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_yakit_alimlar', items);
  return simulateDelay(true);
}

// 13. askicbs_alarmlar
export async function getAlarmlar(): Promise<Alarmlar[]> {
  const items = getStored<Alarmlar>('askicbs_alarmlar', initialAlarmlar);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAlarmlar = getAlarmlar;

export async function getAlarmById(id: number): Promise<Alarmlar | null> {
  const items = await getAlarmlar();
  return items.find((i) => i.id === id) || null;
}

export async function createAlarm(data: Omit<Alarmlar, 'id'>): Promise<Alarmlar> {
  const items = getStored<Alarmlar>('askicbs_alarmlar', initialAlarmlar);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: Alarmlar = {
    ...data,
    name: data.name || `Alarm #${nextId} - ${data.aciklama.slice(0, 25)}`,
    docs: data.docs || `DOC-ALM-00${nextId}`,
    gis_feature_entity: data.gis_feature_entity || 'security_alert',
    gis_feature_id: data.gis_feature_id || 700 + nextId,
    datevalue: data.datevalue || data.alarm_zamani || new Date().toISOString(),
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.unshift(newItem);
  saveStored('askicbs_alarmlar', items);
  return simulateDelay(newItem);
}

export async function updateAlarm(id: number, data: Partial<Alarmlar>): Promise<Alarmlar> {
  const items = getStored<Alarmlar>('askicbs_alarmlar', initialAlarmlar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_alarmlar', items);
  return simulateDelay(items[index]);
}

export async function deleteAlarm(id: number): Promise<boolean> {
  const items = getStored<Alarmlar>('askicbs_alarmlar', initialAlarmlar);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_alarmlar', items);
  return simulateDelay(true);
}

// 14. askicbs_arac_canli_konum
export async function getAracCanliKonumlari(): Promise<AracCanliKonum[]> {
  const items = getStored<AracCanliKonum>('askicbs_arac_canli_konum', initialAracCanliKonum);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAracCanliKonum = getAracCanliKonumlari;

export async function getAracCanliKonumById(id: number): Promise<AracCanliKonum | null> {
  const items = await getAracCanliKonumlari();
  return items.find((i) => i.id === id) || null;
}

export async function getAracCanliKonumByAracId(aracId: number): Promise<AracCanliKonum | null> {
  const items = await getAracCanliKonumlari();
  return items.find((i) => i.arac_id === aracId) || null;
}

export async function createAracCanliKonum(data: Omit<AracCanliKonum, 'id'>): Promise<AracCanliKonum> {
  const items = getStored<AracCanliKonum>('askicbs_arac_canli_konum', initialAracCanliKonum);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AracCanliKonum = {
    ...data,
    data_quality: data.data_quality ?? 100,
    status_code: data.status_code || 'LIVE_TRACKING',
    docs: data.docs || `DOC-GPS-00${nextId}`,
    oda_angle: data.oda_angle ?? data.yon_acisi,
    oda_base_elevation: data.oda_base_elevation ?? 890.0,
    node_type_code: data.node_type_code || 'VEHICLE_NODE',
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_arac_canli_konum', items);
  return simulateDelay(newItem);
}

export async function updateAracCanliKonum(id: number, data: Partial<AracCanliKonum>): Promise<AracCanliKonum> {
  const items = getStored<AracCanliKonum>('askicbs_arac_canli_konum', initialAracCanliKonum);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_arac_canli_konum', items);
  return simulateDelay(items[index]);
}

export async function deleteAracCanliKonum(id: number): Promise<boolean> {
  const items = getStored<AracCanliKonum>('askicbs_arac_canli_konum', initialAracCanliKonum);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_arac_canli_konum', items);
  return simulateDelay(true);
}

// 15. askicbs_arac_konum_gecmisi
export async function getAracKonumGecmisi(): Promise<AracKonumGecmisi[]> {
  const items = getStored<AracKonumGecmisi>('askicbs_arac_konum_gecmisi', initialAracKonumGecmisi);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsAracKonumGecmisi = getAracKonumGecmisi;

export async function getAracKonumGecmisiById(id: number): Promise<AracKonumGecmisi | null> {
  const items = await getAracKonumGecmisi();
  return items.find((i) => i.id === id) || null;
}

export async function getAracKonumGecmisiByAracId(aracId: number): Promise<AracKonumGecmisi[]> {
  const items = await getAracKonumGecmisi();
  return items.filter((i) => i.arac_id === aracId);
}

export async function createAracKonumGecmisi(data: Omit<AracKonumGecmisi, 'id'>): Promise<AracKonumGecmisi> {
  const items = getStored<AracKonumGecmisi>('askicbs_arac_konum_gecmisi', initialAracKonumGecmisi);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: AracKonumGecmisi = {
    ...data,
    data_quality: data.data_quality ?? 100,
    status_code: data.status_code || 'LOG_POINT',
    docs: data.docs || `DOC-HIST-00${nextId}`,
    oda_angle: data.oda_angle ?? data.yon_acisi,
    oda_base_elevation: data.oda_base_elevation ?? 890.0,
    node_type_code: data.node_type_code || 'TRAIL_NODE',
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_arac_konum_gecmisi', items);
  return simulateDelay(newItem);
}

export async function updateAracKonumGecmisi(id: number, data: Partial<AracKonumGecmisi>): Promise<AracKonumGecmisi> {
  const items = getStored<AracKonumGecmisi>('askicbs_arac_konum_gecmisi', initialAracKonumGecmisi);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_arac_konum_gecmisi', items);
  return simulateDelay(items[index]);
}

export async function deleteAracKonumGecmisi(id: number): Promise<boolean> {
  const items = getStored<AracKonumGecmisi>('askicbs_arac_konum_gecmisi', initialAracKonumGecmisi);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_arac_konum_gecmisi', items);
  return simulateDelay(true);
}

// 16. askicbs_calisma_bolgeleri
export async function getCalismaBolgeleri(): Promise<CalismaBolgeleri[]> {
  const items = getStored<CalismaBolgeleri>('askicbs_calisma_bolgeleri', initialCalismaBolgeleri);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsCalismaBolgeleri = getCalismaBolgeleri;

export async function getCalismaBolgesiById(id: number): Promise<CalismaBolgeleri | null> {
  const items = await getCalismaBolgeleri();
  return items.find((i) => i.id === id) || null;
}

export async function createCalismaBolgesi(data: Omit<CalismaBolgeleri, 'id'>): Promise<CalismaBolgeleri> {
  const items = getStored<CalismaBolgeleri>('askicbs_calisma_bolgeleri', initialCalismaBolgeleri);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: CalismaBolgeleri = {
    ...data,
    data_quality: data.data_quality ?? 100,
    status_code: data.status_code || 'ACTIVE_GEOFENCE',
    docs: data.docs || `DOC-GEO-00${nextId}`,
    area: data.area ?? 5000000.0,
    perimeter: data.perimeter ?? 9000.0,
    oda_base_elevation: data.oda_base_elevation ?? 900.0,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_calisma_bolgeleri', items);
  return simulateDelay(newItem);
}

export async function updateCalismaBolgesi(id: number, data: Partial<CalismaBolgeleri>): Promise<CalismaBolgeleri> {
  const items = getStored<CalismaBolgeleri>('askicbs_calisma_bolgeleri', initialCalismaBolgeleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_calisma_bolgeleri', items);
  return simulateDelay(items[index]);
}

export async function deleteCalismaBolgesi(id: number): Promise<boolean> {
  const items = getStored<CalismaBolgeleri>('askicbs_calisma_bolgeleri', initialCalismaBolgeleri);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_calisma_bolgeleri', items);
  return simulateDelay(true);
}

// 17. askicbs_rota_gecmisi
export async function getRotaGecmisi(): Promise<RotaGecmisi[]> {
  const items = getStored<RotaGecmisi>('askicbs_rota_gecmisi', initialRotaGecmisi);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsRotaGecmisi = getRotaGecmisi;

export async function getRotaGecmisiById(id: number): Promise<RotaGecmisi | null> {
  const items = await getRotaGecmisi();
  return items.find((i) => i.id === id) || null;
}

export async function getRotaGecmisiByAracId(aracId: number): Promise<RotaGecmisi[]> {
  const items = await getRotaGecmisi();
  return items.filter((i) => i.arac_id === aracId);
}

export async function createRotaGecmisi(data: Omit<RotaGecmisi, 'id'>): Promise<RotaGecmisi> {
  const items = getStored<RotaGecmisi>('askicbs_rota_gecmisi', initialRotaGecmisi);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: RotaGecmisi = {
    ...data,
    data_quality: data.data_quality ?? 100,
    status_code: data.status_code || 'RECORDED_ROUTE',
    docs: data.docs || `DOC-ROTA-00${nextId}`,
    length: data.length ?? (data.toplam_mesafe_km ? data.toplam_mesafe_km * 1000 : 10000),
    slope: data.slope ?? 1.5,
    oda_from_elevation: data.oda_from_elevation ?? 880.0,
    oda_to_elevation: data.oda_to_elevation ?? 900.0,
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_rota_gecmisi', items);
  return simulateDelay(newItem);
}

export async function updateRotaGecmisi(id: number, data: Partial<RotaGecmisi>): Promise<RotaGecmisi> {
  const items = getStored<RotaGecmisi>('askicbs_rota_gecmisi', initialRotaGecmisi);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_rota_gecmisi', items);
  return simulateDelay(items[index]);
}

export async function deleteRotaGecmisi(id: number): Promise<boolean> {
  const items = getStored<RotaGecmisi>('askicbs_rota_gecmisi', initialRotaGecmisi);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_rota_gecmisi', items);
  return simulateDelay(true);
}

// 18. askicbs_gorev_noktalari
export async function getGorevNoktalari(): Promise<GorevNoktalari[]> {
  const items = getStored<GorevNoktalari>('askicbs_gorev_noktalari', initialGorevNoktalari);
  return simulateDelay(items.filter((i) => i.row_status === 1));
}
export const getAskicbsGorevNoktalari = getGorevNoktalari;

export async function getGorevNoktasiById(id: number): Promise<GorevNoktalari | null> {
  const items = await getGorevNoktalari();
  return items.find((i) => i.id === id) || null;
}

export async function getGorevNoktalariByGorevId(gorevId: number): Promise<GorevNoktalari[]> {
  const items = await getGorevNoktalari();
  return items.filter((i) => i.gorev_id === gorevId).sort((a, b) => a.sira_no - b.sira_no);
}

export async function createGorevNoktasi(data: Omit<GorevNoktalari, 'id'>): Promise<GorevNoktalari> {
  const items = getStored<GorevNoktalari>('askicbs_gorev_noktalari', initialGorevNoktalari);
  const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem: GorevNoktalari = {
    ...data,
    data_quality: data.data_quality ?? 100,
    status_code: data.status_code || (data.ziyaret_edildi_mi ? 'COMPLETED' : 'PENDING'),
    docs: data.docs || `DOC-WP-00${nextId}`,
    oda_angle: data.oda_angle ?? 0,
    oda_base_elevation: data.oda_base_elevation ?? 890.0,
    node_type_code: data.node_type_code || 'WAYPOINT',
    id: nextId,
    row_status: 1,
    create_date: new Date().toISOString(),
    write_date: new Date().toISOString()
  };
  items.push(newItem);
  saveStored('askicbs_gorev_noktalari', items);
  return simulateDelay(newItem);
}

export async function updateGorevNoktasi(id: number, data: Partial<GorevNoktalari>): Promise<GorevNoktalari> {
  const items = getStored<GorevNoktalari>('askicbs_gorev_noktalari', initialGorevNoktalari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Kayıt bulunamadı');
  items[index] = { ...items[index], ...data, write_date: new Date().toISOString() };
  saveStored('askicbs_gorev_noktalari', items);
  return simulateDelay(items[index]);
}

export async function deleteGorevNoktasi(id: number): Promise<boolean> {
  const items = getStored<GorevNoktalari>('askicbs_gorev_noktalari', initialGorevNoktalari);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return false;
  items[index].row_status = 0;
  saveStored('askicbs_gorev_noktalari', items);
  return simulateDelay(true);
}

export const api = {
  // 1. askicbs_arac_tipi
  getAracTipleri,
  getAracTipiById,
  createAracTipi,
  updateAracTipi,
  deleteAracTipi,
  getAskicbsAracTipi,

  // 2. askicbs_arac_durumu
  getAracDurumlari,
  getAracDurumuById,
  createAracDurumu,
  updateAracDurumu,
  deleteAracDurumu,
  getAskicbsAracDurumu,

  // 3. askicbs_personel_unvani
  getPersonelUnvanlari,
  getPersonelUnvaniById,
  createPersonelUnvani,
  updatePersonelUnvani,
  deletePersonelUnvani,
  getAskicbsPersonelUnvani,

  // 4. askicbs_gorev_durumu
  getGorevDurumlari,
  getGorevDurumuById,
  createGorevDurumu,
  updateGorevDurumu,
  deleteGorevDurumu,
  getAskicbsGorevDurumu,

  // 5. askicbs_bolge_tipi
  getBolgeTipleri,
  getBolgeTipiById,
  createBolgeTipi,
  updateBolgeTipi,
  deleteBolgeTipi,
  getAskicbsBolgeTipi,

  // 6. askicbs_alarm_tipi
  getAlarmTipleri,
  getAlarmTipiById,
  createAlarmTipi,
  updateAlarmTipi,
  deleteAlarmTipi,
  getAskicbsAlarmTipi,

  // 7. askicbs_personeller
  getPersoneller,
  getPersonelById,
  createPersonel,
  updatePersonel,
  deletePersonel,
  getAskicbsPersoneller,

  // 8. askicbs_araclar
  getAraclar,
  getAracById,
  createArac,
  updateArac,
  deleteArac,
  getAskicbsAraclar,

  // 9. askicbs_surucu_arac_eslesme
  getSurucuAracEslesmeleri,
  getSurucuAracEslesmeById,
  createSurucuAracEslesme,
  updateSurucuAracEslesme,
  deleteSurucuAracEslesme,
  getAskicbsSurucuAracEslesme,

  // 10. askicbs_gorevler
  getGorevler,
  getGorevById,
  createGorev,
  updateGorev,
  deleteGorev,
  getAskicbsGorevler,

  // 11. askicbs_arac_bakimlari
  getAracBakimlari,
  getAracBakimiById,
  createAracBakimi,
  updateAracBakimi,
  deleteAracBakimi,
  getAskicbsAracBakimlari,

  // 12. askicbs_yakit_alimlar
  getYakitAlimlar,
  getYakitAlimById,
  createYakitAlim,
  updateYakitAlim,
  deleteYakitAlim,
  getAskicbsYakitAlimlar,

  // 13. askicbs_alarmlar
  getAlarmlar,
  getAlarmById,
  createAlarm,
  updateAlarm,
  deleteAlarm,
  getAskicbsAlarmlar,

  // 14. askicbs_arac_canli_konum
  getAracCanliKonumlari,
  getAracCanliKonumById,
  getAracCanliKonumByAracId,
  createAracCanliKonum,
  updateAracCanliKonum,
  deleteAracCanliKonum,
  getAskicbsAracCanliKonum,

  // 15. askicbs_arac_konum_gecmisi
  getAracKonumGecmisi,
  getAracKonumGecmisiById,
  getAracKonumGecmisiByAracId,
  createAracKonumGecmisi,
  updateAracKonumGecmisi,
  deleteAracKonumGecmisi,
  getAskicbsAracKonumGecmisi,

  // 16. askicbs_calisma_bolgeleri
  getCalismaBolgeleri,
  getCalismaBolgesiById,
  createCalismaBolgesi,
  updateCalismaBolgesi,
  deleteCalismaBolgesi,
  getAskicbsCalismaBolgeleri,

  // 17. askicbs_rota_gecmisi
  getRotaGecmisi,
  getRotaGecmisiById,
  getRotaGecmisiByAracId,
  createRotaGecmisi,
  updateRotaGecmisi,
  deleteRotaGecmisi,
  getAskicbsRotaGecmisi,

  // 18. askicbs_gorev_noktalari
  getGorevNoktalari,
  getGorevNoktasiById,
  getGorevNoktalariByGorevId,
  createGorevNoktasi,
  updateGorevNoktasi,
  deleteGorevNoktasi,
  getAskicbsGorevNoktalari
};

export default api;
