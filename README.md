# 符文大地英雄圖鑑（Astro + GitHub Pages 免費版）

以 **Astro** 建置的靜態英雄聯盟角色背景查詢網站，內建：
- **英雄總覽與別名搜尋**：支援繁中名、英文名與玩家俗稱搜尋、地區篩選。
- **自動生成角色專屬頁**：讀取 `src/data/champions.json` 自動產出所有英雄獨立頁面。
- **立體動態立繪（`LiveSplash.astro`）**：預設提供 3D 滑鼠視差＋海克斯氛圍粒子動態，並內建 Three.js WebGL 2.5D 深度圖位移 Shader；放入深度圖後自動升級。
- **互動關係圖譜（`RelationGraph.astro`）**：使用 Cytoscape.js 呈現角色頁局部關聯圖與全角色互動總覽圖。
- **Riot Legal Jibber Jabber 合規頁尾**與 **GitHub Pages 全自動部署設定**。

## 1. 本機預覽（需先安裝 Node.js 20+）

在專案資料夾開啟終端機（PowerShell）：

```powershell
npm install
npm run dev
```

啟動後在瀏覽器開啟 `http://localhost:4321`。

## 2. 免費發布到 GitHub Pages

1. 在 GitHub 建立一個 **公開（Public）** 儲存庫（例如 `lol-lore-atlas`）。
2. 在專案資料夾執行以下指令推送程式碼：

```powershell
git init
git add .
git commit -m "Initial Astro LoL lore site"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<你的儲存庫名稱>.git
git push -u origin main
```

3. 到 GitHub 儲存庫頁面 → **Settings** → **Pages** → **Build and deployment** 的 **Source** 選擇 **GitHub Actions**。
4. 等待約 1 分鐘建置完成，即可透過 `https://<你的帳號>.github.io/<你的儲存庫名稱>/` 瀏覽網站。之後每次 `git push` 都會自動更新。

## 3. 如何擴充英雄與升級 2.5D 深度圖立繪

- **新增或編輯資料**：直接編輯 `src/data/champions.json`、`src/data/relationships.json`、`src/data/stories.json`。
- **一鍵抓全英雄基礎資料**：執行 `npm run fetch-ddragon`，會從 Riot 官方 Data Dragon 抓回最新版繁中全英雄名單到 `src/data/ddragon-champions-raw.json` 供整理匯入。
- **啟用真實 2.5D 深度圖立繪**：
  1. 用免費開源工具（如 Depth Anything V2）將英雄原畫產生灰階深度圖並壓縮成 WebP（建議放在 `public/depth/jinx.webp`）。
  2. 在 `src/data/champions.json` 對應角色的 `depthMapPath` 填入 `"depth/jinx.webp"`，網頁就會自動切換為 Three.js 2.5D 深度位移模式。
