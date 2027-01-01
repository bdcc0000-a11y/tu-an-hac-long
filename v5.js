/* Tứ Ấn Hắc Long · V5.0 Expansion Engine (Phase 2 & Phase 3)
 * Drop-in classic script (works on https://, http://, and file://).
 * Owns: 10 Relics, Blacksmith Forge & Enchants, Break VFX & Map Previews,
 * Pinch-to-Zoom, Next Ready Unit, Dev Mode toggle, Interactive Cold Open,
 * Cửu U Ma Tháp Roguelite (56-hero Free Draft, 18 Boons, Daily Seed,
 * Shareable 1080x600 PNG Run Card), NG+ Vòng 110+ & Saving 4 Tạ Brothers,
 * and Lazy Chapter Offline Precache.
 */
;(() => {
 'use strict'

 let E = null // Bridge from index.html
 const DEV_KEY = 'tu_an_hac_long_1_dev50'
 const ROGUE_KEY = 'tu_an_hac_long_1_rogue50'

 // ---------- 1. 10 LINH ẤN THẦN THÚ (PHASE 2) ----------
 const RELICS = [
  { id: 'ho_vuong',   name: 'Ấn Kim Hổ',    boss: 'Kim Hổ Vương',       desc: 'Khi HP ≤ 50%: +5 Công và +15% sát thương chí mạng.' },
  { id: 'xa_hau',     name: 'Ấn Bích Xà',   boss: 'Bích Xà Hậu',        desc: 'Đòn đánh trúng gây độc 2 lượt; đầu lượt ta gây độc địch đứng kề.' },
  { id: 'quy_tuong',  name: 'Ấn Băng Cốt',  boss: 'Băng Cốt Tướng',     desc: '+10 Né; đòn đánh hoặc chiến kỹ giảm 2 bước mục tiêu trong 1 lượt.' },
  { id: 'ma_than',    name: 'Ấn Xích Giác', boss: 'Xích Giác Ma',       desc: '+2 Công; đầu lượt ta thiêu 4 HP mọi địch trong 2 ô (chừa 1 HP).' },
  { id: 'u_de',       name: 'Ấn U Minh',    boss: 'U Minh Đế',          desc: 'Hút 25% sát thương gây ra hồi HP; hạ địch hồi thêm +25 Sĩ khí.' },
  { id: 'kim_nhan',   name: 'Ấn Kim Nhân',  boss: 'Kim Nhân Cự Tượng',  desc: 'Khởi trận nhận 2 lớp khiên (+6 Thủ); mỗi lượt chẵn đúc lại 1 khiên nếu dưới 2 lớp.' },
  { id: 'chu_dieu',   name: 'Ấn Viêm Dực',  boss: 'Viêm Dực Điểu',      desc: 'Niết bàn: tự hồi sinh 1 lần mỗi trận với 45% HP tối đa (không tốn bùa).' },
  { id: 'bach_ho',    name: 'Ấn Bạch Hổ',   boss: 'Bạch Hổ U Linh',     desc: '+4 Công và +10% tỷ lệ chí mạng khi đánh địch không có đồng minh đứng kề.' },
  { id: 'than_quy',   name: 'Ấn Huyền Quy', boss: 'Huyền Giáp Quy',     desc: '+2 Thủ, miễn nhiễm đóng băng; đầu lượt ta hồi 7 HP nếu không trúng độc.' },
  { id: 'thanh_long', name: 'Ấn Bích Lân',  boss: 'Bích Lân Long',      desc: '+1 Bước; đòn Phá Thế hoặc Chí mạng giáng sét 6 HP lên địch gần mục tiêu nhất trong 2 ô.' }
 ]
 const RELIC_MAP = Object.fromEntries(RELICS.map(r => [r.id, r]))

 // ---------- 2. LÒ RÈN & 5 ẤN KHẮC VŨ KHÍ (PHASE 2) ----------
 const FORGE_COSTS = [
  null,
  { gold: 160, ore: 1, perk: '+1 Công, +3 Trúng' },
  { gold: 280, ore: 2, perk: '+2 Công, +6 Trúng' },
  { gold: 420, ore: 3, perk: '+3 Công, +9 Trúng, −1 Nặng' },
  { gold: 600, ore: 4, perk: '+4 Công, +12 Trúng, −1 Nặng' },
  { gold: 850, ore: 5, perk: '+5 Công, +15 Trúng, −1 Nặng, +10% ST kỹ năng' }
 ]
 const ENCHANTS = [
  { id: 'fire',   name: 'Hỏa Văn',   gold: 600, ore: 2, desc: '+3 sát thương hỏa cố định; khi chí mạng lan 3 sát thương sang địch kề bên.' },
  { id: 'vamp',   name: 'Huyết Ấn',  gold: 600, ore: 2, desc: 'Hút 20% sát thương gây ra hồi HP cho người đánh.' },
  { id: 'wind',   name: 'Tật Phong', gold: 600, ore: 2, desc: '+2 Tốc đánh và +8 Trúng.' },
  { id: 'pierce', name: 'Phá Giáp',  gold: 600, ore: 2, desc: 'Xuyên 35% Thủ/Kháng phép mục tiêu và phá thêm 1 lớp khiên.' },
  { id: 'fury',   name: 'Cuồng Nộ',  gold: 600, ore: 2, desc: '+15 Sĩ khí mỗi đòn đánh và +12% sát thương chí mạng.' }
 ]

 // ---------- 3. 18 PHÚC ẤN ROGUELITE (PHASE 3) ----------
 const BOONS = [
  { id: 'crit20',     name: 'Sát Ý Cực Hạn',      tag: 'Chí mạng', desc: '+20% Tỷ lệ chí mạng cho toàn đội.' },
  { id: 'critdmg35',  name: 'Phá Thiên Trảm',     tag: 'Chí mạng', desc: '+35% Sát thương kỹ năng cho toàn đội.' },
  { id: 'sk_half',    name: 'Khí Hải Vô Biên',    tag: 'Chiến kỹ', desc: 'Chiến kỹ bản đồ giảm 50% Sĩ khí tiêu hao.' },
  { id: 'mov2',       name: 'Thần Hành Bách Lý',  tag: 'Cơ động',  desc: '+2 Bước di chuyển cho toàn đội.' },
  { id: 'break_ref',  name: 'Liên Hoàn Phá Thế',  tag: 'Phá thế',  desc: 'Kích hoạt ⚡ Phá Thế hồi ngay 1 hành động (1 lần/lượt mỗi tướng).' },
  { id: 'vamp25',     name: 'Huyết Sát Ấn',       tag: 'Hồi phục', desc: 'Đòn đánh thường hút 25% sát thương gây ra hồi HP.' },
  { id: 'bolt10',     name: 'Thiên Lôi Dẫn',      tag: 'Lôi điện', desc: 'Đòn Chí mạng giáng thêm 10 sát thương sét lên địch gần nhất trong 2 ô.' },
  { id: 'shield2',    name: 'Kim Cang Hộ Thể',    tag: 'Phòng ngự',desc: 'Đầu mỗi tầng, cả đội nhận 2 lớp khiên (+6 Thủ).' },
  { id: 'atk5_hit15', name: 'Bách Chiến Binh Pháp',tag: 'Tấn công',desc: '+5 Công và +15 Trúng cho toàn đội.' },
  { id: 'sk_full',    name: 'Chiến Ý Tràn Đầy',   tag: 'Chiến kỹ', desc: 'Khởi đầu mỗi tầng cả đội đạt 100 Sĩ khí.' },
  { id: 'spd5',       name: 'Tật Phong Bộ',       tag: 'Tốc độ',   desc: '+5 Tốc đánh cho toàn đội (dễ đánh đôi).' },
  { id: 'edge15',     name: 'Tương Khắc Tuyệt Đối',tag: 'Phá thế', desc: 'Đánh lợi thế khắc hệ hoặc lên mục tiêu đang Phá Thế tăng +35% sát thương.' },
  { id: 'regen10',    name: 'Sinh Mệnh Nguyên Tuyền',tag:'Hồi phục',desc: 'Đầu mỗi lượt ta hồi 10 HP cho toàn đội.' },
  { id: 'def5',       name: 'Bất Hoại Kim Thân',  tag: 'Phòng ngự',desc: '+5 Thủ và +4 Kháng phép cho toàn đội.' },
  { id: 'phoenix',    name: 'Phượng Hoàng Niết Bàn',tag:'Bất tử',  desc: 'Mỗi tướng tự hồi sinh 1 lần mỗi tầng với 50% HP tối đa.' },
  { id: 'execute',    name: 'Trảm Sát Lệnh',      tag: 'Tấn công', desc: '+30% sát thương lên kẻ địch còn dưới 50% HP.' },
  { id: 'rage_kill',  name: 'Đoạt Hồn Chiến Cổ',  tag: 'Chiến kỹ', desc: 'Kết liễu địch hồi +40 Sĩ khí và +8 HP.' },
  { id: 'forge_all',  name: 'Thần Binh Giáng Thế',tag: 'Rèn ngay', desc: 'Lập tức rèn +2 cho vũ khí đang cầm của cả 4 tướng!' }
 ]
 const BOON_MAP = Object.fromEntries(BOONS.map(b => [b.id, b]))

 // ---------- 4. SECRET QUEST: CỨU 4 ANH EM NHÀ HỌ TẠ (PHASE 3) ----------
 const TA_RESCUE = {
  5: {
   name: 'Tạ Uyên',
   lines: [
    'Lưu Bị (bước tới, nâng nửa lá cờ cũ lên): “Tạ Uyên! Nửa cờ thằng út may để vá buồm — ta đã giữ trọn cho ngươi, không để một giọt máu nào thấm vào.”',
    'Tạ Uyên (sững người, buông đao rơi xuống đá): “Ngài… làm sao ngài biết chuyện cánh buồm? Lần này ngài thật sự nhớ sao?”',
    'Lưu Bị: “Ta nhớ cả 109 kiếp trước. Hãy sống tiếp — để tự tay mang lá cờ này về vá buồm cùng em ngươi.”',
    '✦ Đã cứu Tạ Uyên thành công! Cửa đá Bạch Hà hạ binh khí trong bình yên.'
   ]
  },
  18: {
   name: 'Tạ Thanh',
   lines: [
    'Tôn Quyền (đặt chiếc khâu sáo đồng vào lòng bàn tay Tạ Thanh): “Tạ Thanh! Ta biết ngươi cố tình thổi sai ba nốt để nhắc em út quay đầu. Đừng ôm hòn than Xích Bích nữa.”',
    'Tạ Thanh (nước mắt rơi làm tắt ngọn lửa đỏ trên viên ngọc): “Trọng Mưu… lần đầu tiên có người nghe ra nốt sáo sai ấy…”',
    'Lữ Mông: “Cất sáo đi. Hết trận Cửu U, ta đích thân đưa ngươi về bến gặp đủ bốn anh em.”',
    '✦ Đã cứu Tạ Thanh thành công! Hang Mắt Biển lắng sóng, không còn tiếng khóc dưới đáy sông.'
   ]
  },
  29: {
   name: 'Tạ Minh',
   lines: [
    'Tào Tháo (đưa trả nửa mặt nạ cùng cuốn sổ đồn điền mới): “Tạ Minh, tên những người ở Hoàng Hà ta không xóa — ta đã chép lại họ để chăm lo gia quyến họ. Lệnh bỏ bến năm xưa, ta nhận.”',
    'Tạ Minh (bàn tay run rẩy khép cuốn sổ tên): “Một kẻ kiêu hùng như Tào Mạnh Đức… lại chịu cúi đầu nhận nợ trước một tên lính quèn sao?”',
    'Tào Tháo: “Kẻ biết nhận nợ mới đủ tư cách đập vỡ vòng lặp. Rút quân về bờ bắc đợi ta ở Cửu U.”',
    '✦ Đã cứu Tạ Minh thành công! Mặt nước Hoàng Hà thôi cuộn sóng đen.'
   ]
  },
  43: {
   name: 'Tạ Trung',
   lines: [
    'Điêu Thuyền (giơ cao chiếc túi vải bốn ngăn còn nguyên sợi chỉ khâu): “Tạ Trung! Anh cả, anh hai, anh ba của cậu đều đang chờ ở bến đò. Bỏ kiếm xuống — hôm nay nhà họ Tạ không ai phải chết nữa.”',
    'Tạ Trung (quỳ xuống khóc òa giữa cổng Tây): “Thật sao… cả ba anh vẫn còn sống sao? Em đã vá cánh buồm suốt trăm kiếp chỉ để đợi ngày này…”',
    'Điêu Thuyền: “Thật. Mang kim chỉ theo — chúng ta sắp đón một bình minh không còn khói lửa.”',
    '✦ Đã cứu Tạ Trung thành công! Cả bốn anh em nhà họ Tạ đã được giải thoát khỏi vòng lặp.'
   ]
  }
 }

 // ---------- INTERNAL STATE ----------
 let campAll = false
 let forgeHero = 0, forgeSay = ''
 let forgeSlot = 0
 let rogueDraft = [0, 1, 8, 2] // Quan Vũ, Triệu Vân, Chu Du, Lữ Bố
 let rogueTab = -1 // -1 = all 56, 0..3 = faction
 let rogueMode = 'standard' // 'standard' | 'daily'
 let rogueRun = null // active run object
 let savedCampaignBeforeRogue = null
 let coldOpenRaf = 0

 // ---------- SEEDED PRNG (MULBERRY32) ----------
 function hashSeed(str) {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
   h ^= str.charCodeAt(i)
   h = Math.imul(h, 16777619)
  }
  return h >>> 0
 }
 function mulberry32(a) {
  return function () {
   a |= 0; a = (a + 0x6D2B79F5) | 0
   let t = Math.imul(a ^ (a >>> 15), 1 | a)
   t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
   return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
 }
 function todayCode() {
  const d = new Date()
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0')
  return y + m + day
 }

 // ---------- ROGUELITE PERSISTENCE ----------
 function readRogueStore() {
  try {
   const raw = localStorage.getItem(ROGUE_KEY)
   if (raw) return JSON.parse(raw)
  } catch {}
  return { best: { floor: 0, score: 0, rank: '-' }, active: null }
 }
 function writeRogueStore(store) {
  try { localStorage.setItem(ROGUE_KEY, JSON.stringify(store)) } catch {}
 }
 function hasBoon(id) {
  const B = E?.getB?.()
  return !!(B?.rogue50?.boons?.includes(id))
 }

 // ---------- DEV MODE & PROGRESSIVE DISCLOSURE ----------
 function isDevMode() {
  try {
   if (typeof location !== 'undefined' && /[?&]dev=1(?:&|$)/.test(location.search || '')) return true
   return localStorage.getItem(DEV_KEY) === '1'
  } catch { return false }
 }
 function toggleDevMode() {
  const next = !isDevMode()
  try { localStorage.setItem(DEV_KEY, next ? '1' : '0') } catch {}
  E.toast(next ? 'Đã bật Chế độ Dev (hiện Diễn võ ở Doanh trại).' : 'Đã tắt Chế độ Dev.')
  if (E.getScreen() === 'camp' && E.getG()) E.camp(E.getG().route)
  E.options()
 }
 function toggleCampAll() {
  campAll = !campAll
  if (E.getG()) E.camp(E.getG().route)
 }

 // ---------- COMBAT & TURN HOOKS (RELICS + BOONS) ----------
 function relicInfo(id) { return RELIC_MAP[id] || null }

 function movBonus(u) {
  if (!u || u.side) return 0
  let m = 0
  if (u.relic50 === 'thanh_long') m += 1
  if (hasBoon('mov2')) m += 2
  return m
 }

 function speedBonus(u) {
  if (!u || u.side) return 0
  return hasBoon('spd5') ? 5 : 0
 }

 function critBonus(u, d) {
  if (!u || u.side) return 0
  let c = 0
  if (u.relic50 === 'bach_ho' && d && !E.team(d.side).some(v => v !== d && E.dist(v.pos, d.pos) === 1)) c += 10
  if (hasBoon('crit20')) c += 20
  return c
 }

 function skillCost(u, s) {
  let cost = s.cost
  if (!u.side && hasBoon('sk_half')) cost = Math.max(10, Math.ceil(cost * 0.5))
  return cost
 }

 function modForecast(a, d, ctx) {
  // Offensive Relics
  if (!a.side) {
   if (a.relic50 === 'ho_vuong' && a.life * 2 <= a.hp) { ctx.atk += 5; ctx.bonus382 += 15 }
   if (a.relic50 === 'ma_than') ctx.atk += 2
   if (a.relic50 === 'bach_ho' && !E.team(d.side).some(v => v !== d && E.dist(v.pos, d.pos) === 1)) ctx.atk += 4
   // Offensive Roguelite Boons
   if (hasBoon('atk5_hit15')) { ctx.atk += 5; ctx.baseHit += 15 }
   if (hasBoon('critdmg35')) ctx.bonus382 += 35
   if (hasBoon('edge15') && (ctx.edge > 0 || d.broken50 === E.getB()?.turn)) ctx.dmgMult *= 1.35
   if (hasBoon('execute') && d.life * 2 < d.hp) ctx.dmgMult *= 1.3
  }
  // Defensive Relics & Boons
  if (!d.side) {
   if (d.relic50 === 'quy_tuong') ctx.avoid += 10
   if (d.relic50 === 'than_quy') ctx.def += 2
   if (hasBoon('def5')) ctx.def += ctx.magic ? 4 : 5
  }
 }

 function onPrepare() {
  const B = E.getB()
  if (!B) return
  for (const u of E.team(0)) {
   if (u.relic50 === 'kim_nhan') {
    while (u.shields.length < 2) u.shields.push(6)
   }
   if (hasBoon('shield2')) {
    while (u.shields.length < 2) u.shields.push(6)
   }
   if (hasBoon('sk_full')) u.rage = 100
  }
  if (B.rogue50) {
   B.rogue50.phoenixUsed = {}
  }
 }

 function onTurnStart() {
  const B = E.getB()
  if (!B) return
  for (const u of E.team(0)) {
   if (u.relic50 === 'xa_hau') {
    for (const z of E.team(1)) if (E.dist(u.pos, z.pos) === 1) { z.venom = Math.max(z.venom || 0, 2) }
   }
   if (u.relic50 === 'ma_than') {
    const burned = []
    for (const z of E.team(1)) if (E.dist(u.pos, z.pos) <= 2) { z.life = Math.max(1, z.life - 4); burned.push(z.name) }
    if (burned.length) E.say('Ấn Xích Giác · Thiêu −4 HP: ' + burned.join(', '))
   }
   if (u.relic50 === 'kim_nhan' && B.turn % 2 === 0 && u.shields.length < 2) {
    u.shields.push(6)
    E.say('Ấn Kim Nhân · ' + u.name + ' đúc lại 1 lớp khiên (+6 Thủ)')
   }
   if (u.relic50 === 'than_quy' && !u.venom && u.life < u.hp) {
    u.life = Math.min(u.hp, u.life + 7)
   }
   if (hasBoon('regen10') && u.life < u.hp) {
    u.life = Math.min(u.hp, u.life + 10)
   }
  }
 }

 function onHit(a, d, info) {
  if (!a || !d || a.side || !info.hit) return
  const B = E.getB()
  // Relic on-hit
  if (a.relic50 === 'xa_hau' && d.life > 0) d.venom = Math.max(d.venom || 0, 2)
  if (a.relic50 === 'quy_tuong' && d.life > 0) (d.fieldBuff ??= {}).s = B.turn + 1
  if (a.relic50 === 'u_de' && info.damage > 0) {
   a.life = Math.min(a.hp, a.life + Math.max(1, Math.floor(info.damage * 0.25)))
  }
  if (a.relic50 === 'thanh_long' && (info.crit || info.broke50)) {
   const near = E.team(1).find(z => z !== d && z.life > 0 && E.dist(z.pos, d.pos) <= 2)
   if (near) { near.life = Math.max(1, near.life - 6); E.say('Ấn Bích Lân · Thiên Lôi −6 HP → ' + near.name) }
  }
  // Roguelite Boons on-hit
  if (hasBoon('vamp25') && info.damage > 0) {
   a.life = Math.min(a.hp, a.life + Math.max(1, Math.floor(info.damage * 0.25)))
  }
  if (hasBoon('bolt10') && info.crit) {
   const near = E.team(1).find(z => z !== d && z.life > 0 && E.dist(z.pos, d.pos) <= 2)
   if (near) { near.life = Math.max(1, near.life - 10); E.say('Thiên Lôi Dẫn · −10 HP → ' + near.name) }
  }
  if (hasBoon('break_ref') && info.broke50 && !a.breakRefreshed50) {
   a.breakRefreshed50 = true
   a.done = false
   E.say('✦ Liên Hoàn Phá Thế · ' + a.name + ' nhận thêm 1 lượt hành động!')
  }
 }

 function onKill(a, d) {
  if (!a || a.side) return
  if (a.relic50 === 'u_de') a.rage = E.clamp(a.rage + 25)
  if (hasBoon('rage_kill')) {
   a.rage = E.clamp(a.rage + 40)
   a.life = Math.min(a.hp, a.life + 8)
  }
 }

 function onRevive(u) {
  const B = E.getB()
  if (!u || u.side || !B?.rogue50 || !hasBoon('phoenix')) return ''
  B.rogue50.phoenixUsed ??= {}
  if (B.rogue50.phoenixUsed[u.i]) return ''
  B.rogue50.phoenixUsed[u.i] = true
  u.life = Math.ceil(u.hp * 0.5)
  return ' · Phượng Hoàng'
 }

 // ---------- VISUAL JUICE, MAP PREVIEWS, PINCH ZOOM, NEXT UNIT ----------
 function shake50() {
  if (typeof document === 'undefined') return
  try {
   if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return
   const el = document.querySelector('.boardframe')
   if (!el) return
   el.classList.remove('shake50')
   void el.offsetWidth
   el.classList.add('shake50')
  } catch {}
 }

 function paintPreview(g, sel, enemy) {
  if (!sel || !enemy || !E) return
  const rmap = E.getReachMap()
  const posList = E.positions(sel, enemy, rmap)
  if (!posList.length) return
  const oldPos = sel.pos
  let f
  try {
   sel.pos = posList[0]
   f = E.forecast(sel, enemy)
  } finally {
   sel.pos = oldPos
  }
  const hits = Math.min(E.wp(sel).uses, f.count)
  const total = f.damage * hits
  const lethal = !f.locked && total >= enemy.life
  const label = f.locked ? 'MIỄN' : lethal ? (f.willBreak ? '⚡☠HẠ' : '☠ HẠ') : (f.willBreak ? '⚡' : '') + '−' + f.damage + (hits > 1 ? '×' + hits : '')
  const cx = E.x(enemy.pos) * E.S + 40
  const cy = E.y(enemy.pos) * E.S + 6
  g.save()
  g.font = 'bold 14px system-ui'
  const w = Math.max(46, g.measureText(label).width + 12)
  g.fillStyle = lethal ? '#7a161ff0' : f.willBreak ? '#5c310ef0' : '#0f1628e8'
  g.strokeStyle = lethal ? '#ffdf6b' : f.willBreak ? '#ffab47' : '#80dcff'
  g.lineWidth = 2
  g.fillRect(cx - w / 2, cy - 11, w, 20)
  g.strokeRect(cx - w / 2, cy - 11, w, 20)
  g.fillStyle = lethal ? '#ffe985' : f.willBreak ? '#ffd285' : '#ffffff'
  g.textAlign = 'center'
  g.fillText(label, cx, cy + 4)
  g.restore()
 }

 function installPinch(board) {
  if (!board || typeof board.addEventListener !== 'function') return
  let startDist = 0
  board.addEventListener('touchstart', e => {
   if (e.touches.length === 2) {
    startDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
   }
  }, { passive: true })
  board.addEventListener('touchmove', e => {
   if (e.touches.length !== 2 || !startDist || E.restricted()) return
   const cur = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
   const delta = cur - startDist
   if (Math.abs(delta) >= 45) {
    E.zoom50(delta > 0 ? 1 : -1)
    startDist = cur
   }
  }, { passive: true })
  board.addEventListener('touchend', e => {
   if (e.touches.length < 2) startDist = 0
  }, { passive: true })
 }

 function nextUnit() {
  if (!E || E.restricted()) return
  const ready = E.team(0).filter(u => !u.done)
  if (!ready.length) return
  const cur = E.getSelected()
  const idx = ready.indexOf(cur)
  const next = ready[(idx + 1) % ready.length]
  if (E.getFrom() !== null && cur) cur.pos = E.getFrom()
  E.setFrom(null); E.setOther(null); E.setSelected(next)
  if (E.getB()?.wide) E.focus50(next.pos)
  E.refresh()
 }

 // ---------- LÒ RÈN UI (PHASE 2) ----------
 function openBlacksmith(heroIdx = -1, wpIdx = -1) {
  const G = E.getG()
  if (!G || E.getB()) return
  const pool = E.onField(G.route)
  if (heroIdx >= 0 && G.army[heroIdx]) forgeHero = heroIdx
  else if (!G.army[forgeHero] || G.army[forgeHero].dead) forgeHero = pool[0]?.i ?? E.R[G.route].hero
  const u = G.army[forgeHero]
  if (wpIdx >= 0 && u.gear[wpIdx]) forgeSlot = wpIdx
  else if (!u.gear[forgeSlot]) forgeSlot = u.eq
  const w = u.gear[forgeSlot]
  const lv = w.forge50 || 0
  const next = FORGE_COSTS[lv + 1]
  const canForge = !!next && G.gold >= next.gold && (G.ore || 0) >= next.ore
  const lack = !next ? '' : G.gold < next.gold && (G.ore || 0) < next.ore ? 'Thiếu ' + (next.gold - G.gold) + ' vàng và ' + (next.ore - (G.ore || 0)) + ' Tinh Thiết' : G.gold < next.gold ? 'Thiếu ' + (next.gold - G.gold) + ' vàng' : (G.ore || 0) < next.ore ? 'Thiếu ' + (next.ore - (G.ore || 0)) + ' Tinh Thiết' : ''
  const say = forgeSay || (!next ? 'Món này đã rèn tới đỉnh +5 rồi, hảo binh!' : lack ? 'Còn ' + lack.toLowerCase() + ' nữa mới rèn được món này.' : 'Ta nên rèn ' + w.name + ' lên +' + (lv + 1) + ' chứ?')
  forgeSay = ''
  const ico = v => { try { return E.icon51(E.gearIcon51(v, u)) } catch { return '' } }
  const heroTabs = pool.map(h => E.btn(E.portrait(h.i) + '<span>' + h.name + '</span>', 'V5.openBlacksmith(' + h.i + ')', 'minihero' + (h.i === forgeHero ? ' on' : ''))).join('')
  const rows = u.gear.map((v, n) => {
   const l2 = v.forge50 || 0, nx = FORGE_COSTS[l2 + 1]
   return '<button type="button" class="frg-row' + (n === forgeSlot ? ' on' : '') + '" onclick="V5.openBlacksmith(' + forgeHero + ',' + n + ')">' + ico(v) + '<span class="frg-info"><b>' + v.name + (l2 ? ' +' + l2 : '') + '</b><small>Công ' + (v.might + l2) + ' · Trúng ' + (v.hit + l2 * 3) + '</small><small class="frg-price">' + (nx ? '🪙 ' + nx.gold + ' · ⚒ ' + nx.ore : '★ Đã tối đa +5') + '</small></span></button>'
  }).join('')
  const encBtns = ENCHANTS.map(enc => {
   const owned = w.enchant50 === enc.id
   const ok = !owned && G.gold >= enc.gold && (G.ore || 0) >= enc.ore
   const lk = owned ? '' : G.gold < enc.gold ? 'Thiếu ' + (enc.gold - G.gold) + ' vàng' : (G.ore || 0) < enc.ore ? 'Thiếu ' + (enc.ore - (G.ore || 0)) + ' Tinh Thiết' : ''
   return '<div class="box stack"><div class="between"><b class="warm">' + enc.name + '</b>' + (owned ? '<span class="v5tag">Đang khắc</span>' : '<small>' + enc.gold + 'v · ⚒' + enc.ore + '</small>') + '</div><small>' + enc.desc + '</small>' + E.btn(owned ? 'Đã khắc ấn này' : lk || 'Khắc ' + enc.name, "V5.enchantWeapon(" + forgeHero + "," + forgeSlot + ",'" + enc.id + "')", owned ? '' : 'act mini', !ok) + '</div>'
  }).join('')
  const blessHtml = w.blessing
   ? '<div class="box between"><div class="grow"><b class="warm">' + (w.blessing === 'blue' ? '★ Thánh Binh (Sao xanh)' : '★ Ma Binh (Sao đỏ)') + '</b><p class="muted">' + (w.blessing === 'blue' ? '+2 Công, +10 Trúng, +15% ST kỹ năng, vô hạn độ bền.' : '+6 Công, +25% ST kỹ năng, xuyên 1 khiên, 12% phản phệ không tử vong.') + '</p></div>' + E.btn(w.blessing === 'red' ? (G.gold < 180 ? 'Thiếu ' + (180 - G.gold) + ' vàng' : 'Tẩy thành Sao xanh · 180v') : (G.gold < 180 ? 'Thiếu ' + (180 - G.gold) + ' vàng' : 'Đổi thành Sao đỏ · 180v'), 'V5.swapBlessing(' + forgeHero + ',' + forgeSlot + ')', 'mini gold', G.gold < 180) + '</div>'
   : '<div class="box"><small>Vũ khí đạt 35 mạng (hiện ' + w.kills + '/35) sẽ tự thức tỉnh Sao Xanh (Thánh Binh) hoặc Sao Đỏ (Ma Binh).</small></div>'
  if (!document.getElementById('frg51css')) {
   const st = document.createElement('style'); st.id = 'frg51css'
   st.textContent = '.frg-wrap{display:flex;gap:8px;align-items:stretch}.frg-list{flex:0 0 46%;display:flex;flex-direction:column;gap:6px;min-width:0}.frg-row{display:flex;gap:8px;align-items:center;text-align:left;min-height:56px;padding:6px 8px;background:linear-gradient(#2a1d12,#1a130e);border:1px solid #6b5322;border-radius:8px;color:#f3e5c3;cursor:pointer}.frg-row.on{border:2px solid #e8c15a;box-shadow:0 0 10px #e8c15a66;background:linear-gradient(#3a2812,#241809)}.frg-row .ico51{display:block;width:40px;height:40px;flex:none;background-repeat:no-repeat}.frg-info{display:flex;flex-direction:column;min-width:0}.frg-info b{font-size:13px;line-height:1.15}.frg-info small{font-size:11px;opacity:.85}.frg-price{color:#ffd76a;font-weight:700}.frg-scene{flex:1;position:relative;border:2px solid #8a6a2f;border-radius:10px;overflow:hidden;min-height:300px;background:#140d08}.frg-scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}.frg-bubble{position:absolute;top:10px;left:8px;right:8px;background:#f7ecd2;color:#3a2410;border:2px solid #8a6a2f;border-radius:12px;padding:7px 10px;font-size:13px;font-weight:600;line-height:1.3;box-shadow:0 3px 8px #0009}.frg-bubble:after{content:"";position:absolute;left:34px;bottom:-11px;border:6px solid transparent;border-top:7px solid #f7ecd2;border-bottom:0}.frg-name{position:absolute;left:8px;bottom:8px;background:#7a1f16;color:#ffd76a;border:1px solid #c8a252;border-radius:6px;padding:3px 9px;font-size:12px;font-weight:800;letter-spacing:.04em}'
   document.head.append(st)
  }
  E.box('⚒ Lò Rèn · ' + G.gold + 'v · ⚒ ' + (G.ore || 0) + ' Tinh Thiết', `<div class="stack">
   <div class="dlist gallery">${heroTabs}</div>
   <div class="frg-wrap"><div class="frg-list"><b class="label">Binh khí của ${u.name}</b>${rows}</div>
   <div class="frg-scene"><img src="art/forge_scene.webp" alt=""><div class="frg-bubble">${say}</div><div class="frg-name">THỢ RÈN</div></div></div>
   <div class="box stack"><div class="between"><b class="warm">${w.name} · Cường hóa +${lv} / +5</b><small>${next ? next.gold + ' vàng · ⚒ ' + next.ore + ' Tinh Thiết' : 'Đã đạt tối đa'}</small></div>
   <p class="muted">${next ? 'Cấp kế (+' + (lv + 1) + '): ' + next.perk : 'Đã đạt đỉnh +5: +5 Công, +15 Trúng, −1 Nặng, +10% ST kỹ năng.'}</p>
   ${E.btn(next ? (lack || '⚒ Rèn lên +' + (lv + 1)) : 'Đã tối đa +5', 'V5.forgeWeapon(' + forgeHero + ',' + forgeSlot + ')', 'gold fill', !canForge)}</div>
   ${blessHtml}
   <div class="stack"><b class="label">Khắc Ấn Vũ Khí (chọn 1 hiệu ứng)</b><div class="v5grid2">${encBtns}</div></div>
   <div class="actions">${E.btn('Hồ sơ ' + u.name, 'inspect(' + forgeHero + ')', 'mini')}${E.btn('Đóng', 'closeBox()', 'mini')}</div></div>`, true)
 }

 function forgeWeapon(hi, wi) {
  const G = E.getG(), u = G?.army?.[hi], w = u?.gear?.[wi]
  if (!w) return false
  const lv = w.forge50 || 0, cost = FORGE_COSTS[lv + 1]
  if (!cost || G.gold < cost.gold || (G.ore || 0) < cost.ore) return false
  G.gold -= cost.gold; G.ore -= cost.ore
  w.forge50 = lv + 1
  forgeSay = 'Xong! ' + w.name + ' nay +' + w.forge50 + ', cầm thử xem có vừa tay không!'; E.chime(660); E.save(); E.camp(G.route); openBlacksmith(hi, wi)
  E.toast('Rèn thành công ' + w.name + ' +' + w.forge50 + '!')
  return true
 }

 function enchantWeapon(hi, wi, encId) {
  const G = E.getG(), u = G?.army?.[hi], w = u?.gear?.[wi]
  const enc = ENCHANTS.find(e => e.id === encId)
  if (!w || !enc || w.enchant50 === encId || G.gold < enc.gold || (G.ore || 0) < enc.ore) return false
  G.gold -= enc.gold; G.ore -= enc.ore
  w.enchant50 = encId
  forgeSay = 'Đã khắc ' + enc.name + ' lên ' + w.name + ', ấn này hợp với nó lắm!'; E.chime(720); E.save(); E.camp(G.route); openBlacksmith(hi, wi)
  E.toast('Đã khắc ' + enc.name + ' lên ' + w.name + '!')
  return true
 }

 function swapBlessing(hi, wi) {
  const G = E.getG(), u = G?.army?.[hi], w = u?.gear?.[wi]
  if (!w || !w.blessing || G.gold < 180) return false
  G.gold -= 180
  w.blessing = w.blessing === 'red' ? 'blue' : 'red'
  E.chime(540); E.save(); E.camp(G.route); openBlacksmith(hi, wi)
  E.toast(w.name + ' đã chuyển thành ' + (w.blessing === 'blue' ? 'Sao xanh (Thánh Binh)' : 'Sao đỏ (Ma Binh)') + '!')
  return true
 }

 // ---------- 10 LINH ẤN THẦN THÚ UI (PHASE 2) ----------
 function openRelics(heroIdx = -1) {
  const G = E.getG()
  if (!G || E.getB()) return
  G.relics50 ??= []
  const pool = E.onField(G.route)
  const targetIdx = heroIdx >= 0 && G.army[heroIdx] ? heroIdx : (pool[0]?.i ?? E.R[G.route].hero)
  const target = G.army[targetIdx]
  const heroTabs = pool.map(h => E.btn(E.portrait(h.i) + '<span>' + h.name + (h.relic50 ? ' ✦' : '') + '</span>', 'V5.openRelics(' + h.i + ')', 'minihero' + (h.i === targetIdx ? ' on' : ''))).join('')
  const cards = RELICS.map(r => {
   const unlocked = G.relics50.includes(r.id)
   const holder = G.army.find(u => u.relic50 === r.id)
   const isHere = holder?.i === targetIdx
   return `<div class="box stack"><div class="between"><b class="${unlocked ? 'sky' : 'muted'}">✦ ${r.name}</b><small>${unlocked ? (holder ? 'Đang gắn: ' + holder.name : 'Chưa gắn') : 'Hạ ' + r.boss}</small></div>
    <small>${r.desc}</small>
    ${unlocked ? E.btn(isHere ? 'Tháo Linh Ấn' : holder ? 'Chuyển sang ' + target.name : 'Gắn cho ' + target.name, "V5.equipRelic(" + targetIdx + ",'" + (isHere ? '' : r.id) + "')", isHere ? 'danger mini' : 'act mini') : '<small class="muted">Khóa · Săn Thần Thú trong chính truyện hoặc Tái đấu để mở.</small>'}</div>`
  }).join('')
  E.box('✦ 10 Linh Ấn Thần Thú · Đã mở ' + G.relics50.length + '/10', `<div class="stack">
   <p class="muted">Chọn tướng rồi gắn Linh Ấn (mỗi Linh Ấn độc nhất, chuyển tự do không tốn vàng).</p>
   <div class="dlist gallery">${heroTabs}</div>
   <div class="v5grid2">${cards}</div>
   <div class="actions">${E.btn('Hồ sơ ' + target.name, 'inspect(' + targetIdx + ')', 'mini')}${E.btn('Đóng', 'closeBox()', 'mini')}</div></div>`, true)
 }

 function equipRelic(hi, rid) {
  const G = E.getG(), u = G?.army?.[hi]
  if (!u) return false
  if (rid) {
   if (!G.relics50?.includes(rid)) return false
   for (const other of G.army) if (other.relic50 === rid) delete other.relic50
   u.relic50 = rid
   E.toast(u.name + ' đã gắn ' + RELIC_MAP[rid].name + '!')
  } else {
   delete u.relic50
   E.toast('Đã tháo Linh Ấn của ' + u.name + '.')
  }
  E.chime(600); E.save(); E.camp(G.route); openRelics(hi)
  return true
 }

 // ---------- INTERACTIVE COLD OPEN: CẦU TRÁC QUẬN (PHASE 2) ----------
 function coldOpen() {
  cancelAnimationFrame(coldOpenRaf)
  let slashed = false, slashT = 0
  E.box('Cầu Trác Quận · Đêm Xích Sắt', `<div class="stack">
   <small class="warm">TỨ ẤN HẮC LONG · MỞ MÀN TƯƠNG TÁC</small>
   <canvas id="coldCanvas50" class="coldCanvas" width="480" height="240"></canvas>
   <p id="coldText50">Đêm tối như mực. Ba tiếng gõ ngắn, rồi một tiếng gõ lẻ vọng từ dưới gầm cầu. Xích sắt căng ngang lối đi, lửa đã bén vào mui xe dân chạy nạn…</p>
   <div class="actions" id="coldActs50">
    ${E.btn('⚡ Chém đứt xích cầu · Quan Vũ', 'V5.slashColdOpen()', 'gold big grow')}
    ${E.btn('Bỏ qua', 'V5.skipTap51()', 'mini')}
   </div></div>`, false, true)

  const sparks = []
  window.V5.slashColdOpen = () => {
   if (slashed) return
   slashed = true; slashT = 0
   E.chime(140); setTimeout(() => E.chime(780), 110)
   for (let i = 0; i < 36; i++) {
    const ang = (i / 36) * Math.PI * 2
    const spd = 2.5 + (i % 5) * 1.4
    sparks.push({ x: 240, y: 138, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2, life: 1 })
   }
   const txt = E.$('coldText50'), acts = E.$('coldActs50')
   if (txt) txt.innerHTML = '<b class="warm">XOẸT!</b> Thanh Long Đao chém đứt xích sắt! Dưới chân cầu, mảnh gương đồng vỡ của Mã Hạc lóe sáng: <i>“Lưu Huyền Đức! Ngươi dám hứa đứa bé vừa qua cầu sẽ không phải cầm giáo cho ngươi không?”</i>'
   if (acts) acts.innerHTML = E.btn('Chọn phe khởi binh →', 'V5.finishColdOpen()', 'gold big fill') + E.btn('Đọc đầy đủ lời mở màn', 'V5.readFullIntro()', 'mini')
  }

  const cv = E.$('coldCanvas50')
  if (!cv?.getContext) return
  const g = cv.getContext('2d')
  const drops = Array.from({ length: 42 }, (_, i) => ({ x: (i * 53) % 480, y: (i * 37) % 240, v: 4 + (i % 4) }))
  const embers = Array.from({ length: 22 }, (_, i) => ({ x: (i * 67) % 480, y: 120 + (i % 29) % 120, vx: 0.7 + (i % 3) * 0.4, vy: -0.9 - (i % 3) * 0.3 }))
  let t0 = performance.now()

  function frame(now) {
   if (!E.$('coldCanvas50')) return
   const dt = Math.min(0.05, (now - t0) / 1000); t0 = now
   // Sky & fire glow
   const grad = g.createLinearGradient(0, 0, 0, 240)
   grad.addColorStop(0, '#090d1c'); grad.addColorStop(0.55, '#1d1522'); grad.addColorStop(1, '#3b1914')
   g.fillStyle = grad; g.fillRect(0, 0, 480, 240)
   // Moon & smoke
   g.fillStyle = '#ffe5aa22'; g.beginPath(); g.arc(385, 52, 34, 0, Math.PI * 2); g.fill()
   g.fillStyle = '#fff0c8'; g.beginPath(); g.arc(385, 52, 18, 0, Math.PI * 2); g.fill()
   // River & bridge planks
   g.fillStyle = '#0d1b2c'; g.fillRect(0, 178, 480, 62)
   g.fillStyle = '#3c2a1d'; g.fillRect(0, 154, 480, 26)
   g.fillStyle = '#241810'
   for (let px = 0; px < 480; px += 24) g.fillRect(px, 154, 3, 26)
   // Iron chain (intact or snapped)
   g.strokeStyle = '#9aa6bd'; g.lineWidth = 5
   if (!slashed) {
    g.beginPath(); g.moveTo(40, 134); g.quadraticCurveTo(240, 154, 440, 134); g.stroke()
    g.fillStyle = '#ffcf6b'; g.fillRect(232, 134, 16, 16)
   } else {
    slashT += dt
    const drop = Math.min(58, slashT * 130)
    g.beginPath(); g.moveTo(40, 134); g.lineTo(195 - drop * 0.4, 144 + drop); g.stroke()
    g.beginPath(); g.moveTo(440, 134); g.lineTo(285 + drop * 0.4, 144 + drop); g.stroke()
    // Emerald crescent slash arc
    if (slashT < 0.65) {
     const a = Math.max(0, 1 - slashT / 0.65)
     g.save(); g.globalAlpha = a
     g.strokeStyle = '#7dffcf'; g.lineWidth = 10; g.beginPath(); g.arc(240, 135, 92, -2.4, -0.5); g.stroke()
     g.strokeStyle = '#fff5bd'; g.lineWidth = 4; g.beginPath(); g.arc(240, 135, 92, -2.3, -0.6); g.stroke()
     g.restore()
    }
    // Mirror flash
    if (slashT < 0.2) {
     g.fillStyle = 'rgba(255,245,200,' + ((0.2 - slashT) * 2.5) + ')'
     g.fillRect(0, 0, 480, 240)
    }
   }
   // Rain
   g.strokeStyle = '#9ec7ff55'; g.lineWidth = 1
   for (const d of drops) {
    d.x -= 1.2; d.y += d.v
    if (d.y > 240) { d.y = -10; d.x = (d.x + 510) % 480 }
    g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - 3, d.y + 9); g.stroke()
   }
   // Embers
   for (const e of embers) {
    e.x += e.vx; e.y += e.vy
    if (e.y < 10 || e.x > 490) { e.x = (e.x + 480) % 480; e.y = 220 }
    g.fillStyle = '#ff9c42cc'; g.fillRect(e.x, e.y, 3, 3)
   }
   // Chain sparks
   for (const s of sparks) {
    if (s.life <= 0) continue
    s.x += s.vx; s.y += s.vy; s.vy += 0.18; s.life -= dt * 1.4
    g.fillStyle = 'rgba(255,228,130,' + Math.max(0, s.life) + ')'
    g.fillRect(s.x, s.y, 4, 4)
   }
   coldOpenRaf = requestAnimationFrame(frame)
  }
  coldOpenRaf = requestAnimationFrame(frame)
 }
 let skipTaps51=0,skipTimer51=0
 function skipTap51(){
  skipTaps51++
  clearTimeout(skipTimer51)
  if(skipTaps51>=3){skipTaps51=0;testMode51();return}
  skipTimer51=setTimeout(()=>{skipTaps51=0;finishColdOpen()},700)
 }
 function testMode51(){
  cancelAnimationFrame(coldOpenRaf)
  const g=E.begin(0,false,0)
  g.loop_counter=110;g.gold=99999;g.ore=999;g.progress=[0,0,0,0]
  g.bag={herb:99,key:99,seal:99,proof:99,hammer:99,staff:99,wood:99,steel:99,amulet:99,revive:0}
  const keys=['hp','str','mag','skl','spd','lck','def','res']
  for(const u of g.army){
   u.promoted=true;u.cap=30;u.lv=30;u.exp=0;u.dead=false
   keys.forEach((k,idx)=>{u[k]+=(k==='hp'?Math.round((u.growth?.[idx]||70)*29/100):Math.round((u.growth?.[idx]||40)*29/100))})
   u.life=u.hp;u.rage=100
   const nw=E.nativeWeapon51?.(u.i);if(nw&&!E.ownsNative51?.(u))u.gear.unshift(nw)
  }
  E.setG(g);E.setB(null);E.setBase(null);E.save();E.camp(0)
  E.toast('Chế độ test: 56 tướng cấp 30, đủ skill, binh khí chính, 99.999 vàng.')
 }
 function finishColdOpen() {
  cancelAnimationFrame(coldOpenRaf)
  E.chooseStart()
 }
 function readFullIntro() {
  cancelAnimationFrame(coldOpenRaf)
  E.intro373()
 }

 // ---------- CỬU U MA THÁP · ROGUELITE (PHASE 3) ----------
 function rogueSummary() {
  const st = readRogueStore()
  if (st.active?.floor) return 'Đang ở Tầng ' + st.active.floor
  return st.best?.floor ? 'Kỷ lục Tầng ' + st.best.floor : ''
 }

 function openRogue() {
  if (E.getLocked()) return
  const st = readRogueStore()
  const active = st.active
  const today = todayCode()
  const tabs = [
   E.btn('Tất cả (56)', 'V5.setRogueTab(-1)', rogueTab === -1 ? 'act mini' : 'mini'),
   ...E.R.map((f, j) => E.btn(f.short, 'V5.setRogueTab(' + j + ')', rogueTab === j ? 'act mini' : 'mini'))
  ].join('')
  const indices = rogueTab < 0 ? Array.from({ length: E.heroCount }, (_, i) => i) : E.R[rogueTab].members
  const gridHtml = indices.map(i => {
   const picked = rogueDraft.includes(i)
   return E.btn(E.portrait(i, 'portrait', true) + '<span>' + (picked ? '✓ ' : '') + E.ART[i].name + '</span>', 'V5.toggleRogueHero(' + i + ')', 'minihero' + (picked ? ' on' : ''))
  }).join('')
  const pickedNames = rogueDraft.map(i => E.ART[i].name).join(' · ')
  E.box('Cửu U Ma Tháp · Roguelite', `<div class="stack">
   <div class="box between"><div class="grow"><b class="warm">Tự do chọn 4/56 Danh Tướng · Chuyển chức Cấp 15</b>
   <p class="muted">Lưu tách biệt, không ảnh hưởng chiến dịch chính. Mỗi tầng 18×18 chọn 1 trong 3 Phúc Ấn. Tầng 3/6/9… gặp Thần Thú, Tầng 10+ gặp Hắc Long!</p></div>
   <div style="text-align:right"><b class="sky">Kỷ lục: Tầng ${st.best?.floor || 0}</b><small style="display:block">Hạng ${st.best?.rank || '-'} · ${st.best?.score || 0} đ</small></div></div>
   ${active ? '<div class="box between"><b>Đang dở Tầng ' + active.floor + ' (' + (active.mode === 'daily' ? 'Thử Thách Ngày ' + active.seedLabel : 'Leo Tháp Chuẩn') + ')</b>' + E.btn('Tiếp tục Tầng ' + active.floor, 'V5.resumeRogue()', 'gold') + '</div>' : ''}
   <div class="statline">
    ${E.btn('Leo Tháp Chuẩn (Ngẫu nhiên)', "V5.setRogueMode('standard')", rogueMode === 'standard' ? 'act' : '')}
    ${E.btn('Thử Thách Ngày · ' + today, "V5.setRogueMode('daily')", rogueMode === 'daily' ? 'act' : '')}
   </div>
   <div class="between"><b class="warm">Đội hình đã chọn (${rogueDraft.length}/4): ${pickedNames || 'Chưa chọn'}</b>${E.btn('🎲 Ngẫu nhiên 4 tướng', 'V5.randomRogueDraft()', 'mini')}</div>
   <div class="actions crit-filter">${tabs}</div>
   <div class="dlist gallery masterGrid">${gridHtml}</div>
   <div class="actions">${E.btn('⚔ Vào Tầng 1 Cửu U Ma Tháp', 'V5.startRogueRun()', 'gold big grow', rogueDraft.length !== 4)}${E.btn('Đóng', 'closeBox()')}</div></div>`, true)
 }

 function setRogueTab(t) { rogueTab = t; openRogue() }
 function setRogueMode(m) { rogueMode = m; openRogue() }
 function toggleRogueHero(i) {
  const pos = rogueDraft.indexOf(i)
  if (pos >= 0) rogueDraft.splice(pos, 1)
  else if (rogueDraft.length < 4) rogueDraft.push(i)
  else return E.toast('Đã đủ 4 tướng. Bỏ chọn 1 tướng trước khi thêm.')
  openRogue()
 }
 function randomRogueDraft() {
  const all = Array.from({ length: E.heroCount }, (_, i) => i)
  rogueDraft = []
  while (rogueDraft.length < 4) {
   const pick = Math.floor(Math.random() * all.length)
   rogueDraft.push(all.splice(pick, 1)[0])
  }
  openRogue()
 }

 function makeRogueHero(i) {
  const teamIdx = E.R.findIndex(f => f.members.includes(i))
  const u = E.recruit(i, Math.max(0, teamIdx))
  const diff = 14 // Lv1 -> Lv15
  for (const k of E.statKeys) if (k !== 'mov') u[k] += Math.round(diff * u.growth[k] / 100)
  u.lv = 15; u.promoted = true; u.cap = 40; u.leader = false
  const inc = [5, 3, 3, 2, 2, 1, 3, 2, 0]
  E.statKeys.forEach((k, idx) => u[k] += inc[idx])
  u.path380 = u.str + u.mag >= u.def * 2 ? 1 : 2
  if (u.path380 === 1) { u.str += 3; u.mag += 3 } else { u.hp += 6; u.def += 3 }
  E.forgeJade(u)
  E.learn(u, 'sk_edge')
  // Ma Tháp là chế độ riêng: cấp sẵn binh khí chính rèn +2
  if (E.nativeWeapon51) { u.gear[0] = E.nativeWeapon51(i); u.eq = 0 }
  if (u.gear[0]) { u.gear[0].forge50 = 2; u.gear[0].uses = u.gear[0].cap }
  u.life = u.hp; u.shields = [4]
  return u
 }

 function buildRogueArena(floor, rng) {
  E.grid(324) // 18 x 18
  const W = 18, H = 18
  const tiles = Array(W * H).fill(0)
  const areas = ['field', 'wood', 'hill', 'river', 'cave', 'void']
  const area = floor % 10 === 0 ? 'void' : areas[(floor - 1) % areas.length]
  // Road corridor down the middle + horizontal crossroad
  for (let y = 1; y < H - 1; y++) { tiles[y * W + 8] = 2; tiles[y * W + 9] = 2 }
  for (let x = 2; x < W - 2; x++) { tiles[8 * W + x] = 2; tiles[9 * W + x] = 2 }
  // Forts / Villages on flanks for tactical positioning
  for (const [fx, fy, t] of [[4, 8, 6], [13, 8, 6], [4, 12, 7], [13, 12, 7], [8, 4, 6], [9, 13, 6]]) tiles[fy * W + fx] = t
  // Forests & pillars avoiding spawn rows (1..4 and 14..16) and center roads
  for (let y = 4; y <= 13; y++) {
   for (let x = 1; x < W - 1; x++) {
    const p = y * W + x
    if (tiles[p] !== 0) continue
    const r = rng()
    if (r < 0.16) tiles[p] = 4 // forest
    else if (r < 0.22 && x !== 7 && x !== 10 && y !== 7 && y !== 10) tiles[p] = area === 'river' ? 3 : 5 // water/mountain obstacle
   }
  }
  const starts = [15 * W + 6, 15 * W + 8, 15 * W + 10, 15 * W + 12]
  const enemySpots = [
   2 * W + 8, 2 * W + 9, 3 * W + 5, 3 * W + 12, 4 * W + 7, 4 * W + 10,
   5 * W + 3, 5 * W + 14, 6 * W + 8, 6 * W + 9
  ]
  for (const p of [...starts, ...enemySpots]) if ([3, 5, 13].includes(tiles[p])) tiles[p] = 0
  return { tiles, area, starts, enemySpots }
 }

 async function launchRogueFloor() {
  if (!rogueRun) return
  const floor = rogueRun.floor
  const seedStr = rogueRun.seedBase + '_F' + floor
  const rng = mulberry32(hashSeed(seedStr))
  const arena = buildRogueArena(floor, rng)
  const isDragon = floor >= 10 && floor % 10 === 0
  const isBoss = floor % 3 === 0 || isDragon
  const mapObj = {
   id: 'rogue_floor_' + floor,
   r: 0,
   n: floor,
   kind: 'rogue',
   title: 'Ma Tháp · Tầng ' + floor + (isDragon ? ' (Hắc Long)' : isBoss ? ' (Thần Thú)' : ''),
   plot: 'Tầng ' + floor + ' · ' + (rogueRun.mode === 'daily' ? 'Thử Thách Ngày ' + rogueRun.seedLabel : 'Leo Tháp Chuẩn') + ' · Phúc Ấn: ' + (rogueRun.boons.length || 0),
   goal: 'clear',
   area: arena.area,
   seed: hashSeed(seedStr),
   limit: 18
  }
  // Prepare lightweight isolated G for combat helpers
  const rogueG = E.begin(0, false, 0)
  rogueG.gold = rogueRun.gold || 0
  rogueG.bag.herb = 6
  rogueG.rng = hashSeed(seedStr)
  for (const h of rogueRun.heroes) rogueG.army[h.i] = E.copy(h)
  E.setG(rogueG)
  E.setBase(E.copy(rogueG))

  const B = {
   map: mapObj,
   tiles: arena.tiles,
   wide: true,
   scripted: false,
   starts: arena.starts,
   gate: 2 * 18 + 8,
   keep: null,
   camps: [],
   shrines: [],
   seals: [0, 1, 2, 3], // Unlocked so any drafted hero can fight Hắc Long!
   units: [],
   turn: 1,
   phase: 0,
   log: [],
   kills: 0,
   loot: 0,
   dialogs: [],
   maxHit50: 0,
   rogue50: {
    floor,
    mode: rogueRun.mode,
    seedLabel: rogueRun.seedLabel,
    boons: rogueRun.boons.slice(),
    phoenixUsed: {}
   }
  }
  E.setB(B)

  // Place 4 player heroes
  rogueRun.heroes.forEach((h, idx) => {
   const u = E.copy(h)
   u.pos = arena.starts[idx]
   u.side = 0; u.leader = false; u.dead = false; u.done = false; u.guard = false
   u.venom = 0; u.status = ''; u.revived = false; u.refreshed = false
   u.relicRevived50 = false; u.breakRefreshed50 = false; u.broken50 = 0
   u.supportPaid50 = 0; u.fieldPaid = 0
   u.rage = hasBoon('sk_full') ? 100 : 60
   u.life = Math.max(Math.ceil(u.hp * 0.45), Math.min(u.hp, u.life || u.hp))
   u.gear.forEach(w => { w.uses = w.cap })
   B.units.push(u)
  })

  // Spawn enemies scaled to floor
  const rank = Math.min(22, 4 + Math.floor(floor * 1.35))
  const count = Math.min(8, 4 + Math.floor(floor / 2))
  const troopPool = [64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 56, 58, 60, 61]
  for (let k = 0; k < count; k++) {
   const spot = arena.enemySpots[k]
   let id = troopPool[Math.floor(rng() * troopPool.length)]
   let boss = false
   if (k === 0 && isDragon) { id = E.dragonIndex; boss = true }
   else if (k === 0 && isBoss) { id = E.bossIndex + ((Math.floor(floor / 3) - 1 + Math.floor(rng() * 10)) % 10); boss = true }
   else if (k === 1 && floor >= 12 && isBoss) { id = E.bossIndex + (floor % 10); boss = true }
   const foe = E.recruit(id, -1)
   foe.id += '_rogue_' + floor + '_' + k
   foe.side = 1; foe.boss = boss; foe.pos = spot; foe.awake = true; foe.squad = k + 1; foe.march = 1
   if (id === E.dragonIndex) {
    foe.lv = 20 + floor; foe.hp += 20 + floor * 2; foe.str += Math.floor(floor / 3); foe.mag += Math.floor(floor / 3)
    foe.life = foe.hp; foe.skills = ['sk_ward']
   } else {
    E.scaleEnemy(foe, rank, boss)
   }
   foe.done = false; foe.guard = false; foe.venom = 0; foe.status = ''; foe.rage = boss ? 40 : 0
   B.units.push(foe)
  }

  onPrepare()
  E.say('Cửu U Ma Tháp · Tầng ' + floor + ' · Diệt toàn bộ kẻ địch!')
  saveRogue()
  E.closeBox(); E.clearHistory()
  await E.startBoard(false)
 }

 function startRogueRun() {
  if (rogueDraft.length !== 4) return
  if (E.getG() && !E.getB()?.rogue50) savedCampaignBeforeRogue = E.copy(E.getG())
  const today = todayCode()
  const seedLabel = rogueMode === 'daily' ? today : String(Math.floor(100000 + Math.random() * 899999))
  rogueRun = {
   mode: rogueMode,
   seedLabel,
   seedBase: (rogueMode === 'daily' ? 'DAILY_' : 'STD_') + seedLabel,
   floor: 1,
   cleared: 0,
   kills: 0,
   maxHit: 0,
   gold: 0,
   boons: [],
   heroes: rogueDraft.map(makeRogueHero)
  }
  launchRogueFloor()
 }

 function saveRogue() {
  if (!rogueRun) return
  const st = readRogueStore()
  st.active = E.copy(rogueRun)
  writeRogueStore(st)
 }

 function resumeRogue() {
  const st = readRogueStore()
  if (!st.active) return E.toast('Không có lượt leo tháp đang dở.')
  if (E.getG() && !E.getB()?.rogue50) savedCampaignBeforeRogue = E.copy(E.getG())
  rogueRun = st.active
  launchRogueFloor()
 }

 function rogueBriefing() {
  const B = E.getB()
  if (!B?.rogue50) return
  const boonsHtml = B.rogue50.boons.length
   ? '<div class="box"><b class="warm">Phúc Ấn đang có (' + B.rogue50.boons.length + ')</b><p class="muted">' + B.rogue50.boons.map(id => BOON_MAP[id]?.name || id).join(' · ') + '</p></div>'
   : '<p class="muted">Vượt tầng này để chọn Phúc Ấn đầu tiên!</p>'
  E.box(B.map.title, '<div class="stack"><p>' + B.map.plot + '</p><b class="warm">Hạ toàn bộ ' + E.team(1).length + ' kẻ địch · ' + B.map.limit + ' lượt</b>' + boonsHtml + E.btn('Khai chiến Tầng ' + B.rogue50.floor, 'closeBox()', 'gold big') + '</div>')
 }

 function calcRogueRank(cleared, kills) {
  const score = cleared * 1000 + kills * 45 + (rogueRun?.maxHit || 0) * 3
  const rank = cleared >= 12 ? 'S+' : cleared >= 9 ? 'S' : cleared >= 6 ? 'A' : cleared >= 3 ? 'B' : 'C'
  return { score, rank }
 }

 function updateRogueBest(cleared, kills) {
  const st = readRogueStore()
  const { score, rank } = calcRogueRank(cleared, kills)
  if (!st.best || cleared > (st.best.floor || 0) || (cleared === st.best.floor && score > (st.best.score || 0))) {
   st.best = { floor: cleared, score, rank, date: todayCode() }
  }
  st.active = null
  writeRogueStore(st)
  // Also mirror best into campaign G if loaded
  const campG = savedCampaignBeforeRogue || E.loadData()?.G
  if (campG) campG.rogueBest = { floor: st.best.floor, score: st.best.score }
  return { score, rank }
 }

 function onRogueBattleEnd(result) {
  const B = E.getB()
  if (!B || !rogueRun) return exitRogue()
  rogueRun.kills += B.kills
  rogueRun.maxHit = Math.max(rogueRun.maxHit || 0, B.maxHit50 || 0)
  // Sync surviving heroes back into rogueRun
  for (const h of rogueRun.heroes) {
   const live = B.units.find(u => !u.side && u.i === h.i)
   if (live) {
    Object.assign(h, E.copy(live))
    h.life = live.life > 0 ? Math.min(h.hp, live.life + Math.ceil(h.hp * 0.5)) : Math.ceil(h.hp * 0.45)
    h.dead = false
    delete h.fieldBuff; delete h.fieldCD; delete h.fieldPaid; delete h.broken50; delete h.breakRefreshed50
   }
  }
  if (result < 0) {
   E.chime(110)
   const { score, rank } = updateRogueBest(rogueRun.cleared, rogueRun.kills)
   return showRunCardModal(rogueRun, score, rank, false)
  }
  E.chime(880)
  rogueRun.cleared = rogueRun.floor
  rogueRun.floor++
  saveRogue()
  showBoonPicker()
 }

 function showBoonPicker() {
  const rng = mulberry32(hashSeed(rogueRun.seedBase + '_BOON_' + rogueRun.cleared))
  const avail = BOONS.filter(b => b.id === 'forge_all' || !rogueRun.boons.includes(b.id))
  const pool = avail.length >= 3 ? avail.slice() : BOONS.slice()
  const picks = []
  while (picks.length < 3 && pool.length) {
   picks.push(pool.splice(Math.floor(rng() * pool.length), 1)[0])
  }
  const cards = picks.map(b => `<button type="button" class="boonCard" onclick="V5.pickBoon('${b.id}')">
   <span class="v5tag">${b.tag}</span><b class="warm">${b.name}</b><small>${b.desc}</small></button>`).join('')
  E.box('Vượt Tầng ' + rogueRun.cleared + ' · Chọn 1 Phúc Ấn', `<div class="stack">
   <p class="muted">Đội hình đã hồi 50% HP. Chọn 1 Phúc Ấn để mang lên Tầng ${rogueRun.floor}:</p>
   <div class="v5grid3">${cards}</div>
   <div class="actions">${E.btn('Xem Thẻ Thành Tích & Dừng sớm', 'V5.finishRogueEarly()', 'mini')}</div></div>`, true, true)
 }

 function pickBoon(id) {
  if (!rogueRun || !BOON_MAP[id]) return
  if (id === 'forge_all') {
   for (const h of rogueRun.heroes) {
    const w = h.gear[h.eq]
    if (w) w.forge50 = Math.min(5, (w.forge50 || 0) + 2)
   }
  }
  if (!rogueRun.boons.includes(id)) rogueRun.boons.push(id)
  E.chime(740)
  saveRogue()
  launchRogueFloor()
 }

 function finishRogueEarly() {
  if (!rogueRun) return exitRogue()
  const { score, rank } = updateRogueBest(rogueRun.cleared, rogueRun.kills)
  showRunCardModal(rogueRun, score, rank, true)
 }

 // ---------- SHAREABLE PNG RUN CARD (1080x600 CANVAS 2D) ----------
 function drawRunCardCanvas(canvas, run, score, rank) {
  const g = canvas.getContext('2d')
  if (!g) return
  const W = 1080, H = 600
  canvas.width = W; canvas.height = H
  // Background
  const bg = g.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0a0d1c'); bg.addColorStop(0.5, '#191426'); bg.addColorStop(1, '#2a1319')
  g.fillStyle = bg; g.fillRect(0, 0, W, H)
  // Double antique gold border
  g.strokeStyle = '#d7ad63'; g.lineWidth = 4; g.strokeRect(18, 18, W - 36, H - 36)
  g.strokeStyle = '#d7ad6366'; g.lineWidth = 1.5; g.strokeRect(28, 28, W - 56, H - 56)
  // Header
  g.fillStyle = '#f5ca7c'; g.font = 'bold 18px Georgia,serif'
  g.fillText('TỨ ẤN HẮC LONG · V5.0 MOBILE', 52, 68)
  g.fillStyle = '#fff3d2'; g.font = 'bold 42px Georgia,serif'
  g.fillText('CỬU U MA THÁP · THẺ THÀNH TÍCH', 52, 118)
  g.fillStyle = '#9fe2ff'; g.font = '600 18px system-ui'
  g.fillText((run.mode === 'daily' ? 'THỬ THÁCH NGÀY #' : 'SEED #') + run.seedLabel, 52, 150)
  // Rank Seal Box
  g.fillStyle = '#6f1d1d'; g.fillRect(W - 188, 48, 132, 112)
  g.strokeStyle = '#ffe08a'; g.lineWidth = 3; g.strokeRect(W - 188, 48, 132, 112)
  g.fillStyle = '#ffe59c'; g.textAlign = 'center'; g.font = 'bold 16px system-ui'
  g.fillText('XẾP HẠNG', W - 122, 74)
  g.font = 'bold 64px Georgia,serif'; g.fillText(rank, W - 122, 140)
  g.textAlign = 'left'
  // Key Stats Strip
  const statBoxes = [
   ['TẦNG ĐẠT ĐƯỢC', 'Tầng ' + run.cleared],
   ['ĐỊCH BỊ HẠ', String(run.kills)],
   ['ĐÒN MẠNH NHẤT', (run.maxHit || 0) + ' HP'],
   ['TỔNG ĐIỂM', String(score)]
  ]
  statBoxes.forEach(([lbl, val], idx) => {
   const bx = 52 + idx * 246, by = 180
   g.fillStyle = '#101524dd'; g.fillRect(bx, by, 230, 74)
   g.strokeStyle = '#8b7148'; g.lineWidth = 1.5; g.strokeRect(bx, by, 230, 74)
   g.fillStyle = '#c4beae'; g.font = '600 13px system-ui'; g.fillText(lbl, bx + 14, by + 24)
   g.fillStyle = '#ffdf89'; g.font = 'bold 28px Georgia,serif'; g.fillText(val, bx + 14, by + 58)
  })
  // 4 Drafted Hero Cards
  g.fillStyle = '#f5ca7c'; g.font = 'bold 17px system-ui'; g.fillText('ĐỘI HÌNH 4 DANH TƯỚNG', 52, 290)
  run.heroes.forEach((h, idx) => {
   const hx = 52 + idx * 246, hy = 304
   g.fillStyle = '#14192be6'; g.fillRect(hx, hy, 230, 128)
   g.strokeStyle = E.ART[h.i]?.color || '#b89455'; g.lineWidth = 2; g.strokeRect(hx, hy, 230, 128)
   const pKey = E.ART[h.i]?.path + (h.i === 0 ? '_divine_portrait' : '_portrait')
   const im = E.images?.[pKey] || E.images?.[E.ART[h.i]?.path + '_portrait']
   if (im && im.width) {
    try { g.drawImage(im, hx + 10, hy + 14, 74, 74) } catch {}
   } else {
    g.fillStyle = '#252d44'; g.fillRect(hx + 10, hy + 14, 74, 74)
    g.fillStyle = '#ffe399'; g.font = 'bold 34px Georgia,serif'; g.textAlign = 'center'
    g.fillText(h.name.slice(0, 1), hx + 47, hy + 64); g.textAlign = 'left'
   }
   g.fillStyle = '#fff3d2'; g.font = 'bold 19px Georgia,serif'; g.fillText(h.name, hx + 94, hy + 38, 128)
   g.fillStyle = '#8ce7ff'; g.font = '600 13px system-ui'; g.fillText('Cấp ' + h.lv + ' ★', hx + 94, hy + 60)
   const w = h.gear?.[h.eq]
   g.fillStyle = '#d8d0c0'; g.font = '12px system-ui'; g.fillText(w ? w.name + (w.forge50 ? ' +' + w.forge50 : '') : '', hx + 94, hy + 82, 128)
   g.fillStyle = '#ffcf76'; g.font = '600 12px system-ui'; g.fillText('HP ' + h.hp + ' · Công ' + Math.max(h.str, h.mag), hx + 12, hy + 112)
  })
  // Boons Footer
  g.fillStyle = '#f5ca7c'; g.font = 'bold 16px system-ui'; g.fillText('PHÚC ẤN ĐÃ NHẬN (' + run.boons.length + ')', 52, 468)
  const boonText = run.boons.length ? run.boons.map(id => BOON_MAP[id]?.name || id).join('  ·  ') : 'Chưa nhận Phúc Ấn'
  g.fillStyle = '#e5dfd0'; g.font = '16px system-ui'
  // Simple wrap across 2 lines
  const mid = boonText.length > 74 ? boonText.indexOf('·', 62) : -1
  if (mid > 0) {
   g.fillText(boonText.slice(0, mid).trim(), 52, 498, W - 104)
   g.fillText(boonText.slice(mid + 1).trim(), 52, 526, W - 104)
  } else {
   g.fillText(boonText, 52, 498, W - 104)
  }
  g.fillStyle = '#9ca3b5'; g.font = '14px system-ui'
  g.fillText('Chơi Tứ Ấn Hắc Long V5.0 · PWA Mobile SRPG', 52, 566)
 }

 let lastRunCard = null
 function showRunCardModal(run, score, rank, voluntary) {
  lastRunCard = { run: E.copy(run), score, rank }
  E.box(voluntary ? 'Hoàn thành Leo Tháp · Hạng ' + rank : 'Kết thúc Leo Tháp · Hạng ' + rank, `<div class="stack">
   <canvas id="runCard50" class="runCardPrev" width="1080" height="600"></canvas>
   <div class="box between"><b>Vượt ${run.cleared} tầng · ${run.kills} địch · Max hit ${run.maxHit || 0}</b><b class="warm">${score} điểm · Hạng ${rank}</b></div>
   <div class="actions">
    ${E.btn('⬇ Tải ảnh PNG chia sẻ', 'V5.downloadRunCard()', 'gold grow')}
    ${E.btn('Chơi lượt mới', 'V5.openRogue()', 'act')}
    ${E.btn('Thoát Ma Tháp', 'V5.exitRogue()')}
   </div></div>`, true, true)
  const cv = E.$('runCard50')
  if (cv) drawRunCardCanvas(cv, run, score, rank)
 }

 function downloadRunCard() {
  const cv = E.$('runCard50')
  if (!cv) return
  try {
   const a = document.createElement('a')
   a.href = cv.toDataURL('image/png')
   a.download = 'Tu-An-Ma-Thap-Tang-' + (lastRunCard?.run?.cleared || 0) + '.png'
   a.click()
   E.toast('Đã xuất Thẻ Thành Tích PNG!')
  } catch { E.toast('Trình duyệt chặn tải ảnh tự động.') }
 }

 function exitRogue() {
  rogueRun = null
  E.setB(null); E.setBase(null); E.setLocked(false); E.closeBox(); E.releaseArt()
  if (savedCampaignBeforeRogue) {
   E.setG(savedCampaignBeforeRogue)
   savedCampaignBeforeRogue = null
   E.camp(E.getG().route)
  } else {
   const data = E.loadData()
   E.home(data?.G?.route ?? 0)
  }
 }

 // ---------- NEW GAME+ VÒNG 110+ & CỨU NHÀ HỌ TẠ (PHASE 3) ----------
 function startNGPlus() {
  const oldG = E.getG()
  if (!oldG) return
  const nextLoop = Math.max(110, E.loop373(oldG) + 1)
  const fresh = E.begin(oldG.route || 0, oldG.hard, oldG.recruit || 0)
  fresh.loop_counter = nextLoop
  fresh.ore = (oldG.ore || 0) + 6
  fresh.gold = Math.max(900, Math.floor((oldG.gold || 0) * 0.5) + 620)
  fresh.relics50 = Array.isArray(oldG.relics50) ? oldG.relics50.slice() : []
  fresh.rogueBest = oldG.rogueBest ? E.copy(oldG.rogueBest) : { floor: 0, score: 0 }
  fresh.storyLog373 = oldG.storyLog373 ? E.copy(oldG.storyLog373) : {}
  fresh.links = Array.isArray(oldG.links) ? oldG.links.slice() : []
  fresh.savedTa50 = []
  fresh.bag.seal = Math.max(4, oldG.bag?.seal || 4)
  // Carry over weapon forge, enchants, kills, blessings & equipped relics; reset heroes to Lv5 for fresh tactical NG+
  for (let i = 0; i < E.heroCount; i++) {
   const prev = oldG.army[i], u = fresh.army[i]
   if (!prev || !u) continue
   if (prev.relic50) u.relic50 = prev.relic50
   // Bring hero to Lv5 baseline for NG+ scaling (+2 enemy rank)
   for (const k of E.statKeys) if (k !== 'mov') u[k] += Math.round(4 * u.growth[k] / 100)
   u.lv = 5; u.life = u.hp; u.scaled50 = true
   for (const pw of prev.gear) {
    let tw = u.gear.find(x => x.id === pw.id)
    // NG+: giữ nguyên binh khí chính/đồ đã lấy ở vòng trước
    if (!tw && (pw.id.startsWith('wp_native_') || pw.tier51 >= 3) && u.gear.length < 5) { tw = E.copy(pw); u.gear.push(tw) }
    if (tw) {
     if (pw.forge50) tw.forge50 = pw.forge50
     if (pw.enchant50) tw.enchant50 = pw.enchant50
     tw.kills = pw.kills || 0
     if (pw.blessing) tw.blessing = pw.blessing
    }
   }
  }
  E.setG(fresh); E.setB(null); E.setBase(null); E.closeBox(); E.save()
  E.camp(fresh.route)
  E.toast('✦ Khởi hành Vòng ' + nextLoop + ' (New Game+) · Mở toàn bộ 56 tướng, giữ Linh Ấn + binh khí chính/đồ tốt đã lấy!')
  return fresh
 }

 function dejaVuLines(k) {
  const G = E.getG()
  const loop = E.loop373(G)
  if (k === 0) {
   return [
    'Lưu Bị (bỗng khựng lại giữa cầu, bàn tay nắm chặt mảnh gương đồng): “Khoan đã… tiếng gõ bốn nhịp dưới gầm cầu này… Ta đã từng đi qua cây cầu này ở Vòng ' + (loop - 1) + ' rồi!”',
    'Quan Vũ: “Đại ca, ánh mắt của huynh… hình như huynh biết tên kẻ giữ cầu kia là Mã Hạc trước cả khi hắn mở lời.”',
    'Lưu Bị: “Kiếp này ta nhớ hết rồi. Vân Trường, Dực Đức — lần này ta sẽ không chỉ thắng trận, mà sẽ cứu cả bốn anh em nhà họ Tạ!”'
   ]
  }
  if ([5, 18, 29, 43].includes(k)) {
   return ['✦ Ký ức Vòng ' + loop + ' · Đưa Chủ Soái áp sát ' + TA_RESCUE[k].name + ' khi hắn còn ≤ 40% HP để chọn [Trao Vật Chứng · Cứu ' + TA_RESCUE[k].name + ']!']
  }
  return []
 }

 function canSaveTa(u) {
  const B = E.getB(), G = E.getG()
  if (!B?.scripted || !u || u.side || !u.leader) return null
  const k = B.map.k
  if (!TA_RESCUE[k]) return null
  if (E.loop373(G) < 110 && (G.ta37 || 0) < 4) return null
  const boss = E.team(1).find(v => v.boss && v.life > 0)
  if (!boss || E.dist(u.pos, boss.pos) !== 1) return null
  if (boss.life * 10 > boss.hp * 4) return null // Needs <= 40% HP
  return boss
 }

 function doSaveTa(u, boss) {
  const B = E.getB(), G = E.getG()
  if (!B || !boss || !TA_RESCUE[B.map.k]) return false
  const k = B.map.k
  G.savedTa50 ??= []
  if (!G.savedTa50.includes(k)) G.savedTa50.push(k)
  boss.life = 0; boss.dead = false; boss.savedTa50 = true
  G.ore = (G.ore || 0) + 3
  B.events373 ??= []; B.dialogs ??= []
  const lines = TA_RESCUE[k].lines
  B.events373.push(...lines); B.dialogs.push(...lines)
  for (const l of lines) E.say(l)
  E.chime(880)
  E.toast('✦ Đã cứu ' + TA_RESCUE[k].name + '! (' + G.savedTa50.length + '/4 anh em nhà họ Tạ)')
  return true
 }

 // ---------- LAZY CHAPTER OFFLINE PRECACHE (PHASE 3) ----------
 async function cacheNextChapter(button) {
  if (!button) return
  button.disabled = true
  try {
   const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((_, rej) => setTimeout(rej, 15000))])
   const c = await caches.open('tu-an-500-' + reg.scope)
   const G = E.getG() || E.loadData()?.G
   const r = G?.route ?? 0
   const prog = G?.progress?.[r] ?? 0
   const heroIds = new Set(G ? E.formation(r) : E.cast37[0][0])
   for (let step = 0; step < 2; step++) {
    for (const id of (E.cast37[r]?.[prog + step] || [])) heroIds.add(id)
   }
   const enemyIds = new Set([56, 57, 58, 64, 65, 66])
   for (let step = 0; step < 2; step++) {
    const m = E.Maps[r * 12 + prog + step]
    if (!m) continue
    if (m.skin != null) enemyIds.add(m.skin)
    for (const part of (m.army || '').split(' ').filter(Boolean)) {
     const id = +part.split(':')[0]
     if (Number.isInteger(id)) enemyIds.add(id)
    }
   }
   const keys = new Set(['tiles', 'arena', 'guard', 'spark', 'fx', 'hook', 'arts', E.ogg30() ? 'theme1' : 'alt1', E.ogg30() ? 'theme2' : 'alt2'])
   for (const i of heroIds) {
    const p = E.ART[i]?.path
    if (!p) continue
    for (const suf of ['_portrait', '_map', '_marshal', '_battle', '_royal', '_light', '_spirit']) if (E.SRC[p + suf]) keys.add(p + suf)
   }
   for (const i of enemyIds) {
    const p = E.ART[i]?.path
    if (!p) continue
    for (const suf of ['', '_poses', '_extra']) if (E.SRC[p + suf]) keys.add(p + suf)
   }
   const paths = ['index.html', 'v5.js', ...[...keys].map(k => E.SRC[k]).filter(Boolean)]
   const unique = [...new Set(paths)]
   let failed = 0
   const ensure = async path => {
    const req = new Request(new URL(path, reg.scope))
    for (let n = 0; n < 3; n++) {
     try { if (!await c.match(req)) await c.add(req); return } catch { if (n < 2) await new Promise(res => setTimeout(res, 250 * (n + 1))) }
    }
    failed++
   }
   const batch = E.getLite() ? 2 : 5
   for (let i = 0; i < unique.length; i += batch) {
    await Promise.all(unique.slice(i, i + batch).map(ensure))
    button.textContent = 'Đang lưu chương kế ' + Math.min(i + batch, unique.length) + ' / ' + unique.length
   }
   if (failed) throw Error('incomplete')
   button.textContent = '✓ Đã tải ngoại tuyến 2 hồi kế (' + unique.length + ' tệp)'
  } catch {
   button.disabled = false
   button.textContent = 'Chưa tải đủ chương kế · Thử lại'
  }
 }

 // ---------- EXPORT PUBLIC V5 API ----------
 window.V5 = {
  version: '5.0.0',
  RELICS,
  ENCHANTS,
  BOONS,
  FORGE_COSTS,
  TA_RESCUE,
  get campAll() { return campAll },
  init(bridge) { E = bridge },
  isDevMode,
  toggleDevMode,
  toggleCampAll,
  relicInfo,
  movBonus,
  speedBonus,
  critBonus,
  skillCost,
  modForecast,
  onPrepare,
  onTurnStart,
  onHit,
  onKill,
  onRevive,
  shake50,
  paintPreview,
  installPinch,
  nextUnit,
  openBlacksmith,
  forgeWeapon,
  enchantWeapon,
  swapBlessing,
  openRelics,
  equipRelic,
  coldOpen,skipTap51,
  slashColdOpen: () => {},
  finishColdOpen,
  readFullIntro,
  openRogue,
  setRogueTab,
  setRogueMode,
  toggleRogueHero,
  randomRogueDraft,
  startRogueRun,
  resumeRogue,
  saveRogue,
  rogueSummary,
  rogueBriefing,
  onRogueBattleEnd,
  pickBoon,
  finishRogueEarly,
  downloadRunCard,
  drawRunCardCanvas,
  exitRogue,
  startNGPlus,
  dejaVuLines,
  canSaveTa,
  doSaveTa,
  cacheNextChapter,
  // Helpers exposed for automated QA testing
  _getRogueRun: () => rogueRun,
  _setRogueDraft: arr => { rogueDraft = arr.slice(0, 4) },
  _setRogueMode: m => { rogueMode = m },
  _hashSeed: hashSeed,
  _mulberry32: mulberry32
 }
})()
