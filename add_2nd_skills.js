const fs = require("fs");
const filePath = "ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js";
let code = fs.readFileSync(filePath, "utf8");

if (code.includes("/* 2ND_JOB_SKILLS_INJECTED */")) {
  console.log("⚠️ 已經注入過二轉技能了！若要重新注入請先還原檔案。");
  process.exit(0);
}

const injectCode = `/* 2ND_JOB_SKILLS_INJECTED */
;(()=>{
  const reg2 = (id, name, icon, desc1, descUp, cd, dmg, range, fxName, sndName) => {
    Ye(id, name, icon, t => t === 1 ? desc1 : descUp, t => {
      const e = new Kt(t, {
        cd: F(cd),
        dmg: oe(dmg / Uf, 0.03),
        range: oe(range, 0.1),
        hit: (a, o) => ZW(o),
        sound: sndName || "ef_bash",
        fx: a => es(a.player.x, a.player.y),
        slam: { r: XW, fx: V8 }
      });
      return e.dmgRider = JW, e;
    });
  };

  // 騎士 & 十字軍
  reg2("spiral_pierce", "Spiral Pierce (螺旋刺擊)", "kn_spiral", "貫穿敵人的螺旋長矛重擊。", "+8% 傷害與 +10% 範圍。", 1.4, 340, 140, "ef_bash", "ef_bash");
  reg2("bowling_bash", "Bowling Bash (怪物互擊)", "kn_bowling", "橫掃周圍大範圍敵人的猛烈劍氣。", "+8% 傷害與 +12% 範圍。", 1.8, 290, 180, "ef_bash", "ef_bash");
  reg2("grand_cross", "Grand Cross (聖十字審判)", "cr_grandcross", "召喚神聖十字架審判周遭所有魔物。", "+10% 傷害與 +12% 範圍。", 2.2, 380, 200, "ef_bash", "ef_bash");
  reg2("shield_boomerang", "Shield Boomerang (迴旋盾擊)", "cr_shield", "投擲盾牌重創遠處目標。", "+8% 傷害與冷卻縮減。", 1.1, 260, 220, "ef_bash", "ef_bash");

  // 巫師 & 賢者
  reg2("storm_gust", "Storm Gust (暴風雪)", "wz_stormgust", "召喚毀滅性暴風雪席捲大範圍敵人。", "+10% 傷害與 +15% 範圍。", 2.4, 410, 230, "ef_bash", "ef_bash");
  reg2("meteor_storm", "Meteor Storm (隕石術)", "wz_meteor", "從天而降的隕石轟炸戰場。", "+12% 傷害與 +12% 範圍。", 2.6, 450, 210, "ef_bash", "ef_bash");
  reg2("heavens_drive", "Heaven's Drive (崩裂術)", "wz_heavens", "使大地隆起穿刺範圍內敵人。", "+8% 傷害與 +10% 範圍。", 1.5, 310, 175, "ef_bash", "ef_bash");
  reg2("earth_spike", "Earth Spike (地震術)", "wz_earthspike", "召喚岩石尖刺連續攻擊目標。", "+8% 傷害與冷卻縮減。", 1.1, 270, 190, "ef_bash", "ef_bash");

  // 獵人 & 詩人/舞孃
  reg2("blitz_beat", "Blitz Beat (閃電衝擊)", "ht_blitz", "獵鷹高速俯衝撕裂敵群。", "+9% 傷害與冷卻縮減。", 1.0, 265, 220, "ef_bash", "ef_bash");
  reg2("claymore_trap", "Claymore Trap (爆散陷阱)", "ht_claymore", "引爆高威力火焰陷阱炸飛周圍敵人。", "+10% 傷害與 +15% 範圍。", 1.9, 360, 195, "ef_bash", "ef_bash");
  reg2("arrow_vulcan", "Arrow Vulcan (奧義箭亂舞)", "ba_vulcan", "伴隨樂聲傾瀉狂風暴雨般的箭矢。", "+9% 傷害與 +10% 範圍。", 1.2, 310, 230, "ef_bash", "ef_bash");

  // 祭司 & 武僧
  reg2("magnus_exorcismus", "Magnus Exorcismus (十字驅魔)", "pr_magnus", "展開巨大驅魔陣淨化一切邪惡。", "+10% 傷害與 +15% 範圍。", 2.3, 400, 225, "ef_bash", "ef_bash");
  reg2("turn_undead", "Turn Undead (轉生術)", "pr_turnundead", "以純淨聖光給予敵人致命審判。", "+12% 傷害與冷卻縮減。", 1.5, 350, 185, "ef_bash", "ef_bash");
  reg2("asura_strike", "Asura Strike (阿修羅霸凰拳)", "mo_asura", "凝聚全身氣勁打出毀天滅地的一擊。", "+15% 傷害與 +10% 範圍。", 2.5, 580, 165, "ef_bash", "ef_bash");
  reg2("finger_offensive", "Finger Offensive (彈指神通)", "mo_finger", "連續發射高壓氣彈貫穿敵人。", "+8% 傷害與冷卻縮減。", 0.95, 255, 215, "ef_bash", "ef_bash");

  // 刺客 & 流氓
  reg2("sonic_blow", "Sonic Blow (音速投擲)", "as_sonicblow", "以肉眼無法捕捉的速度連續斬擊。", "+10% 傷害與冷卻縮減。", 1.15, 330, 150, "ef_bash", "ef_bash");
  reg2("grimtooth", "Grimtooth (無影之牙)", "as_grimtooth", "從暗影中突刺出尖銳刀氣攻擊遠處敵人。", "+8% 傷害與 +12% 範圍。", 1.3, 285, 210, "ef_bash", "ef_bash");
  reg2("back_stab", "Back Stab (背刺)", "rg_backstab", "繞背發動致命要害突襲。", "+11% 傷害與冷卻縮減。", 1.1, 345, 145, "ef_bash", "ef_bash");
  reg2("raid", "Raid (潛擊)", "rg_raid", "從隱匿中發動周身暗影奇襲。", "+9% 傷害與 +12% 範圍。", 1.6, 300, 180, "ef_bash", "ef_bash");

  // 鐵匠 & 鍊金術師
  reg2("cart_termination", "Cart Termination (手推車終結技)", "bs_cartterm", "高速衝撞並用重型手推車砸碎敵人。", "+11% 傷害與 +10% 範圍。", 1.5, 390, 165, "ef_bash", "ef_bash");
  reg2("acid_demonstration", "Acid Demonstration (強酸火煙瓶)", "al_acid", "投擲強酸與火煙瓶造成劇烈腐蝕爆炸。", "+10% 傷害與 +14% 範圍。", 1.7, 370, 195, "ef_bash", "ef_bash");

  // 拳聖 & 悟靈士
  reg2("solar_explosion", "Solar Explosion (太陽爆發)", "sg_solar", "釋放太陽烈焰衝擊波焚盡周遭敵人。", "+10% 傷害與 +14% 範圍。", 1.7, 365, 195, "ef_bash", "ef_bash");
  reg2("esma", "Esma (艾斯麻)", "sl_esma", "召喚靈魂之力對敵群發動連環轟炸。", "+10% 傷害與 +12% 範圍。", 1.4, 340, 210, "ef_bash", "ef_bash");
})();
`;

const bashMarker = 'Ye("bash"';
if (!code.includes(bashMarker)) {
  console.error("❌ 找不到 Ye(\"bash\") 位置，請確認檔案版本");
  process.exit(1);
}
code = code.replace(bashMarker, injectCode + bashMarker);

const xtAnchor = 'swordsman:["bash"';
const job2Pools = `knight:["spiral_pierce","bowling_bash","bash","magnum","sword_dance","shield_bash","provoke","endure"],` +
  `crusader:["grand_cross","shield_boomerang","bash","magnum","shield_bash","provoke","endure","heal"],` +
  `wizard:["storm_gust","meteor_storm","firebolt","coldbolt","lightning","soul_strike","fire_wall","frost_diver"],` +
  `sage:["heavens_drive","earth_spike","firebolt","coldbolt","lightning","soul_strike","thunderstorm","sight"],` +
  `hunter:["blitz_beat","claymore_trap","double_strafe","arrow_shower","arrow_rain","arcane_shot","concentration"],` +
  `bard:["arrow_vulcan","double_strafe","arrow_shower","arrow_rain","concentration"],` +
  `dancer:["arrow_vulcan","double_strafe","arrow_shower","arrow_rain","concentration"],` +
  `priest:["magnus_exorcismus","turn_undead","heal","holy_light","ruwach","blessing","holy_smite"],` +
  `monk:["asura_strike","finger_offensive","heal","holy_light","blessing","holy_smite","decrease_agi"],` +
  `assassin:["sonic_blow","grimtooth","envenom","sand_attack","hiding","poison_bomb","shadowstep","fan_of_knives"],` +
  `rogue:["back_stab","raid","envenom","sand_attack","hiding","throw_stone","shadowstep","caltrops"],` +
  `blacksmith:["cart_termination","mammonite","cart_revolution","zeny_rain","cart_rush","crazy_uproar"],` +
  `alchemist:["acid_demonstration","mammonite","cart_revolution","poison_bomb","crazy_uproar"],` +
  `star_gladiator:["solar_explosion","tornado_kick","heel_drop","roundhouse","counter_kick","sprint"],` +
  `soul_linker:["esma","soul_strike","heal","blessing","holy_light","ruwach"],`;

if (!code.includes(xtAnchor)) {
  console.error("❌ 找不到 XT 技能池位置");
  process.exit(1);
}
code = code.replace(xtAnchor, job2Pools + xtAnchor);

fs.writeFileSync(filePath, code, "utf8");
console.log("✅ 成功為全 15 個二轉職業注入 23 個專屬二轉技能！");
