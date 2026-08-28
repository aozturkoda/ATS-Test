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
import {
  initialAracTipleri,
  initialAracDurumlari,
  initialPersonelUnvanlari,
  initialGorevDurumlari,
  initialBolgeTipleri,
  initialAlarmTipleri,
  initialPersoneller,
  initialAraclar,
  initialSurucuAracEslesme,
  initialGorevler,
  initialAracBakimlari,
  initialYakitAlimlar,
  initialAlarmlar,
  initialAracCanliKonum,
  initialAracKonumGecmisi,
  initialCalismaBolgeleri,
  initialRotaGecmisi,
  initialGorevNoktalari,
} from './mockData';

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

// Helper to simulate asynchronous backend call delay
const simulateDelay = async <T>(data: T): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, 30));
  return data;
};

// ------------------------------------------------------------------------------
// 1. ARAC TIPI (askicbs_arac_tipi)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 2. ARAC DURUMU (askicbs_arac_durumu)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 3. PERSONEL UNVANI (askicbs_personel_unvani)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 4. GOREV DURUMU (askicbs_gorev_durumu)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 5. BOLGE TIPI (askicbs_bolge_tipi)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 6. ALARM TIPI (askicbs_alarm_tipi)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 7. PERSONELLER (askicbs_personeller)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 8. ARACLAR (askicbs_araclar)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 9. SURUCU ARAC ESLESME (askicbs_surucu_arac_eslesme)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 10. GOREVLER (askicbs_gorevler)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 11. ARAC BAKIMLARI (askicbs_arac_bakimlari)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 12. YAKIT ALIMLAR (askicbs_yakit_alimlar)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 13. ALARMLAR (askicbs_alarmlar)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 14. ARAC CANLI KONUM (askicbs_arac_canli_konum)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 15. ARAC KONUM GECMISI (askicbs_arac_konum_gecmisi)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 16. CALISMA BOLGELERI (askicbs_calisma_bolgeleri)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 17. ROTA GECMISI (askicbs_rota_gecmisi)
// ------------------------------------------------------------------------------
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

// ------------------------------------------------------------------------------
// 18. GOREV NOKTALARI (askicbs_gorev_noktalari)
// ------------------------------------------------------------------------------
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
