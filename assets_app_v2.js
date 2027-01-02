/* 今日看点：当日更新，滚动展示 */
/* 统一转义：所有插入 DOM 的外部文本与链接都先过这里，防注入 */
const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
/* 仅放行 http(s) 链接，挡掉 javascript: / data: 等协议 */
const safeUrl = u => {
  const v = String(u == null ? "" : u).trim();
  if (!/^https?:\/\//i.test(v)) return "";
  return esc(v);
};
const TODAY_DATA = {
  "2026-12-25": [
["人民日报","尽我所能，也敬我不能。","https://www.peopleapp.com/column/30053813311-500007838489","《年底回顾，收藏人民日报这些好句子》人民日报客户端"],
["人民日报","技术可以帮助人创造美，却不能代替人判断什么是美。","https://yn.people.com.cn/n2/2026/1217/c372441-41781344.html","《美好的生活，应有美的模样》人民日报 12-17 05版"],
["人民日报","一个在晨光中从容吃完早餐、迈着轻快步伐走进校门的孩子，比一个睡眼惺忪、被闹钟拽起来塞进校门的孩子，更有可能长成我们期待的模样。","https://paper.people.com.cn/rmrb/pc/content/202612/24/content_30199274.html","《教育不是把每一分钟都填满》人民日报 12-24 05版 权若青"],
["羊城晚报","向外求而不得，向内求，生生不息。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/13/content_2980_775347.htm","《找到不惑的自己》羊城晚报 12-13 曹林"],
["羊城晚报","防诈的最后一道闸门，是克制贪念、尊重常识——不贪意外之财，不图无本之利，不为虚幻的高回报孤注一掷。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/24/content_2974_776580.htm","《“免费午餐”背后，往往藏着昂贵的账单》羊城晚报 12-24 林如敏"],
  ],
  "2026-12-26": [
    ["人民日报","人不是机器和数字，每一份劳动都应该被尊重和善待。","https://www.peopleapp.com/column/30053842456-500007843752","《“心疼打工人”，不仅是共情》人民日报 12-24"],
    ["羊城晚报","我们在“既要又要”前的无力、委屈与内耗，往往源于没有那个自洽的内核。","https://ep.ycwb.com/epaper/ycwb/h5/html5/2026-12/20/content_2980_776032.htm","《“既要、又要、还要”是一个伪问题》羊城晚报 12-20 曹林"]
  ],
  "2026-12-27": [
    ["人民日报","真正的好朋友，未必时刻联系，但总有话愿意对彼此说。","https://www.peopleapp.com/column/30053842000-500007843752","人民日报夜读 2026-12-27《关系长久的一个秘诀》"],
    ["人民日报","分享也要有分寸。恰到好处的分享，能让对方感到被信任、被需要。","","人民日报夜读 2026-12-27《关系长久的一个秘诀》"],
    ["抖音","你不必衣锦也可以还乡","","抖音巨量算数飙升热点榜 2026-12-28 第1位"],
    ["公众号","不与生活讨价还价，不与世事盲目较劲。","","公众号热文《夜读丨与生活和解，是中年最好的体面》"]
  ],
  "2026-12-28": [
    ["人民日报","尽我所能，也敬我不能。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端 2026-12-28 岁末金句合集"],
    ["人民日报","时间在倒数，我们仍向前。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端 2026-12-28 岁末金句合集"],
    ["抖音","你不必衣锦也可以还乡","","抖音巨量算数飙升热点榜 2026-12-28 第1位"],
    ["抖音","交换一个被真心打动的时刻","","抖音热搜榜 2026-12-28 第4位"],
    ["公众号","不与生活讨价还价，不与世事盲目较劲。","","公众号热文《夜读丨与生活和解，是中年最好的体面》"],
    ["公众号","认命不是泄气，是看清哪些事不必死拧。","","正观新闻·正观号《冬日常思》2026-12"]
  ],
  "2026-12-29": [
    ["人民日报","相信你走过的每一步，都算数。","https://www.peopleapp.com/column/30053813311-500007838489","人民日报客户端 2026-12-28 岁末金句合集"],
    ["人民日报","童年该有的样子谁来绘就","https://society.people.com.cn/n1/2026/1229/c1008-40859492.html","人民日报 2026-12-29 11版 民生观"],
    ["抖音","47岁大叔把砍柴拍成武侠片","","抖音热搜榜 2026-12-29 第10位"],
    ["抖音","一口烟火味总结这一年","","抖音热搜榜 2026-12-29 第17位"],
    ["公众号","不要慌，太阳下山有月光。","","微信公众号 2026-12 推文（书单号）"],
    ["公众号","追风口不如扎深根。","","微信公众号 2026-12 推文（中年感悟类）"],
    ["主流媒体","丰富情绪经济新内涵","https://news.gmw.cn/2026-12/29/content_39179464.htm","光明日报 2026-12-29 07版"]
  ],
  "2026-12-30": [
    ["人民日报","外部环境充满不确定性，而唯一的确定性就是壮大自身。","","《「最严禁令」面前，何以不慌张》人民日报 2026-12-30 05版 评论员观察"],
    ["人民日报","我就是一个步行者，不问前程，不计功名，就是一步一步往前走。","https://ent.people.com.cn/n1/2026/1230/c1012-40860211.html","《医学路上，做一个踏踏实实的步行者》人民日报 2026-12-30 20版"],
    ["抖音","2026不扫兴2027更尽兴","","抖音热搜榜 2026-12-30 第6位，热度 1054.59 万"],
    ["抖音","年末将至请健康请幸福请顺利","","抖音热搜榜 2026-12-30 第7位，热度 1054.26 万"],
    ["公众号","如果冬天来临，那就安静地为下一个春天做准备。","https://news.qq.com/rain/a/20261229A0I93N00","微信公众号「青听」2026-12-29《把冬天过成积蓄力量的季节》"],
    ["公众号","事者，生于虑，成于务，失于傲。","https://news.qq.com/rain/a/20261229A0EY9D00","快乐老人报「湘守」专栏 2026-12-30 金句漫谈录"],
    ["主流媒体","技术可以解决「看得见」的问题，但「愿不愿意看、能不能引起共鸣」最终还是取决于故事和人物。","https://news.gmw.cn/2026-12/30/content_39181237.htm","光明日报 2026-12-30 03版 文化评析"],
    ["视频号","年末回首，不完美也是圆满。","","微信视频号 2026-12-30 早安文案多条同题"]
  ],
  "2026-12-31": [
    ["人民日报","这一年，辛苦了！谢谢你，老己！","https://www.peopleapp.com/column/30053885126-500007852322?utm_source=qeh&promote=true","人民日报夜读 2026-12-30 周三加油站"],
    ["人民日报","幸福藏在一份踏实劳动的回报里。","","人民日报 2026-12-30 20版 王计兵《给自己寻一点精神的光亮》"],
    ["抖音","2026年最后一天","","抖音热搜榜 2026-12-31 08:00 第2位，热度 1147.5 万"],
    ["抖音","后来就2027了","","抖音热搜榜 2026-12-31 06:00 第6位，热度 1057.45 万"],
    ["公众号","不必等风停，不必怨天寒。","https://news.qq.com/rain/a/20261231A02OTI00","公众号热文 2026-12-31《与寒风共舞 向暖阳而行》"],
    ["公众号","如果一个东西你一年都没碰过，那它对你来说就是垃圾。","https://news.qq.com/rain/a/20261230A0HVOD00","公众号热文 2026-12-30《2026最后一天：一切到此为止》"],
    ["主流媒体","岁暮天寒，春意已萌。","https://news.yunnan.cn/system/2026/12/31/034237259.shtml","新华每日电讯 2026-12-31 元旦献词"],
    ["视频号","2026收尾，2027启程，岁岁无忧，慢慢发光。","","微信视频号 2026-12-31 跨年文案多条同题"]
  ],
  "2027-01-01": [
    ["人民日报","幸福是每个人心中的美好向往，是点亮千家万户的那盏灯，需要大家一起创造和守护。","https://paper.people.com.cn/rmrbhwb/pc/content/202701/01/content_30201555.html","习近平二〇二七年新年贺词（人民日报 2027-01-01 01版）"],
    ["公众号","不用向外苦苦求答案，把这四件小事做好，状态稳了，生活自然慢慢顺起来。","https://mp.weixin.qq.com/s/voiWii5mGI665djd6uCa4A","十点读书 2027-01-01《顶级人生忠告》"],
    ["公众号","蓝海不在远方，可能就在红海的下面。","https://mp.weixin.qq.com/s/RBc3wIdTQUAZ53zAfKAfaQ","高高有间书房 2027-01-01《听完罗振宇 2027 跨年演讲，普通人立马能做的 5 件事》"],
    ["公众号","一困惑，就出门。","https://mp.weixin.qq.com/s/RBc3wIdTQUAZ53zAfKAfaQ","高高有间书房 2027-01-01《听完罗振宇 2027 跨年演讲，普通人立马能做的 5 件事》"],
    ["公众号","未来个人网站是给 AI 看的；你在建设网站，网站也在建设你。","https://mp.weixin.qq.com/s/RBc3wIdTQUAZ53zAfKAfaQ","高高有间书房 2027-01-01《听完罗振宇 2027 跨年演讲，普通人立马能做的 5 件事》"],
    ["人民日报","汉字的「人」，是一个相互支撑的形状。","","习近平二〇二七年新年贺词（人民日报 2027-01-01 01版）"],
    ["抖音","好好生活的你就很了不起","","抖音热搜榜 2027-01-01 第3位，热度 870.1 万"],
    ["抖音","2026这本书读到了结尾","","抖音热搜榜 2027-01-01 第9位，热度 955.6 万"],
    ["公众号","热点常常不是我们，我们守住人的「冷点」。","https://finance.sina.cn/cj/2027-01-01/detail-inkhafeu4546193.d.html","公众号 秦朔朋友圈 2027-01-01《2027，守住人的「冷点」》"],
    ["公众号","天大的事情，也要等天亮了再说。","https://so.html5.qq.com/page/real/search_news?docid=70000021_7946b367d4685352","公众号 2027 新年献词《别等春天了！2027……》"],
    ["主流媒体","往昔已展千重锦，明朝更进百尺竿。","https://news.gmw.cn/2027-01/01/content_39186602.htm","新华社 2027-01-01 稿，光明日报 01-01 02版"],
    ["视频号","归零，更新，重启，向上。","","微信视频号 2027-01-01 元旦文案多条同题"],
    ["公众号","每个镜头只安排一个动作。","https://mp.weixin.qq.com/s/zaHmttZvDK1AC74LFDFoWQ","小妤AI笔记 2026-12-20《让 Muse 帮你运营一个视频号》"],
    ["公众号","画面跟着声音剪。","https://mp.weixin.qq.com/s/zaHmttZvDK1AC74LFDFoWQ","小妤AI笔记 2026-12-20《让 Muse 帮你运营一个视频号》"],
    ["公众号","先列出能用的工具和预计费用，等我确认；缺少工具就交付脚本和分镜，不要自行付费。","https://mp.weixin.qq.com/s/zaHmttZvDK1AC74LFDFoWQ","小妤AI笔记 2026-12-20《让 Muse 帮你运营一个视频号》"],
    ["公众号","成年人社交的本质，从来都是价值互换。","https://mp.weixin.qq.com/s/BzVolBzyjpPM40LcrpIZiQ","超哥MBA管理学 2027-01-01《余华：人一生最硬的后台是存款，最铁的关系是能力》"],
    ["公众号","向外攀附的热闹全是浮云，向内深耕的自己才是靠山。","https://mp.weixin.qq.com/s/BzVolBzyjpPM40LcrpIZiQ","超哥MBA管理学 2027-01-01《余华：人一生最硬的后台是存款，最铁的关系是能力》"],
    ["公众号","少在无效应酬里耗精力，好好存钱，好好磨本事。","https://mp.weixin.qq.com/s/BzVolBzyjpPM40LcrpIZiQ","超哥MBA管理学 2027-01-01《余华：人一生最硬的后台是存款，最铁的关系是能力》"],
    ["公众号","教你搭建微信个人知识库，从内容采集到检索应用（完整流程）","https://mp.weixin.qq.com/s/uPiJ8fBgU7kc4g7bVwSGXA","东苑AI 2027-01-01 个人知识库搭建教程"]
  ],
  "2027-01-02": [
    ["人民日报","温暖自有回响。你送出去的每一份善意，都会在未来的某一刻，以温柔的方式与你相逢。","","人民日报夜读 2027-01-01《夜读｜新的一年，从「重启自己」开始》"],
    ["人民日报","没有哪一年是过场。","","人民日报客户端 2027-01-02 评论栏"],
    ["抖音","足迹2026","","抖音热搜榜 2027-01-02 08:30 第4位，热度 1208.93 万"],
    ["抖音","有缘无份 这结局我认","","抖音热搜榜 2027-01-02 08:30 第20位，热度 808.52 万"],
    ["公众号","真正清醒的人，都懂得向外屏蔽杂音，向内守住本心。","https://news.qq.com/rain/a/20270102A05EZD00","腾讯新闻 2027-01-02 转载《2027年，你敢不敢用一年的时间重启人生》"],
    ["公众号","所有告别，最终都是为了把人生重心交还自己。","https://so.html5.qq.com/page/real/search_news?docid=70000021_1726b3841f071952","公众号热文 2027-01-02《2027：旧人不入新年，旧事不应重演》"],
    ["主流媒体","坚持守正，我们就有了前行的定力；勇于创新，我们就拥有开拓的锐气。","https://news.gmw.cn/2027-01/02/content_39187209.htm","光明日报 2027-01-02 01版《让中华文化在守正创新中光彩熠熠》"],
    ["主流媒体","发现方向错了，停下来就是前进；路走不通了，退一步往往就是海阔天空。","https://m.qlwb.com.cn/detail/27602218.html","齐鲁晚报 夜读《你的生活，别再被这三根线束缚》"]
  ]
};
const _pad = n => String(n).padStart(2, "0");
const _fmtDay = d => `${d.getFullYear()}-${_pad(d.getMonth() + 1)}-${_pad(d.getDate())}`;
let _curDay = "";
const _td = document.getElementById("today-date");
const _track = document.getElementById("today-track");
/* 出处可查证：有原文链接直达原文；没有的，用引文＋出处生成检索链接，明确标注「检索出处」 */
const _searchUrl = it => "https://www.bing.com/search?q=" +
  encodeURIComponent(((it[1] || "") + " " + (it[3] || it[0] || "")).trim());
const _row = it => {
  const link = safeUrl(it[2] || "");
  const bdg = link
    ? '<span class="bdg bdg-orig">原文</span>'
    : '<span class="bdg bdg-find">检索出处</span>';
  const cite = it[3] ? `<span class="cite">${esc(it[3])}</span>` : "";
  const meta = (cite || link) ? `<span class="meta">${bdg}${cite}</span>` : "";
  const href = link || esc(_searchUrl(it));
  return `<a class="today-item can${link ? "" : " srch"}" href="${href}" target="_blank" rel="noopener noreferrer"><span class="src">${esc(it[0])}</span><span class="tx">${esc(it[1])}</span>${meta}</a>`;
};
let _pickDay = "";   /* 空＝跟随当天；否则看指定往期 */

/* 滚动时长按单份实际高度算：两份内容首尾相接，-50% 位移无缝回绕，永不停；悬停暂停 */
function _calcScroll() {
  const box = _track && _track.parentElement;
  if (!box) return;
  _track.classList.remove("scrolling");
  box.classList.remove("isfade");
  _track.style.removeProperty("--scroll-dur");
  requestAnimationFrame(() => {
    const set = _track.querySelector(".today-set");
    const oneH = set ? set.getBoundingClientRect().height : 0;
    if (!oneH || oneH <= box.clientHeight) return;   /* 不满一屏就静止，也不加渐隐 */
    /* 速度定死不随条数变：每秒 16px，走完一份即接回第二份 */
    _track.style.setProperty("--scroll-dur", Math.max(10, Math.round((oneH + 8) / 16)) + "s");
    _track.classList.add("scrolling");
    box.classList.add("isfade");
  });
}

function renderToday() {
  _curDay = _pickDay || _fmtDay(new Date());
  if (_td) _td.textContent = _curDay + " · 每日更新";
  if (!_track) return;
  const keys = Object.keys(TODAY_DATA).sort();
  /* 当天没有条目：不拿旧日期冒充今天，日期照实显示今天，并标注"收录至某日" */
  const hasToday = !!TODAY_DATA[_curDay];
  const useDay = hasToday ? _curDay : keys[keys.length - 1];
  const items = (useDay && TODAY_DATA[useDay]) || [];
  _td.textContent = _pickDay
    ? _curDay + " · 往期"
    : (hasToday ? _curDay + " · 每日更新" : _curDay + " · 收录至 " + useDay);
  const back = document.getElementById("today-back");
  if (back) back.hidden = !_pickDay;
  const html = items.map(_row).join("");
  /* 两份相同条目：第二份仅视觉衔接，对读屏隐藏且不可聚焦，避免重复链接 */
  const clone = html.replace(/class="today-item can/g, 'class="today-item can" aria-hidden="true" tabindex="-1');
  _track.innerHTML = `<div class="today-set">${html}</div><div class="today-set" aria-hidden="true">${clone}</div>`;
  _calcScroll();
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
  {title:"先规划，再动手：我的WorkBuddy工作台（可复制）", src:"糖果的智能体", url:"https://mp.weixin.qq.com/s/G_t-fPID8f_6WDPjqyy6pg", zone:"ai"},
  {title:"WorkBuddy100条场景分类提示词，建议收藏（附完整PDF）", src:"派蒙的数分笔记", url:"https://mp.weixin.qq.com/s/K5qP5Uo3ShQ2XhZsVTxKnw", zone:"ai"},
  {title:"太强了！WorkBuddy直接把我的整个工作台搭出来了（详细教程版）", src:"自动研习局", url:"https://mp.weixin.qq.com/s/hPLBVXBt3-JxW87pz1UlHA", zone:"ai"},
  {title:"GPT6.3保姆级教程，手把手教你把一个想法做成视频（附提示词）", src:"无书AIGC", url:"https://mp.weixin.qq.com/s/SEdVbKVZ8WvbKljnu5PU4Q", zone:"ai"},
  {title:"不用羡慕 GPT-6.3 Astra 了！实测 5 组真实素材，纳米Work太能打了。", src:"李岳AI", url:"https://mp.weixin.qq.com/s/QalgrjzUTj3ZFtQpkf4qmg", zone:"ai"},
  {title:"ima+浏览器，手把手教你把刷到的网页一键存进知识库（超详细保姆教程）", src:"宇飞用AI", url:"https://mp.weixin.qq.com/s/0H3nPc2jzK2CxZ81eopADg", zone:"ai"},
  {title:"Workbuddy 万字保姆级教程！", src:"Git源宝", url:"https://mp.weixin.qq.com/s/wsMB8kwMf8ZNajzMbsPUDg", zone:"ai"},
  {title:"用WorkBuddy做了四家公司，小但是赚.钱……（附完整流程）", src:"小熙的AI", url:"https://mp.weixin.qq.com/s/60iqpK9odN4-Bq6At7irQA", zone:"ai"},
  {title:"加班到崩溃？用对Workbuddy直接帮你减负", src:"公众号", url:"https://mp.weixin.qq.com/s/T8qr5gKIyZQB4pBDx6q_JA", zone:"ai"},
  {title:"WorkBuddy+豆包工作：打造真正能干活的AI办公团队！", src:"安安的AI", url:"https://mp.weixin.qq.com/s/ffq9Cdl3qWMZITh52elpRA", zone:"ai"},
  {title:"熬夜整理！9000字WorkBuddy超详细教程，手把手带你从零基础到实战，速通国内最强的Agent！", src:"柿柿教学", url:"https://mp.weixin.qq.com/s/OYRfasnHpzovuTuSBe_MiA", zone:"ai"},
  {title:"5 分钟的片子，配音只花了三分钱！登顶AA榜单的 MOSS 彻底杀疯了！", src:"书同文Suwin", url:"https://mp.weixin.qq.com/s/oaaGA3DC7ImdhlhjYpiwhw", zone:"ai"},
  {title:"不装 Skill 也能出片！用 GPT-6.3 Astra 做视频的保姆级教程（附通用提示词）", src:"好奇心AI实战", url:"https://mp.weixin.qq.com/s/V1khek0SV-3806c4d1lnVA", zone:"ai"},
  {title:"教你搭建微信个人知识库，从内容采集到检索应用（完整流程）", src:"东苑AI", url:"https://mp.weixin.qq.com/s/uPiJ8fBgU7kc4g7bVwSGXA", zone:"ai"},
  {title:"让 Muse 帮你运营一个视频号", src:"小妤AI笔记", url:"https://mp.weixin.qq.com/s/zaHmttZvDK1AC74LFDFoWQ", zone:"ai"},
  {title:"2026男女爽感排行对比", src:"陆家嘴金融圈", url:"https://mp.weixin.qq.com/s/7IxPW6VYHenFmvnLqGkNbA", zone:"pub"},
  {title:"人生七大定律：把一切交给时间", src:"师墨北", url:"https://mp.weixin.qq.com/s/ZtMN2m8B2F27SPs_DmSEqg", zone:"pub"},
  {title:"永远不要跟任何人谈论自己的孩子，好的坏的都不谈，有正事的家长，谁天天聊自己孩子，只有那种拿孩子证明自己的人，才把孩子当谈资", src:"品读时刻", url:"https://mp.weixin.qq.com/s/uMW5nwRFrpPDft6PsQH4mg", zone:"pub"},
  {title:"值得珍藏！《投资最重要的事》100段精华", src:"投资家", url:"https://mp.weixin.qq.com/s/OilYzjImy6PgZbo2I90ItA", zone:"pub"},
  {title:"一位母亲告诫儿子：“娶妻，可以娶贫、娶拙、娶矮、娶丑，都无妨。唯独一种女人，千万别娶——心怨。”", src:"一生必读", url:"https://mp.weixin.qq.com/s/uN5PJpzVYNtF91AVPJbmrw", zone:"pub"},
  {title:"如何成为一个逻辑清晰的人？（8000字干货）", src:"Karen新品类研究", url:"https://mp.weixin.qq.com/s/JuQ2nDTh63Gz1R6uVnoW0w", zone:"pub"},
  {title:"00后男生在深圳手握500套房源，月入近百万；5年前到广东在工地打工、住城中村；创业时从6点干到23点，当二房东曾被吓坏，“人命最重要”", src:"南方都市报", url:"https://mp.weixin.qq.com/s/TAeLV6oRN36ud3hX8Nr0yw", zone:"pub"},
  {title:"股票分析体系(从未如此详尽)", src:"VC/PE/MA金融圈", url:"https://mp.weixin.qq.com/s/CNVc5hLiH-2ygcGCnzc9Zw", zone:"pub"},
  {title:"人到中年，停止内耗，适度外耗", src:"MBA管理学", url:"https://mp.weixin.qq.com/s/yDytZfyAwMUJmdVvwo9dNA", zone:"pub"},
  {title:"余华：记住，人一生最硬的后台是存款，最铁的关系是能力，所谓人脉，不过是风光时的锦上添花，落魄时的避之不及。", src:"超哥MBA管理学", url:"https://mp.weixin.qq.com/s/BzVolBzyjpPM40LcrpIZiQ", zone:"pub"},
  {title:"顶级人生忠告：一、人身体不好，要多睡觉；二、人心情不好，要多外出；三、人口才不好，要多读书；四、人运气不好，要多行善", src:"十点读书", url:"https://mp.weixin.qq.com/s/voiWii5mGI665djd6uCa4A", zone:"pub"},
  {title:"听完罗振宇 2027 跨年演讲，普通人立马能做的5件事", src:"高高有间书房", url:"https://mp.weixin.qq.com/s/RBc3wIdTQUAZ53zAfKAfaQ", zone:"pub"}
];
function renderMp(){
  const ai = document.getElementById("mpAiList"), pub = document.getElementById("mpPubList");
  if(!ai || !pub) return;
  const mk = (list, zone) => {
    const arr = (MP_ARTICLES || []).filter(x => (x.zone || "pub") === zone);
    if(!arr.length){
      list.innerHTML = `<div class="mp-empty">${zone==="ai" ? "暂无 AI 智能类文章。" : "暂无文章。"}</div>`;
      return;
    }
    list.innerHTML = arr.map(a => {
      const href = safeUrl(a.url);
      return `<a class="mp-item" href="${href}" target="_blank" rel="noopener noreferrer" title="${esc(a.title)}"><span class="mt">${esc(a.title)}</span><span class="ms">${esc(a.src || "公众号")}</span></a>`;
    }).join("");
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
  /* 有链接用 a 开新窗（noopener），没配链接退回 div 只展示 */
  const el = document.createElement(w.href ? "a" : "div");
  el.className = "work";
  if(w.href){
    el.href = safeUrl(w.href);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }
  el.innerHTML = `
    <img src="${esc(w.img)}" alt="${esc(w.t)}" width="640" height="1136" loading="lazy" decoding="async">
    <span class="play"><svg viewBox="0 0 24 24" fill="#1B3A6B"><path d="M8 5v14l11-7z"/></svg></span>
    `;
  return el;
};
const wbox = document.getElementById("wtrack");
/* 代表作品 6 条一行 3 张共两行；网格复制两份上下无缝循环，容器高装两行，
   滚到半程接回开头；鼠标悬停暂停，移开继续 */
const gWorks = document.createElement("div");
gWorks.className = "wgrid";
WORKS.forEach((w,i)=>gWorks.appendChild(mkWork(w,i)));
/* 网格双份：第二份克隆同一批卡片，首尾相接供 -50% 位移无缝回绕 */
wbox.appendChild(gWorks);
wbox.appendChild(gWorks.cloneNode(true));

/* 容器高 = 一份网格实测高，恰好装两行；公众号框由 flex 撑满到同一综合区高度 */
const syncWorksH = () => {
  const list = document.querySelector(".works-list");
  if(!list) return;
  const oneH = Math.ceil(gWorks.getBoundingClientRect().height);
  if(!oneH) return;
  /* 容器高 = 一份网格实测高（两行），位移走第二份正好 -50% 回绕 */
  list.style.height = oneH + "px";
  document.querySelectorAll(".more .mp-list").forEach(el => {
    el.style.maxHeight = Math.max(140, oneH - 56) + "px";
  });
};
syncWorksH();
window.addEventListener("resize", syncWorksH);
if(document.fonts && document.fonts.ready) document.fonts.ready.then(syncWorksH);

/* 标签前头像高度 = 标签卡实际高度（标签尺寸不动，只让头像与卡片上下平行） */
const syncKpiAvatar = () => {
  const card = document.querySelector(".kpi");
  if(!card) return;
  /* 三数卡恢复原高；「短视频」竖标签改自适应高度、只收紧上下空白 */
  document.documentElement.style.setProperty("--kpi-h", Math.round(card.getBoundingClientRect().height) + "px");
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

/* 页面内容更新日：取今日看点里最新一条的日期，侧栏与页脚各标一处，避免访客误以为实时 */
function renderUpdated(){
  const days = Object.keys(TODAY_DATA || {}).sort();
  const last = days[days.length - 1];
  if(!last) return;
  const label = "内容更新至 " + last;
  const side = document.getElementById("sideUpdated");
  if(side){ side.textContent = label; side.hidden = false; }
  const fm = document.getElementById("footMark");
  if(fm) fm.textContent = "建站 2026年12月25日 · " + label;
}
renderUpdated();

/* 刷新小标签：带时间戳强刷，绕过缓存 */
const rt = document.getElementById("refreshTag");
if(rt) rt.addEventListener("click", () => {
  const u = new URL(location.href);
  u.searchParams.set("v", Date.now());
  location.replace(u.toString());
});

/* 阅读进度条：顶部细线随滚动推进 */
(function initReadBar(){
  const bar = document.getElementById("readBar");
  if(!bar) return;
  let ticking = false;
  const sync = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%";
    ticking = false;
  };
  window.addEventListener("scroll", () => { if(!ticking){ ticking = true; requestAnimationFrame(sync); } }, {passive:true});
  window.addEventListener("resize", sync);
  sync();
})();

/* 回到顶部：滚动超过一屏显示，点击平滑回顶 */
(function initToTop(){
  const btn = document.getElementById("toTop");
  if(!btn) return;
  const sync = () => btn.classList.toggle("show", window.scrollY > window.innerHeight);
  window.addEventListener("scroll", sync, {passive:true});
  sync();
  btn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
})();

/* 移动端导航折叠：窄屏下把两列导航收进「导航」按钮，点开再显示 */
(function initNavToggle(){
  const btn = document.getElementById("navToggle");
  const side = document.getElementById("sideNav");
  if(!btn || !side) return;
  const mq = window.matchMedia("(max-width:920px)");
  const setOpen = open => {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "收起导航菜单" : "展开导航菜单");
    side.classList.toggle("nav-open", open);
  };
  btn.addEventListener("click", () => {
    setOpen(btn.getAttribute("aria-expanded") !== "true");
  });
  /* 点导航项后自动收起（窄屏） */
  side.querySelectorAll(".navbtn").forEach(a => {
    a.addEventListener("click", () => { if (mq.matches) setOpen(false); });
  });
  /* 断点变化时回到收起态，避免宽屏残留状态 */
  mq.addEventListener("change", () => setOpen(false));
  setOpen(false);
})();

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
    scope.querySelectorAll(".row").forEach(r => {
      r.classList.remove("on");
      const rh = r.querySelector(".row-head");
      if (rh) rh.setAttribute("aria-expanded", "false");
    });
    if (!open) {
      row.classList.add("on");
      h.setAttribute("aria-expanded", "true");
    }
  };
  h.addEventListener("click", toggle);
  h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
});

/* ===== 左栏导航：点击先有反应，再滚动 =====
   病因（2026-12-27 实测）：7 个库按钮的 href 全是 #toc，页面 URL 本就带 #toc，
   哈希不变浏览器不做任何滚动，点击等于无反应；.on 高亮又是硬写在「知识库目录」上，
   永不切换。此处改为：库按钮 → 展开对应行 + 滚到该行 + 高亮跟随。 */
(function initSideNav(){
  const navs = Array.from(document.querySelectorAll(".side .navgroup .navbtn"));
  if(!navs.length) return;
  /* 两组各管各的高亮：区块锚点（4 个）由滚动位置判定；库按钮（7 个）由点击判定。
     两组共用一个 .on，若混用，滚动的滚动监听会把库按钮的高亮抢回区块按钮。 */
  const secBtns = navs.filter(n => !n.dataset.lib);
  /* 默认高亮：页面顶部时锚在「视野窗导览」；HTML 里 .on 硬写在知识库目录上，会误显示为公众号/目录 */
  const markDefault = () => { const first = secBtns[0]; if(first) markSec(first); };

  const libBtns = navs.filter(n => n.dataset.lib);
  const markSec = el => secBtns.forEach(n => {
    const on = n === el;
    n.classList.toggle("on", on);
    if (on) n.setAttribute("aria-current", "true"); else n.removeAttribute("aria-current");
  });
  /* 库按钮的高亮只由点击决定，滚动一律不动它；点区块按钮时才清空，避免两条竖线同时亮 */
  const markLib = el => libBtns.forEach(n => {
    const on = n === el;
    n.classList.toggle("on", on);
    if (on) n.setAttribute("aria-current", "true"); else n.removeAttribute("aria-current");
  });
  const clearLib = () => libBtns.forEach(n => n.classList.remove("on"));

  /* 区块锚点（知识库目录 / 日课节律 / 智慧阅读 / 本页说明） */
  const anchors = navs.filter(n => !n.dataset.lib);
  /* 让 .side 内已高亮项与滚动位置同步 */
  const secIds = anchors.map(a => (a.getAttribute("href") || "").slice(1)).filter(Boolean);
  const targets = secIds.map(id => document.getElementById(id)).filter(Boolean);
  let lock = 0;
  /* 用「当前滚动位置落在哪个区块的上下边界内」判定，不用 offsetTop 硬比：
     页尾那一段（本页说明）到底后 offsetTop 仍大于 y，硬比永远判不到，高亮会卡在上一节 */
  const spy = () => {
    if(Date.now() < lock) return;
    /* 页面回到最顶：默认高亮第一条「视野窗导览」，不落到公众号/目录 */
    if(window.scrollY <= 4){ markDefault(); clearLib(); return; }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if(atBottom){ markSec(anchors[anchors.length - 1]); return; }
    /* 判据：视口顶部往下 80px 这一点，落在哪一个区块的上下边界内，就点亮哪一节。
       不用「最近顶边」：区块高矮悬殊时矮区块会失准（日课节律 246px，滚到顶部对齐，
       它的顶边离参考线 162px，反而比它下沿 84px 处的智慧阅读更远，会被判错）。
       不用 offsetTop 硬比：末节 offsetTop 可能大于页面最大滚动量，永远命中不了。 */
    const probe = 80;
    let hit = null;
    targets.forEach((t,i) => {
      const r = t.getBoundingClientRect();
      if(r.top <= probe && r.bottom > probe) hit = anchors[i];
    });
    if(!hit){                       /* 落空（区块间空隙）时取最后一个已过顶部的区块 */
      targets.forEach((t,i) => { if(t.getBoundingClientRect().top <= probe) hit = anchors[i]; });
    }
    if(hit) markSec(hit);
  };
  window.addEventListener("scroll", spy, {passive:true});
  /* 首屏默认：视野窗导览亮，其余灭 */
  markDefault(); clearLib();
  libBtns.forEach(n => n.classList.remove("on"));

  /* 库按钮点完后，滚动停止再校准一次高亮；若仍在锁定期内，等到解锁再判 */
  let settle = 0;
  const kick = () => {
    if(Date.now() < lock) { settle = setTimeout(kick, 120); return; }
    spy();
  };
  window.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(kick, 200);
  }, {passive:true});

  navs.forEach(btn => {
    btn.addEventListener("click", e => {
      const lib = btn.dataset.lib;
      if(!lib){
        /* 区块锚点：移动端点完导航立即收起，被隐藏链接的原生 #hash 跳转会被浏览器取消，
           且同 hash 再点也不滚；改为收起后按目标实际位置显式滚动，每次点击都有反应 */
        e.preventDefault();
        markSec(btn);
        clearLib();
        const id = (btn.getAttribute("href") || "").slice(1);
        const target = id && document.getElementById(id);
        if(target){
          const off = (id === "law" || id === "read") ? 40 : (id === "short" ? 0 : 18);
          const top = target.getBoundingClientRect().top + window.scrollY - off;
          window.scrollTo({top: Math.max(0, top), behavior: "smooth"});
          lock = Date.now() + 900;
          if(history.replaceState) history.replaceState(null, "", "#" + id);
        }
        return;
      }
      e.preventDefault();
      markLib(btn);
      const row = document.querySelector(`#toc-list .row[data-lib="${lib}"]`);
      if(!row){
        document.getElementById("toc").scrollIntoView({behavior:"smooth", block:"start"});
        return;
      }
      /* 同组只留一行：先全部收起，再展开目标行 */
      document.querySelectorAll("#toc-list .row").forEach(r => {
        r.classList.remove("on");
        const rh = r.querySelector(".row-head");
        if (rh) rh.setAttribute("aria-expanded", "false");
      });
      row.classList.add("on");
      const rh = row.querySelector(".row-head");
      if (rh) rh.setAttribute("aria-expanded", "true");
      const cats = row.querySelectorAll(".cat");
      cats.forEach((li,i) => {
        li.style.animation = "none"; void li.offsetWidth;
        li.style.animationDelay = (i * 42) + "ms";
        li.style.animation = "";
      });
      lock = Date.now() + 900;               /* 平滑滚动期间不抢高亮 */
      /* 用窗口绝对坐标滚，避开父级 overflow 容器对 scrollIntoView 的干扰 */
      const top = row.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({top: Math.max(0, top - 140), behavior: "smooth"});
    });
  });
})();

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

/* 天气预报：主要八城，静态每日更新（数据取自 open-meteo，写入时点标注）
   日期固定为数据写入日，不再用浏览器当天冒充「实况」，避免日期与数值脱节 */
const WX_DATE = "2027-01-02";
const WX_CITIES = [
  ["北京",-4,"晴","33%"],
  ["上海",-1,"晴","55%"],
  ["广州",11,"阴","56%"],
  ["深圳",12,"阴","60%"],
  ["杭州",0,"晴","68%"],
  ["哈尔滨",-27,"晴","60%"],
  ["成都",2,"晴","91%"],
  ["昆明",10,"阴","90%"]
];
(function renderWx(){
  const row = document.getElementById("wx-row");
  const dt = document.getElementById("wx-date");
  if(!row) return;
  row.innerHTML = WX_CITIES.map(([c,t,w,h])=>{
    const sun = w === "晴";
    return `<div class="wx-c${sun ? " is-sun" : ""}"><span class="wx-n">${esc(c)}</span><svg class="wx-i" aria-hidden="true"><use href="#w-${sun ? "sun" : "cloud"}"/></svg><span class="wx-tm ${t<=0?"cold":"warm"}">${esc(t)}<i>°</i></span><span class="wx-d">${esc(w)}</span><span class="wx-h">${esc(h)}</span></div>`;
  }).join("");
  if(dt) dt.textContent = `${WX_DATE} · 数据截至`;
})();
