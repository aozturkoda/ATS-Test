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

// ------------------------------------------------------------------------------
// Initial Data Seed matching Oda Platform askicbs_* SQL Schema
// ------------------------------------------------------------------------------

// 1. askicbs_arac_tipi
export const initialAracTipleri: AracTipi[] = [
  { id: 1, name: 'Saha Kamyoneti', code: 'KAMYONET', rank: 1, icon: 'truck', notes: '4x4 Arazi Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Personel Servis Minibüsü', code: 'MINIBUS', rank: 2, icon: 'bus', notes: '16+1 Koltuklu Servis', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Hafif Ticari Araç', code: 'TICARI', rank: 3, icon: 'van', notes: 'Ekip ve Malzeme Taşıma', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Binek Hizmet Aracı', code: 'BINEK', rank: 4, icon: 'car', notes: 'Saha Denetim ve Yönetim', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 2. askicbs_arac_durumu
export const initialAracDurumlari: AracDurumu[] = [
  { id: 1, name: 'Hareket Halinde', code: 'HAREKET', color: '#10B981', rank: 1, icon: 'navigation', notes: 'Araç seyir halinde', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Rölantide / Duraklamada', code: 'ROLANTI', color: '#F59E0B', rank: 2, icon: 'pause-circle', notes: 'Kontak açık duruyor', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Park Halinde', code: 'PARK', color: '#6B7280', rank: 3, icon: 'square', notes: 'Kontak kapalı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Bakımda', code: 'BAKIM', color: '#EF4444', rank: 4, icon: 'wrench', notes: 'Yetkili serviste', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 3. askicbs_personel_unvani
export const initialPersonelUnvanlari: PersonelUnvani[] = [
  { id: 1, name: 'Kıdemli Saha Mühendisi', code: 'MUHENDIS', rank: 1, icon: 'award', notes: 'Saha operasyon yöneticisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Profesyonel Sürücü', code: 'SURUCU', rank: 2, icon: 'steering-wheel', notes: 'Ağır ve hafif taşıt sürücüsü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Saha Teknisyeni', code: 'TEKNISYEN', rank: 3, icon: 'tool', notes: 'Bakım onarım uzmanı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Lojistik Sorumlusu', code: 'LOJISTIK', rank: 4, icon: 'package', notes: 'Filo ve sevkiyat planlama', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 4. askicbs_gorev_durumu
export const initialGorevDurumlari: GorevDurumu[] = [
  { id: 1, name: 'Planlandı', code: 'PLANLANDI', color: '#3B82F6', rank: 1, icon: 'clock', notes: 'Görev atanmayı bekliyor', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Devam Ediyor', code: 'DEVAM', color: '#10B981', rank: 2, icon: 'play', notes: 'Saha ekibi görev sahasında', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Tamamlandı', code: 'TAMAMLANDI', color: '#6366F1', rank: 3, icon: 'check-circle', notes: 'Görev hedeflerine ulaşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'İptal Edildi', code: 'IPTAL', color: '#EF4444', rank: 4, icon: 'x-circle', notes: 'Operasyonel sebeple iptal edildi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 5. askicbs_bolge_tipi
export const initialBolgeTipleri: BolgeTipi[] = [
  { id: 1, name: 'Operasyon Sahası', code: 'OPERASYON', rank: 1, icon: 'map-pin', notes: 'Aktif çalışma alanı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Merkez Garaj / Kampüs', code: 'GARAJ', rank: 2, icon: 'home', notes: 'Araç park ve bakım sahası', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Yasaklı / Hız Sınırlı Alan', code: 'YASAKLI', rank: 3, icon: 'shield-alert', notes: 'İzin gerektiren özel güvenlik bölgesi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Müşteri Teslimat Noktası', code: 'TESLIMAT', rank: 4, icon: 'check-square', notes: 'Proje teslim sahası', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 6. askicbs_alarm_tipi
export const initialAlarmTipleri: AlarmTipi[] = [
  { id: 1, name: 'Hız Sınırı Aşımı', code: 'HIZ_ASIMI', severity: 'HIGH', rank: 1, icon: 'gauge', notes: 'Belirlenen hız limiti aşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Bölge Dışı İhlali', code: 'BOLGE_IHLALI', severity: 'CRITICAL', rank: 2, icon: 'shield-x', notes: 'Tanımlı çalışma alanı dışına çıkıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Ani Fren ve İvmelenme', code: 'SERT_SURUS', severity: 'MEDIUM', rank: 3, icon: 'alert-triangle', notes: 'Agresif sürüş algılandı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Uzun Süreli Rölanti', code: 'UZUN_ROLANTI', severity: 'LOW', rank: 4, icon: 'coffee', notes: 'Yakıt tasarruf limitleri aşıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 7. askicbs_personeller
export const initialPersoneller: Personeller[] = [
  { id: 1, name: 'Ahmet Yılmaz', ad: 'Ahmet', soyad: 'Yılmaz', tc_kimlik: '10293847561', telefon: '+90 532 111 2233', email: 'ahmet.yilmaz@sirket.com', ehliyet_sinifi: 'E', unvan_id: 2, docs: 'DOC-PER-001', gis_feature_entity: 'personnel_profile', gis_feature_id: 101, datevalue: '2026-08-24T07:30:00Z', notes: 'SRC Belgeli Usta Şoför', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Mehmet Kaya', ad: 'Mehmet', soyad: 'Kaya', tc_kimlik: '29384756102', telefon: '+90 533 222 3344', email: 'mehmet.kaya@sirket.com', ehliyet_sinifi: 'B', unvan_id: 1, docs: 'DOC-PER-002', gis_feature_entity: 'personnel_profile', gis_feature_id: 102, datevalue: '2026-08-24T08:15:00Z', notes: 'Elektrik-Elektronik Saha Mühendisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Canan Demir', ad: 'Canan', soyad: 'Demir', tc_kimlik: '38475610293', telefon: '+90 535 333 4455', email: 'canan.demir@sirket.com', ehliyet_sinifi: 'B', unvan_id: 3, docs: 'DOC-PER-003', gis_feature_entity: 'personnel_profile', gis_feature_id: 103, datevalue: '2026-08-24T08:00:00Z', notes: 'Şebeke & Altyapı Teknisyeni', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Emre Şahin', ad: 'Emre', soyad: 'Şahin', tc_kimlik: '47561029384', telefon: '+90 536 444 5566', email: 'emre.sahin@sirket.com', ehliyet_sinifi: 'D', unvan_id: 2, docs: 'DOC-PER-004', gis_feature_entity: 'personnel_profile', gis_feature_id: 104, datevalue: '2026-08-24T06:45:00Z', notes: 'Servis ve Personel Taşıma Şoförü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 5, name: 'Zeynep Öztürk', ad: 'Zeynep', soyad: 'Öztürk', tc_kimlik: '56102938475', telefon: '+90 537 555 6677', email: 'zeynep.ozturk@sirket.com', ehliyet_sinifi: 'B', unvan_id: 4, docs: 'DOC-PER-005', gis_feature_entity: 'personnel_profile', gis_feature_id: 105, datevalue: '2026-08-24T09:00:00Z', notes: 'Saha Lojistik ve Koordinatörü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 8. askicbs_araclar
export const initialAraclar: Araclar[] = [
  { id: 1, name: '06 TR 101 - Ford Ranger', plaka: '06 TR 101', marka: 'Ford', model: 'Ranger 4x4', model_yili: 2023, cihaz_imei: '863920194820192', guncel_km: 45200, yakit_seviyesi_yuzde: 78, arac_tipi_id: 1, arac_durumu_id: 1, docs: 'DOC-ARC-101', gis_feature_entity: 'vehicle_asset', gis_feature_id: 201, datevalue: '2026-08-24T07:30:00Z', notes: 'Saha Denetim Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: '06 TK 202 - Mercedes Sprinter', plaka: '06 TK 202', marka: 'Mercedes-Benz', model: 'Sprinter', model_yili: 2022, cihaz_imei: '863920194820193', guncel_km: 89400, yakit_seviyesi_yuzde: 62, arac_tipi_id: 2, arac_durumu_id: 1, docs: 'DOC-ARC-202', gis_feature_entity: 'vehicle_asset', gis_feature_id: 202, datevalue: '2026-08-24T06:45:00Z', notes: 'Kuzey Hat Servis Minibüsü', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: '06 AR 303 - VW Caddy', plaka: '06 AR 303', marka: 'Volkswagen', model: 'Caddy Maxi', model_yili: 2024, cihaz_imei: '863920194820194', guncel_km: 18500, yakit_seviyesi_yuzde: 91, arac_tipi_id: 3, arac_durumu_id: 2, docs: 'DOC-ARC-303', gis_feature_entity: 'vehicle_asset', gis_feature_id: 203, datevalue: '2026-08-24T08:00:00Z', notes: 'Arıza Müdahale & Malzeme Ekibi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: '06 FL 404 - Toyota Hilux', plaka: '06 FL 404', marka: 'Toyota', model: 'Hilux Adventure', model_yili: 2023, cihaz_imei: '863920194820195', guncel_km: 38900, yakit_seviyesi_yuzde: 45, arac_tipi_id: 1, arac_durumu_id: 3, docs: 'DOC-ARC-404', gis_feature_entity: 'vehicle_asset', gis_feature_id: 204, datevalue: '2026-08-24T09:30:00Z', notes: 'Şantiye Ağır Saha Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 5, name: '06 PL 505 - Renault Megane', plaka: '06 PL 505', marka: 'Renault', model: 'Megane Sedan', model_yili: 2023, cihaz_imei: '863920194820196', guncel_km: 52100, yakit_seviyesi_yuzde: 83, arac_tipi_id: 4, arac_durumu_id: 1, docs: 'DOC-ARC-505', gis_feature_entity: 'vehicle_asset', gis_feature_id: 205, datevalue: '2026-08-24T08:15:00Z', notes: 'Proje Koordinatör Hizmet Aracı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 9. askicbs_surucu_arac_eslesme
export const initialSurucuAracEslesme: SurucuAracEslesme[] = [
  { id: 1, name: 'Ahmet Yılmaz -> 06 TR 101', personel_id: 1, arac_id: 1, baslangic_zamani: '2026-08-24T07:30:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-01', gis_feature_entity: 'driver_assignment', gis_feature_id: 301, datevalue: '2026-08-24T07:30:00Z', notes: 'Sabah saha devriyesi için zimmetlendi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Emre Şahin -> 06 TK 202', personel_id: 4, arac_id: 2, baslangic_zamani: '2026-08-24T06:45:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-02', gis_feature_entity: 'driver_assignment', gis_feature_id: 302, datevalue: '2026-08-24T06:45:00Z', notes: 'Personel ring servisi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Canan Demir -> 06 AR 303', personel_id: 3, arac_id: 3, baslangic_zamani: '2026-08-24T08:00:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-03', gis_feature_entity: 'driver_assignment', gis_feature_id: 303, datevalue: '2026-08-24T08:00:00Z', notes: 'Arıza onarım çağrısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'Mehmet Kaya -> 06 PL 505', personel_id: 2, arac_id: 5, baslangic_zamani: '2026-08-24T08:15:00Z', bitis_zamani: null, aktif_mi: true, docs: 'DOC-ESL-04', gis_feature_entity: 'driver_assignment', gis_feature_id: 304, datevalue: '2026-08-24T08:15:00Z', notes: 'Şantiye denetim ve inceleme görevi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 10. askicbs_gorevler
export const initialGorevler: Gorevler[] = [
  { id: 1, name: 'GRV-2026-081 - Kuzey Güzergahı', gorev_kodu: 'GRV-2026-081', baslik: 'Kuzey Güzergahı Saha Denetimi', aciklama: 'Çankaya - Eryaman aksında altyapı istasyon kontrolü', arac_id: 1, sorumlu_personel_id: 1, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T08:00:00Z', planlanan_bitis: '2026-08-24T16:00:00Z', gerceklesen_baslangic: '2026-08-24T08:10:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-081', gis_feature_entity: 'field_mission', gis_feature_id: 401, datevalue: '2026-08-24T08:00:00Z', notes: 'Yüksek öncelikli denetim', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'GRV-2026-082 - Merkez Ring', gorev_kodu: 'GRV-2026-082', baslik: 'Merkez Kampüs Personel Ringi', aciklama: 'Sabah ve akşam personel taşıma servisi', arac_id: 2, sorumlu_personel_id: 4, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T07:00:00Z', planlanan_bitis: '2026-08-24T18:30:00Z', gerceklesen_baslangic: '2026-08-24T07:00:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-082', gis_feature_entity: 'field_mission', gis_feature_id: 402, datevalue: '2026-08-24T07:00:00Z', notes: 'Günlük rutin servis', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'GRV-2026-083 - Trafo Bakım', gorev_kodu: 'GRV-2026-083', baslik: 'Batı Trafo İstasyonu Acil Bakım', aciklama: 'Arızalı pano değişimi ve jeneratör testi', arac_id: 3, sorumlu_personel_id: 3, gorev_durumu_id: 2, planlanan_baslangic: '2026-08-24T09:30:00Z', planlanan_bitis: '2026-08-24T13:00:00Z', gerceklesen_baslangic: '2026-08-24T09:45:00Z', gerceklesen_bitis: null, docs: 'DOC-GRV-083', gis_feature_entity: 'field_mission', gis_feature_id: 403, datevalue: '2026-08-24T09:30:00Z', notes: 'Teknik arıza çağrısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 4, name: 'GRV-2026-084 - Depo Kontrol', gorev_kodu: 'GRV-2026-084', baslik: 'Gölbaşı Lojistik Depo Kontrolü', aciklama: 'Malzeme sevkiyat denetimi ve sayım', arac_id: 5, sorumlu_personel_id: 2, gorev_durumu_id: 1, planlanan_baslangic: '2026-08-24T14:00:00Z', planlanan_bitis: '2026-08-24T18:00:00Z', gerceklesen_baslangic: null, gerceklesen_bitis: null, docs: 'DOC-GRV-084', gis_feature_entity: 'field_mission', gis_feature_id: 404, datevalue: '2026-08-24T14:00:00Z', notes: 'Öğleden sonra planı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 11. askicbs_arac_bakimlari
export const initialAracBakimlari: AracBakimlari[] = [
  { id: 1, name: 'Bakım 40K - 06 TR 101', arac_id: 1, bakim_turu: '40.000 KM Periyodik Bakım', servis_adi: 'Ford Yetkili Servis', bakim_tarihi: '2026-07-15T10:00:00Z', maliyet: 14500.0, km_bilgisi: 40150, docs: 'DOC-BKM-01', gis_feature_entity: 'maintenance_record', gis_feature_id: 501, datevalue: '2026-07-15T10:00:00Z', notes: 'Yağ ve filtre değişimi yapıldı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Fren Değişimi - 06 TK 202', arac_id: 2, bakim_turu: 'Fren Balata & Disk Değişimi', servis_adi: 'Mercedes Yetkili Servis', bakim_tarihi: '2026-06-20T14:30:00Z', maliyet: 22800.0, km_bilgisi: 85000, docs: 'DOC-BKM-02', gis_feature_entity: 'maintenance_record', gis_feature_id: 502, datevalue: '2026-06-20T14:30:00Z', notes: 'Tüm aks balataları yenilendi', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Arazi Bakımı - 06 FL 404', arac_id: 4, bakim_turu: 'Ağır Arazi Bakım Paketi', servis_adi: 'Toyota Plaza Servis', bakim_tarihi: '2026-08-01T09:00:00Z', maliyet: 18900.0, km_bilgisi: 37000, docs: 'DOC-BKM-03', gis_feature_entity: 'maintenance_record', gis_feature_id: 503, datevalue: '2026-08-01T09:00:00Z', notes: 'Süspansiyon ve diferansiyel yağı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 12. askicbs_yakit_alimlar
export const initialYakitAlimlar: YakitAlimlar[] = [
  { id: 1, name: 'Yakıt İkmal - 06 TR 101', arac_id: 1, personel_id: 1, yakit_tarihi: '2026-08-22T08:30:00Z', alinan_litre: 65.4, birim_fiyat: 44.5, toplam_tutar: 2910.3, istasyon_adi: 'Petrol Ofisi Söğütözü', km_sayaci: 44800, docs: 'DOC-YKT-01', gis_feature_entity: 'fuel_transaction', gis_feature_id: 601, datevalue: '2026-08-22T08:30:00Z', notes: 'Taşıt tanıma ile alındı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Yakıt İkmal - 06 TK 202', arac_id: 2, personel_id: 4, yakit_tarihi: '2026-08-23T17:15:00Z', alinan_litre: 78.0, birim_fiyat: 44.5, toplam_tutar: 3471.0, istasyon_adi: 'Shell Eskişehir Yolu', km_sayaci: 89100, docs: 'DOC-YKT-02', gis_feature_entity: 'fuel_transaction', gis_feature_id: 602, datevalue: '2026-08-23T17:15:00Z', notes: 'Depo tam dolduruldu', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Yakıt İkmal - 06 AR 303', arac_id: 3, personel_id: 3, yakit_tarihi: '2026-08-21T12:00:00Z', alinan_litre: 45.0, birim_fiyat: 44.5, toplam_tutar: 2002.5, istasyon_adi: 'Opet İncek Bulvarı', km_sayaci: 18200, docs: 'DOC-YKT-03', gis_feature_entity: 'fuel_transaction', gis_feature_id: 603, datevalue: '2026-08-21T12:00:00Z', notes: 'Rutin yakıt ikmali', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 13. askicbs_alarmlar
export const initialAlarmlar: Alarmlar[] = [
  { id: 1, name: 'Hız İhlali - 06 TR 101', arac_id: 1, personel_id: 1, alarm_tipi_id: 1, alarm_zamani: '2026-08-24T09:12:00Z', hiz_kmh: 98, aciklama: 'Şehir içi hız limiti (80 km/h) aşıldı', okundu_mu: false, docs: 'DOC-ALM-01', gis_feature_entity: 'security_alert', gis_feature_id: 701, datevalue: '2026-08-24T09:12:00Z', notes: 'Eskişehir Yolu mevkiinde hız uyarısı', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, name: 'Sert Fren - 06 AR 303', arac_id: 3, personel_id: 3, alarm_tipi_id: 3, alarm_zamani: '2026-08-24T09:45:00Z', hiz_kmh: 42, aciklama: 'Kavşakta ani fren yapıldı', okundu_mu: true, docs: 'DOC-ALM-02', gis_feature_entity: 'security_alert', gis_feature_id: 702, datevalue: '2026-08-24T09:45:00Z', notes: 'Trafik ışığında ani duruş', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, name: 'Uzun Rölanti - 06 TK 202', arac_id: 2, personel_id: 4, alarm_tipi_id: 4, alarm_zamani: '2026-08-24T08:20:00Z', hiz_kmh: 0, aciklama: 'Duraklama noktasında 15 dk üzeri rölanti', okundu_mu: false, docs: 'DOC-ALM-03', gis_feature_entity: 'security_alert', gis_feature_id: 703, datevalue: '2026-08-24T08:20:00Z', notes: 'Yolcu bekleme alanında açık kontak', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 14. askicbs_arac_canli_konum
export const initialAracCanliKonum: AracCanliKonum[] = [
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
export const initialAracKonumGecmisi: AracKonumGecmisi[] = [
  { id: 1, arac_id: 1, personel_id: 1, anlik_hiz: 45, yon_acisi: 40, kontak_acik_mi: true, kayit_zamani: '2026-08-24T09:55:00Z', data_quality: 98, status_code: 'LOG_POINT', docs: 'DOC-HIST-01', oda_angle: 40.0, oda_base_elevation: 885.0, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.83, 39.91] }, notes: 'Geçmiş nokta 1', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 2, arac_id: 1, personel_id: 1, anlik_hiz: 58, yon_acisi: 42, kontak_acik_mi: true, kayit_zamani: '2026-08-24T10:00:00Z', data_quality: 99, status_code: 'LOG_POINT', docs: 'DOC-HIST-02', oda_angle: 42.0, oda_base_elevation: 889.5, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.842, 39.915] }, notes: 'Geçmiş nokta 2', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' },
  { id: 3, arac_id: 1, personel_id: 1, anlik_hiz: 64, yon_acisi: 45, kontak_acik_mi: true, kayit_zamani: '2026-08-24T10:10:00Z', data_quality: 100, status_code: 'LOG_POINT', docs: 'DOC-HIST-03', oda_angle: 45.0, oda_base_elevation: 892.4, node_type_code: 'TRAIL_NODE', the_geom: { tip: 'POINT', coordinates: [32.8542, 39.9208] }, notes: 'Geçmiş nokta 3', row_status: 1, create_uid: 1, create_date: '2026-08-24T03:00:00Z', write_uid: 1, write_date: '2026-08-24T03:00:00Z' }
];

// 16. askicbs_calisma_bolgeleri
export const initialCalismaBolgeleri: CalismaBolgeleri[] = [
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
export const initialRotaGecmisi: RotaGecmisi[] = [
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
export const initialGorevNoktalari: GorevNoktalari[] = [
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
