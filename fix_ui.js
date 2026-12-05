const fs = require("fs");
const f = "ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js";
let code = fs.readFileSync(f, "utf8");

// 1. 移除「刺客 🔒」按鈕上的鎖頭與 soon 狀態
code = code.replace(/soon(\$\{e===Iu\?" active":""\}" data-job="\$\{Iu\}">\$\{s\?La\(s,a\.look\.gender\):d\("2° job"\)\})\s*<span class="tree-lock">🔒<\/span>/, '$1 ★');

// 2. 把「三棵天賦樹即將推出...」換成已解鎖二轉主動技能說明
code = code.replace(
  /d\("Sus tres árboles llegarán pronto[^)]+\):d\("Se abren al subir a 2° job[^)]+\)/,
  '"✨ 二轉專屬主動技能已全面解鎖！進關卡升級三選一即可抽取施放（音速投擲、無影之牙、暴風雪、螺旋刺擊、阿修羅霸凰拳等），且盜賊/一轉天賦完全保留！"'
);

// 3. 把下面三欄的「??? 🔒」改成二轉奧義展示標題（移除鎖頭）
code = code.replace(/<b>\?\?\?<\/b><span class="pts"><\/span>/g, '<b>二轉奧義已解鎖</b><span class="pts">★</span>');

fs.writeFileSync(f, code, "utf8");
console.log("✅ 已成功將「刺客 🔒」與三欄「??? 🔒」全部解鎖更新！");
