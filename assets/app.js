/* ============================================================
   七宗罪 · 暗面图鉴
   零依赖单页应用：封面 / 图鉴 / 单题试炼 / 判定 / 结果 / 分享卡
   所有文案、插画、配色均本地化，不发起任何网络请求。
   ============================================================ */

/* ------------------------------------------------------------
   一、内容数据
   ------------------------------------------------------------ */
const SINS = [
  {
    key: 'pride',
    label: '傲慢',
    labelEn: 'Pride',
    latin: 'Superbia',
    color: '#c9a84c',
    icon: '👑',
    demon: '路西法',
    myth: '堕落天使',
    image: 'assets/sins/webp/pride-lucifer.webp',
    briefComment: '你倾向于坚持自我标准，也容易在意外界评价。',
    tagline: '你把「我是谁」这件事，看得比什么都重。',
    keywords: ['标准感', '不服气', '体面'],
    reading: [
      '你心里有一把别人看不见的尺子：它丈量品味、能力、付出，也丈量别人配不配。你不是爱炫耀的人，更多时候是「不肯将就」——敷衍的方案、凑合的关系、含糊的态度，都会让你生理性地不适。你对自己苛刻的程度，远超你对别人的挑剔。',
      '你的自尊不是空中楼阁，它建立在一次次「我做到了」之上。所以你真正害怕的不是失败，而是被看轻：被人当成普通的那一个。这种恐惧让你不断拔高自己，也让你在需要示弱的时候，习惯性地站得更直。',
    ],
    light: ['高标准是一种稀缺能力：你能把事打磨到别人做不到的完成度', '不服输，让你在所有人都放弃的地方仍然继续'],
    shadow: ['把「求助」当成认输，于是独自硬扛到崩', '保留判断的样子容易显冷，也错过了被理解的机会'],
    advice: '允许自己在少数人面前卸下盔甲——真正的尊严，不需要每一场都赢。',
    echo: '你嘴上说不在乎，心里其实一直在暗暗较劲。',
  },
  {
    key: 'envy',
    label: '嫉妒',
    labelEn: 'Envy',
    latin: 'Invidia',
    color: '#2d8a4e',
    icon: '🐍',
    demon: '利维坦',
    myth: '深海巨蛇',
    image: 'assets/sins/webp/envy-leviathan.webp',
    briefComment: '你对周遭的变化很敏感，容易在比较中产生情绪波动。',
    tagline: '你有一双太准的眼睛，总先看见别人手里的光。',
    keywords: ['敏锐', '比较', '不甘'],
    reading: [
      '你能一眼看出谁比自己强、强在哪里。这份洞察本该是天赋，却常常先变成刺痛：朋友圈的一张照片、同事的一句汇报，都能让你在心里默默重排座次。你不是见不得别人好，你是受不了「那本该是我」。',
      '嫉妒的深处其实是渴望——你想要的，往往是你真心珍视却还没得到的东西。它像一条深海里的蛇，安静、缠人，但也提醒你：你的欲望是有方向的。把「凭什么是他」换成「我要怎么去」，这条蛇就会替你带路。',
    ],
    light: ['精准的差距感知力，让你学什么都比别人快', '那份不甘心，是长期主义者最耐烧的燃料'],
    shadow: ['把别人的高光当成对自己的判决书，越比越耗', '用贬低别人来平衡自己，会悄悄弄丢朋友'],
    advice: '承认「我想要」，比假装「我不在乎」轻松得多。',
    echo: '你为别人鼓掌，同时在心里记下自己的位置。',
  },
  {
    key: 'wrath',
    label: '暴怒',
    labelEn: 'Wrath',
    latin: 'Ira',
    color: '#c41e3a',
    icon: '🔥',
    demon: '撒旦',
    myth: '火焰恶魔',
    image: 'assets/sins/webp/wrath-satan.webp',
    briefComment: '你有着炽热的内心，情绪是你最真实的表达。',
    tagline: '你的底线很清楚，越线的人会立刻知道。',
    keywords: ['直接', '烈性', '护短'],
    reading: [
      '你的情绪没有中间地带：喜欢就是喜欢，不公就是不公。你反应快、出手直，遇到欺负人的事几乎本能地要站出来——多数时候，你愤怒的对象不是自己受了委屈，而是「这事不该这样」。',
      '火气来得快，去得也快。你很少记仇，却常常后悔：话说出口的那一刻很痛快，收场却要花很久。你的愤怒本质上是边界感，是「我在乎」的另一种说法。学会在爆发前留三秒，你的火就会从烧伤人，变成照亮人。',
    ],
    light: ['强烈的正义感与行动力，别人还在犹豫时你已经站出来', '情绪真实，从不让人猜你的位置'],
    shadow: ['一句话点燃全场，事后要花十倍力气修补', '长期压着的怒气，会转成对自己的钝痛'],
    advice: '把「你怎么能这样」换成「我现在的感受是」——同一股火，说法不同，结局不同。',
    echo: '平时温和，一旦被踩到原则，温度会瞬间升到燃点。',
  },
  {
    key: 'sloth',
    label: '懒惰',
    labelEn: 'Sloth',
    latin: 'Acedia',
    color: '#5a6980',
    icon: '🌫️',
    demon: '贝希摩斯',
    myth: '大地巨兽',
    image: 'assets/sins/webp/sloth-behemoth.webp',
    briefComment: '你享受安逸，懂得在忙碌中寻找属于自己的舒适区。',
    tagline: '你不是不想动，你是在等一个值得动的理由。',
    keywords: ['松弛', '蓄力', '拖延'],
    reading: [
      '你对「必须」有种天生的抵抗：被安排的事总要拖到最后一刻，自己想做的时候却能一口气做到天亮。这不是懒，是你的能量需要理由才肯启动。你在等那种心动的信号，等不到，就先躺着。',
      '中世纪把这种状态叫作 acedia——灵魂的倦怠，不是身体的疲惫。它常常来自「做了也没意义」的无力感。你的舒适区其实是一座堡垒：安全，但也挡住了风。当你找到一个真正在意的小目标，那头沉睡的巨兽会站起来。',
    ],
    light: ['极高的松弛感，能在高压里保全自己', '不盲目忙碌，往往看得清哪些事根本不必做'],
    shadow: ['用「再等等」推迟所有重要的事，机会在等待里过期', '长期低耗之后，会开始怀疑自己是不是废了'],
    advice: '别等状态好，先做五分钟——你需要的从来不是动力，是启动。',
    echo: '你知道该起身了，却总想再躺一会儿。',
  },
  {
    key: 'greed',
    label: '贪婪',
    labelEn: 'Greed',
    latin: 'Avaritia',
    color: '#b8860b',
    icon: '💰',
    demon: '玛门',
    myth: '黄金恶魔',
    image: 'assets/sins/webp/greed-mammon.webp',
    briefComment: '你对拥有有着天然的渴望，相信越多越安全。',
    tagline: '你相信「更多」是一种安全。',
    keywords: ['目标感', '囤积', '不安'],
    reading: [
      '你对数字、对机会、对「还能再多一点」有天然的敏感。别人看到的是够了，你看到的是缺口。这种饥渴让你比同龄人更早开始积累，也让你很难真正享受已经拥有的——快乐总在下一个目标达成之后，而那个之后永远不来。',
      '贪婪在神话里是黄金恶魔玛门，它许诺的不是快乐，是不再害怕。你的囤积欲背后，往往藏着一段「曾经不够」的记忆。承认它，你才能把「占有」换成「使用」：钱、时间、爱，都是拿来用的，不是拿来数的。',
    ],
    light: ['强烈的资源意识，别人还在观望时你已经在布局', '对目标的执着，是不可替代的推进力'],
    shadow: ['把安全感全押在「拥有」上，于是永远缺一点', '用价格衡量人和事，会错过不值钱但重要的东西'],
    advice: '每月问自己一次：如果从今天起不再增加，我现在的生活够好吗？',
    echo: '你笑着说不重要，手却在悄悄收紧。',
  },
  {
    key: 'gluttony',
    label: '暴食',
    labelEn: 'Gluttony',
    latin: 'Gula',
    color: '#8b4585',
    icon: '🍷',
    demon: '别西卜',
    myth: '暴食之王',
    image: 'assets/sins/webp/gluttony-beelzebub.webp',
    briefComment: '你对生活充满热情，善于在日常中发现满足与快乐。',
    tagline: '你用「多一点」来安抚自己。',
    keywords: ['丰盛', '补偿', '感官'],
    reading: [
      '你很难对「再来一份」说不：食物、剧集、购物车、深夜的聊天，什么都不想停。这不是意志力的问题，而是你把「满」当成了安全信号——胃是满的，心就不空。你的快乐非常具体：热的、甜的、软的、有香气的，都能立刻把你从低谷里捞出来。',
      '暴食在七宗罪里最容易被原谅，也最容易被忽视。它真正消耗你的不是体重，而是那种「停不下来」的失控感。你不需要戒掉快乐，只需要在快乐之前问一句：我现在饿的，是胃，还是别的什么？',
    ],
    light: ['旺盛的感受力，你能从很小的东西里得到巨大的满足', '待人热情，擅长把日子过得有滋味'],
    shadow: ['用进食和消费填补情绪空洞，事后常伴羞耻', '界限感模糊，容易被别人拖着走'],
    advice: '把「我都要」换成「我先要一个」——满足感不需要用数量证明。',
    echo: '白天自律，晚上补偿。',
  },
  {
    key: 'lust',
    label: '色欲',
    labelEn: 'Lust',
    latin: 'Luxuria',
    color: '#d4577a',
    icon: '🌹',
    demon: '阿斯蒙蒂斯',
    myth: '玫瑰情欲',
    image: 'assets/sins/webp/lust-asmodeus.webp',
    briefComment: '你内心炽热，感性与冲动是你最真实的生命底色。',
    tagline: '你靠感觉活着，理性常常晚一步到场。',
    keywords: ['热烈', '审美', '易感'],
    reading: [
      '你对美、对氛围、对一个人身上的气味和光线极其敏感。别人在分析合不合适，你已经在感受心不心动。这种直觉让你拥有比别人浓烈得多的体验，也让你在需要冷静的时刻，被自己的感受牵着走。',
      '色欲在神话里不只是情欲，而是「被渴望牵着走」的总称。你容易上头，也容易失望——因为你爱上的常常是自己投射出去的那个版本。学会在心动之后多留一点时间，你会发现真正让你留下的，往往不是最初那道光。',
    ],
    light: ['强烈的情感浓度与审美直觉，你让关系有温度', '敢爱，不将就，愿意为真心付出代价'],
    shadow: ['把心动当答案，反复进入又退出', '用新鲜的刺激盖住空虚，越追越空'],
    advice: '心动是邀请，不是判决——先看清人，再交出自己的时间。',
    echo: '你嘴上很清醒，身体和心却总是先投降。',
  },
];

const SIN_MAP = Object.fromEntries(SINS.map((s) => [s.key, s]));

const QUESTIONS = [
  { id: 1, text: '在团队合作中，我常常觉得自己的想法比别人的更出色', dimension: 'pride' },
  { id: 2, text: '当别人跟不上我的思路时，我会感到不耐烦', dimension: 'pride' },
  { id: 3, text: '看到朋友取得好成绩或升职加薪，我心里会有一丝不舒服', dimension: 'envy' },
  { id: 4, text: '我经常忍不住拿自己和身边的人做比较', dimension: 'envy' },
  { id: 5, text: '遇到不公平的事情时，我会非常愤怒，难以平复', dimension: 'wrath' },
  { id: 6, text: '别人轻微的批评或质疑，就容易让我情绪激动', dimension: 'wrath' },
  { id: 7, text: '面对需要长期坚持的目标，我很容易半途而废', dimension: 'sloth' },
  { id: 8, text: '即使有很多事要做，我也倾向于先拖延到最后一刻', dimension: 'sloth' },
  { id: 9, text: '看到喜欢的东西，即使不需要也会想要拥有', dimension: 'greed' },
  { id: 10, text: '我会担心自己拥有的资源（金钱、机会等）不够多', dimension: 'greed' },
  { id: 11, text: '面对美食时，我很难控制自己的食量', dimension: 'gluttony' },
  { id: 12, text: '心情不好的时候，我会通过大量吃东西来缓解', dimension: 'gluttony' },
  { id: 13, text: '我很容易被外表有吸引力的人所打动', dimension: 'lust' },
  { id: 14, text: '在做出重要决定时，感性冲动常常影响我的判断', dimension: 'lust' },
  { id: 15, text: '我时常觉得自己内心有一股力量在驱使追求更多', dimension: 'pride' },
];

const SCALE = [
  { value: 1, label: '非常不符合', num: 'Ⅰ' },
  { value: 2, label: '不太符合', num: 'Ⅱ' },
  { value: 3, label: '一般', num: 'Ⅲ' },
  { value: 4, label: '比较符合', num: 'Ⅳ' },
  { value: 5, label: '非常符合', num: 'Ⅴ' },
];

const DISCLAIMER =
  '本测试仅供趣味娱乐参考，不构成任何专业心理评估或诊断依据。结果不代表真实人格，请理性看待。';

const JUDGE_LINES = ['正在称量你的灵魂……', '七个罪人依次开口……', '记录你最深的那一半……'];

const STORE_KEY = 'sintest.v1';

/* ------------------------------------------------------------
   二、状态
   ------------------------------------------------------------ */
const state = {
  view: 'cover', // cover | gallery | quiz | judge | result
  index: 0,
  answers: {},
  result: null,
  judgeStep: 0,
  shareUrl: '',
};

const app = document.getElementById('app');

/* ------------------------------------------------------------
   三、小工具
   ------------------------------------------------------------ */
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const answeredCount = () => Object.keys(state.answers).length;
const isComplete = () => answeredCount() === QUESTIONS.length;
const isSinDone = (k) => QUESTIONS.filter((q) => q.dimension === k).every((q) => state.answers[q.id] !== undefined);

const hexRgb = (hex) => {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
const rgba = (hex, a) => `rgba(${hexRgb(hex).join(',')},${a})`;
const shade = (hex, k) =>
  '#' + hexRgb(hex).map((c) => Math.round(Math.min(255, c * k)).toString(16).padStart(2, '0')).join('');

const sinVars = (sin) =>
  [
    `--sc:${sin.color}`,
    `--sc-dk:${shade(sin.color, 0.45)}`,
    `--sc-a26:${rgba(sin.color, 0.26)}`,
    `--sc-a45:${rgba(sin.color, 0.45)}`,
    `--sc-a60:${rgba(sin.color, 0.6)}`,
    `--sc-a65:${rgba(sin.color, 0.65)}`,
    `--sc-a70:${rgba(sin.color, 0.7)}`,
  ].join(';');

/* 七罪圣印：手绘线性 SVG，替代 emoji */
const GLYPHS = {
  pride: '<path d="M4 18.2 5.4 8.6l3.9 3.9L12 5.4l2.7 7.1 3.9-3.9L20 18.2z"/><path d="M5 20.6h14"/><circle cx="12" cy="3.2" r="1"/>',
  envy:
    '<path d="M4.4 19.2c3.9 0 3.9-4.3 7.8-4.3s3.9-4.3 7.8-4.3"/><circle cx="19.4" cy="10.6" r="2.1"/><path d="M9 15.4l-1.6-2"/><circle cx="20.5" cy="9.9" r=".45"/>',
  wrath:
    '<path d="M12 21c-4.1 0-6.6-2.7-6.6-6.2 0-2.4 1.2-4 2.6-5.6-.2 2.3 1.3 2.9 2.2 1.4.8-1.3.5-3.4-.4-5.2 2.9 1 4.6 3.3 4.9 6 .9-.5 1.4-1.4 1.5-2.6 1.6 1.6 2.4 3.4 2.4 5.6C18.6 18.3 16.1 21 12 21z"/>',
  sloth:
    '<path d="M3.2 8.6c2.3-2.6 4.4 2.6 6.7 0s4.4 2.6 6.7 0 2.6 2.2 3.2 1.6"/><path d="M4.6 13.6c1.9-2.1 3.6 2.1 5.5 0s3.6 2.1 5.5 0"/><path d="M6.4 18h7"/>',
  greed:
    '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4l3.1 4.6L12 16.6 8.9 12z"/><path d="M12 3.8v3.6M12 16.6v3.6"/>',
  gluttony:
    '<path d="M6.8 3.6h10.4v2.6a5.2 5.2 0 0 1-10.4 0z"/><path d="M12 11.4v6.2"/><path d="M8.4 20.4h7.2"/><path d="M6.8 3.6c0 1.6 2.3 2 5.2 2s5.2-.4 5.2-2"/>',
  lust:
    '<path d="M12.4 12.6a1.7 1.7 0 0 1 1.7 1.7 2.9 2.9 0 0 1-2.9 2.9 4.3 4.3 0 0 1-4.3-4.3 5.8 5.8 0 0 1 5.8-5.8 7.3 7.3 0 0 1 7.3 7.3"/><path d="M6.6 16.4c-1.4 1.6-2.2 3-2.2 4.2"/>',
};
const glyph = (key, cls = '') =>
  `<svg class="glyph ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[key] || ''}</svg>`;

const topOf = (el) => el && el.scrollIntoView({ block: 'start', behavior: 'smooth' });

/* 本地存档 */
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ answers: state.answers }));
  } catch (e) {}
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data && data.answers && typeof data.answers === 'object') {
      const clean = {};
      QUESTIONS.forEach((q) => {
        const v = Number(data.answers[q.id]);
        if (v >= 1 && v <= 5) clean[q.id] = v;
      });
      state.answers = clean;
    }
  } catch (e) {}
}
function clearSave() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch (e) {}
}

/* ------------------------------------------------------------
   四、计分
   ------------------------------------------------------------ */
function computeResult() {
  const sums = Object.fromEntries(SINS.map((s) => [s.key, 0]));
  const counts = Object.fromEntries(SINS.map((s) => [s.key, 0]));

  QUESTIONS.forEach((q) => {
    sums[q.dimension] += state.answers[q.id] ?? 1;
    counts[q.dimension] += 1;
  });

  const dimensions = {};
  Object.keys(sums).forEach((key) => {
    const max = 5 * counts[key];
    dimensions[key] = Math.min(100, Math.max(0, Math.round((sums[key] / max) * 100)));
  });

  const ranked = Object.keys(dimensions)
    .map((dimension) => ({ dimension, score: dimensions[dimension] }))
    .sort((a, b) => b.score - a.score);

  return {
    dimensions,
    ranked,
    top2: ranked.slice(0, 2),
    briefComment: SIN_MAP[ranked[0].dimension].briefComment,
    disclaimer: DISCLAIMER,
    at: new Date(),
  };
}

/* ------------------------------------------------------------
   五、雷达图（可复用：页面 / 分享卡）
   ------------------------------------------------------------ */
function radarGeo(cx, cy, R) {
  const start = -Math.PI / 2;
  const step = (Math.PI * 2) / SINS.length;
  return SINS.map((s, i) => {
    const a = start + i * step;
    return { sin: s, a, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
}

function drawRadarInto(ctx, scores, o) {
  const { cx, cy, R, t = 1, labelFont = '11px', labelColor = true, ringColor = 'rgba(201,168,76,.14)' } = o;
  const pts = radarGeo(cx, cy, R);
  const dom = SIN_MAP[scores.__dom] || SINS[0];

  // 同心环
  [0.25, 0.5, 0.75, 1].forEach((k) => {
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = cx + (p.x - cx) * k;
      const y = cy + (p.y - cy) * k;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // 辐条
  pts.forEach((p) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = 'rgba(201,168,76,.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // 数据多边形
  const dp = SINS.map((s, i) => {
    const r = R * ((scores[s.key] || 0) / 100) * t;
    const a = -Math.PI / 2 + (i * Math.PI * 2) / SINS.length;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  ctx.beginPath();
  dp.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();

  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  g.addColorStop(0, rgba(dom.color, 0.42));
  g.addColorStop(0.7, rgba(dom.color, 0.16));
  g.addColorStop(1, 'rgba(173,22,32,.06)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = rgba(dom.color, 0.9);
  ctx.lineWidth = 2;
  ctx.stroke();

  // 顶点与标签
  ctx.font = labelFont + ' "Songti SC", "Noto Serif CJK SC", SimSun, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  pts.forEach((p, i) => {
    const d = dp[i];
    ctx.beginPath();
    ctx.arc(d.x, d.y, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = p.sin.color;
    ctx.fill();
    ctx.strokeStyle = '#06060a';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const lx = cx + (p.x - cx) * 1.14;
    const ly = cy + (p.y - cy) * 1.14;
    ctx.font = labelFont + ' "Songti SC", "Noto Serif CJK SC", SimSun, serif';
    ctx.fillStyle = labelColor ? rgba(p.sin.color, 0.95) : '#c9a84c';
    ctx.fillText(`${p.sin.label} ${scores[p.sin.key] ?? 0}`, lx, ly);
  });
}

function animateRadar(canvas, result) {
  const width = Math.min(document.documentElement.clientWidth - 88, 320);
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.style.width = width + 'px';
  canvas.style.height = width + 'px';
  canvas.width = width * dpr;
  canvas.height = width * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const scores = { ...result.dimensions, __dom: result.top2[0].dimension };
  const start = performance.now();
  const dur = 950;
  const tick = (now) => {
    const k = Math.min(1, (now - start) / dur);
    const t = 1 - Math.pow(1 - k, 3);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, width);
    drawRadarInto(ctx, scores, { cx: width / 2, cy: width / 2, R: width * 0.33, t });
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ------------------------------------------------------------
   六、视图：封面
   ------------------------------------------------------------ */
function Cover() {
  const done = answeredCount();
  const resume = done > 0 && !isComplete();

  const sigils = SINS.map(
    (s) =>
      `<button class="sigil" data-action="gallery" style="${sinVars(s)}" aria-label="${s.label}">
         <span class="sigil__glyph" style="color:${rgba(s.color, 0.92)};filter:drop-shadow(0 0 9px ${rgba(s.color, 0.45)})">${glyph(s.key)}</span>
         <span class="sigil__name" style="color:${rgba(s.color, 0.85)}">${s.label}</span>
       </button>`
  ).join('');

  return `
    <div class="screen cover">
      <div class="cover__amb" style="background-image:url('assets/sins/webp/hero-banner.webp')"></div>
      <div class="cover__scrim"></div>

      <div class="cover__inner">

        <figure class="cover__plate">
          <div class="cover__art" style="background-image:url('assets/sins/webp/hero-banner.webp')"></div>
        </figure>

        <h1 class="t-cn-title cover__title">七宗罪
          <small>The Seven Deadly Sins</small>
        </h1>

        <p class="cover__lead">
          每个人心里都住着七个罪人。<br />
          回答十五个问题，看<em>谁最先开口</em>。
        </p>

        <div class="sigil-row">${sigils}</div>

        <div style="display:grid;gap:10px">
          <button class="btn" data-action="begin">${resume ? `继续试炼 · 已完成 ${done}/15` : '开 始 试 炼'}</button>
          ${
            resume
              ? `<button class="btn btn--ghost" data-action="restart">重新开始</button>`
              : `<button class="btn btn--ghost" data-action="gallery">先看七罪图鉴</button>`
          }
        </div>

        <p class="cover__foot">DARK ARCHETYPE · 仅供娱乐</p>
      </div>
    </div>`;
}

function crestSVG() {
  return `<svg class="cover__crest" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="30" stroke="#c9a84c" stroke-opacity=".45" stroke-dasharray="1 4"/>
    <circle cx="32" cy="32" r="23" stroke="#c9a84c" stroke-opacity=".3"/>
    <path d="M32 9 L37 27 L55 32 L37 37 L32 55 L27 37 L9 32 L27 27 Z" stroke="#e8cf8a" stroke-opacity=".9" fill="rgba(201,168,76,.1)"/>
    <circle cx="32" cy="32" r="3.4" fill="#f4e6b8"/>
  </svg>`;
}

/* ------------------------------------------------------------
   七、视图：图鉴
   ------------------------------------------------------------ */
function Gallery() {
  const cards = SINS.map(
    (s, i) => `
      <article class="gal-card" style="${sinVars(s)};animation-delay:${(i * 0.05).toFixed(2)}s">
        <img class="gal-card__art" src="${s.image}" alt="${s.label} · ${s.demon}" loading="lazy" />
        <div class="gal-card__body">
          <span class="gal-card__idx">${String(i + 1).padStart(2, '0')} / ${s.latin.toUpperCase()}</span>
          <h3 class="gal-card__name">${s.label}</h3>
          <p class="gal-card__sub">${s.demon} · ${s.myth}</p>
          <p class="gal-card__txt">${esc(s.tagline)}</p>
        </div>
      </article>`
  ).join('');

  return `
    <div class="screen gallery">
      <div class="topbar">
        <button class="topbar__back" data-action="home" aria-label="返回">←</button>
        <span class="topbar__t">七罪图鉴</span>
      </div>
      <div style="padding:0 22px 18px">
        <p class="t-body" style="font-size:13px">
          七个原型各有其形。它们不是罪名，而是同一种渴望的七种走向。
        </p>
      </div>
      <div class="gal-list">${cards}</div>
      <div class="actions" style="margin-top:22px">
        <button class="btn" data-action="begin">开 始 试 炼</button>
      </div>
    </div>`;
}

/* ------------------------------------------------------------
   八、视图：试炼（单题一屏）
   ------------------------------------------------------------ */
function sealsRow() {
  return SINS.map((s) => {
    const done = isSinDone(s.key);
    return `<span class="seal${done ? ' done' : ''}" style="${sinVars(s)}" title="${s.label}">${glyph(s.key)}</span>`;
  }).join('');
}

function Quiz() {
  const q = QUESTIONS[state.index];
  const sin = SIN_MAP[q.dimension];
  const chosen = state.answers[q.id];
  const done = answeredCount();
  const pct = Math.round((done / QUESTIONS.length) * 100);

  const opts = SCALE.map(
    (o, i) => `
      <button class="opt${chosen === o.value ? ' chosen' : ''}" data-action="pick" data-v="${o.value}"
              style="animation-delay:${(0.06 + i * 0.045).toFixed(3)}s" aria-label="${o.label}">
        <span class="opt__num">${o.num}</span>
        <span class="opt__label">${o.label}</span>
        <span class="opt__mark"></span>
      </button>`
  ).join('');

  return `
    <div class="screen quiz" style="${sinVars(sin)}">
      <div class="quiz__head">
        <div class="quiz__row">
          <span class="quiz__count"><b>${String(state.index + 1).padStart(2, '0')}</b>/ 15</span>
          <span class="quiz__pct">${pct}%</span>
        </div>
        <div class="quiz__bar"><i style="width:${(state.index / QUESTIONS.length) * 100}%"></i></div>
        <div class="seals">${sealsRow()}</div>
      </div>

      <div class="quiz__body">
        <div class="quiz__ghost">${crestGhost()}</div>
        <p class="quiz__sin"><i></i>${sin.label} · ${sin.latin.toUpperCase()}</p>
        <p class="quiz__q">${esc(q.text)}</p>
        <div class="opts">${opts}</div>
      </div>

      <div class="quiz__foot">
        <button class="quiz__nav" data-action="prev" ${state.index === 0 ? 'disabled' : ''}>← 上一题</button>
        <span>答案会自动保存</span>
      </div>
    </div>`;
}

function crestGhost() {
  return `<svg viewBox="0 0 64 64" width="190" height="190" fill="none" style="width:190px;height:190px">
    <circle cx="32" cy="32" r="30" stroke="#c9a84c" stroke-dasharray="1 5"/>
    <path d="M32 6 L38 26 L58 32 L38 38 L32 58 L26 38 L6 32 L26 26 Z" stroke="#c9a84c"/>
    <circle cx="32" cy="32" r="4" fill="#c9a84c"/>
  </svg>`;
}

/* ------------------------------------------------------------
   九、视图：判定
   ------------------------------------------------------------ */
function Judge() {
  return `
    <div class="screen judge">
      <div class="judge__ring">
        <svg viewBox="0 0 176 176" fill="none" aria-hidden="true">
          <g class="r1"><circle cx="88" cy="88" r="82" stroke="#c9a84c" stroke-opacity=".28" stroke-dasharray="2 7"/></g>
          <g class="r2"><circle cx="88" cy="88" r="66" stroke="#c9a84c" stroke-opacity=".22" stroke-dasharray="14 10"/></g>
          <g class="r3">
            <path d="M88 16 L96 66 L146 88 L96 110 L88 160 L80 110 L30 88 L80 66 Z"
                  stroke="#e8cf8a" stroke-opacity=".55" fill="rgba(201,168,76,.05)"/>
          </g>
        </svg>
        <div class="judge__core">Ⅶ</div>
      </div>
      <div>
        <p class="judge__txt" id="judge-txt">${JUDGE_LINES[0]}</p>
      </div>
      <p class="judge__sub">SEVEN · DEMONS · ONE · SOUL</p>
    </div>`;
}

/* ------------------------------------------------------------
   十、视图：结果
   ------------------------------------------------------------ */
function Result(r) {
  const first = SIN_MAP[r.top2[0].dimension];
  const second = SIN_MAP[r.top2[1].dimension];
  const ranked = r.ranked;

  const chips = first.keywords.map((k) => `<span class="chip">${k}</span>`).join('');

  const bars = ranked
    .map((item, i) => {
      const s = SIN_MAP[item.dimension];
      return `
        <div class="bar-row" style="${sinVars(s)};animation-delay:${(0.1 + i * 0.07).toFixed(2)}s">
          <span class="bar-row__rank">${i + 1}</span>
          <div class="bar-row__main">
            <div class="bar-row__top">
              <span class="bar-row__name">${s.label}<i>${s.labelEn}</i></span>
            </div>
            <div class="bar-row__track"><div class="bar-row__fill" data-w="${item.score}"></div></div>
          </div>
          <span class="bar-row__val">${item.score}</span>
        </div>`;
    })
    .join('');

  const reading = first.reading.map((p) => `<p>${esc(p)}</p>`).join('');

  const combo = `
    <p class="combo__t">${first.label} × ${second.label}</p>
    <p class="combo__p">${esc(first.label)}是主旋律——${esc(first.tagline)}而${esc(second.label)}是暗处的回声：${esc(second.echo)}</p>`;

  return `
    <div class="screen result" style="${sinVars(first)}">
      <section class="hero">
        <div class="hero__art" style="background-image:url('${first.image}')"></div>
        <div class="hero__scrim"></div>
        <div class="hero__content">
          <p class="hero__eyebrow">你的主导罪</p>
          <h1 class="hero__name">${first.label}</h1>
          <p class="hero__latin">${first.latin}</p>
          <p class="hero__demon">${first.demon} · ${first.myth}</p>
          <div class="score-seal">
            ${sealSVG(first.color)}
            <span class="score-seal__n">${r.top2[0].score}</span>
            <span class="score-seal__u">SCORE</span>
          </div>
        </div>
      </section>

      <section class="verdict reveal" style="animation-delay:.15s">
        <p class="verdict__q">${esc(first.tagline)}</p>
        <p class="verdict__s">${esc(r.briefComment)}</p>
      </section>

      <section class="sec reveal" style="animation-delay:.25s">
        <div class="sec-head"><span class="sec-head__line"></span><span class="sec-head__txt">暗 面 档 案</span><span class="sec-head__line"></span></div>
        <div class="chips" style="margin-bottom:16px">${chips}</div>
        <div class="prose">${reading}</div>
      </section>

      <section class="sec reveal" style="animation-delay:.35s">
        <div class="duo">
          <div class="duo__box duo__box--light">
            <p class="duo__h">✦ 天 赋</p>
            <ul class="duo__list">${first.light.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>
          <div class="duo__box duo__box--dark">
            <p class="duo__h">☾ 阴 影</p>
            <ul class="duo__list">${first.shadow.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>
        </div>
        <p class="prose" style="margin-top:14px;font-size:13px;color:var(--ink-mute)">
          ${esc(first.advice)}
        </p>
      </section>

      <section class="sec reveal" style="animation-delay:.45s">
        <div class="sec-head"><span class="sec-head__line"></span><span class="sec-head__txt">灵 魂 构 成</span><span class="sec-head__line"></span></div>
        <div class="radar-wrap"><canvas id="radar"></canvas></div>
      </section>

      <section class="sec reveal" style="animation-delay:.5s">
        <div class="series">${bars}</div>
      </section>

      <section class="sec reveal" style="animation-delay:.6s">
        <div class="panel corners combo">
          <div class="combo__seal" style="${sinVars(second)};border-color:${rgba(second.color, 0.5)}">${glyph(second.key)}</div>
          <div style="min-width:0">${combo}</div>
        </div>
      </section>

      <section class="sec reveal" style="animation-delay:.68s">
        <div class="actions" style="padding:0">
          <button class="btn btn--gold" data-action="share">生 成 结 果 卡</button>
          <button class="btn btn--ghost" data-action="restart">重新试炼</button>
        </div>
      </section>

      <p class="disclaimer">${esc(r.disclaimer)}</p>
    </div>`;
}

function sealSVG(color) {
  return `<svg viewBox="0 0 74 74" fill="none" aria-hidden="true">
    <circle cx="37" cy="37" r="35" stroke="${color}" stroke-opacity=".35"/>
    <circle cx="37" cy="37" r="29" stroke="${color}" stroke-opacity=".22" stroke-dasharray="2 4"/>
    <path d="M37 8 L40 34 L66 37 L40 40 L37 66 L34 40 L8 37 L34 34 Z" fill="${color}" fill-opacity=".1" stroke="${color}" stroke-opacity=".55"/>
  </svg>`;
}

/* ------------------------------------------------------------
   十一、分享卡（canvas 长图）
   ------------------------------------------------------------ */
function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function buildShareCard(r) {
  const W = 1080;
  const H = 1440;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const first = SIN_MAP[r.top2[0].dimension];

  const SERIF = '"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif';

  // 底色
  ctx.fillStyle = '#06060a';
  ctx.fillRect(0, 0, W, H);

  // 主罪插画：放大裁切，避开原图自带的边框文字
  const artH = 760;
  try {
    const img = await loadImage(first.image);
    if (img) {
      const zoom = 1.45;
      const dw = W * zoom;
      const dh = (dw * img.height) / img.width;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, artH);
      ctx.clip();
      ctx.drawImage(img, (W - dw) / 2, -dh * 0.145, dw, dh);
      ctx.restore();
    }
  } catch (e) {}

  // 压暗与渐隐
  const scrim = ctx.createLinearGradient(0, 0, 0, artH);
  scrim.addColorStop(0, 'rgba(6,6,10,.66)');
  scrim.addColorStop(0.3, 'rgba(6,6,10,.1)');
  scrim.addColorStop(0.62, 'rgba(6,6,10,.55)');
  scrim.addColorStop(1, '#06060a');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, artH);

  // 顶部两角压暗，遮蔽原图自带的边框文字
  [[0, 0], [W, 0]].forEach(function (pt) {
    const v = ctx.createRadialGradient(pt[0], pt[1], 10, pt[0], pt[1], 300);
    v.addColorStop(0, 'rgba(6,6,10,.97)');
    v.addColorStop(0.55, 'rgba(6,6,10,.85)');
    v.addColorStop(1, 'rgba(6,6,10,0)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, 300);
  });

  // 罪色光晕
  const glow = ctx.createRadialGradient(W / 2, 700, 20, W / 2, 700, 640);
  glow.addColorStop(0, rgba(first.color, 0.26));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 双线外框
  ctx.strokeStyle = rgba('#c9a84c', 0.34);
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 34, W - 68, H - 68);
  ctx.strokeStyle = rgba('#c9a84c', 0.13);
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, W - 88, H - 88);

  // 顶部标识与日期
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = rgba('#c9a84c', 0.92);
  ctx.font = '27px ' + SERIF;
  ctx.fillText('七 宗 罪 · 暗 面 图 鉴', 80, 112);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(200,190,170,.42)';
  ctx.font = '23px ' + SERIF;
  const d = r.at;
  ctx.fillText(
    d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0'),
    W - 80,
    112
  );

  // 主导罪
  ctx.textAlign = 'center';
  ctx.shadowColor = rgba(first.color, 0.75);
  ctx.shadowBlur = 54;
  ctx.fillStyle = '#fdf6e4';
  ctx.font = '700 142px ' + SERIF;
  ctx.fillText(first.label, W / 2, 626);
  ctx.shadowBlur = 0;

  ctx.fillStyle = rgba(first.color, 0.95);
  ctx.font = '26px ' + SERIF;
  ctx.fillText(first.latin.toUpperCase().split('').join(' '), W / 2, 676);

  ctx.fillStyle = 'rgba(226,216,198,.82)';
  ctx.font = '30px ' + SERIF;
  ctx.fillText(first.demon + ' · ' + first.myth, W / 2, 722);

  // 判定语
  ctx.fillStyle = 'rgba(242,234,218,.96)';
  ctx.font = '33px ' + SERIF;
  const tl = wrapText(ctx, first.tagline, 800).slice(0, 2);
  tl.forEach((ln, i) => ctx.fillText(ln, W / 2, 786 + i * 50));

  // 分隔线
  ctx.strokeStyle = rgba('#c9a84c', 0.22);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(90, 872);
  ctx.lineTo(W - 90, 872);
  ctx.stroke();

  // 雷达（左）
  const scores = Object.assign({}, r.dimensions, { __dom: first.key });
  drawRadarInto(ctx, scores, {
    cx: 268,
    cy: 1088,
    R: 142,
    labelFont: '19px',
    ringColor: 'rgba(201,168,76,.16)',
  });

  // 序列（右）
  const lx = 528;
  ctx.textAlign = 'left';
  ctx.fillStyle = rgba('#c9a84c', 0.8);
  ctx.font = '23px ' + SERIF;
  ctx.fillText('七 罪 序 列', lx, 938);

  const bw = 448;
  r.ranked.slice(0, 3).forEach((it, i) => {
    const s = SIN_MAP[it.dimension];
    const y = 996 + i * 78;
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(226,216,198,.9)';
    ctx.font = '27px ' + SERIF;
    ctx.fillText(s.label, lx, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = rgba(s.color, 1);
    ctx.font = '700 29px ' + SERIF;
    ctx.fillText(String(it.score), W - 100, y);
    ctx.textAlign = 'left';

    ctx.fillStyle = 'rgba(255,255,255,.07)';
    ctx.fillRect(lx, y + 14, bw, 4);
    const grad = ctx.createLinearGradient(lx, 0, lx + bw, 0);
    grad.addColorStop(0, shade(s.color, 0.5));
    grad.addColorStop(1, s.color);
    ctx.fillStyle = grad;
    ctx.fillRect(lx, y + 14, (bw * it.score) / 100, 4);
  });

  // 关键词
  let kx = lx;
  const ky = 1258;
  ctx.font = '23px ' + SERIF;
  first.keywords.forEach((k) => {
    const tw = ctx.measureText(k).width + 40;
    ctx.strokeStyle = rgba('#c9a84c', 0.38);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(kx, ky - 26, tw, 40, 20);
    ctx.stroke();
    ctx.fillStyle = 'rgba(240,232,210,.88)';
    ctx.fillText(k, kx + 20, ky + 2);
    kx += tw + 13;
  });

  // 底部
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(150,140,120,.6)';
  ctx.font = '22px ' + SERIF;
  ctx.fillText('15 道题 · 七种原型 · 仅供娱乐', W / 2, H - 96);
  ctx.fillStyle = rgba('#c9a84c', 0.45);
  ctx.font = '19px ' + SERIF;
  ctx.fillText('THE SEVEN DEADLY SINS', W / 2, H - 62);

  return cv;
}

/* ------------------------------------------------------------
   十二、氛围：余烬粒子
   ------------------------------------------------------------ */
function initEmbers() {
  const cv = document.getElementById('embers');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, dpr;
  const parts = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.clientWidth;
    h = cv.clientHeight;
    cv.width = w * dpr;
    cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const N = 26;
  const spawn = (p, first) => {
    p.x = Math.random() * w;
    p.y = first ? Math.random() * h : h + 12;
    p.r = 0.6 + Math.random() * 1.7;
    p.vy = -(0.12 + Math.random() * 0.4);
    p.vx = (Math.random() - 0.5) * 0.22;
    p.a = 0.12 + Math.random() * 0.4;
    p.ph = Math.random() * Math.PI * 2;
    p.gold = Math.random() > 0.42;
  };
  for (let i = 0; i < N; i++) {
    const p = {};
    spawn(p, true);
    parts.push(p);
  }

  let raf;
  const loop = () => {
    ctx.clearRect(0, 0, w, h);
    const t = performance.now() / 1000;
    parts.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx + Math.sin(t * 0.8 + p.ph) * 0.14;
      if (p.y < -20) spawn(p, false);
      const flick = 0.55 + 0.45 * Math.sin(t * 2.2 + p.ph);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? `rgba(226,198,120,${p.a * flick})` : `rgba(200,60,60,${p.a * flick * 0.8})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(loop);
  };
  if (!reduce) raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => {
    if (reduce) return;
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(loop);
  });
}

/* ------------------------------------------------------------
   十三、渲染与流程
   ------------------------------------------------------------ */
function viewHtml() {
  switch (state.view) {
    case 'gallery':
      return Gallery();
    case 'quiz':
      return Quiz();
    case 'judge':
      return Judge();
    case 'result':
      return Result(state.result);
    default:
      return Cover();
  }
}

function render(animate = false) {
  app.innerHTML = viewHtml();
  if (animate) {
    app.style.animation = 'none';
    void app.offsetWidth;
    app.style.animation = '';
  }
  afterRender();
}

function afterRender() {
  if (state.view === 'result' && state.result) {
    const canvas = document.getElementById('radar');
    if (canvas) animateRadar(canvas, state.result);
    // 条形图延迟展开
    const fills = document.querySelectorAll('.bar-row__fill');
    requestAnimationFrame(() => {
      setTimeout(() => fills.forEach((f) => (f.style.width = f.dataset.w + '%')), 120);
    });
  }
}

function go(view, animate = true) {
  state.view = view;
  render(animate);
  window.scrollTo({ top: 0 });
}

function beginQuiz(fresh) {
  if (fresh) {
    state.answers = {};
    clearSave();
  }
  state.index = 0;
  while (state.index < QUESTIONS.length && state.answers[QUESTIONS[state.index].id] !== undefined) {
    state.index += 1;
  }
  if (state.index >= QUESTIONS.length) state.index = 0;
  go('quiz');
}

function startJudge() {
  if (navigator.vibrate) {
    try { navigator.vibrate([6, 40, 18]); } catch (e) {}
  }
  go('judge');
  state.judgeStep = 0;
  const txt = document.getElementById('judge-txt');
  const timer = setInterval(() => {
    state.judgeStep += 1;
    if (state.judgeStep < JUDGE_LINES.length) {
      if (txt) {
        txt.textContent = JUDGE_LINES[state.judgeStep];
        txt.style.opacity = 0;
        setTimeout(() => (txt.style.opacity = 1), 40);
      }
    } else clearInterval(timer);
  }, 620);

  setTimeout(() => {
    clearInterval(timer);
    state.result = computeResult();
    state.shareUrl = '';
    go('result');
    clearSave();
  }, 2050);
}

/* 事件委托 */
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'begin') return beginQuiz(false);
  if (action === 'restart') return beginQuiz(true);
  if (action === 'gallery') return go('gallery');
  if (action === 'home') return go('cover');

  if (action === 'pick') {
    const q = QUESTIONS[state.index];
    const v = Number(el.dataset.v);
    state.answers[q.id] = v;
    save();
    if (navigator.vibrate) {
      try { navigator.vibrate(8); } catch (e) {}
    }
    // 立刻反馈，再推进
    document.querySelectorAll('.opt').forEach((o) => o.classList.toggle('chosen', o === el));
    const bar = document.querySelector('.quiz__bar i');
    if (bar) bar.style.width = `${((state.index + 1) / QUESTIONS.length) * 100}%`;
    setTimeout(() => {
      if (state.index < QUESTIONS.length - 1) {
        state.index += 1;
        render();
      } else if (isComplete()) {
        startJudge();
      } else {
        // 还有漏答的题，跳到第一道未答
        const miss = QUESTIONS.findIndex((qq) => state.answers[qq.id] === undefined);
        state.index = miss === -1 ? 0 : miss;
        render();
      }
    }, 230);
    return;
  }

  if (action === 'prev') {
    if (state.index > 0) {
      state.index -= 1;
      render();
    }
    return;
  }

  if (action === 'share') {
    openShare();
    return;
  }
});

/* ------------------------------------------------------------
   十四、分享卡弹层
   ------------------------------------------------------------ */
let shareBusy = false;

async function openShare() {
  if (shareBusy || !state.result) return;
  shareBusy = true;
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal__bar">
      <span class="modal__title">结 果 卡</span>
      <button class="modal__close" data-close aria-label="关闭">✕</button>
    </div>
    <div class="modal__body"><div class="t-eyebrow">绘制中……</div></div>
    <p class="modal__hint">长按图片可保存到相册</p>
    <div class="modal__foot">
      <a class="btn btn--gold" download="七宗罪-结果卡.jpg" data-dl>保 存 图 片</a>
      <button class="btn btn--ghost" data-close>返 回 结 果</button>
    </div>`;
  document.body.appendChild(modal);

  const close = () => {
    modal.remove();
    shareBusy = false;
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (ev) => {
    if (ev.key === 'Escape') close();
  };
  document.addEventListener('keydown', onKey);
  modal.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-close]')) close();
  });

  try {
    const cv = await buildShareCard(state.result);
    let url = '';
    try {
      url = cv.toDataURL('image/jpeg', 0.94);
    } catch (err) {
      url = '';
    }
    const body = modal.querySelector('.modal__body');
    if (url) {
      body.innerHTML = `<img src="${url}" alt="结果卡" />`;
      const dl = modal.querySelector('[data-dl]');
      if (dl) {
        dl.href = url;
        dl.setAttribute('download', `七宗罪·${SIN_MAP[state.result.top2[0].dimension].label}.jpg`);
      }
    } else {
      body.innerHTML = `<p class="t-body" style="text-align:center">当前打开方式无法导出图片，<br/>请用本地服务器打开后再试。</p>`;
    }
  } catch (err) {
    modal.querySelector('.modal__body').innerHTML = `<p class="t-body">生成失败，请重试。</p>`;
  }
  shareBusy = false;
}

/* ------------------------------------------------------------
   十五、启动
   ------------------------------------------------------------ */
load();
initEmbers();
render(true);

window.__dev = { state, render, computeResult, QUESTIONS, SINS, go };

/* Android 返回键：先关弹层，再退回封面；已封面则返回 true 让系统退出 App */
window.__androidBack = function () {
  const modal = document.querySelector('.modal');
  if (modal) {
    modal.remove();
    return false;
  }
  if (state.view === 'cover') return true;
  if (state.view === 'judge') return false;
  go(state.view === 'quiz' ? 'cover' : 'cover');
  return false;
};
