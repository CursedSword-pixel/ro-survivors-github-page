const fs = require("fs");

const files = [
  "ro-survivors-frontend-2026-12-02/index.html",
  "ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js",
  "ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js"
];

let totalReplaced = 0;

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let content = fs.readFileSync(f, "utf8");
  const orig = content;

  // 1. 移除作者名稱、Discord 帳號、官方信箱與原網域
  content = content.replace(/@Reven4ntDiscord/gi, "");
  content = content.replace(/Reven4nt/gi, "Personal Mod");
  content = content.replace(/hello@ro-survivors\.com/gi, "");
  content = content.replace(/https?:\/\/(www\.)?ro-survivors\.com/gi, "");
  content = content.replace(/ro-survivors\.com/gi, "Offline Edition");

  // 2. 清理頁尾與社群連結文字（包含繁中、簡中、英文、西文翻譯）
  content = content.replace(/·\s*同人遊戲作者\s*Personal Mod/g, "");
  content = content.replace(/·\s*同人游戏作者\s*Personal Mod/g, "");
  content = content.replace(/·\s*Fan game by\s*Personal Mod/gi, "");
  content = content.replace(/·\s*Fan game por\s*Personal Mod/gi, "");
  content = content.replace(/同人遊戲作者\s*Personal Mod/g, "");
  content = content.replace(/Fan game by\s*Personal Mod/gi, "");
  content = content.replace(/Fan game por\s*Personal Mod/gi, "");

  // 3. 隱藏頁面上的 Discord 社群按鈕與製作名單（Credits）連結樣式
  if (f.endsWith("index.html")) {
    const hideCss = `<style>
      a[href*="discord"], a[href*="ro-survivors"], .discord-link, .credits-btn { display: none !important; }
    </style>`;
    if (!content.includes("a[href*=\"discord\"]")) {
      content = content.replace("</head>", hideCss + "</head>");
    }
    // 同步推進快取版本號，確保手機立刻載入無作者資訊的最新版
    content = content.replace(/reloaded_v21/g, "reloaded_v22");
    content = content.replace(/v=210/g, "v=220");
    content = content.replace(/MOD v2\.1 二轉全開\+滿掉寶/g, "MOD v2.2 私人修改版");
  }

  if (content !== orig) {
    fs.writeFileSync(f, content, "utf8");
    console.log("✅ 已清理檔案中的作者資訊:", f);
    totalReplaced++;
  }
}

console.log(`🎉 清理完成！共更新 ${totalReplaced} 個檔案。`);
