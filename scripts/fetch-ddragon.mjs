/**
 * 從 Riot Data Dragon 抓取最新版繁體中文（zh_TW）全英雄清單範例腳本。
 * 執行方式：npm run fetch-ddragon
 * 產出檔案：src/data/ddragon-champions-raw.json（供擴充至 170+ 位英雄時參考）
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const VERSIONS_URL = 'https://ddragon.leagueoflegends.com/api/versions.json';

async function main() {
  const versionsRes = await fetch(VERSIONS_URL);
  if (!versionsRes.ok) throw new Error(`無法取得版本清單：${versionsRes.status}`);
  const versions = await versionsRes.json();
  const latest = versions[0];
  console.log(`最新版本：${latest}`);

  const champUrl = `https://ddragon.leagueoflegends.com/cdn/${latest}/data/zh_TW/champion.json`;
  const champRes = await fetch(champUrl);
  if (!champRes.ok) throw new Error(`無法取得英雄清單：${champRes.status}`);
  const json = await champRes.json();

  const list = Object.values(json.data).map((c) => ({
    id: c.id.toLowerCase(),
    ddragonKey: c.id,
    name: c.name,
    title: c.title,
    englishName: c.id,
    aliases: [c.id],
    region: '待分類',
    role: c.tags?.[0] ?? '未知',
    accentColor: '#c89b3c',
    depthMapPath: '',
    quote: '',
    bio: c.blurb,
    highlights: [],
  }));

  const outPath = path.resolve('src/data/ddragon-champions-raw.json');
  await fs.writeFile(outPath, JSON.stringify(list, null, 2), 'utf-8');
  console.log(`已輸出 ${list.length} 位英雄基礎資料至 ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
