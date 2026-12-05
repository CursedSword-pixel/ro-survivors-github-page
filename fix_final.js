const fs = require("fs");

// 1. 修改 main-B5fPZH1M.js：解鎖二轉職業 Job 等級上限 (Wi 函數)
const mainPath = "ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js";
let mainCode = fs.readFileSync(mainPath, "utf8");
if (mainCode.includes("function Wi(") && !mainCode.includes("/* WI_2ND_UNLOCKED */")) {
  mainCode = mainCode.replace("function Wi(", "function Wi(/* WI_2ND_UNLOCKED */a){if(_e(a)?.rank===2)return 50;}function _Wi_orig(");
  fs.writeFileSync(mainPath, mainCode, "utf8");
  console.log("✅ [1/2] 已解鎖所有二轉職業 Job 等級上限 (Lv 50)！");
} else {
  console.log("ℹ️ [1/2] Wi 函數已處理過或位置不同");
}

// 2. 修改 index.html：強制註銷舊 Service Worker、清除快取，並在左上角顯示 MOD v2.1
const idxPath = "ro-survivors-frontend-2026-12-02/index.html";
let html = fs.readFileSync(idxPath, "utf8");

const nukeCacheScript = `<script>
(async function(){
  if('serviceWorker' in navigator){
    const regs = await navigator.serviceWorker.getRegistrations();
    for(let r of regs){ await r.unregister(); }
  }
  if('caches' in window){
    const keys = await caches.keys();
    for(let k of keys){ await caches.delete(k); }
  }
  if(!sessionStorage.getItem('reloaded_v21')){
    sessionStorage.setItem('reloaded_v21', '1');
    location.reload(true);
  }
})();
</script>`;

if (!html.includes("reloaded_v21")) {
  html = html.replace("<head>", "<head>" + nukeCacheScript);
}

html = html.replace(/main-B5fPZH1M\.js(\?v=\d+)?/g, "main-B5fPZH1M.js?v=210");
html = html.replace(/soul_linker-JI7_ZzFw\.js(\?v=\d+)?/g, "soul_linker-JI7_ZzFw.js?v=210");
html = html.replace(/MOD v2\.0 二轉解鎖版/g, "MOD v2.1 二轉全開+滿掉寶");

fs.writeFileSync(idxPath, html, "utf8");
console.log("✅ [2/2] 已寫入強制清快取腳本並更新為 MOD v2.1！");
