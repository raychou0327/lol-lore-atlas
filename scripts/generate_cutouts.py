"""
免費 AI 自動去背腳本：
自動讀取 src/data/champions.json，從 Riot Data Dragon 下載：
1. 橫幅原畫（splash）→ 去背存至 public/cutouts/<id>.webp（供角色介紹頁滿版立體立繪使用）
2. 直式角色圖（loading）→ 去背存至 public/cutouts-card/<id>.webp（供英雄總覽 6 欄卡片 3D 預覽使用）
並自動回寫 cutoutPath 與 cardCutoutPath 到 champions.json。

執行：
    py scripts/generate_cutouts.py
"""
import io
import json
from pathlib import Path
import requests
from PIL import Image, ImageEnhance
from rembg import remove

DATA_FILE = Path("src/data/champions.json")
SPLASH_OUT_DIR = Path("public/cutouts")
CARD_OUT_DIR = Path("public/cutouts-card")
SPLASH_OUT_DIR.mkdir(parents=True, exist_ok=True)
CARD_OUT_DIR.mkdir(parents=True, exist_ok=True)


def cutout_and_save(url: str, out_file: Path, label: str) -> bool:
    if out_file.exists():
        return True
    print(f"[{label}] 下載並 AI 去背中...")
    resp = requests.get(url, timeout=30)
    if resp.status_code != 200:
        print(f"  跳過 {label}（HTTP {resp.status_code}）")
        return False

    cut_bytes = remove(resp.content)
    img = Image.open(io.BytesIO(cut_bytes)).convert("RGBA")

    rgb, alpha = img.convert("RGB"), img.getchannel("A")
    rgb = ImageEnhance.Contrast(rgb).enhance(1.14)
    rgb = ImageEnhance.Color(rgb).enhance(1.08)
    img = Image.merge("RGBA", (*rgb.split(), alpha))

    img.save(out_file, "WEBP", quality=86, method=6)
    print(f"  已輸出：{out_file}")
    return True


def main():
    champions = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    updated = 0

    for champ in champions:
        cid = champ["id"]
        key = champ["ddragonKey"]

        splash_url = f"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/{key}_0.jpg"
        loading_url = f"https://ddragon.leagueoflegends.com/cdn/img/champion/loading/{key}_0.jpg"

        if cutout_and_save(splash_url, SPLASH_OUT_DIR / f"{cid}.webp", f"{cid}-splash"):
            champ["cutoutPath"] = f"cutouts/{cid}.webp"

        if cutout_and_save(loading_url, CARD_OUT_DIR / f"{cid}.webp", f"{cid}-card"):
            champ["cardCutoutPath"] = f"cutouts-card/{cid}.webp"

        updated += 1

    DATA_FILE.write_text(json.dumps(champions, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"完成！共更新 {updated} 位英雄的滿版與卡片去背立體圖設定。")


if __name__ == "__main__":
    main()
