export const DDRAGON_VERSION = '16.24.1';
const DDRAGON_BASE = 'https://ddragon.leagueoflegends.com/cdn';

export function getSplashUrl(ddragonKey: string, skinNum = 0): string {
  return `${DDRAGON_BASE}/img/champion/splash/${ddragonKey}_${skinNum}.jpg`;
}

export function getLoadingUrl(ddragonKey: string, skinNum = 0): string {
  return `${DDRAGON_BASE}/img/champion/loading/${ddragonKey}_${skinNum}.jpg`;
}

export function getAvatarUrl(ddragonKey: string): string {
  return `${DDRAGON_BASE}/${DDRAGON_VERSION}/img/champion/${ddragonKey}.png`;
}
