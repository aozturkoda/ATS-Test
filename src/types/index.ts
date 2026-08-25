export interface GeoGeometryPoint {
  tip: 'POINT';
  coordinates: [number, number]; // [longitude, latitude] in EPSG:4326
}

export interface GeoGeometryLineString {
  tip: 'LINESTRING';
  coordinates: [number, number][]; // Array of [longitude, latitude]
}

export interface GeoGeometryPolygon {
  tip: 'POLYGON';
  coordinates: [number, number][][]; // Array of rings of [longitude, latitude]
}

export type GeoGeometry = GeoGeometryPoint | GeoGeometryLineString | GeoGeometryPolygon;

// ------------------------------------------------------------------------------
// 1. LISTE TABLOLARI (Oda Platformu: askicbs_*)
// ------------------------------------------------------------------------------

// 1. askicbs_arac_tipi
export interface AracTipi {
  id: number;
  name: string;
  code: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAracTipi = AracTipi;

// 2. askicbs_arac_durumu
export interface AracDurumu {
  id: number;
  name: string;
  code: string;
  color: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAracDurumu = AracDurumu;

// 3. askicbs_personel_unvani
export interface PersonelUnvani {
  id: number;
  name: string;
  code: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsPersonelUnvani = PersonelUnvani;

// 4. askicbs_gorev_durumu
export interface GorevDurumu {
  id: number;
  name: string;
  code: string;
  color: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsGorevDurumu = GorevDurumu;

// 5. askicbs_bolge_tipi
export interface BolgeTipi {
  id: number;
  name: string;
  code: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsBolgeTipi = BolgeTipi;

// 6. askicbs_alarm_tipi
export interface AlarmTipi {
  id: number;
  name: string;
  code: string;
  severity: string;
  rank?: number | null;
  icon?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAlarmTipi = AlarmTipi;

// ------------------------------------------------------------------------------
// 2. DATA TABLOLARI (Oda Platformu: askicbs_*)
// ------------------------------------------------------------------------------

// 7. askicbs_personeller
export interface Personeller {
  id: number;
  name?: string | null;
  ad: string;
  soyad: string;
  tc_kimlik: string;
  telefon: string;
  email: string;
  ehliyet_sinifi: string;
  unvan_id: number;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsPersoneller = Personeller;

// 8. askicbs_araclar
export interface Araclar {
  id: number;
  name?: string | null;
  plaka: string;
  marka: string;
  model: string;
  model_yili: number;
  cihaz_imei: string;
  guncel_km: number;
  yakit_seviyesi_yuzde: number;
  arac_tipi_id: number;
  arac_durumu_id: number;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAraclar = Araclar;

// 9. askicbs_surucu_arac_eslesme
export interface SurucuAracEslesme {
  id: number;
  name?: string | null;
  personel_id: number;
  arac_id: number;
  baslangic_zamani: string;
  bitis_zamani?: string | null;
  aktif_mi: boolean;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsSurucuAracEslesme = SurucuAracEslesme;

// 10. askicbs_gorevler
export interface Gorevler {
  id: number;
  name?: string | null;
  gorev_kodu: string;
  baslik: string;
  aciklama: string;
  arac_id: number;
  sorumlu_personel_id: number;
  gorev_durumu_id: number;
  planlanan_baslangic: string;
  planlanan_bitis: string;
  gerceklesen_baslangic?: string | null;
  gerceklesen_bitis?: string | null;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsGorevler = Gorevler;

// 11. askicbs_arac_bakimlari
export interface AracBakimlari {
  id: number;
  name?: string | null;
  arac_id: number;
  bakim_turu: string;
  servis_adi: string;
  bakim_tarihi: string;
  maliyet: number;
  km_bilgisi: number;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAracBakimlari = AracBakimlari;

// 12. askicbs_yakit_alimlar
export interface YakitAlimlar {
  id: number;
  name?: string | null;
  arac_id: number;
  personel_id: number;
  yakit_tarihi: string;
  alinan_litre: number;
  birim_fiyat: number;
  toplam_tutar: number;
  istasyon_adi: string;
  km_sayaci: number;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsYakitAlimlar = YakitAlimlar;

// 13. askicbs_alarmlar
export interface Alarmlar {
  id: number;
  name?: string | null;
  arac_id: number;
  personel_id?: number | null;
  alarm_tipi_id: number;
  alarm_zamani: string;
  hiz_kmh: number;
  aciklama: string;
  okundu_mu: boolean;
  docs?: string | null;
  gis_feature_entity?: string | null;
  gis_feature_id?: number | null;
  datevalue?: string | null;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAlarmlar = Alarmlar;

// ------------------------------------------------------------------------------
// 3. GEOMETRI TABLOLARI (Oda Platformu: askicbs_*)
// ------------------------------------------------------------------------------

// 14. askicbs_arac_canli_konum (GEOMETRY - POINT)
export interface AracCanliKonum {
  id: number;
  arac_id: number;
  personel_id?: number | null;
  anlik_hiz: number;
  yon_acisi: number;
  kontak_acik_mi: boolean;
  konum_zamani: string;
  batarya_voltaj: number;
  uydu_sayisi: number;
  data_quality?: number | null;
  status_code?: string | null;
  docs?: string | null;
  oda_angle?: number | null;
  oda_base_elevation?: number | null;
  node_type_code?: string | null;
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAracCanliKonum = AracCanliKonum;

// 15. askicbs_arac_konum_gecmisi (GEOMETRY - POINT)
export interface AracKonumGecmisi {
  id: number;
  arac_id: number;
  personel_id?: number | null;
  anlik_hiz: number;
  yon_acisi: number;
  kontak_acik_mi: boolean;
  kayit_zamani: string;
  data_quality?: number | null;
  status_code?: string | null;
  docs?: string | null;
  oda_angle?: number | null;
  oda_base_elevation?: number | null;
  node_type_code?: string | null;
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsAracKonumGecmisi = AracKonumGecmisi;

// 16. askicbs_calisma_bolgeleri (GEOMETRY - POLYGON)
export interface CalismaBolgeleri {
  id: number;
  bolge_adi: string;
  bolge_kodu: string;
  bolge_tipi_id: number;
  renk_kodu: string;
  max_hiz_limiti: number;
  aciklama: string;
  data_quality?: number | null;
  status_code?: string | null;
  docs?: string | null;
  area?: number | null;
  perimeter?: number | null;
  oda_base_elevation?: number | null;
  the_geom: GeoGeometryPolygon;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsCalismaBolgeleri = CalismaBolgeleri;

// 17. askicbs_rota_gecmisi (GEOMETRY - LINESTRING)
export interface RotaGecmisi {
  id: number;
  arac_id: number;
  gorev_id?: number | null;
  toplam_mesafe_km: number;
  ortalama_hiz_kmh: number;
  baslangic_zamani: string;
  bitis_zamani: string;
  data_quality?: number | null;
  status_code?: string | null;
  docs?: string | null;
  length?: number | null;
  slope?: number | null;
  oda_from_elevation?: number | null;
  oda_to_elevation?: number | null;
  the_geom: GeoGeometryLineString;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsRotaGecmisi = RotaGecmisi;

// 18. askicbs_gorev_noktalari (GEOMETRY - POINT)
export interface GorevNoktalari {
  id: number;
  gorev_id: number;
  sira_no: number;
  nokta_adi: string;
  varis_zamani?: string | null;
  ayrilis_zamani?: string | null;
  ziyaret_edildi_mi: boolean;
  data_quality?: number | null;
  status_code?: string | null;
  docs?: string | null;
  oda_angle?: number | null;
  oda_base_elevation?: number | null;
  node_type_code?: string | null;
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}
export type AskicbsGorevNoktalari = GorevNoktalari;

// ------------------------------------------------------------------------------
// Gelişmiş Görünüm ve İlişki Modelleri (Enriched UI Models)
// ------------------------------------------------------------------------------
export interface EnrichedArac extends Araclar {
  arac_tipi?: AracTipi;
  arac_durumu?: AracDurumu;
  surucu?: Personeller;
  canli_konum?: AracCanliKonum;
  aktif_gorev?: Gorevler;
}

export interface EnrichedGorev extends Gorevler {
  arac?: Araclar;
  personel?: Personeller;
  gorev_durumu?: GorevDurumu;
  noktalar?: GorevNoktalari[];
  rota?: RotaGecmisi;
}

export interface EnrichedAlarm extends Alarmlar {
  arac?: Araclar;
  personel?: Personeller;
  alarm_tipi?: AlarmTipi;
}
