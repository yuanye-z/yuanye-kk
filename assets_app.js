/* 今日看点：当日更新，滚动展示 */
const TODAY_DATA = {
  "2026-12-25": [
    ["人民日报","尽我所能，也敬我不能。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端"],
    ["人民日报","时间在倒数，我们仍向前。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端"],
    ["人民日报","昨日不可追，明日须臾期。纵有疾风起，花开终有时。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端"],
    ["人民日报","你走过的每一步，都算数。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端"],
    ["人民日报","技术可以帮助人创造美，却不能代替人判断什么是美。","https://yn.people.com.cn/n2/2026/1217/c372441-41781344.html","人民日报 12-17 05版"],
    ["人民日报","一个在晨光中从容吃完早餐、迈着轻快步伐走进校门的孩子，比一个睡眼惺忪、被闹钟拽起来塞进校门的孩子，更有可能长成我们期待的模样。","https://news.yunnan.cn/system/2026/12/24/034230591.shtml","人民日报 12-24 05版 权若青"],
    ["羊城晚报","向外求而不得，向内求，生生不息。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/13/content_2980_775347.htm","羊城晚报 12-13 曹林"],
    ["羊城晚报","在互联网上没有什么感动能超过一天。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/13/content_2980_775347.htm","羊城晚报 12-13 曹林"],
    ["羊城晚报","防诈的最后一道闸门，是克制贪念、尊重常识——不贪意外之财，不图无本之利，不为虚幻的高回报孤注一掷。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/24/content_2974_776580.htm","羊城晚报 12-24 林如敏"]
  ],
  "2026-12-26": [
    ["人民日报","把行动交给现在，把结果交给时间。","https://www.peopleapp.com/column/30035369883-500000527188","人民日报夜读"],
    ["人民日报","所有光芒的背后，一定藏着汗水。","https://www.peopleapp.com/column/30035369883-500000527188","人民日报夜读"],
    ["羊城晚报","我们在“既要又要”前的无力、委屈与内耗，往往源于没有那个自洽的内核。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/20/content_2980_776032.htm","《“既要、又要、还要”是一个伪问题》羊城晚报 12-20 曹林"],
    ["羊城晚报","将一个擅长做到极致，争取到了属于自己的用户，就足以去抗拒那种“既要又要”的要求。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/20/content_2980_776032.htm","羊城晚报 12-20 曹林"],
    ["羊城晚报","“慢一点”里有守望与牵挂。","https://ep.ycwb.com/epaper/gdjs/h5/html5/2026-12/15/content_1167_775521.htm","羊城晚报 12-15"],
  ]
};
const _pad = n => String(n).padStart(2, "0");
const _fmtDay = d => `${d.getFullYear()}-${_pad(d.getMonth() + 1)}-${_pad(d.getDate())}`;
/* 来源 → 官方站点。搜索页多为脚本渲染，直开会白屏；改为限定站点的原文检索 */
const _SITE = {
  "人民日报": "people.com.cn",
  "主流媒体": "news.cn",
  "公众号": "mp.weixin.qq.com",
  "抖音": "douyin.com",
  "小红书": "xiaohongshu.com"
};
/* 链接即原文地址，不再二次检索；无链接的条目不渲染成可点 */
let _curDay = "";
const _td = document.getElementById("today-date");
const _track = document.getElementById("today-track");
const _row = it => {
  const link = it[2] || "";
  const note = it[3] ? `<span class="cite">${it[3]}</span>` : "";
  return link
    ? `<a class="today-item can" href="${link}" target="_blank" rel="noopener"><span class="src">${it[0]}</span><span class="tx">${it[1]}</span>${note}</a>`
    : `<div class="today-item"><span class="src">${it[0]}</span><span class="tx">${it[1]}</span>${note}</div>`;
};
let _pickDay = "";   /* 空＝跟随当天；否则看指定往期 */
function renderToday() {
  _curDay = _pickDay || _fmtDay(new Date());
  if (_td) _td.textContent = _curDay + " · 每日更新";
  if (!_track) return;
  const keys = Object.keys(TODAY_DATA).sort();
  /* 当天有就用当天；当天还没补入，就延用最近一天，不显示空白 */
  const useDay = TODAY_DATA[_curDay] ? _curDay : keys[keys.length - 1];
  const items = (useDay && TODAY_DATA[useDay]) || [];
  _td.textContent = useDay + (_pickDay ? " · 往期" : " · 每日更新");
  const back = document.getElementById("today-back");
  if (back) back.hidden = !_pickDay;
  _track.innerHTML = items.map(_row).join("") + items.map(_row).join("");   /* 双份，滚动到一半无缝接回 */
}
renderToday();

/* 往期看点：点日期展开，选一天回看 */
(function initArchive(){
  const td = document.getElementById("today-date");
  const panel = document.getElementById("today-archive");
  const back = document.getElementById("today-back");
  if (!td || !panel) return;
  td.style.cursor = "pointer";
  td.title = "看往期";
  const days = Object.keys(TODAY_DATA).sort().reverse();
  panel.innerHTML = days.map(d =>
    `<button type="button" data-d="${d}">${d}<em>${TODAY_DATA[d].length} 条</em></button>`
  ).join("");
  td.addEventListener("click", () => { panel.hidden = !panel.hidden; });
  panel.addEventListener("click", e => {
    const b = e.target.closest("button[data-d]");
    if (!b) return;
    _pickDay = b.dataset.d;
    panel.hidden = true;
    renderToday();
  });
  if (back) back.addEventListener("click", () => { _pickDay = ""; renderToday(); });
})();

/* 零点跨日：每秒比对日期，变了就重渲染（含日期与内容） */
/* 零点跨日：算到下一个零点再触发一次，不每秒轮询 */
(function scheduleNextDay(){
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const wait = Math.min(next - now + 1500, 2147483647);
  setTimeout(() => { renderToday(); scheduleNextDay(); }, wait);
})();

/* 公众号文章区：文章由原野复制链接发来，此处按链接归类（智能域 / 公共域） */
const MP_ARTICLES = [
  {title:"先规划，再动手：我的 WorkBuddy 工作台（可复制）", src:"糖果的智能体", url:"https://mp.weixin.qq.com/s/G_t-fPID8f_6WDPjqyy6pg", zone:"ai"},
  {title:"WorkBuddy 100 条场景分类提示词，建议收藏（附完整 PDF）", src:"派蒙的数分笔记", url:"https://mp.weixin.qq.com/s/K5qP5Uo3ShQ2XhZsVTxKnw", zone:"ai"},
  {title:"太强了！WorkBuddy 直接把我的整个工作台搭出来了（详细教程版）", src:"自动研习局", url:"https://mp.weixin.qq.com/s/hPLBVXBt3-JxW87pz1UlHA", zone:"ai"},
  {title:"GPT6.3 保姆级教程，手把手教你把一个想法做成视频（附提示词）", src:"无书AIGC", url:"https://mp.weixin.qq.com/s/SEdVbKVZ8WvbKljnu5PU4Q", zone:"ai"},
  {title:"不用羡慕 GPT-6.3 Astra 了！实测 5 组真实素材，纳米Work太能打了", src:"丶平凡世界", url:"https://mp.weixin.qq.com/s/QalgrjzUTj3ZFtQpkf4qmg", zone:"ai"},
  {title:"ima+浏览器，手把手教你把刷到的网页一键存进知识库（超详细保姆教程）", src:"宇飞用AI", url:"https://mp.weixin.qq.com/s/0H3nPc2jzK2CxZ81eopADg", zone:"ai"},
  {title:"Workbuddy 万字保姆级教程！", src:"Git源宝", url:"https://mp.weixin.qq.com/s/wsMB8kwMf8ZNajzMbsPUDg", zone:"ai"},
  {title:"用 WorkBuddy 做了四家公司，小但是赚.钱……（附完整流程）", src:"小熙的AI", url:"https://mp.weixin.qq.com/s/60iqpK9odN4-Bq6At7irQA", zone:"ai"},
  {title:"2026 男女爽感排行对比", src:"陆家嘴金融圈", url:"https://mp.weixin.qq.com/s/7IxPW6VYHenFmvnLqGkNbA", zone:"pub"},
  {title:"人生七大定律：把一切交给时间", src:"师墨北", url:"https://mp.weixin.qq.com/s/ZtMN2m8B2F27SPs_DmSEqg", zone:"pub"},
  {title:"永远不要跟任何人谈论自己的孩子，好的坏的都不谈，有正事的家长，谁天天聊自己孩子，只有那种拿孩子证明自己的人，才把孩子当谈资", src:"品读时刻", url:"https://mp.weixin.qq.com/s/uMW5nwRFrpPDft6PsQH4mg", zone:"pub"},
  {title:"值得珍藏！《投资最重要的事》100 段精华", src:"投资家", url:"https://mp.weixin.qq.com/s/OilYzjImy6PgZbo2I90ItA", zone:"pub"},
  {title:"一位母亲告诫儿子：“娶妻，可以娶贫、娶拙、娶矮、娶丑，都无妨。唯独一种女人，千万别娶——心怨。”", src:"一生必读", url:"https://mp.weixin.qq.com/s/uN5PJpzVYNtF91AVPJbmrw", zone:"pub"},
  {title:"如何成为一个逻辑清晰的人？（8000 字干货）", src:"Karen新品类研究", url:"https://mp.weixin.qq.com/s/JuQ2nDTh63Gz1R6uVnoW0w", zone:"pub"},
  {title:"00 后男生在深圳手握 500 套房源，月入近百万；5 年前到广东在工地打工、住城中村；创业时从 6 点干到 23 点，当二房东曾被吓坏，“人命最重要”", src:"南方都市报", url:"https://mp.weixin.qq.com/s/TAeLV6oRN36ud3hX8Nr0yw", zone:"pub"},
  {title:"股票分析体系（从未如此详尽）", src:"VC/PE/MA金融圈", url:"https://mp.weixin.qq.com/s/CNVc5hLiH-2ygcGCnzc9Zw", zone:"pub"}
];
function renderMp(){
  const ai = document.getElementById("mpAiList"), pub = document.getElementById("mpPubList");
  if(!ai || !pub) return;
  const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const mk = (list, zone) => {
    const arr = (MP_ARTICLES || []).filter(x => (x.zone || "pub") === zone);
    if(!arr.length){
      list.innerHTML = `<div class="mp-empty">${zone==="ai" ? "暂无 AI 智能类文章。" : "暂无文章。"}</div>`;
      return;
    }
    list.innerHTML = arr.map(a => `<a class="mp-item" href="${esc(a.url)}" target="_blank" rel="noopener" title="${esc(a.title)}"><span class="mt">${esc(a.title)}</span><span class="ms">${esc(a.src || "公众号")}</span></a>`).join("");
  };
  mk(ai, "ai");
  mk(pub, "pub");
}
renderMp();

/* 已发布作品（高播放优先）：封面用第18天定版图，点击开视频号主页 */
const WORKS = [
  { t:"当爹的不喊累", img:"covers/18-01.png?v=2", href:"https://weixin.qq.com/sph/AV5EtNvRX3" },
  { t:"下次是哪次",   img:"covers/18-02.png?v=2", href:"https://weixin.qq.com/sph/AqECxwacuI" },
  { t:"等你有空才敢打", img:"covers/18-03.png?v=2", href:"https://weixin.qq.com/sph/AlH3Qwydc8" },
  { t:"一个人待着",   img:"covers/18-04.png?v=2", href:"https://weixin.qq.com/sph/Ax32cTWW2h" },
  { t:"等不来的心愿", img:"covers/18-05.png?v=2", href:"https://weixin.qq.com/sph/ARCnLYHS9g" },
  { t:"攒了一辈子",   img:"covers/18-06.png?v=2", href:"https://weixin.qq.com/sph/AUFvufqqUp" }
];
const HOME_URL = "";
const mkWork = (w, idx) => {
  /* 只展示不跳转：链接一律不进页面 */
  const el = document.createElement("div");
  el.className = "work";
  el.innerHTML = `
    <img src="${w.img}" alt="${w.t}" width="640" height="1136" loading="${idx < 3 ? "eager" : "lazy"}" decoding="async">
    <span class="play"><svg viewBox="0 0 24 24" fill="#1B3A6B"><path d="M8 5v14l11-7z"/></svg></span>
    `;
  return el;
};
const wbox = document.getElementById("wtrack");
/* 一排 3 个，整组双份上下循环，滚到一半无缝接回 */
[WORKS, WORKS].forEach(group=>{
  const g = document.createElement("div");
  g.className = "wgrid";
  group.forEach((w,i)=>g.appendChild(mkWork(w,i)));
  wbox.appendChild(g);
});
/* 链接未配：作品区只展示封面，点击不跳转 */

/* 标签前头像高度 = 标签卡实际高度（标签尺寸不动，只让头像与卡片上下平行） */
const syncKpiAvatar = () => {
  const card = document.querySelector(".kpi");
  if(!card) return;
  document.documentElement.style.setProperty("--kpi-h", card.getBoundingClientRect().height + "px");
};
syncKpiAvatar();
window.addEventListener("resize", syncKpiAvatar);
if(document.fonts && document.fonts.ready) document.fonts.ready.then(syncKpiAvatar);

/* 页脚落款：建站日 2026年12月25日，固定居中 */
function renderFootMark(){
  const el = document.getElementById("footMark");
  if(el) el.textContent = "2026年12月25日";
}
renderFootMark();

/* 刷新小标签：带时间戳强刷，绕过缓存 */
const rt = document.getElementById("refreshTag");
if(rt) rt.addEventListener("click", () => {
  const u = new URL(location.href);
  u.searchParams.set("v", Date.now());
  location.replace(u.toString());
});

const RHYTHM = [{d:"12-20",n:6},{d:"12-21",n:6},{d:"12-22",n:6},{d:"12-23",n:6},{d:"12-24",n:6},{d:"12-25",n:6}];
const bars = document.getElementById("bars");
const maxN = Math.max(...RHYTHM.map(r=>r.n),1);
/* 年月标签：首行年、次行月，取本机当前年月，随年月自动变化 */
function yearMonthTag(){
  const d = new Date();
  return `<em class="ym"><b>${d.getFullYear()}</b><i>${d.getMonth()+1}</i></em>`;
}
function renderRhythm(){
  bars.innerHTML = "";
  RHYTHM.forEach(r=>{
    const b = document.createElement("div");
    b.className = "bar";
    b.style.height = "4px";
    b.innerHTML = yearMonthTag() + `<span>${r.d}</span>`;
    bars.appendChild(b);
    requestAnimationFrame(()=>{ b.style.height = (r.n/maxN*100)+"%"; });
  });
}
renderRhythm();
/* 跨月（含跨年）自动换数字 */
let _curYM = (()=>{const d=new Date();return d.getFullYear()+"-"+d.getMonth();})();
setInterval(()=>{
  const d = new Date(); const k = d.getFullYear()+"-"+d.getMonth();
  if(k !== _curYM){ _curYM = k; renderRhythm(); }
}, 30000);

/* 七库折叠：点一行展开、再点收起，同组只留一行 */
document.querySelectorAll(".toc .row-head, .law .row-head").forEach(h => {
  const toggle = () => {
    const row = h.closest(".row");
    const open = row.classList.contains("on");
    const scope = h.closest(".law") || h.closest(".toc");
    scope.querySelectorAll(".row").forEach(r => r.classList.remove("on"));
    if (!open) row.classList.add("on");
  };
  h.addEventListener("click", toggle);
  h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
});

const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
},{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* ===== 七库类目：每次展开时逐条错峰浮现（rleonardi 式「点开有反应」） ===== */
(function animateCats(){
  const stagger = row => {
    row.querySelectorAll(".cat").forEach((li,i)=>{
      li.style.animationDelay = (i * 42) + "ms";
      li.style.animation = "none";
      void li.offsetWidth;          /* 强制重排，动画可重播 */
      li.style.animation = "";
    });
  };
  document.querySelectorAll(".toc .row-head, .law .row-head").forEach(h=>{
    h.addEventListener("click", ()=>{
      const row = h.closest(".row");
      if(row && row.classList.contains("on")){
        requestAnimationFrame(()=>stagger(row));
      }
    });
  });
})();
/* ===== 智慧阅读：多段折叠，每段独立开合 ===== */
(function initFolds(){
  document.querySelectorAll(".fold-h").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const fold = btn.closest(".fold");
      if(!fold) return;
      const body = fold.querySelector(".fold-b");
      const willOpen = !fold.classList.contains("open");
      fold.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if(willOpen && body){
        body.style.animation = "none";
        void body.offsetWidth;
        body.style.animation = "";
      }
    });
  });
  /* 默认展开：两卡各展开第 1 段（左卡「前言」、右卡「六个路标」） */
  const cards = document.querySelectorAll(".rd");
  cards.forEach((card)=>{
    const folds = card.querySelectorAll(".fold");
    const pick = folds[0];
    if(pick){ pick.classList.add("open"); const b = pick.querySelector(".fold-h"); if(b) b.setAttribute("aria-expanded","true"); }
  });
})();
