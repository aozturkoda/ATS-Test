-- ==============================================================================
-- ODA PLATFORMU UYUMLU VERİTABANI ŞEMASI & VERİ SETİ
-- Proje: Test ATS
-- Tablo Öneki: askicbs_
-- SRID: 5257 (TUREF / TM30) & EPSG:4326 PostGIS Mekansal Standartları
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. LISTE TABLOLARI (rank, icon kolonları ile)
-- ------------------------------------------------------------------------------

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_arac_tipi (
    id serial primary key,
    name text,
    code text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_arac_durumu (
    id serial primary key,
    name text,
    code text,
    color text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_personel_unvani (
    id serial primary key,
    name text,
    code text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_gorev_durumu (
    id serial primary key,
    name text,
    code text,
    color text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_bolge_tipi (
    id serial primary key,
    name text,
    code text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- TABLO_TIPI: LISTE
CREATE TABLE askicbs_alarm_tipi (
    id serial primary key,
    name text,
    code text,
    severity text,
    rank integer default 0,
    icon text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone
);

-- ------------------------------------------------------------------------------
-- 2. DATA TABLOLARI (name, docs, gis_feature_entity, gis_feature_id, datevalue)
-- ------------------------------------------------------------------------------

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_personeller (
    id serial primary key,
    name text,
    ad text,
    soyad text,
    tc_kimlik text,
    telefon text,
    email text,
    ehliyet_sinifi text,
    unvan_id integer,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (unvan_id) REFERENCES askicbs_personel_unvani(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_araclar (
    id serial primary key,
    name text,
    plaka text,
    marka text,
    model text,
    model_yili integer,
    cihaz_imei text,
    guncel_km integer,
    yakit_seviyesi_yuzde integer,
    arac_tipi_id integer,
    arac_durumu_id integer,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_tipi_id) REFERENCES askicbs_arac_tipi(id),
    FOREIGN KEY (arac_durumu_id) REFERENCES askicbs_arac_durumu(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_surucu_arac_eslesme (
    id serial primary key,
    name text,
    personel_id integer,
    arac_id integer,
    baslangic_zamani timestamp without time zone,
    bitis_zamani timestamp without time zone,
    aktif_mi boolean default true,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (personel_id) REFERENCES askicbs_personeller(id),
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_gorevler (
    id serial primary key,
    name text,
    gorev_kodu text,
    baslik text,
    aciklama text,
    arac_id integer,
    sorumlu_personel_id integer,
    gorev_durumu_id integer,
    planlanan_baslangic timestamp without time zone,
    planlanan_bitis timestamp without time zone,
    gerceklesen_baslangic timestamp without time zone,
    gerceklesen_bitis timestamp without time zone,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (sorumlu_personel_id) REFERENCES askicbs_personeller(id),
    FOREIGN KEY (gorev_durumu_id) REFERENCES askicbs_gorev_durumu(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_arac_bakimlari (
    id serial primary key,
    name text,
    arac_id integer,
    bakim_turu text,
    servis_adi text,
    bakim_tarihi timestamp without time zone,
    maliyet numeric,
    km_bilgisi integer,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_yakit_alimlar (
    id serial primary key,
    name text,
    arac_id integer,
    personel_id integer,
    yakit_tarihi timestamp without time zone,
    alinan_litre numeric,
    birim_fiyat numeric,
    toplam_tutar numeric,
    istasyon_adi text,
    km_sayaci integer,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (personel_id) REFERENCES askicbs_personeller(id)
);

-- TABLO_TIPI: DATA
CREATE TABLE askicbs_alarmlar (
    id serial primary key,
    name text,
    arac_id integer,
    personel_id integer,
    alarm_tipi_id integer,
    alarm_zamani timestamp without time zone,
    hiz_kmh integer,
    aciklama text,
    okundu_mu boolean default false,
    docs text,
    gis_feature_entity text,
    gis_feature_id integer,
    datevalue timestamp without time zone,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (personel_id) REFERENCES askicbs_personeller(id),
    FOREIGN KEY (alarm_tipi_id) REFERENCES askicbs_alarm_tipi(id)
);

-- ------------------------------------------------------------------------------
-- 3. GEOMETRI TABLOLARI (Oda CBS Mekansal Kolonları)
-- ------------------------------------------------------------------------------

-- TABLO_TIPI: GEOMETRI
CREATE TABLE askicbs_arac_canli_konum (
    id serial primary key,
    arac_id integer,
    personel_id integer,
    anlik_hiz integer,
    yon_acisi integer,
    kontak_acik_mi boolean default true,
    konum_zamani timestamp without time zone,
    batarya_voltaj numeric,
    uydu_sayisi integer,
    data_quality integer default 100,
    status_code text,
    docs text,
    oda_angle numeric,
    oda_base_elevation numeric,
    node_type_code text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (personel_id) REFERENCES askicbs_personeller(id)
);
SELECT AddGeometryColumn('public','askicbs_arac_canli_konum','the_geom',5257,'POINT',2);
CREATE INDEX idx_askicbs_arac_canli_konum_geom ON askicbs_arac_canli_konum USING GIST (the_geom);

-- TABLO_TIPI: GEOMETRI
CREATE TABLE askicbs_arac_konum_gecmisi (
    id serial primary key,
    arac_id integer,
    personel_id integer,
    anlik_hiz integer,
    yon_acisi integer,
    kontak_acik_mi boolean default true,
    kayit_zamani timestamp without time zone,
    data_quality integer default 100,
    status_code text,
    docs text,
    oda_angle numeric,
    oda_base_elevation numeric,
    node_type_code text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (personel_id) REFERENCES askicbs_personeller(id)
);
SELECT AddGeometryColumn('public','askicbs_arac_konum_gecmisi','the_geom',5257,'POINT',2);
CREATE INDEX idx_askicbs_arac_konum_gecmisi_geom ON askicbs_arac_konum_gecmisi USING GIST (the_geom);

-- TABLO_TIPI: GEOMETRI
CREATE TABLE askicbs_calisma_bolgeleri (
    id serial primary key,
    bolge_adi text,
    bolge_kodu text,
    bolge_tipi_id integer,
    renk_kodu text,
    max_hiz_limiti integer,
    aciklama text,
    data_quality integer default 100,
    status_code text,
    docs text,
    area numeric,
    perimeter numeric,
    oda_base_elevation numeric,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (bolge_tipi_id) REFERENCES askicbs_bolge_tipi(id)
);
SELECT AddGeometryColumn('public','askicbs_calisma_bolgeleri','the_geom',5257,'POLYGON',2);
CREATE INDEX idx_askicbs_calisma_bolgeleri_geom ON askicbs_calisma_bolgeleri USING GIST (the_geom);

-- TABLO_TIPI: GEOMETRI
CREATE TABLE askicbs_rota_gecmisi (
    id serial primary key,
    arac_id integer,
    gorev_id integer,
    toplam_mesafe_km numeric,
    ortalama_hiz_kmh integer,
    baslangic_zamani timestamp without time zone,
    bitis_zamani timestamp without time zone,
    data_quality integer default 100,
    status_code text,
    docs text,
    length numeric,
    slope numeric,
    oda_from_elevation numeric,
    oda_to_elevation numeric,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (arac_id) REFERENCES askicbs_araclar(id),
    FOREIGN KEY (gorev_id) REFERENCES askicbs_gorevler(id)
);
SELECT AddGeometryColumn('public','askicbs_rota_gecmisi','the_geom',5257,'LINESTRING',2);
CREATE INDEX idx_askicbs_rota_gecmisi_geom ON askicbs_rota_gecmisi USING GIST (the_geom);

-- TABLO_TIPI: GEOMETRI
CREATE TABLE askicbs_gorev_noktalari (
    id serial primary key,
    gorev_id integer,
    sira_no integer,
    nokta_adi text,
    varis_zamani timestamp without time zone,
    ayrilis_zamani timestamp without time zone,
    ziyaret_edildi_mi boolean default false,
    data_quality integer default 100,
    status_code text,
    docs text,
    oda_angle numeric,
    oda_base_elevation numeric,
    node_type_code text,
    notes text,
    row_status integer default 1,
    create_uid integer,
    create_date timestamp without time zone default current_timestamp,
    write_uid integer,
    write_date timestamp without time zone,
    FOREIGN KEY (gorev_id) REFERENCES askicbs_gorevler(id)
);
SELECT AddGeometryColumn('public','askicbs_gorev_noktalari','the_geom',5257,'POINT',2);
CREATE INDEX idx_askicbs_gorev_noktalari_geom ON askicbs_gorev_noktalari USING GIST (the_geom);

-- ------------------------------------------------------------------------------
-- 4. BAŞLANGIÇ VERİLERİ (SEED DATA)
-- ------------------------------------------------------------------------------

INSERT INTO askicbs_arac_tipi (id, name, code, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Saha Kamyoneti', 'KAMYONET', 1, 'truck', '4x4 Arazi Aracı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Personel Servis Minibüsü', 'MINIBUS', 2, 'bus', '16+1 Koltuklu Servis', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Hafif Ticari Araç', 'TICARI', 3, 'van', 'Ekip ve Malzeme Taşıma', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Binek Hizmet Aracı', 'BINEK', 4, 'car', 'Saha Denetim ve Yönetim', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_arac_durumu (id, name, code, color, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Hareket Halinde', 'HAREKET', '#10B981', 1, 'navigation', 'Araç seyir halinde', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Rölantide / Duraklamada', 'ROLANTI', '#F59E0B', 2, 'pause-circle', 'Kontak açık duruyor', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Park Halinde', 'PARK', '#6B7280', 3, 'square', 'Kontak kapalı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Bakımda', 'BAKIM', '#EF4444', 4, 'wrench', 'Yetkili serviste', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_personel_unvani (id, name, code, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Kıdemli Saha Mühendisi', 'MUHENDIS', 1, 'award', 'Saha operasyon yöneticisi', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Profesyonel Sürücü', 'SURUCU', 2, 'steering-wheel', 'Ağır ve hafif taşıt sürücüsü', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Saha Teknisyeni', 'TEKNISYEN', 3, 'tool', 'Bakım onarım uzmanı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Lojistik Sorumlusu', 'LOJISTIK', 4, 'package', 'Filo ve sevkiyat planlama', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_gorev_durumu (id, name, code, color, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Planlandı', 'PLANLANDI', '#3B82F6', 1, 'clock', 'Görev atanmayı bekliyor veya zamanı gelmedi', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Devam Ediyor', 'DEVAM', '#10B981', 2, 'play', 'Saha ekibi görev sahasında', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Tamamlandı', 'TAMAMLANDI', '#6366F1', 3, 'check-circle', 'Görev hedeflerine ulaşıldı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'İptal Edildi', 'IPTAL', '#EF4444', 4, 'x-circle', 'Operasyonel sebeple iptal edildi', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_bolge_tipi (id, name, code, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Operasyon Sahası', 'OPERASYON', 1, 'map-pin', 'Aktif çalışma alanı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Merkez Garaj / Kampüs', 'GARAJ', 2, 'home', 'Araç park ve bakım sahası', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Yasaklı / Hız Sınırlı Alan', 'YASAKLI', 3, 'shield-alert', 'İzin gerektiren özel güvenlik bölgesi', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Müşteri Teslimat Noktası', 'TESLIMAT', 4, 'check-square', 'Proje teslim sahası', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_alarm_tipi (id, name, code, severity, rank, icon, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Hız Sınırı Aşımı', 'HIZ_ASIMI', 'HIGH', 1, 'gauge', 'Belirlenen hız limiti aşıldı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Bölge Dışı İhlali', 'BOLGE_IHLALI', 'CRITICAL', 2, 'shield-x', 'Tanımlı çalışma alanı dışına çıkıldı', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Ani Fren ve İvmelenme', 'SERT_SURUS', 'MEDIUM', 3, 'alert-triangle', 'Agresif sürüş algılandı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Uzun Süreli Rölanti', 'UZUN_ROLANTI', 'LOW', 4, 'coffee', 'Yakıt tasarruf limitleri aşıldı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_personeller (id, name, ad, soyad, tc_kimlik, telefon, email, ehliyet_sinifi, unvan_id, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Ahmet Yılmaz', 'Ahmet', 'Yılmaz', '10293847561', '+90 532 111 2233', 'ahmet.yilmaz@sirket.com', 'E', 2, 'DOC-PER-001', 'personnel_profile', 101, '2026-08-24 07:30:00', 'SRC Belgeli Usta Şoför', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Mehmet Kaya', 'Mehmet', 'Kaya', '29384756102', '+90 533 222 3344', 'mehmet.kaya@sirket.com', 'B', 1, 'DOC-PER-002', 'personnel_profile', 102, '2026-08-24 08:15:00', 'Elektrik-Elektronik Saha Mühendisi', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Canan Demir', 'Canan', 'Demir', '38475610293', '+90 535 333 4455', 'canan.demir@sirket.com', 'B', 3, 'DOC-PER-003', 'personnel_profile', 103, '2026-08-24 08:00:00', 'Şebeke & Altyapı Teknisyeni', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Emre Şahin', 'Emre', 'Şahin', '47561029384', '+90 536 444 5566', 'emre.sahin@sirket.com', 'D', 2, 'DOC-PER-004', 'personnel_profile', 104, '2026-08-24 06:45:00', 'Servis ve Personel Taşıma Şoförü', 1, 1, current_timestamp, 1, current_timestamp),
(5, 'Zeynep Öztürk', 'Zeynep', 'Öztürk', '56102938475', '+90 537 555 6677', 'zeynep.ozturk@sirket.com', 'B', 4, 'DOC-PER-005', 'personnel_profile', 105, '2026-08-24 09:00:00', 'Saha Lojistik ve Koordinatörü', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_araclar (id, name, plaka, marka, model, model_yili, cihaz_imei, guncel_km, yakit_seviyesi_yuzde, arac_tipi_id, arac_durumu_id, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, '06 TR 101 - Ford Ranger', '06 TR 101', 'Ford', 'Ranger 4x4', 2023, '863920194820192', 45200, 78, 1, 1, 'DOC-ARC-101', 'vehicle_asset', 201, '2026-08-24 07:30:00', 'Saha Denetim Aracı', 1, 1, current_timestamp, 1, current_timestamp),
(2, '06 TK 202 - Mercedes Sprinter', '06 TK 202', 'Mercedes-Benz', 'Sprinter', 2022, '863920194820193', 89400, 62, 2, 1, 'DOC-ARC-202', 'vehicle_asset', 202, '2026-08-24 06:45:00', 'Kuzey Hat Servis Minibüsü', 1, 1, current_timestamp, 1, current_timestamp),
(3, '06 AR 303 - VW Caddy', '06 AR 303', 'Volkswagen', 'Caddy Maxi', 2024, '863920194820194', 18500, 91, 3, 2, 'DOC-ARC-303', 'vehicle_asset', 203, '2026-08-24 08:00:00', 'Arıza Müdahale & Malzeme Ekibi', 1, 1, current_timestamp, 1, current_timestamp),
(4, '06 FL 404 - Toyota Hilux', '06 FL 404', 'Toyota', 'Hilux Adventure', 2023, '863920194820195', 38900, 45, 1, 3, 'DOC-ARC-404', 'vehicle_asset', 204, '2026-08-24 09:30:00', 'Şantiye Ağır Saha Aracı', 1, 1, current_timestamp, 1, current_timestamp),
(5, '06 PL 505 - Renault Megane', '06 PL 505', 'Renault', 'Megane Sedan', 2023, '863920194820196', 52100, 83, 4, 1, 'DOC-ARC-505', 'vehicle_asset', 205, '2026-08-24 08:15:00', 'Proje Koordinatör Hizmet Aracı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_surucu_arac_eslesme (id, name, personel_id, arac_id, baslangic_zamani, bitis_zamani, aktif_mi, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Ahmet Yılmaz -> 06 TR 101', 1, 1, '2026-08-24 07:30:00', NULL, true, 'DOC-ESL-01', 'driver_assignment', 301, '2026-08-24 07:30:00', 'Sabah saha devriyesi için zimmetlendi', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Emre Şahin -> 06 TK 202', 4, 2, '2026-08-24 06:45:00', NULL, true, 'DOC-ESL-02', 'driver_assignment', 302, '2026-08-24 06:45:00', 'Personel ring servisi', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Canan Demir -> 06 AR 303', 3, 3, '2026-08-24 08:00:00', NULL, true, 'DOC-ESL-03', 'driver_assignment', 303, '2026-08-24 08:00:00', 'Arıza onarım çağrısı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'Mehmet Kaya -> 06 PL 505', 2, 5, '2026-08-24 08:15:00', NULL, true, 'DOC-ESL-04', 'driver_assignment', 304, '2026-08-24 08:15:00', 'Şantiye denetim ve inceleme görevi', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_gorevler (id, name, gorev_kodu, baslik, aciklama, arac_id, sorumlu_personel_id, gorev_durumu_id, planlanan_baslangic, planlanan_bitis, gerceklesen_baslangic, gerceklesen_bitis, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'GRV-2026-081 - Kuzey Güzergahı', 'GRV-2026-081', 'Kuzey Güzergahı Saha Denetimi', 'Çankaya - Eryaman aksında altyapı istasyon kontrolü', 1, 1, 2, '2026-08-24 08:00:00', '2026-08-24 16:00:00', '2026-08-24 08:10:00', NULL, 'DOC-GRV-081', 'field_mission', 401, '2026-08-24 08:00:00', 'Yüksek öncelikli denetim', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'GRV-2026-082 - Merkez Ring', 'GRV-2026-082', 'Merkez Kampüs Personel Ringi', 'Sabah ve akşam personel taşıma servisi', 2, 4, 2, '2026-08-24 07:00:00', '2026-08-24 18:30:00', '2026-08-24 07:00:00', NULL, 'DOC-GRV-082', 'field_mission', 402, '2026-08-24 07:00:00', 'Günlük rutin servis', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'GRV-2026-083 - Trafo Bakım', 'GRV-2026-083', 'Batı Trafo İstasyonu Acil Bakım', 'Arızalı pano değişimi ve jeneratör testi', 3, 3, 2, '2026-08-24 09:30:00', '2026-08-24 13:00:00', '2026-08-24 09:45:00', NULL, 'DOC-GRV-083', 'field_mission', 403, '2026-08-24 09:30:00', 'Teknik arıza çağrısı', 1, 1, current_timestamp, 1, current_timestamp),
(4, 'GRV-2026-084 - Depo Kontrol', 'GRV-2026-084', 'Gölbaşı Lojistik Depo Kontrolü', 'Malzeme sevkiyat denetimi ve sayım', 5, 2, 1, '2026-08-24 14:00:00', '2026-08-24 18:00:00', NULL, NULL, 'DOC-GRV-084', 'field_mission', 404, '2026-08-24 14:00:00', 'Öğleden sonra planı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_arac_bakimlari (id, name, arac_id, bakim_turu, servis_adi, bakim_tarihi, maliyet, km_bilgisi, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Bakım 40K - 06 TR 101', 1, '40.000 KM Periyodik Bakım', 'Ford Yetkili Servis', '2026-07-15 10:00:00', 14500.00, 40150, 'DOC-BKM-01', 'maintenance_record', 501, '2026-07-15 10:00:00', 'Yağ ve filtre değişimi yapıldı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Fren Değişimi - 06 TK 202', 2, 'Fren Balata & Disk Değişimi', 'Mercedes Yetkili Servis', '2026-06-20 14:30:00', 22800.00, 85000, 'DOC-BKM-02', 'maintenance_record', 502, '2026-06-20 14:30:00', 'Tüm aks balataları yenilendi', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Arazi Bakımı - 06 FL 404', 4, 'Ağır Arazi Bakım Paketi', 'Toyota Plaza Servis', '2026-08-01 09:00:00', 18900.00, 37000, 'DOC-BKM-03', 'maintenance_record', 503, '2026-08-01 09:00:00', 'Süspansiyon ve diferansiyel yağı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_yakit_alimlar (id, name, arac_id, personel_id, yakit_tarihi, alinan_litre, birim_fiyat, toplam_tutar, istasyon_adi, km_sayaci, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Yakıt İkmal - 06 TR 101', 1, 1, '2026-08-22 08:30:00', 65.4, 44.50, 2910.30, 'Petrol Ofisi Söğütözü', 44800, 'DOC-YKT-01', 'fuel_transaction', 601, '2026-08-22 08:30:00', 'Taşıt tanıma ile alındı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Yakıt İkmal - 06 TK 202', 2, 4, '2026-08-23 17:15:00', 78.0, 44.50, 3471.00, 'Shell Eskişehir Yolu', 89100, 'DOC-YKT-02', 'fuel_transaction', 602, '2026-08-23 17:15:00', 'Depo tam dolduruldu', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Yakıt İkmal - 06 AR 303', 3, 3, '2026-08-21 12:00:00', 45.0, 44.50, 2002.50, 'Opet İncek Bulvarı', 18200, 'DOC-YKT-03', 'fuel_transaction', 603, '2026-08-21 12:00:00', 'Rutin yakıt ikmali', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_alarmlar (id, name, arac_id, personel_id, alarm_tipi_id, alarm_zamani, hiz_kmh, aciklama, okundu_mu, docs, gis_feature_entity, gis_feature_id, datevalue, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Hız İhlali - 06 TR 101', 1, 1, 1, '2026-08-24 09:12:00', 98, 'Şehir içi hız limiti (80 km/h) aşıldı', false, 'DOC-ALM-01', 'security_alert', 701, '2026-08-24 09:12:00', 'Eskişehir Yolu mevkiinde hız uyarısı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Sert Fren - 06 AR 303', 3, 3, 3, '2026-08-24 09:45:00', 42, 'Kavşakta ani fren yapıldı', true, 'DOC-ALM-02', 'security_alert', 702, '2026-08-24 09:45:00', 'Trafik ışığında ani duruş', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Uzun Rölanti - 06 TK 202', 2, 4, 4, '2026-08-24 08:20:00', 0, 'Duraklama noktasında 15 dk üzeri rölanti', false, 'DOC-ALM-03', 'security_alert', 703, '2026-08-24 08:20:00', 'Yolcu bekleme alanında açık kontak', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_arac_canli_konum (id, arac_id, personel_id, anlik_hiz, yon_acisi, kontak_acik_mi, konum_zamani, batarya_voltaj, uydu_sayisi, data_quality, status_code, docs, oda_angle, oda_base_elevation, node_type_code, the_geom, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 1, 1, 64, 45, true, '2026-08-24 10:10:00', 13.8, 14, 98, 'LIVE_TRACKING', 'DOC-GPS-01', 45.0, 892.4, 'VEHICLE_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8542, 39.9208), 4326), 5257), 'Kızılay Meydanı batı istikameti', 1, 1, current_timestamp, 1, current_timestamp),
(2, 2, 4, 52, 120, true, '2026-08-24 10:10:05', 13.6, 12, 95, 'LIVE_TRACKING', 'DOC-GPS-02', 120.0, 875.1, 'VEHICLE_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.7845, 39.9056), 4326), 5257), 'Söğütözü - Çukurambar güzergahı', 1, 1, current_timestamp, 1, current_timestamp),
(3, 3, 3, 0, 270, true, '2026-08-24 10:09:50', 12.6, 11, 99, 'IDLE_TRACKING', 'DOC-GPS-03', 270.0, 940.0, 'VEHICLE_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.7350, 39.8710), 4326), 5257), 'Bilkent Teknokent park yeri', 1, 1, current_timestamp, 1, current_timestamp),
(4, 4, NULL, 0, 0, false, '2026-08-24 09:30:00', 12.4, 9, 90, 'PARKED_OFFLINE', 'DOC-GPS-04', 0.0, 860.2, 'VEHICLE_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8250, 39.9480), 4326), 5257), 'Merkez Şantiye Garajı', 1, 1, current_timestamp, 1, current_timestamp),
(5, 5, 2, 78, 180, true, '2026-08-24 10:10:12', 14.1, 16, 100, 'LIVE_TRACKING', 'DOC-GPS-05', 180.0, 1020.5, 'VEHICLE_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8330, 39.8150), 4326), 5257), 'İncek Bulvarı güney yönü', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_arac_konum_gecmisi (id, arac_id, personel_id, anlik_hiz, yon_acisi, kontak_acik_mi, kayit_zamani, data_quality, status_code, docs, oda_angle, oda_base_elevation, node_type_code, the_geom, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 1, 1, 45, 40, true, '2026-08-24 09:55:00', 98, 'LOG_POINT', 'DOC-HIST-01', 40.0, 885.0, 'TRAIL_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8300, 39.9100), 4326), 5257), 'Geçmiş nokta 1', 1, 1, current_timestamp, 1, current_timestamp),
(2, 1, 1, 58, 42, true, '2026-08-24 10:00:00', 99, 'LOG_POINT', 'DOC-HIST-02', 42.0, 889.5, 'TRAIL_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8420, 39.9150), 4326), 5257), 'Geçmiş nokta 2', 1, 1, current_timestamp, 1, current_timestamp),
(3, 1, 1, 64, 45, true, '2026-08-24 10:10:00', 100, 'LOG_POINT', 'DOC-HIST-03', 45.0, 892.4, 'TRAIL_NODE', ST_Transform(ST_SetSRID(ST_MakePoint(32.8542, 39.9208), 4326), 5257), 'Geçmiş nokta 3', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_calisma_bolgeleri (id, bolge_adi, bolge_kodu, bolge_tipi_id, renk_kodu, max_hiz_limiti, aciklama, data_quality, status_code, docs, area, perimeter, oda_base_elevation, the_geom, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 'Merkez Operasyon Bölgesi', 'BLG-MRKZ', 1, '#3B82F6', 70, 'Çankaya - Kızılay ana çalışma alanı', 100, 'ACTIVE_GEOFENCE', 'DOC-GEO-01', 7850000.5, 11200.0, 890.0, ST_Transform(ST_SetSRID(ST_GeomFromText('POLYGON((32.8400 39.9100, 32.8700 39.9100, 32.8700 39.9350, 32.8400 39.9350, 32.8400 39.9100))'), 4326), 5257), 'Ana operasyon poligonu', 1, 1, current_timestamp, 1, current_timestamp),
(2, 'Batı Şantiye Sahası', 'BLG-BATI', 1, '#10B981', 50, 'Eskişehir Yolu - Bilkent çalışma sahası', 100, 'ACTIVE_GEOFENCE', 'DOC-GEO-02', 12400000.0, 14600.0, 930.0, ST_Transform(ST_SetSRID(ST_GeomFromText('POLYGON((32.7200 39.8600, 32.7600 39.8600, 32.7600 39.8900, 32.7200 39.8900, 32.7200 39.8600))'), 4326), 5257), 'Şantiye ve depo alanı', 1, 1, current_timestamp, 1, current_timestamp),
(3, 'Merkez Garaj Güvenlik Alanı', 'BLG-GRJ', 2, '#F59E0B', 30, 'Araç park ve lojistik merkez alanı', 100, 'ACTIVE_GEOFENCE', 'DOC-GEO-03', 3150000.0, 7800.0, 865.0, ST_Transform(ST_SetSRID(ST_GeomFromText('POLYGON((32.8150 39.9400, 32.8350 39.9400, 32.8350 39.9550, 32.8150 39.9550, 32.8150 39.9400))'), 4326), 5257), 'Maksimum 30 kmh hız sınırı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_rota_gecmisi (id, arac_id, gorev_id, toplam_mesafe_km, ortalama_hiz_kmh, baslangic_zamani, bitis_zamani, data_quality, status_code, docs, length, slope, oda_from_elevation, oda_to_elevation, the_geom, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 1, 1, 14.8, 52, '2026-08-24 08:30:00', '2026-08-24 09:15:00', 99, 'RECORDED_ROUTE', 'DOC-ROTA-01', 14820.0, 2.4, 875.0, 892.4, ST_Transform(ST_SetSRID(ST_GeomFromText('LINESTRING(32.8100 39.9000, 32.8250 39.9080, 32.8420 39.9150, 32.8542 39.9208)'), 4326), 5257), 'Sabah denetim rota izi', 1, 1, current_timestamp, 1, current_timestamp),
(2, 2, 2, 22.4, 46, '2026-08-24 07:15:00', '2026-08-24 08:05:00', 98, 'RECORDED_ROUTE', 'DOC-ROTA-02', 22450.0, 1.8, 910.0, 875.1, ST_Transform(ST_SetSRID(ST_GeomFromText('LINESTRING(32.7400 39.8800, 32.7600 39.8950, 32.7845 39.9056)'), 4326), 5257), 'Servis ring güzergahı', 1, 1, current_timestamp, 1, current_timestamp);

INSERT INTO askicbs_gorev_noktalari (id, gorev_id, sira_no, nokta_adi, varis_zamani, ayrilis_zamani, ziyaret_edildi_mi, data_quality, status_code, docs, oda_angle, oda_base_elevation, node_type_code, the_geom, notes, row_status, create_uid, create_date, write_uid, write_date) VALUES
(1, 1, 1, 'Çankaya Altyapı İstasyonu', '2026-08-24 08:45:00', '2026-08-24 09:10:00', true, 100, 'COMPLETED', 'DOC-WP-01', 0.0, 889.5, 'WAYPOINT', ST_Transform(ST_SetSRID(ST_MakePoint(32.8420, 39.9150), 4326), 5257), '1. Kontrol noktası tamamlandı', 1, 1, current_timestamp, 1, current_timestamp),
(2, 1, 2, 'Kızılay Bölge Dağıtım Panosu', NULL, NULL, false, 100, 'PENDING', 'DOC-WP-02', 0.0, 892.4, 'WAYPOINT', ST_Transform(ST_SetSRID(ST_MakePoint(32.8542, 39.9208), 4326), 5257), '2. Kontrol noktası hedefi', 1, 1, current_timestamp, 1, current_timestamp),
(3, 3, 1, 'Bilkent Batı Trafo Sahası', '2026-08-24 10:05:00', NULL, true, 100, 'IN_PROGRESS', 'DOC-WP-03', 0.0, 940.0, 'WAYPOINT', ST_Transform(ST_SetSRID(ST_MakePoint(32.7350, 39.8710), 4326), 5257), 'Arıza müdahalesi devam ediyor', 1, 1, current_timestamp, 1, current_timestamp);
