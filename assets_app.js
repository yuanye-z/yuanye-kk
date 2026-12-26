/* 今日看点：当日更新，滚动展示 */
const TODAY_DATA = {
  "2026-12-25": [
    ["人民日报","尽我所能，也敬我不能。","http://search.people.cn/s/?keyword=%E5%B0%BD%E6%88%91%E6%89%80%E8%83%BD%EF%BC%8C%E4%B9%9F%E6%95%AC%E6%88%91%E4%B8%8D%E8%83%BD%E3%80%82"],
    ["人民日报","时间在倒数，我们仍向前。","http://search.people.cn/s/?keyword=%E6%97%B6%E9%97%B4%E5%9C%A8%E5%80%92%E6%95%B0%EF%BC%8C%E6%88%91%E4%BB%AC%E4%BB%8D%E5%90%91%E5%89%8D%E3%80%82"],
    ["人民日报","昨日不可追，明日须臾期。纵有疾风起，花开终有时。","http://search.people.cn/s/?keyword=%E6%98%A8%E6%97%A5%E4%B8%8D%E5%8F%AF%E8%BF%BD%EF%BC%8C%E6%98%8E%E6%97%A5%E9%A1%BB%E8%87%BE%E6%9C%9F%E3%80%82%E7%BA%B5%E6%9C%89%E7%96%BE%E9%A3%8E%E8%B5%B7%EF%BC%8C%E8%8A%B1%E5%BC%80%E7%BB%88%E6%9C%89%E6%97%B6%E3%80%82"],
    ["人民日报","你走过的每一步，都算数。","http://search.people.cn/s/?keyword=%E4%BD%A0%E8%B5%B0%E8%BF%87%E7%9A%84%E6%AF%8F%E4%B8%80%E6%AD%A5%EF%BC%8C%E9%83%BD%E7%AE%97%E6%95%B0%E3%80%82"],
    ["人民日报","教育的智慧，不在于把每一分钟填满，而在于把每一分钟用对。","http://search.people.cn/s/?keyword=%E6%95%99%E8%82%B2%E7%9A%84%E6%99%BA%E6%85%A7%EF%BC%8C%E4%B8%8D%E5%9C%A8%E4%BA%8E%E6%8A%8A%E6%AF%8F%E4%B8%80%E5%88%86%E9%92%9F%E5%A1%AB%E6%BB%A1%EF%BC%8C%E8%80%8C%E5%9C%A8%E4%BA%8E%E6%8A%8A%E6%AF%8F%E4%B8%80%E5%88%86%E9%92%9F%E7%94%A8%E5%AF%B9%E3%80%82"],
    ["人民日报","技术可以帮助人创造美，却不能代替人判断什么是美。","http://search.people.cn/s/?keyword=%E6%8A%80%E6%9C%AF%E5%8F%AF%E4%BB%A5%E5%B8%AE%E5%8A%A9%E4%BA%BA%E5%88%9B%E9%80%A0%E7%BE%8E%EF%BC%8C%E5%8D%B4%E4%B8%8D%E8%83%BD%E4%BB%A3%E6%9B%BF%E4%BA%BA%E5%88%A4%E6%96%AD%E4%BB%80%E4%B9%88%E6%98%AF%E7%BE%8E%E3%80%82"],
    ["主流媒体","人民日报评「心疼打工人」","http://www.news.cn/search/?keyword=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E8%AF%84%E3%80%8C%E5%BF%83%E7%96%BC%E6%89%93%E5%B7%A5%E4%BA%BA%E3%80%8D"],
    ["主流媒体","AI「明星恋人」玩梗还是越界","http://www.news.cn/search/?keyword=AI%E3%80%8C%E6%98%8E%E6%98%9F%E6%81%8B%E4%BA%BA%E3%80%8D%E7%8E%A9%E6%A2%97%E8%BF%98%E6%98%AF%E8%B6%8A%E7%95%8C"],
    ["主流媒体","Anthropic 警告：把思考交给机器，长期可能削弱独立思考","http://www.news.cn/search/?keyword=Anthropic%20%E8%AD%A6%E5%91%8A%EF%BC%9A%E6%8A%8A%E6%80%9D%E8%80%83%E4%BA%A4%E7%BB%99%E6%9C%BA%E5%99%A8%EF%BC%8C%E9%95%BF%E6%9C%9F%E5%8F%AF%E8%83%BD%E5%89%8A%E5%BC%B1%E7%8B%AC%E7%AB%8B%E6%80%9D%E8%80%83"],
    ["主流媒体","今晚 24 时油价下调（年内第 8 次下降）","http://www.news.cn/search/?keyword=%E4%BB%8A%E6%99%9A%2024%20%E6%97%B6%E6%B2%B9%E4%BB%B7%E4%B8%8B%E8%B0%83%EF%BC%88%E5%B9%B4%E5%86%85%E7%AC%AC%208%20%E6%AC%A1%E4%B8%8B%E9%99%8D%EF%BC%89"],
    ["抖音","你连称为我对手的资格都没有","https://www.douyin.com/search/%E4%BD%A0%E8%BF%9E%E7%A7%B0%E4%B8%BA%E6%88%91%E5%AF%B9%E6%89%8B%E7%9A%84%E8%B5%84%E6%A0%BC%E9%83%BD%E6%B2%A1%E6%9C%89"],
    ["公众号","人民日报夜读：别错过生活中「想做一件事」的瞬间","https://weixin.sogou.com/weixin?type=2&query=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E5%A4%9C%E8%AF%BB%EF%BC%9A%E5%88%AB%E9%94%99%E8%BF%87%E7%94%9F%E6%B4%BB%E4%B8%AD%E3%80%8C%E6%83%B3%E5%81%9A%E4%B8%80%E4%BB%B6%E4%BA%8B%E3%80%8D%E7%9A%84%E7%9E%AC%E9%97%B4"]
  ],
  "2026-12-26": [
    ["人民日报","把眼前的小事做好，剩下的交给时间。","http://search.people.cn/s/?keyword=%E6%8A%8A%E7%9C%BC%E5%89%8D%E7%9A%84%E5%B0%8F%E4%BA%8B%E5%81%9A%E5%A5%BD%EF%BC%8C%E5%89%A9%E4%B8%8B%E7%9A%84%E4%BA%A4%E7%BB%99%E6%97%B6%E9%97%B4%E3%80%82"],
    ["人民日报","不必焦虑追赶别人的脚步，安心走好自己的路。","http://search.people.cn/s/?keyword=%E4%B8%8D%E5%BF%85%E7%84%A6%E8%99%91%E8%BF%BD%E8%B5%B6%E5%88%AB%E4%BA%BA%E7%9A%84%E8%84%9A%E6%AD%A5%EF%BC%8C%E5%AE%89%E5%BF%83%E8%B5%B0%E5%A5%BD%E8%87%AA%E5%B7%B1%E7%9A%84%E8%B7%AF%E3%80%82"],
    ["人民日报","与其提前担忧，不如抓住那份决心。","http://search.people.cn/s/?keyword=%E4%B8%8E%E5%85%B6%E6%8F%90%E5%89%8D%E6%8B%85%E5%BF%A7%EF%BC%8C%E4%B8%8D%E5%A6%82%E6%8A%93%E4%BD%8F%E9%82%A3%E4%BB%BD%E5%86%B3%E5%BF%83%E3%80%82"],
    ["人民日报","只有留出空间，才能不断吸收新的认知。","http://search.people.cn/s/?keyword=%E5%8F%AA%E6%9C%89%E7%95%99%E5%87%BA%E7%A9%BA%E9%97%B4%EF%BC%8C%E6%89%8D%E8%83%BD%E4%B8%8D%E6%96%AD%E5%90%B8%E6%94%B6%E6%96%B0%E7%9A%84%E8%AE%A4%E7%9F%A5%E3%80%82"],
    ["人民日报","夜读｜回答26个「人生问题」，盘点你的2026","http://search.people.cn/s/?keyword=%E5%A4%9C%E8%AF%BB%EF%BD%9C%E5%9B%9E%E7%AD%9426%E4%B8%AA%E3%80%8C%E4%BA%BA%E7%94%9F%E9%97%AE%E9%A2%98%E3%80%8D%EF%BC%8C%E7%9B%98%E7%82%B9%E4%BD%A0%E7%9A%842026"],
    ["主流媒体","人民日报评「心疼打工人」","http://www.news.cn/search/?keyword=%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%E8%AF%84%E3%80%8C%E5%BF%83%E7%96%BC%E6%89%93%E5%B7%A5%E4%BA%BA%E3%80%8D"],
    ["主流媒体","AI「明星恋人」玩梗还是越界","http://www.news.cn/search/?keyword=AI%E3%80%8C%E6%98%8E%E6%98%9F%E6%81%8B%E4%BA%BA%E3%80%8D%E7%8E%A9%E6%A2%97%E8%BF%98%E6%98%AF%E8%B6%8A%E7%95%8C"],
    ["主流媒体","Anthropic 警告：把思考交给机器，长期可能削弱独立思考","http://www.news.cn/search/?keyword=Anthropic%20%E8%AD%A6%E5%91%8A%EF%BC%9A%E6%8A%8A%E6%80%9D%E8%80%83%E4%BA%A4%E7%BB%99%E6%9C%BA%E5%99%A8%EF%BC%8C%E9%95%BF%E6%9C%9F%E5%8F%AF%E8%83%BD%E5%89%8A%E5%BC%B1%E7%8B%AC%E7%AB%8B%E6%80%9D%E8%80%83"],
    ["主流媒体","今晚 24 时油价下调（年内第 8 次下降）","http://www.news.cn/search/?keyword=%E4%BB%8A%E6%99%9A%2024%20%E6%97%B6%E6%B2%B9%E4%BB%B7%E4%B8%8B%E8%B0%83%EF%BC%88%E5%B9%B4%E5%86%85%E7%AC%AC%208%20%E6%AC%A1%E4%B8%8B%E9%99%8D%EF%BC%89"],
    ["小红书","年度关键词：手搓","https://www.xiaohongshu.com/search_result?keyword=%E5%B9%B4%E5%BA%A6%E5%85%B3%E9%94%AE%E8%AF%8D%EF%BC%9A%E6%89%8B%E6%90%93"],
    ["小红书","citysit 城市漫坐","https://www.xiaohongshu.com/search_result?keyword=citysit%20%E5%9F%8E%E5%B8%82%E6%BC%AB%E5%9D%90"],
    ["公众号","成长从来不是一路加码，懂得留白，才走得长久。","https://weixin.sogou.com/weixin?type=2&query=%E6%88%90%E9%95%BF%E4%BB%8E%E6%9D%A5%E4%B8%8D%E6%98%AF%E4%B8%80%E8%B7%AF%E5%8A%A0%E7%A0%81%EF%BC%8C%E6%87%82%E5%BE%97%E7%95%99%E7%99%BD%EF%BC%8C%E6%89%8D%E8%B5%B0%E5%BE%97%E9%95%BF%E4%B9%85%E3%80%82"],
    ["公众号","从容的内核，是分得清：什么是责任，什么是滋养。","https://weixin.sogou.com/weixin?type=2&query=%E4%BB%8E%E5%AE%B9%E7%9A%84%E5%86%85%E6%A0%B8%EF%BC%8C%E6%98%AF%E5%88%86%E5%BE%97%E6%B8%85%EF%BC%9A%E4%BB%80%E4%B9%88%E6%98%AF%E8%B4%A3%E4%BB%BB%EF%BC%8C%E4%BB%80%E4%B9%88%E6%98%AF%E6%BB%8B%E5%85%BB%E3%80%82"],
    ["抖音","用一篇长文回顾我的2026","https://www.douyin.com/search/%E7%94%A8%E4%B8%80%E7%AF%87%E9%95%BF%E6%96%87%E5%9B%9E%E9%A1%BE%E6%88%91%E7%9A%842026"],
    ["抖音","你到底在为谁等待","https://www.douyin.com/search/%E4%BD%A0%E5%88%B0%E5%BA%95%E5%9C%A8%E4%B8%BA%E8%B0%81%E7%AD%89%E5%BE%85"],
    ["抖音","少用你的思想来衡量我的痛苦","https://www.douyin.com/search/%E5%B0%91%E7%94%A8%E4%BD%A0%E7%9A%84%E6%80%9D%E6%83%B3%E6%9D%A5%E8%A1%A1%E9%87%8F%E6%88%91%E7%9A%84%E7%97%9B%E8%8B%A6"]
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
/* 链接一律重算：按「site:官方域名 + 标题关键词」跨站检索，点开即是可读原文列表 */
const _fixLink = it => {
  const site = _SITE[it[0]];
  if (!site) return it[2] || "";
  const kw = String(it[1]).replace(/[｜|]/g, " ").slice(0, 40);
  return "https://cn.bing.com/search?q=" + encodeURIComponent(`site:${site} ${kw}`);
};
let _curDay = "";
const _td = document.getElementById("today-date");
const _track = document.getElementById("today-track");
const _row = it => {
  const link = _fixLink(it);
  return link
    ? `<a class="today-item can" href="${link}" target="_blank" rel="noopener"><span class="src">${it[0]}</span><span class="tx">${it[1]}</span></a>`
    : `<div class="today-item"><span class="src">${it[0]}</span><span class="tx">${it[1]}</span></div>`;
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
