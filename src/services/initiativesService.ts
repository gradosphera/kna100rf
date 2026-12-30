const RAW_URL =
  'https://raw.githubusercontent.com/gradosphera/kms-100-forum/refs/heads/main/data/initiatives.json';

const CORS_PROXY =
  'https://api.allorigins.win/raw?url=' + encodeURIComponent(RAW_URL);

async function fetchWithFallback(url: string): Promise<Response> {
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    if (res.ok) return res;
    // Fall through to proxy
  } catch {
    // Fall through to proxy
  }
  return fetch(CORS_PROXY, { headers: { 'Cache-Control': 'no-cache' } });
}

// ─── Типы данных ───

export interface InitiativeMeta {
  exported_at: string;
  count: number;
}

export interface RawInitiative {
  id: number;
  external_uid: string;
  track: string;
  title: string;
  location_audience: string;
  expected_result: string;
  target_year: string | null;
  moderator_status: string;
  moderator_note: string | null;
  ton_wallet: string | null;
  reward_status: string;
  created_at: string;
}

export interface InitiativesResponse {
  meta: InitiativeMeta;
  initiatives: RawInitiative[];
}

export interface NormalizedInitiative {
  id: number;
  external_uid: string;
  track: string;
  title: string;
  location_audience: string;
  expected_result: string;
  target_year: string | null;
  moderator_status: string;
  moderator_note: string | null;
  ton_wallet: string | null;
  reward_status: string;
  created_at: string;
}

// ─── Маппинг треков ───

const TRACK_MAP: Record<string, string | null> = {
  blagoustroystvo: 'landscaping',
  landscaping: 'landscaping',
  infopolicy: 'info_policy',
  'info_policy': 'info_policy',
  routes: 'routes',
  events: 'events',
};

export function normalizeTrack(rawTrack: string): string | null {
  return TRACK_MAP[rawTrack.trim().toLowerCase()] ?? null;
}

// ─── Нормализация данных ───

function trimStr(value: string): string {
  return value.trim();
}

function processInitiatives(data: InitiativesResponse): NormalizedInitiative[] {
  const { meta, initiatives } = data;

  return initiatives
    .map((item) => {
      const track = normalizeTrack(item.track);
      if (!track) return null;
      if (item.moderator_status.trim() !== 'approved') return null;

      return {
        id: item.id,
        external_uid: item.external_uid,
        track,
        title: trimStr(item.title),
        location_audience: trimStr(item.location_audience),
        expected_result: trimStr(item.expected_result),
        target_year: item.target_year ? trimStr(item.target_year) : null,
        moderator_status: item.moderator_status,
        moderator_note: item.moderator_note,
        ton_wallet: item.ton_wallet,
        reward_status: item.reward_status,
        created_at: item.created_at,
      };
    })
    .filter((item): item is NormalizedInitiative => item !== null)
    .sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}

// ─── Загрузка ───

let cache: { data: InitiativesResponse; timestamp: number } | null = null;
const CACHE_TTL = 15 * 60 * 1000; // 15 минут

export async function fetchInitiatives(): Promise<{
  meta: InitiativeMeta;
  initiatives: NormalizedInitiative[];
}> {
  const now = Date.now();
  if (cache && now - cache.timestamp < CACHE_TTL) {
    const processed = processInitiatives(cache.data);
    return { meta: cache.data.meta, initiatives: processed };
  }

  const response = await fetchWithFallback(RAW_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch initiatives: ${response.status} ${response.statusText}`);
  }

  // CORS proxy wraps response in { contents: "..." }
  const wrapper = await response.json();
  const data: InitiativesResponse = wrapper.contents
    ? JSON.parse(wrapper.contents)
    : wrapper;

  cache = { data, timestamp: now };

  const processed = processInitiatives(data);
  return { meta: data.meta, initiatives: processed };
}
