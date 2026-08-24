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

// 1. arac_tipi
export interface AracTipi {
  id: number;
  name: string;
  code: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 2. arac_durumu
export interface AracDurumu {
  id: number;
  name: string;
  code: string;
  color: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 3. personel_unvani
export interface PersonelUnvani {
  id: number;
  name: string;
  code: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 4. gorev_durumu
export interface GorevDurumu {
  id: number;
  name: string;
  code: string;
  color: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 5. bolge_tipi
export interface BolgeTipi {
  id: number;
  name: string;
  code: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 6. alarm_tipi
export interface AlarmTipi {
  id: number;
  name: string;
  code: string;
  severity: string;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 7. personeller
export interface Personeller {
  id: number;
  ad: string;
  soyad: string;
  tc_kimlik: string;
  telefon: string;
  email: string;
  ehliyet_sinifi: string;
  unvan_id: number;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 8. araclar
export interface Araclar {
  id: number;
  plaka: string;
  marka: string;
  model: string;
  model_yili: number;
  cihaz_imei: string;
  guncel_km: number;
  yakit_seviyesi_yuzde: number;
  arac_tipi_id: number;
  arac_durumu_id: number;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 9. surucu_arac_eslesme
export interface SurucuAracEslesme {
  id: number;
  personel_id: number;
  arac_id: number;
  baslangic_zamani: string;
  bitis_zamani?: string | null;
  aktif_mi: boolean;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 10. gorevler
export interface Gorevler {
  id: number;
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
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 11. arac_bakimlari
export interface AracBakimlari {
  id: number;
  arac_id: number;
  bakim_turu: string;
  servis_adi: string;
  bakim_tarihi: string;
  maliyet: number;
  km_bilgisi: number;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 12. yakit_alimlar
export interface YakitAlimlar {
  id: number;
  arac_id: number;
  personel_id: number;
  yakit_tarihi: string;
  alinan_litre: number;
  birim_fiyat: number;
  toplam_tutar: number;
  istasyon_adi: string;
  km_sayaci: number;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 13. alarmlar
export interface Alarmlar {
  id: number;
  arac_id: number;
  personel_id?: number | null;
  alarm_tipi_id: number;
  alarm_zamani: string;
  hiz_kmh: number;
  aciklama: string;
  okundu_mu: boolean;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 14. arac_canli_konum (GEOMETRY - POINT)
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
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 15. arac_konum_gecmisi (GEOMETRY - POINT)
export interface AracKonumGecmisi {
  id: number;
  arac_id: number;
  personel_id?: number | null;
  anlik_hiz: number;
  yon_acisi: number;
  kontak_acik_mi: boolean;
  kayit_zamani: string;
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 16. calisma_bolgeleri (GEOMETRY - POLYGON)
export interface CalismaBolgeleri {
  id: number;
  bolge_adi: string;
  bolge_kodu: string;
  bolge_tipi_id: number;
  renk_kodu: string;
  max_hiz_limiti: number;
  aciklama: string;
  the_geom: GeoGeometryPolygon;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 17. rota_gecmisi (GEOMETRY - LINESTRING)
export interface RotaGecmisi {
  id: number;
  arac_id: number;
  gorev_id?: number | null;
  toplam_mesafe_km: number;
  ortalama_hiz_kmh: number;
  baslangic_zamani: string;
  bitis_zamani: string;
  the_geom: GeoGeometryLineString;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// 18. gorev_noktalari (GEOMETRY - POINT)
export interface GorevNoktalari {
  id: number;
  gorev_id: number;
  sira_no: number;
  nokta_adi: string;
  varis_zamani?: string | null;
  ayrilis_zamani?: string | null;
  ziyaret_edildi_mi: boolean;
  the_geom: GeoGeometryPoint;
  notes?: string | null;
  row_status: number;
  create_uid?: number | null;
  create_date?: string | null;
  write_uid?: number | null;
  write_date?: string | null;
}

// Enriched UI View Interfaces with joined details for clean rendering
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
