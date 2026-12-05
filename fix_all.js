const fs = require("fs");
const f = "ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js";
let code = fs.readFileSync(f, "utf8");
let changes = 0;

// 1. 取消關卡速度對掉寶率的懲罰（遊戲畫面照樣加速，結算掉寶永遠 1x 滿額計算）
if (code.includes("...l>1?{speed:l}:{},")) {
  code = code.replace("...l>1?{speed:l}:{},", "");
  console.log("✅ [1/3] 已取消關卡加速的掉寶率懲罰（開加速照樣 100% 滿掉寶）！");
  changes++;
}

// 2. 移除二轉天賦樹分頁按鈕上的鎖頭圖示與 soon 樣式
const lockBtnOld = `soon\${e===Iu?" active":""}" data-job="\${Iu}">\${s?La(s,a.look.gender):d("2° job")} <span class="tree-lock">🔒</span>`;
const lockBtnNew = `\${e===Iu?" active":""}" data-job="\${Iu}">\${s?La(s,a.look.gender):d("2° job")} ★`;
if (code.includes(lockBtnOld)) {
  code = code.replace(lockBtnOld, lockBtnNew);
  console.log("✅ [2/3] 已解除二轉天賦樹分頁的鎖頭標記！");
  changes++;
}

// 3. 把原本二轉天賦面板的「即將推出／空白格」替換為已實裝二轉主動技能說明
const soonTextOld = `d("Sus tres árboles llegarán pronto, con puntos propios. Los talentos de {job} se quedan como están.",{job:_e(a.job).name}):d("Se abren al subir a 2° job en el Castillo de Prontera: tres árboles nuevos con puntos propios, sin perder los de {job}.",{job:_e(a.job).name})`;
const soonTextNew = `"✨ 二轉專屬主動技能已全面解鎖！進入關卡升級時即可抽取並施放強力二轉奧義（螺旋刺擊、暴風雪、音速投擲、阿修羅霸凰拳、十字驅魔等），且一轉天賦樹效果完全保留！"`;
if (code.includes(soonTextOld)) {
  code = code.replace(soonTextOld, soonTextNew);
  console.log("✅ [3/3] 已更新二轉技能面板說明！");
  changes++;
}

if (changes > 0) {
  fs.writeFileSync(f, code, "utf8");
  console.log("🎉 全部修改寫入完成！");
} else {
  console.log("⚠️ 沒有偵測到需要修改的項目（可能已經套用過了）。");
}
