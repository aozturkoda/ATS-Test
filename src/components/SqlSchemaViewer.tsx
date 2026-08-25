import React, { useState } from 'react';
import {
  Database,
  Copy,
  Check,
  Table,
  Shield,
  FileCode,
  Sparkles
} from 'lucide-react';

interface SqlSchemaViewerProps {
  onClose?: () => void;
}

export const SqlSchemaViewer: React.FC<SqlSchemaViewerProps> = () => {
  const [copied, setCopied] = useState(false);
  const [activeSchemaTab, setActiveSchemaTab] = useState<'raw' | 'tables' | 'spatial'>('raw');

  const rawSql = `-- ==============================================================================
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
CREATE INDEX idx_askicbs_gorev_noktalari_geom ON askicbs_gorev_noktalari USING GIST (the_geom);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawSql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#11141B] border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Oda Platformu / PostGIS (v17) Veritabanı Şeması</span>
              <span className="bg-blue-950/40 text-blue-400 border border-blue-800/60 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                askicbs_*
              </span>
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              18 Tablo (askicbs_), 7 Zorunlu Standart Kolon, SRID:5257 PostGIS Mekansal İndeksleri
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Kopyalandı!' : 'SQL Scriptini Kopyala'}</span>
          </button>
        </div>
      </div>

      {/* View Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSchemaTab('raw')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeSchemaTab === 'raw'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-400 hover:bg-[#0A0C10]'
          }`}
        >
          <FileCode className="w-3.5 h-3.5" />
          <span>Tam SQL Scripti (sqlScripts.sql)</span>
        </button>

        <button
          onClick={() => setActiveSchemaTab('tables')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeSchemaTab === 'tables'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-400 hover:bg-[#0A0C10]'
          }`}
        >
          <Table className="w-3.5 h-3.5" />
          <span>18 Tablo & Oda Kolon Yapısı</span>
        </button>

        <button
          onClick={() => setActiveSchemaTab('spatial')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeSchemaTab === 'spatial'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
              : 'text-slate-400 hover:bg-[#0A0C10]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>PostGIS (SRID:5257) Mekansal Detaylar</span>
        </button>
      </div>

      {/* Raw SQL Script View */}
      {activeSchemaTab === 'raw' && (
        <div className="relative bg-[#0A0C10] rounded-xl border border-slate-800 overflow-hidden">
          <div className="bg-[#11141B] px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>/sqlScripts.sql</span>
            <span>Oda Platformu - PostgreSQL 17 + PostGIS (askicbs_*)</span>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[500px] overflow-y-auto leading-relaxed selection:bg-blue-600 selection:text-white">
            {rawSql}
          </pre>
        </div>
      )}

      {/* Tables Overview */}
      {activeSchemaTab === 'tables' && (
        <div className="space-y-3 text-xs">
          <div className="bg-[#0A0C10] p-3.5 rounded-xl border border-slate-800 text-slate-300">
            <h4 className="font-bold text-sm text-white mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span>7 Zorunlu Standart Kolon + Oda Platform Kolonları</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 font-mono text-[11px]">
              <div className="bg-[#11141B] p-2 rounded border border-slate-800">
                <span className="text-blue-400 block font-bold">id</span>
                <span className="text-slate-400">serial primary key</span>
              </div>
              <div className="bg-[#11141B] p-2 rounded border border-slate-800">
                <span className="text-blue-400 block font-bold">notes</span>
                <span className="text-slate-400">text</span>
              </div>
              <div className="bg-[#11141B] p-2 rounded border border-slate-800">
                <span className="text-blue-400 block font-bold">row_status</span>
                <span className="text-slate-400">integer default 1 (Soft delete)</span>
              </div>
              <div className="bg-[#11141B] p-2 rounded border border-slate-800">
                <span className="text-blue-400 block font-bold">create_uid / write_uid</span>
                <span className="text-slate-400">integer</span>
              </div>
            </div>
            <div className="mt-2 text-slate-400 text-[11px]">
              <span className="text-amber-400 font-semibold">Oda Ek Kolonları: </span>
              LISTE tablolarında <code className="text-blue-300">rank, icon</code>;
              DATA tablolarında <code className="text-blue-300">name, docs, gis_feature_entity, gis_feature_id, datevalue</code>;
              GEOMETRI tablolarında <code className="text-blue-300">data_quality, status_code, docs, oda_angle, oda_base_elevation, vb.</code>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Liste Tabloları */}
            <div className="bg-[#0A0C10] p-3.5 rounded-xl border border-slate-800">
              <span className="font-bold text-green-400 block mb-1 font-mono">1. LISTE TABLOLARI (6 Adet)</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono">
                <li>askicbs_arac_tipi</li>
                <li>askicbs_arac_durumu</li>
                <li>askicbs_personel_unvani</li>
                <li>askicbs_gorev_durumu</li>
                <li>askicbs_bolge_tipi</li>
                <li>askicbs_alarm_tipi</li>
              </ul>
            </div>

            {/* Data Tabloları */}
            <div className="bg-[#0A0C10] p-3.5 rounded-xl border border-slate-800">
              <span className="font-bold text-blue-400 block mb-1 font-mono">2. DATA TABLOLARI (7 Adet)</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono">
                <li>askicbs_personeller</li>
                <li>askicbs_araclar</li>
                <li>askicbs_surucu_arac_eslesme</li>
                <li>askicbs_gorevler</li>
                <li>askicbs_arac_bakimlari</li>
                <li>askicbs_yakit_alimlar</li>
                <li>askicbs_alarmlar</li>
              </ul>
            </div>

            {/* Geometri Tabloları */}
            <div className="bg-[#0A0C10] p-3.5 rounded-xl border border-slate-800">
              <span className="font-bold text-indigo-400 block mb-1 font-mono">3. GEOMETRI TABLOLARI (5 Adet)</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono">
                <li>askicbs_arac_canli_konum (POINT)</li>
                <li>askicbs_arac_konum_gecmisi (POINT)</li>
                <li>askicbs_calisma_bolgeleri (POLYGON)</li>
                <li>askicbs_rota_gecmisi (LINESTRING)</li>
                <li>askicbs_gorev_noktalari (POINT)</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Spatial Details */}
      {activeSchemaTab === 'spatial' && (
        <div className="space-y-3 text-xs bg-[#0A0C10] p-4 rounded-xl border border-slate-800 text-slate-300">
          <h3 className="font-bold text-white text-sm mb-1">PostGIS SRID:5257 Projeksiyonu ve Oda CBS Standartları</h3>
          <p className="text-slate-400 leading-relaxed mb-3">
            Tüm mekansal nesneler EPSG:4326 (WGS84 GPS Enlem/Boylam) formatından TUREF / TM30 (SRID:5257) yerel projeksiyonuna dönüştürülerek depolanır ve GIST uzamsal indeksleri (R-Tree tabanlı) ile sorgulanır.
          </p>

          <div className="space-y-2 font-mono text-[11px]">
            <div className="bg-[#11141B] p-2.5 rounded border border-slate-800">
              <span className="text-blue-400 font-bold block mb-1">Nokta Geometrisi Ekleme:</span>
              <code>SELECT AddGeometryColumn(&apos;public&apos;,&apos;askicbs_arac_canli_konum&apos;,&apos;the_geom&apos;,5257,&apos;POINT&apos;,2);</code>
            </div>
            <div className="bg-[#11141B] p-2.5 rounded border border-slate-800">
              <span className="text-blue-400 font-bold block mb-1">WGS84 Dönüşümü ile INSERT:</span>
              <code>the_geom = ST_Transform(ST_SetSRID(ST_MakePoint(32.8542, 39.9208), 4326), 5257)</code>
            </div>
            <div className="bg-[#11141B] p-2.5 rounded border border-slate-800">
              <span className="text-blue-400 font-bold block mb-1">GIST Uzamsal İndeks:</span>
              <code>CREATE INDEX idx_askicbs_arac_canli_konum_geom ON askicbs_arac_canli_konum USING GIST (the_geom);</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
