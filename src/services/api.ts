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
import * as mockApi from './mockApi';

// ------------------------------------------------------------------------------
// Config Resolution (Dual Mode: REST API or Local Mock)
// ------------------------------------------------------------------------------

interface ApiConfig {
  token: string | null;
  appSlug: string | null;
  apiBase: string;
  isRealMode: boolean;
}

export function getApiConfig(): ApiConfig {
  const token =
    (typeof localStorage !== 'undefined'
      ? localStorage.getItem('oda_share_api_token')
      : null) ||
    (import.meta.env.VITE_ODA_TOKEN as string | undefined) ||
    null;

  let pathSlug: string | null = null;
  if (typeof window !== 'undefined' && window.location && window.location.pathname) {
    const parts = window.location.pathname.split('/').filter(Boolean);
    if (parts.length > 0) {
      pathSlug = parts[0];
    }
  }

  const appSlug =
    (import.meta.env.VITE_ODA_APP as string | undefined) || pathSlug || null;

  const apiBase = (
    (import.meta.env.VITE_ODA_API_BASE as string | undefined) ||
    '/oda_share_api/ai_rest'
  ).replace(/\/+$/, '');

  const isRealMode = Boolean(token && appSlug);

  return {
    token,
    appSlug,
    apiBase,
    isRealMode,
  };
}

// ------------------------------------------------------------------------------
// HTTP Client Helper for Oda Platform REST API
// ------------------------------------------------------------------------------

function stripSystemFields<T extends Record<string, any>>(data: T): Record<string, any> {
  const clean: Record<string, any> = {};
  for (const key of Object.keys(data)) {
    if (
      key !== 'id' &&
      key !== 'create_uid' &&
      key !== 'create_date' &&
      key !== 'write_uid' &&
      key !== 'write_date'
    ) {
      clean[key] = data[key];
    }
  }
  return clean;
}

async function requestApi<T>(
  entity: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    id?: number;
    params?: Record<string, string | number | boolean | undefined>;
    body?: any;
  } = {}
): Promise<T> {
  const config = getApiConfig();
  if (!config.isRealMode) {
    throw new Error('Real REST API is not configured.');
  }

  const { method = 'GET', id, params, body } = options;
  let url = `${config.apiBase}/${config.appSlug}/${entity}`;
  if (id !== undefined) {
    url += `/${id}`;
  }

  if (params) {
    const searchParams = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null) {
        searchParams.append(k, String(v));
      }
    }
    const qs = searchParams.toString();
    if (qs) {
      url += (url.includes('?') ? '&' : '?') + qs;
    }
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${config.token}`,
  };

  const init: RequestInit = {
    method,
    headers,
  };

  if (body !== undefined && method !== 'GET') {
    headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  const response = await fetch(url, init);

  if (response.status === 401) {
    let errorDetail = 'Oturumunuz sona erdi, sayfayı yenileyin';
    try {
      const errJson = await response.json();
      if (errJson.error) errorDetail = errJson.error;
    } catch {
      // ignore
    }
    throw new Error(`401 Unauthorized: ${errorDetail}`);
  }

  if (!response.ok) {
    let errorDetail = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const errJson = await response.json();
      if (errJson.error) errorDetail = errJson.error;
    } catch {
      // ignore
    }
    throw new Error(errorDetail);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as T;
}

// ------------------------------------------------------------------------------
// Generic CRUD Factory for Entities
// ------------------------------------------------------------------------------

async function fetchList<T>(entity: string, fallbackFn: () => Promise<T[]>): Promise<T[]> {
  const config = getApiConfig();
  if (config.isRealMode) {
    return requestApi<T[]>(entity, { method: 'GET' });
  }
  return fallbackFn();
}

async function fetchById<T>(
  entity: string,
  id: number,
  fallbackFn: (id: number) => Promise<T | null>
): Promise<T | null> {
  const config = getApiConfig();
  if (config.isRealMode) {
    try {
      return await requestApi<T>(entity, { method: 'GET', id });
    } catch (err: any) {
      if (err.message && err.message.includes('404')) {
        return null;
      }
      throw err;
    }
  }
  return fallbackFn(id);
}

async function createRecord<T>(
  entity: string,
  data: any,
  fallbackFn: (data: any) => Promise<T>
): Promise<T> {
  const config = getApiConfig();
  if (config.isRealMode) {
    return requestApi<T>(entity, {
      method: 'POST',
      body: stripSystemFields(data),
    });
  }
  return fallbackFn(data);
}

async function updateRecord<T>(
  entity: string,
  id: number,
  data: any,
  fallbackFn: (id: number, data: any) => Promise<T>
): Promise<T> {
  const config = getApiConfig();
  if (config.isRealMode) {
    return requestApi<T>(entity, {
      method: 'PUT',
      id,
      body: stripSystemFields(data),
    });
  }
  return fallbackFn(id, data);
}

async function deleteRecord(
  entity: string,
  id: number,
  fallbackFn: (id: number) => Promise<boolean>
): Promise<boolean> {
  const config = getApiConfig();
  if (config.isRealMode) {
    await requestApi<{ success?: boolean }>(entity, {
      method: 'DELETE',
      id,
    });
    return true;
  }
  return fallbackFn(id);
}

// ------------------------------------------------------------------------------
// 1. ARAC TIPI (askicbs_arac_tipi)
// ------------------------------------------------------------------------------
export async function getAracTipleri(): Promise<AracTipi[]> {
  return fetchList<AracTipi>('arac_tipi', mockApi.getAracTipleri);
}
export const getAskicbsAracTipi = getAracTipleri;

export async function getAracTipiById(id: number): Promise<AracTipi | null> {
  return fetchById<AracTipi>('arac_tipi', id, mockApi.getAracTipiById);
}

export async function createAracTipi(data: Omit<AracTipi, 'id'>): Promise<AracTipi> {
  return createRecord<AracTipi>('arac_tipi', data, mockApi.createAracTipi);
}

export async function updateAracTipi(id: number, data: Partial<AracTipi>): Promise<AracTipi> {
  return updateRecord<AracTipi>('arac_tipi', id, data, mockApi.updateAracTipi);
}

export async function deleteAracTipi(id: number): Promise<boolean> {
  return deleteRecord('arac_tipi', id, mockApi.deleteAracTipi);
}

// ------------------------------------------------------------------------------
// 2. ARAC DURUMU (askicbs_arac_durumu)
// ------------------------------------------------------------------------------
export async function getAracDurumlari(): Promise<AracDurumu[]> {
  return fetchList<AracDurumu>('arac_durumu', mockApi.getAracDurumlari);
}
export const getAskicbsAracDurumu = getAracDurumlari;

export async function getAracDurumuById(id: number): Promise<AracDurumu | null> {
  return fetchById<AracDurumu>('arac_durumu', id, mockApi.getAracDurumuById);
}

export async function createAracDurumu(data: Omit<AracDurumu, 'id'>): Promise<AracDurumu> {
  return createRecord<AracDurumu>('arac_durumu', data, mockApi.createAracDurumu);
}

export async function updateAracDurumu(id: number, data: Partial<AracDurumu>): Promise<AracDurumu> {
  return updateRecord<AracDurumu>('arac_durumu', id, data, mockApi.updateAracDurumu);
}

export async function deleteAracDurumu(id: number): Promise<boolean> {
  return deleteRecord('arac_durumu', id, mockApi.deleteAracDurumu);
}

// ------------------------------------------------------------------------------
// 3. PERSONEL UNVANI (askicbs_personel_unvani)
// ------------------------------------------------------------------------------
export async function getPersonelUnvanlari(): Promise<PersonelUnvani[]> {
  return fetchList<PersonelUnvani>('personel_unvani', mockApi.getPersonelUnvanlari);
}
export const getAskicbsPersonelUnvani = getPersonelUnvanlari;

export async function getPersonelUnvaniById(id: number): Promise<PersonelUnvani | null> {
  return fetchById<PersonelUnvani>('personel_unvani', id, mockApi.getPersonelUnvaniById);
}

export async function createPersonelUnvani(data: Omit<PersonelUnvani, 'id'>): Promise<PersonelUnvani> {
  return createRecord<PersonelUnvani>('personel_unvani', data, mockApi.createPersonelUnvani);
}

export async function updatePersonelUnvani(id: number, data: Partial<PersonelUnvani>): Promise<PersonelUnvani> {
  return updateRecord<PersonelUnvani>('personel_unvani', id, data, mockApi.updatePersonelUnvani);
}

export async function deletePersonelUnvani(id: number): Promise<boolean> {
  return deleteRecord('personel_unvani', id, mockApi.deletePersonelUnvani);
}

// ------------------------------------------------------------------------------
// 4. GOREV DURUMU (askicbs_gorev_durumu)
// ------------------------------------------------------------------------------
export async function getGorevDurumlari(): Promise<GorevDurumu[]> {
  return fetchList<GorevDurumu>('gorev_durumu', mockApi.getGorevDurumlari);
}
export const getAskicbsGorevDurumu = getGorevDurumlari;

export async function getGorevDurumuById(id: number): Promise<GorevDurumu | null> {
  return fetchById<GorevDurumu>('gorev_durumu', id, mockApi.getGorevDurumuById);
}

export async function createGorevDurumu(data: Omit<GorevDurumu, 'id'>): Promise<GorevDurumu> {
  return createRecord<GorevDurumu>('gorev_durumu', data, mockApi.createGorevDurumu);
}

export async function updateGorevDurumu(id: number, data: Partial<GorevDurumu>): Promise<GorevDurumu> {
  return updateRecord<GorevDurumu>('gorev_durumu', id, data, mockApi.updateGorevDurumu);
}

export async function deleteGorevDurumu(id: number): Promise<boolean> {
  return deleteRecord('gorev_durumu', id, mockApi.deleteGorevDurumu);
}

// ------------------------------------------------------------------------------
// 5. BOLGE TIPI (askicbs_bolge_tipi)
// ------------------------------------------------------------------------------
export async function getBolgeTipleri(): Promise<BolgeTipi[]> {
  return fetchList<BolgeTipi>('bolge_tipi', mockApi.getBolgeTipleri);
}
export const getAskicbsBolgeTipi = getBolgeTipleri;

export async function getBolgeTipiById(id: number): Promise<BolgeTipi | null> {
  return fetchById<BolgeTipi>('bolge_tipi', id, mockApi.getBolgeTipiById);
}

export async function createBolgeTipi(data: Omit<BolgeTipi, 'id'>): Promise<BolgeTipi> {
  return createRecord<BolgeTipi>('bolge_tipi', data, mockApi.createBolgeTipi);
}

export async function updateBolgeTipi(id: number, data: Partial<BolgeTipi>): Promise<BolgeTipi> {
  return updateRecord<BolgeTipi>('bolge_tipi', id, data, mockApi.updateBolgeTipi);
}

export async function deleteBolgeTipi(id: number): Promise<boolean> {
  return deleteRecord('bolge_tipi', id, mockApi.deleteBolgeTipi);
}

// ------------------------------------------------------------------------------
// 6. ALARM TIPI (askicbs_alarm_tipi)
// ------------------------------------------------------------------------------
export async function getAlarmTipleri(): Promise<AlarmTipi[]> {
  return fetchList<AlarmTipi>('alarm_tipi', mockApi.getAlarmTipleri);
}
export const getAskicbsAlarmTipi = getAlarmTipleri;

export async function getAlarmTipiById(id: number): Promise<AlarmTipi | null> {
  return fetchById<AlarmTipi>('alarm_tipi', id, mockApi.getAlarmTipiById);
}

export async function createAlarmTipi(data: Omit<AlarmTipi, 'id'>): Promise<AlarmTipi> {
  return createRecord<AlarmTipi>('alarm_tipi', data, mockApi.createAlarmTipi);
}

export async function updateAlarmTipi(id: number, data: Partial<AlarmTipi>): Promise<AlarmTipi> {
  return updateRecord<AlarmTipi>('alarm_tipi', id, data, mockApi.updateAlarmTipi);
}

export async function deleteAlarmTipi(id: number): Promise<boolean> {
  return deleteRecord('alarm_tipi', id, mockApi.deleteAlarmTipi);
}

// ------------------------------------------------------------------------------
// 7. PERSONELLER (askicbs_personeller)
// ------------------------------------------------------------------------------
export async function getPersoneller(): Promise<Personeller[]> {
  return fetchList<Personeller>('personeller', mockApi.getPersoneller);
}
export const getAskicbsPersoneller = getPersoneller;

export async function getPersonelById(id: number): Promise<Personeller | null> {
  return fetchById<Personeller>('personeller', id, mockApi.getPersonelById);
}

export async function createPersonel(data: Omit<Personeller, 'id'>): Promise<Personeller> {
  return createRecord<Personeller>('personeller', data, mockApi.createPersonel);
}

export async function updatePersonel(id: number, data: Partial<Personeller>): Promise<Personeller> {
  return updateRecord<Personeller>('personeller', id, data, mockApi.updatePersonel);
}

export async function deletePersonel(id: number): Promise<boolean> {
  return deleteRecord('personeller', id, mockApi.deletePersonel);
}

// ------------------------------------------------------------------------------
// 8. ARACLAR (askicbs_araclar)
// ------------------------------------------------------------------------------
export async function getAraclar(): Promise<Araclar[]> {
  return fetchList<Araclar>('araclar', mockApi.getAraclar);
}
export const getAskicbsAraclar = getAraclar;

export async function getAracById(id: number): Promise<Araclar | null> {
  return fetchById<Araclar>('araclar', id, mockApi.getAracById);
}

export async function createArac(data: Omit<Araclar, 'id'>): Promise<Araclar> {
  return createRecord<Araclar>('araclar', data, mockApi.createArac);
}

export async function updateArac(id: number, data: Partial<Araclar>): Promise<Araclar> {
  return updateRecord<Araclar>('araclar', id, data, mockApi.updateArac);
}

export async function deleteArac(id: number): Promise<boolean> {
  return deleteRecord('araclar', id, mockApi.deleteArac);
}

// ------------------------------------------------------------------------------
// 9. SURUCU ARAC ESLESME (askicbs_surucu_arac_eslesme)
// ------------------------------------------------------------------------------
export async function getSurucuAracEslesmeleri(): Promise<SurucuAracEslesme[]> {
  return fetchList<SurucuAracEslesme>('surucu_arac_eslesme', mockApi.getSurucuAracEslesmeleri);
}
export const getAskicbsSurucuAracEslesme = getSurucuAracEslesmeleri;

export async function getSurucuAracEslesmeById(id: number): Promise<SurucuAracEslesme | null> {
  return fetchById<SurucuAracEslesme>('surucu_arac_eslesme', id, mockApi.getSurucuAracEslesmeById);
}

export async function createSurucuAracEslesme(data: Omit<SurucuAracEslesme, 'id'>): Promise<SurucuAracEslesme> {
  return createRecord<SurucuAracEslesme>('surucu_arac_eslesme', data, mockApi.createSurucuAracEslesme);
}

export async function updateSurucuAracEslesme(id: number, data: Partial<SurucuAracEslesme>): Promise<SurucuAracEslesme> {
  return updateRecord<SurucuAracEslesme>('surucu_arac_eslesme', id, data, mockApi.updateSurucuAracEslesme);
}

export async function deleteSurucuAracEslesme(id: number): Promise<boolean> {
  return deleteRecord('surucu_arac_eslesme', id, mockApi.deleteSurucuAracEslesme);
}

// ------------------------------------------------------------------------------
// 10. GOREVLER (askicbs_gorevler)
// ------------------------------------------------------------------------------
export async function getGorevler(): Promise<Gorevler[]> {
  return fetchList<Gorevler>('gorevler', mockApi.getGorevler);
}
export const getAskicbsGorevler = getGorevler;

export async function getGorevById(id: number): Promise<Gorevler | null> {
  return fetchById<Gorevler>('gorevler', id, mockApi.getGorevById);
}

export async function createGorev(data: Omit<Gorevler, 'id'>): Promise<Gorevler> {
  return createRecord<Gorevler>('gorevler', data, mockApi.createGorev);
}

export async function updateGorev(id: number, data: Partial<Gorevler>): Promise<Gorevler> {
  return updateRecord<Gorevler>('gorevler', id, data, mockApi.updateGorev);
}

export async function deleteGorev(id: number): Promise<boolean> {
  return deleteRecord('gorevler', id, mockApi.deleteGorev);
}

// ------------------------------------------------------------------------------
// 11. ARAC BAKIMLARI (askicbs_arac_bakimlari)
// ------------------------------------------------------------------------------
export async function getAracBakimlari(): Promise<AracBakimlari[]> {
  return fetchList<AracBakimlari>('arac_bakimlari', mockApi.getAracBakimlari);
}
export const getAskicbsAracBakimlari = getAracBakimlari;

export async function getAracBakimiById(id: number): Promise<AracBakimlari | null> {
  return fetchById<AracBakimlari>('arac_bakimlari', id, mockApi.getAracBakimiById);
}

export async function createAracBakimi(data: Omit<AracBakimlari, 'id'>): Promise<AracBakimlari> {
  return createRecord<AracBakimlari>('arac_bakimlari', data, mockApi.createAracBakimi);
}

export async function updateAracBakimi(id: number, data: Partial<AracBakimlari>): Promise<AracBakimlari> {
  return updateRecord<AracBakimlari>('arac_bakimlari', id, data, mockApi.updateAracBakimi);
}

export async function deleteAracBakimi(id: number): Promise<boolean> {
  return deleteRecord('arac_bakimlari', id, mockApi.deleteAracBakimi);
}

// ------------------------------------------------------------------------------
// 12. YAKIT ALIMLAR (askicbs_yakit_alimlar)
// ------------------------------------------------------------------------------
export async function getYakitAlimlar(): Promise<YakitAlimlar[]> {
  return fetchList<YakitAlimlar>('yakit_alimlar', mockApi.getYakitAlimlar);
}
export const getAskicbsYakitAlimlar = getYakitAlimlar;

export async function getYakitAlimById(id: number): Promise<YakitAlimlar | null> {
  return fetchById<YakitAlimlar>('yakit_alimlar', id, mockApi.getYakitAlimById);
}

export async function createYakitAlim(data: Omit<YakitAlimlar, 'id'>): Promise<YakitAlimlar> {
  return createRecord<YakitAlimlar>('yakit_alimlar', data, mockApi.createYakitAlim);
}

export async function updateYakitAlim(id: number, data: Partial<YakitAlimlar>): Promise<YakitAlimlar> {
  return updateRecord<YakitAlimlar>('yakit_alimlar', id, data, mockApi.updateYakitAlim);
}

export async function deleteYakitAlim(id: number): Promise<boolean> {
  return deleteRecord('yakit_alimlar', id, mockApi.deleteYakitAlim);
}

// ------------------------------------------------------------------------------
// 13. ALARMLAR (askicbs_alarmlar)
// ------------------------------------------------------------------------------
export async function getAlarmlar(): Promise<Alarmlar[]> {
  return fetchList<Alarmlar>('alarmlar', mockApi.getAlarmlar);
}
export const getAskicbsAlarmlar = getAlarmlar;

export async function getAlarmById(id: number): Promise<Alarmlar | null> {
  return fetchById<Alarmlar>('alarmlar', id, mockApi.getAlarmById);
}

export async function createAlarm(data: Omit<Alarmlar, 'id'>): Promise<Alarmlar> {
  return createRecord<Alarmlar>('alarmlar', data, mockApi.createAlarm);
}

export async function updateAlarm(id: number, data: Partial<Alarmlar>): Promise<Alarmlar> {
  return updateRecord<Alarmlar>('alarmlar', id, data, mockApi.updateAlarm);
}

export async function deleteAlarm(id: number): Promise<boolean> {
  return deleteRecord('alarmlar', id, mockApi.deleteAlarm);
}

// ------------------------------------------------------------------------------
// 14. ARAC CANLI KONUM (askicbs_arac_canli_konum)
// ------------------------------------------------------------------------------
export async function getAracCanliKonumlari(): Promise<AracCanliKonum[]> {
  return fetchList<AracCanliKonum>('arac_canli_konum', mockApi.getAracCanliKonumlari);
}
export const getAskicbsAracCanliKonum = getAracCanliKonumlari;

export async function getAracCanliKonumById(id: number): Promise<AracCanliKonum | null> {
  return fetchById<AracCanliKonum>('arac_canli_konum', id, mockApi.getAracCanliKonumById);
}

export async function getAracCanliKonumByAracId(aracId: number): Promise<AracCanliKonum | null> {
  const config = getApiConfig();
  if (config.isRealMode) {
    const list = await requestApi<AracCanliKonum[]>('arac_canli_konum', {
      method: 'GET',
      params: { arac_id: aracId },
    });
    return Array.isArray(list) && list.length > 0 ? list[0] : null;
  }
  return mockApi.getAracCanliKonumByAracId(aracId);
}

export async function createAracCanliKonum(data: Omit<AracCanliKonum, 'id'>): Promise<AracCanliKonum> {
  return createRecord<AracCanliKonum>('arac_canli_konum', data, mockApi.createAracCanliKonum);
}

export async function updateAracCanliKonum(id: number, data: Partial<AracCanliKonum>): Promise<AracCanliKonum> {
  return updateRecord<AracCanliKonum>('arac_canli_konum', id, data, mockApi.updateAracCanliKonum);
}

export async function deleteAracCanliKonum(id: number): Promise<boolean> {
  return deleteRecord('arac_canli_konum', id, mockApi.deleteAracCanliKonum);
}

// ------------------------------------------------------------------------------
// 15. ARAC KONUM GECMISI (askicbs_arac_konum_gecmisi)
// ------------------------------------------------------------------------------
export async function getAracKonumGecmisi(): Promise<AracKonumGecmisi[]> {
  return fetchList<AracKonumGecmisi>('arac_konum_gecmisi', mockApi.getAracKonumGecmisi);
}
export const getAskicbsAracKonumGecmisi = getAracKonumGecmisi;

export async function getAracKonumGecmisiById(id: number): Promise<AracKonumGecmisi | null> {
  return fetchById<AracKonumGecmisi>('arac_konum_gecmisi', id, mockApi.getAracKonumGecmisiById);
}

export async function getAracKonumGecmisiByAracId(aracId: number): Promise<AracKonumGecmisi[]> {
  const config = getApiConfig();
  if (config.isRealMode) {
    return requestApi<AracKonumGecmisi[]>('arac_konum_gecmisi', {
      method: 'GET',
      params: { arac_id: aracId },
    });
  }
  return mockApi.getAracKonumGecmisiByAracId(aracId);
}

export async function createAracKonumGecmisi(data: Omit<AracKonumGecmisi, 'id'>): Promise<AracKonumGecmisi> {
  return createRecord<AracKonumGecmisi>('arac_konum_gecmisi', data, mockApi.createAracKonumGecmisi);
}

export async function updateAracKonumGecmisi(id: number, data: Partial<AracKonumGecmisi>): Promise<AracKonumGecmisi> {
  return updateRecord<AracKonumGecmisi>('arac_konum_gecmisi', id, data, mockApi.updateAracKonumGecmisi);
}

export async function deleteAracKonumGecmisi(id: number): Promise<boolean> {
  return deleteRecord('arac_konum_gecmisi', id, mockApi.deleteAracKonumGecmisi);
}

// ------------------------------------------------------------------------------
// 16. CALISMA BOLGELERI (askicbs_calisma_bolgeleri)
// ------------------------------------------------------------------------------
export async function getCalismaBolgeleri(): Promise<CalismaBolgeleri[]> {
  return fetchList<CalismaBolgeleri>('calisma_bolgeleri', mockApi.getCalismaBolgeleri);
}
export const getAskicbsCalismaBolgeleri = getCalismaBolgeleri;

export async function getCalismaBolgesiById(id: number): Promise<CalismaBolgeleri | null> {
  return fetchById<CalismaBolgeleri>('calisma_bolgeleri', id, mockApi.getCalismaBolgesiById);
}

export async function createCalismaBolgesi(data: Omit<CalismaBolgeleri, 'id'>): Promise<CalismaBolgeleri> {
  return createRecord<CalismaBolgeleri>('calisma_bolgeleri', data, mockApi.createCalismaBolgesi);
}

export async function updateCalismaBolgesi(id: number, data: Partial<CalismaBolgeleri>): Promise<CalismaBolgeleri> {
  return updateRecord<CalismaBolgeleri>('calisma_bolgeleri', id, data, mockApi.updateCalismaBolgesi);
}

export async function deleteCalismaBolgesi(id: number): Promise<boolean> {
  return deleteRecord('calisma_bolgeleri', id, mockApi.deleteCalismaBolgesi);
}

// ------------------------------------------------------------------------------
// 17. ROTA GECMISI (askicbs_rota_gecmisi)
// ------------------------------------------------------------------------------
export async function getRotaGecmisi(): Promise<RotaGecmisi[]> {
  return fetchList<RotaGecmisi>('rota_gecmisi', mockApi.getRotaGecmisi);
}
export const getAskicbsRotaGecmisi = getRotaGecmisi;

export async function getRotaGecmisiById(id: number): Promise<RotaGecmisi | null> {
  return fetchById<RotaGecmisi>('rota_gecmisi', id, mockApi.getRotaGecmisiById);
}

export async function getRotaGecmisiByAracId(aracId: number): Promise<RotaGecmisi[]> {
  const config = getApiConfig();
  if (config.isRealMode) {
    return requestApi<RotaGecmisi[]>('rota_gecmisi', {
      method: 'GET',
      params: { arac_id: aracId },
    });
  }
  return mockApi.getRotaGecmisiByAracId(aracId);
}

export async function createRotaGecmisi(data: Omit<RotaGecmisi, 'id'>): Promise<RotaGecmisi> {
  return createRecord<RotaGecmisi>('rota_gecmisi', data, mockApi.createRotaGecmisi);
}

export async function updateRotaGecmisi(id: number, data: Partial<RotaGecmisi>): Promise<RotaGecmisi> {
  return updateRecord<RotaGecmisi>('rota_gecmisi', id, data, mockApi.updateRotaGecmisi);
}

export async function deleteRotaGecmisi(id: number): Promise<boolean> {
  return deleteRecord('rota_gecmisi', id, mockApi.deleteRotaGecmisi);
}

// ------------------------------------------------------------------------------
// 18. GOREV NOKTALARI (askicbs_gorev_noktalari)
// ------------------------------------------------------------------------------
export async function getGorevNoktalari(): Promise<GorevNoktalari[]> {
  return fetchList<GorevNoktalari>('gorev_noktalari', mockApi.getGorevNoktalari);
}
export const getAskicbsGorevNoktalari = getGorevNoktalari;

export async function getGorevNoktasiById(id: number): Promise<GorevNoktalari | null> {
  return fetchById<GorevNoktalari>('gorev_noktalari', id, mockApi.getGorevNoktasiById);
}

export async function getGorevNoktalariByGorevId(gorevId: number): Promise<GorevNoktalari[]> {
  const config = getApiConfig();
  if (config.isRealMode) {
    const list = await requestApi<GorevNoktalari[]>('gorev_noktalari', {
      method: 'GET',
      params: { gorev_id: gorevId },
    });
    return Array.isArray(list) ? list.sort((a, b) => a.sira_no - b.sira_no) : [];
  }
  return mockApi.getGorevNoktalariByGorevId(gorevId);
}

export async function createGorevNoktasi(data: Omit<GorevNoktalari, 'id'>): Promise<GorevNoktalari> {
  return createRecord<GorevNoktalari>('gorev_noktalari', data, mockApi.createGorevNoktasi);
}

export async function updateGorevNoktasi(id: number, data: Partial<GorevNoktalari>): Promise<GorevNoktalari> {
  return updateRecord<GorevNoktalari>('gorev_noktalari', id, data, mockApi.updateGorevNoktasi);
}

export async function deleteGorevNoktasi(id: number): Promise<boolean> {
  return deleteRecord('gorev_noktalari', id, mockApi.deleteGorevNoktasi);
}

// ------------------------------------------------------------------------------
// Combined `api` Object Export
// ------------------------------------------------------------------------------

export const api = {
  // Config
  getApiConfig,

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
  getAskicbsGorevNoktalari,
};

export default api;
