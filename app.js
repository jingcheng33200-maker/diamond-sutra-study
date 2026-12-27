'use strict';
(()=>{
const D=window.SUTRA, $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const main=$('#main'), dialog=$('#popup'), storageKey='prajna-study-v1';
const paths={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 calendar:'M4 5h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V6q0-1 1-1ZM7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
 moon:'M21 13a9.1 9.1 0 0 1-10-10A9.1 9.1 0 1 0 21 13Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 sunrise:'M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 3v4M4 8l2 2m14-2-2 2M2 13l1 .4m19-.4-1 .4',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
 next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m5 9 7 7 7-7',arrow:'M3 12h18m-7-7 7 7-7 7',
 quote:'M10 5Q3 7 3 14v5h7v-7H6q0-3 4-4ZM21 5q-7 2-7 9v5h7v-7h-4q0-3 4-4Z',
 swap:'M4 11a8 8 0 0 1 14-5l2 2m0-5v5h-5M20 13A8 8 0 0 1 6 18l-2-2m0 5v-5h5',
 mark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
 copy:'M10 9h10q1 0 1 1v10q0 1-1 1H10q-1 0-1-1V10q0-1 1-1ZM5 15H4q-1 0-1-1V4q0-1 1-1h10q1 0 1 1v1',
 check:'m5 12 4 4L20 5', tick:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-13 0 3 3 5-6',
 menu:'M3 6h18M3 12h18M3 18h18',list:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',
 close:'m6 6 12 12M6 18 18 6',note:'M12 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-6M18 3l3 3L11 16l-4 1 1-4z',
 leaf:'M4 20C0 6 15 9 21 3 22 13 19 23 4 20Zm0 0 11-9',
 flower:'M12 3Q4 11 12 20q8-9 0-17Zm-4 7L2 7q-1 12 10 13Q23 19 22 7l-6 3',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5', upload:'M12 15V3M7 8l5-5 5 5M4 15v5h16v-5',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7', scroll:'M5 19V5q0-2-2-2h15q2 0 2 2v12M3 3Q1 3 1 5v3h4M5 19q0 2 2 2h13q-2 0-2-2v-2h4v2q0 2-2 2M9 8h7m-7 4h5',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.6',
 library:'M4 4v16m4-16v16m4-15v15m3-15 5 15'
};
const icon=(id,size=20,fill=false)=>`<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const act=(op,label,style='',attrs='')=>`<button type="button" data-op="${op}" class="${style}" ${attrs}>${label}</button>`;
const ico=(op,name,title,size=20,selected=false)=>act(op,icon(name,size,selected),'icon-btn'+(selected?' selected':''),`aria-label="${title}" title="${title}"`);
const link=(to,label,style='')=>`<a class="${style}" href="#${to}">${label}</a>`;
const blank=()=>({done:[],checks:{},stars:[],notes:{},last:0,mode:'bilingual',size:23,dark:false});
let durable=true;
function validate(x){
 if(!x||!Array.isArray(x.done)||!Array.isArray(x.stars)||!x.notes||typeof x.notes!=='object'||!x.checks)throw Error('format');
 let ok=v=>Number.isInteger(v)&&v>=1&&v<=D.length,z=blank();
 if(Array.isArray(x.notes)||Array.isArray(x.checks)||typeof x.checks!=='object')throw Error();
 ['done','stars'].forEach(k=>{if(!x[k].every(ok))throw Error();z[k]=[...new Set(x[k])]});
 for(let i=0;i<=32;i++){
  const n=x.notes[i];
  if(n!==undefined){if(!n||typeof n.text!=='string'||!Number.isFinite(n.time)||Math.abs(n.time)>8640000000000000)throw Error();z.notes[i]={text:n.text,time:n.time}}
  if(i&&x.checks[i]){if(!Array.isArray(x.checks[i]))throw Error();z.checks[i]=[...new Set(x.checks[i].filter(n=>Number.isInteger(n)&&n>=0&&n<3))]}
 }
 z.last=ok(x.last)?x.last:0;z.dark=x.dark===true;z.size=[17,19,21,23,25,27,29].includes(x.size)?x.size:23;
 z.mode=['plain','bilingual','modern'].includes(x.mode)?x.mode:'bilingual';
 return z
}
function readState(){
 try{let raw=localStorage.getItem(storageKey); return raw?validate(JSON.parse(raw)):blank()}catch{durable=false;return blank()}
}
let S=readState(),toastTimer,route,part,extra,idx,heroQuote,staged;
const isDone=n=>S.done.includes(n),isStar=n=>S.stars.includes(n),noteFor=n=>S.notes[n]?.text||'';
const target=()=>D.find(c=>!isDone(c.day))||D[0];
const toggle=(a,n)=>a.includes(n)?a.filter(k=>k!==n):[...a,n];
function say(text){const place=$('#notice');clearTimeout(toastTimer);place.textContent=text;place.classList.add('on');toastTimer=setTimeout(()=>place.classList.remove('on'),2600)}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(S));durable=true}
 catch{durable=false;say('浏览器无法写入，请在“我的笔记”里导出备份')}
}
const theme=()=>{document.documentElement.dataset.theme=S.dark?'dark':'light';document.documentElement.style.setProperty('--fs',S.size+'px');$('meta[name=theme-color]').content=S.dark?'#15211e':'#f8f8f1'};
const subjects={dharma:'祖师注疏',case:'禅门公案',poem:'诗文赏读',thought:'中西哲思',history:'文史互读',science:'科学视角'};
const sections={essay:'诗意串讲',tangsong:'唐宋文人',...subjects};
const TANG_SONG=[
 {author:'王维',dynasty:'唐',work:'《终南别业》',quote:'行到水穷处，坐看云起时。',read:'世称王维为“诗佛”，这是后世的概括。此句先写走到水尽，再写坐看云起，把行路转成观照，可与“应无所住”作文学上的对读。',source:'王维《终南别业》；《旧唐书·王维传》',day:4},
 {author:'王维',dynasty:'唐',work:'《鹿柴》',quote:'空山不见人，但余钟磬音。',read:'不见其人而闻其声，正好与经中“若以音声求我”互相提醒。诗句是诗句，佛法是佛法，先辨清两者，再看空寂如何进入语言。',source:'王维《鹿柴》',day:26},
 {author:'寒山',dynasty:'唐',work:'《寒山诗》',quote:'吾心似秋月，碧潭清皎洁。无物堪比伦，教我如何说。',read:'寒山诗在禅门流传很广。这里读的是传世诗句，不把寒山的传奇身世当作确证。可从“不可比”“不可说”回看般若语言的限度。',source:'《寒山诗》；《景德传灯录》所载寒山事迹仅作旁证',day:7},
 {author:'白居易',dynasty:'唐',work:'《赋得古原草送别》',quote:'野火烧不尽，春风吹又生。',read:'草木有荣枯，诗句写的是生命经验。把它放在般若旁边读，宜问“生灭”能否被执成一个固定的我”，不要把诗句硬解释成经文。',source:'白居易《赋得古原草送别》',day:18},
 {author:'杜甫',dynasty:'唐',work:'《茅屋为秋风所破歌》',quote:'安得广厦千万间，大庇天下寒士俱欢颜，风雨不动安如山。',read:'从自己的破屋想到天下寒士，关怀由一身推向众人。它与菩萨行有相近的慈悲方向，仍属于文学比较阅读。',source:'杜甫《茅屋为秋风所破歌》',day:3},
 {author:'柳宗元',dynasty:'唐',work:'《江雪》',quote:'千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',read:'极静的景象里仍有一位持竿的人。可把“独处”与“无住”放在一起慢读，也可只把它当作一幅寒江图，不急着求一个教义答案。',source:'柳宗元《江雪》',day:14},
 {author:'刘禹锡',dynasty:'唐',work:'《秋词》其一',quote:'晴空一鹤排云上，便引诗情到碧霄。',read:'同是秋景，刘禹锡不取衰飒而取开阔。读经时也可观察自己的取相方式，看看同一境遇为何会生出不同的心。',source:'刘禹锡《秋词》其一',day:5},
 {author:'苏轼',dynasty:'宋',work:'《赠东林总长老》',quote:'溪声便是广长舌，山色岂非清净身；夜来八万四千偈，他日如何举似人。',read:'这是宋代文人直接以佛法语汇写山水的名句。它写“听见”与“看见”都可成为说法，却又以末句留下不可尽说的余地。',source:'苏轼《赠东林总长老》',day:26},
 {author:'苏轼',dynasty:'宋',work:'《题西林壁》',quote:'横看成岭侧成峰，远近高低各不同。不识庐山真面目，只缘身在此山中。',read:'视角一换，所见即变。把它与“凡所有相，皆是虚妄”并读时，重点在反省自己的观看位置，不是说山景等同于空性。',source:'苏轼《题西林壁》',day:5},
 {author:'苏轼',dynasty:'宋',work:'《庐山烟雨》（常传苏轼）',quote:'庐山烟雨浙江潮，未到千般恨不消。到得还来别无事，庐山烟雨浙江潮。',read:'初闻向往，亲到平常，回头仍是烟雨潮声。它很适合放在“不可得”旁边，体会期待、抵达和回望怎样改变。',source:'常见传本作苏轼，作者归属有争议',day:18},
 {author:'苏轼',dynasty:'宋',work:'《前赤壁赋》',quote:'寄蜉蝣于天地，渺沧海之一粟。哀吾生之须臾，羡长江之无穷。',read:'赋中既有无常的感喟，也有由变与不变展开的自我安顿。可与经中“过去心、现在心、未来心”相互发问，不把两套思想混成一句。',source:'苏轼《前赤壁赋》',day:18},
 {author:'黄庭坚',dynasty:'宋',work:'《寄黄几复》',quote:'桃李春风一杯酒，江湖夜雨十年灯。',read:'十年灯火把时间的重量照出来。读“三心不可得”时，旧友、旧事虽不可重取，仍能在当下的记忆里被看见。',source:'黄庭坚《寄黄几复》',day:18},
 {author:'王安石',dynasty:'宋',work:'《游褒禅山记》',quote:'唐浮图慧褒始舍于其址，而卒葬之；以故其后名之曰褒禅。',read:'王安石从一位唐代高僧慧褒写起，后来又说“尽吾志也而不能至者，可以无悔矣”。这是宋人把佛寺遗址、游观经验和自我反省合在一起的文章。',source:'王安石《游褒禅山记》',day:1},
 {author:'陆游',dynasty:'宋',work:'《游山西村》',quote:'山重水复疑无路，柳暗花明又一村。',read:'行路的转折可作修学的比喻，但不必把每一处景物都解成佛理。先欣赏诗的明暗与顿挫，再回到“应无所住”的行动感。',source:'陆游《游山西村》',day:4}
];
const srcNames={T33n1701:'唐 · 宗密《金刚般若经疏论纂要》',T25n1511:'天亲《金刚般若波罗蜜经论》',T33n1699:'隋 · 吉藏《金刚般若疏》',T48n2005:'宋 · 无门慧开《无门关》',T48n2008:'《六祖大师法宝坛经》',T48n2003:'《碧岩录》',T30n1564:'龙树《中论》'};
function refLine(ref){
 let [id,where]=ref.split(' '),label=srcNames[id],loc=Number(where.slice(0,4))+where[4]+Number(where.slice(5));
 return `<a class="ref" href="https://cbetaonline.dila.edu.tw/zh/${id}_p${where}" target="_blank" rel="noreferrer" title="在 CBETA 查看原典">${label} <small>${id}，${loc} ↗</small></a>`
}
const source=`<a href="https://zh.wikisource.org/zh-hans/金剛般若波羅蜜經_(鳩摩羅什)" target="_blank" rel="noreferrer">维基文库《金刚般若波罗蜜经》↗</a>`;
const nav=[['home','首页'],['read','经文研读'],['plan','学习计划'],['explore','延伸阅读'],['notes','我的笔记']];
const brand=`<img src="assets/lotus.svg" alt="" width="42" height="40">般若书房`;
function header(){
 $('#header').innerHTML=`<div class="wrap bar">${link('home',brand,'brand')}<nav aria-label="主导航" id="nav">${nav.map(([key,title])=>`<a href="#${key}" ${route===key||key==='read'&&['full','words'].includes(route)?'aria-current="page"':''}>${title}</a>`).join('')}</nav><div class="tools">${ico('find','search','搜索全站',22)}${act('larger','字大','font-global','aria-label="增大阅读字号" title="增大阅读字号"')}<i></i>${ico('theme',S.dark?'sun':'moon',S.dark?'切换日间模式':'切换夜间模式',21)}${act('menu',icon('menu',24),'icon-btn menu-btn','aria-controls="nav" aria-expanded="false" aria-label="展开导航"')}</div></div>`;
 $('#footer').innerHTML=`<div class="wrap foot"><div>${link('home','般若书房')}<span>金刚般若波罗蜜经</span></div><div>${link('words','名相辞典')}${link('full','通读全经')}${act('about','版本与出处')}${act('backup','数据备份')}</div></div>`;
}
const lines=[
 [5,'凡所有相，皆是虚妄。','若见诸相非相，即见如来。'],
 [32,'一切有为法，如梦幻泡影，','如露亦如电，应作如是观。'],
 [10,'不应住声、香、味、触、法生心，','应无所住而生其心。'],
 [4,'菩萨于法，应无所住，','行于布施。'],
 [18,'过去心不可得，现在心不可得，','未来心不可得。'],
 [29,'如来者，无所从来，','亦无所去，故名如来。'],
 [26,'若以色见我，以音声求我，','是人行邪道，不能见如来。'],
 [14,'何以故？离一切诸相，','则名诸佛。'],
 [6,'知我说法，如筏喻者，','法尚应舍，何况非法。'],
 [28,'菩萨所作福德，不应贪著。','是故说不受福德。'],
 [23,'是法平等，无有高下，','是名‘阿耨多罗三藐三菩提’；'],
 [14,'应生无所住心。','若心有住，则为非住。']
];
const now=new Date(); heroQuote=(Math.round(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)-Math.round(Date.UTC(2026,11,27)/86400000)+120000)%lines.length;
function daily(){
 let [n,a,b]=lines[heroQuote],c=D[n-1],long=Math.max(a.length,b.length)>13;
 return `<div class="panel-top"><h2>${icon('quote',22,true)}每日经句</h2>${act('swap',icon('swap',16)+'换一句','subtle swap')}</div><blockquote class="${long?'long':''}">${a}<br>${b}</blockquote><div class="q-credit">${link('read/'+n,'《金刚经》'+c.title)}${ico('copyquote','copy','复制经句',16)}</div>`
}
function progress(){
 return `<div class="progress"><span>学习进度</span><progress max="32" value="${S.done.length}" aria-label="已完成 ${S.done.length} 天"></progress><span><b>${S.done.length}</b> / 32 天</span></div>`
}
function tiles(cs){
 return cs.map(c=>link('read/'+c.day,`<span class="numb">${c.number}</span><strong>${c.name}</strong>${isDone(c.day)?icon('tick',18):isStar(c.day)?icon('mark',17,true):icon('next',16)}`,isDone(c.day)?'tile complete':'tile')).join('')
}
function home(){
 let c=target(),current=S.last&&!isDone(S.last)?S.last:c.day,finished=S.done.length===32;
 return `<section class="hero"><div class="wrap hero-inner"><div class="hero-text">
 <h1>金刚经<img src="assets/seal.webp" alt=""></h1>
 <p>应无所住，而生其心。</p>
 <div class="actions">${link('read/'+current,icon('book',21)+(finished?'重读全经':(S.last||S.done.length?'继续研读':'开始研读')),'btn primary')}${link('plan',icon('calendar',20)+'学习计划','btn outline')}</div>
 </div></div></section>
 <div class="wrap dashboard">
 <div class="today-row">
 <section class="panel today">
 <div class="panel-top"><h2>${icon('sunrise',25)}${finished?'温故知新':'今日功课'}</h2>${link('plan','查看计划 '+icon('next',15),'subtle')}</div>
 <div class="today-name"><span class="day">${finished?'已学完':'第 '+c.day+' 天'}</span>${link('read/'+c.day,c.title)}<small>${icon('clock',15)}约 ${c.minutes} 分钟</small></div>
 <div class="today-theme"><p class="topic">${finished?'三十二分均已学完。重读开篇，看看如今的体会。':c.theme}</p>${link('read/'+c.day+'/essay','诗意串讲'+icon('next',14),'read-today enter')}</div>
 <div class="panel-btm">${progress()}${link('read/'+c.day,finished?'再次研读 '+icon('arrow',16):'进入学习 '+icon('arrow',16),'enter')}</div>
 </section>
 <section class="panel daily" id="daily" aria-live="polite">${daily()}</section>
 </div>
 <section class="catalog"><div class="row-title"><h2>${icon('book',25)}经文目录</h2>${link('read','全部三十二分 '+icon('next',16),'subtle')}</div><div class="tiles">${tiles(D.slice(0,8))}</div></section>
 <section class="shelf"><div class="row-title"><h2>${icon('library',24)}延伸阅读</h2>${link('explore/essay','三十二篇诗意串讲 '+icon('next',16),'subtle')}</div><div class="bookmarks">${Object.entries(subjects).map(([k,v])=>link('explore/'+k,v)).join('')}</div><div class="literati-teaser">${link('explore/tangsong','唐宋文人 · 诗与佛学 '+icon('next',16),'literati-teaser-link')}<span>王维、白居易、杜甫、苏轼、黄庭坚、王安石等十三位文人的诗文对读</span></div></section>
 </div>`
}
function heading(name,info,tools=''){
 return `<div class="page-intro"><div class="wrap page-hero"><div><h1>${name}</h1><p>${info}</p></div><div class="action-set">${tools}</div></div></div>`
}
const empty=label=>`<div class="empty">${icon('leaf',28)}<p>${label}</p></div>`;
function inputSearch(id,ph){return `<label class="search">${icon('search',19)}<input id="${id}" type="search" placeholder="${ph}" aria-label="${ph}" autocomplete="off"></label>`}
const clean=s=>String(s).toLowerCase().replace(/[\s，“”。、；！？《》‘’：「」,.?！]/g,'');
const contains=(s,q)=>clean(s).includes(clean(q));
const tabs=(sel,options,id)=>`<div class="tabs">${Object.entries(options).map(([k,v])=>act(id+':'+k,v,k===sel?'active':'',`aria-pressed="${k===sel}"`)).join('')}</div>`;
let cat='all';
function listChapters(){
 let q=$('#filter')?.value||'',cs=D.filter(c=>(cat==='all'||cat==='done'&&isDone(c.day)||cat==='stars'&&isStar(c.day)||cat==='todo'&&!isDone(c.day))&&contains([c.day,c.title,c.number,c.theme,...c.paras].join(''),q));
 return cs.length?cs.map(c=>link('read/'+c.day,`<span class="numb">${c.number}</span><div><strong>${c.name}</strong><small>${c.theme}</small></div>${isDone(c.day)?icon('tick',20):isStar(c.day)?icon('mark',19,true):icon('next',16)}`,'c-row')).join(''):empty(cat==='stars'?'点击研读页的书签，即可收藏该分。':'没有符合条件的经文，请换个词试试。')
}
function catalog(){
 cat='all';return heading('经文研读','《金刚般若波罗蜜经》 姚秦三藏法师鸠摩罗什译',link('words',icon('library',18)+'名相辞典','btn little')+link('full',icon('scroll',19)+'通读全经','btn little primary'))+`<div class="wrap space"><div class="flex tools-row"><div id="cat-tabs">${catalogTabs()}</div>${inputSearch('filter','搜索篇名或经句')}</div><div class="chapter-grid" id="chapters">${listChapters()}</div></div>`
}
function catalogTabs(){return tabs(cat,{all:'全部',todo:'未完成',done:'已完成',stars:'已收藏'},'cat')}
const phase=[
 ['发心与无住','从日用中发问，以布施、身相与筏喻理解无住。'],
 ['离相与受持','从四果、净土、忍辱，读到一部经怎样被领受和实践。'],
 ['无我与行善','重温安住之问，辨析三心、无所得与修一切善法。'],
 ['知见与观照','从度众生到六种譬喻，把全经带回日常。']
];
const group=n=>Math.floor((n-1)/8);
function tasks(c){
 const long=c.minutes===30,mid=c.minutes===20;
 return [[long?10:mid?6:4,'诵读原文',c.practice],[long?13:mid?9:7,'对读与参究','参看译注与串讲，细读“'+c.case[1]+'”，再用自己的话说说它与本分的关系。'],[long?7:mid?5:4,'观照与笔记',c.question]];
}
function taskList(c){
 return `<div class="assign">${tasks(c).map(([m,title,work],i)=>`<label><input type="checkbox" data-day="${c.day}" value="${i}" ${S.checks[c.day]?.includes(i)?'checked':''}><span><strong>${title}</strong><small>${m} 分钟</small><span>${work}</span></span></label>`).join('')}</div>`
}
function plan(){
 let c=target(),n=Number(part);if(!D[n-1])n=c.day;
 return heading('三十二天学习计划','每天研读一分，约 15 至 30 分钟。按自己的节奏，随时接着读。',link('read/'+c.day,icon('book',18)+(S.done.length===32?'重读第一分':'研读第 '+c.day+' 天'),'btn little primary'))+
 `<div class="wrap space plan"><div class="plan-progress">${progress()}<span>${S.done.length===32?'全经已完成':('还剩 '+(32-S.done.length)+' 分')}</span></div>
 <div class="phase-tabs">${phase.map(([s],i)=>link('plan/'+(8*i+1),`<span>第 ${8*i+1} 至 ${8*i+8} 天</span>${s}`,i===group(n)?'active':'')).join('')}</div>
 <p class="muted phase-goal">${phase[group(n)][1]}</p>
 ${D.slice(group(n)*8,group(n)*8+8).map(v=>`<details data-plan="${v.day}" ${v.day===n?'open':''}><summary><span class="day">第 ${v.day} 天</span><b>${v.title}</b><span class="plan-theme">${v.theme}</span><span class="timing" data-time="${v.day}">${dayStatus(v)}</span>${icon('down',17)}</summary><div class="plan-detail">${taskList(v)}<div class="flex">${link('read/'+v.day,'研读本分 '+icon('arrow',17),'enter')}${link('read/'+v.day+'/essay','诗意串讲','subtle')}${link('read/'+v.day+'/note',icon('note',16)+' 写笔记','subtle')}</div></div></details>`).join('')}
 ${group(n)<3?link('plan/'+(group(n)*8+9),'下一阶段 '+icon('next',15),'more enter'):''}</div>`
}
const dayStatus=c=>isDone(c.day)?icon('tick',17)+'已完成':S.checks[c.day]?.length?'已做 '+S.checks[c.day].length+'/3':c.minutes+' 分钟';


function side(n){
 return `<aside class="side"><div class="side-head">${link('read',icon('list',18)+'经文目录')}${link('full/'+n,'通读','subtle')}</div><div class="side-scroll">${D.map(c=>link(readingLink(c.day),`<span>${c.number}</span>${c.name}${isDone(c.day)?icon('check',14):''}`,n===c.day?'current':'')).join('')}</div></aside>`
}
function feature(c,k){
 let a=c[k],sourceLine=k==='case'||k==='dharma',title=k==='case'?a[1]:sourceLine?srcNames[a[0].split(' ')[0]]:a[0];
 let quote=k==='poem'||k==='dharma'?a[1]:'';
 return `<section class="feature ${k}" id="${k}"><h3>${title}</h3>
 ${quote?`<blockquote>${quote}</blockquote>`:''}<p>${a.at(-1)}</p>
 ${sourceLine?(k==='case'&&c.secondCase?refLine(c.secondCase)+'<br>':'')+refLine(a[0]):k==='science'&&c.reference?scienceRef(c):''}</section>`
}
const wordDefs=c=>`<dl class="definitions">${c.words.map(([w,v],i)=>`<div id="term${i}"><dt>${w}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const scienceRef=c=>`<a class="ref research" href="https://doi.org/${c.reference[1]}" target="_blank" rel="noreferrer">${esc(c.reference[0])} <small>${c.reference[2]}　↗</small></a>`;
const original=(c,p,j)=>{
 if(readingMode()==='plain')return p;
 let positions=c.words.map(([w],i)=>{if(w==='色、声、香、味、触、法')w='声、香、味、触、法';return[w,i,p.indexOf(w)]}).filter(([w,i,x])=>x>=0&&!c.paras.slice(0,j).join('').includes(w)).sort((a,b)=>b[2]-a[2]);
 let end=p.length;
 for(let [w,i,x] of positions)if(x+w.length<=end){p=p.slice(0,x)+act('term:'+c.day+':'+i,w,'word',`title="查看「${w}」注释"`)+p.slice(x+w.length);end=x}
 return p
};
function prose(c){
 if(essayView())return readEssay(c);
 const mode=readingMode();
 return `<div class="prose ${mode}">${c.paras.map((p,j)=>`<div class="pair${extra==='p'+j?' matched':''}" id="p${j}">${mode!=='modern'?`<p class="original">${original(c,p,j)}</p>`:''}${mode!=='plain'?`<p class="modern-text">${c.translation[j]}</p>`:''}${j===c.essay.pair&&mode==='bilingual'?link('read/'+c.day+'/essay',icon('leaf',16)+'诗意串讲　'+c.essay.title+icon('next',14),'enter related-essay'):''}</div>`).join('')}</div>`
}
const fontButtons=()=>`<div class="font-buttons">${act('smaller','字−','',`aria-label="减小字号" ${S.size<=17?'disabled':''}`)}${act('larger','字＋','',`aria-label="增大字号" ${S.size>=29?'disabled':''}`)}</div>`;
const markBtn=n=>ico('star:'+n,'mark',isStar(n)?'取消收藏':'收藏本分',21,isStar(n));
function modeBar(c){
 return `<div class="modes">${tabs(readingMode(),{bilingual:'原译对照',plain:'原文',modern:'译文',essay:'诗意串讲'},'mode')}<div class="tools">${fontButtons()}${markBtn(c.day)}${ico('copy:'+c.day,'copy','复制本分原文',19)}</div></div>`
}
const head=(s,id='')=>`<h2 ${id?'id="'+id+'"':''} class="reading-title">${s}</h2>`;
function noteBox(n){
 return `<div class="note-form"><textarea aria-label="${n?D[n-1].title:'随笔'}的笔记" id="editor" data-id="${n}" rows="6" placeholder="${n?'写下你的理解、疑问，或补充一段诗文和出处……':'写下一则随笔，或记录下次想读的书……'}">${esc(noteFor(n))}</textarea><div class="flex"><span class="status" id="saved">${durable?'自动保存在当前浏览器':'请及时导出备份'}</span>${act('save:'+n,icon('check',17)+'保存笔记','btn primary little')}</div></div>`
}
function doneBtn(n){
 return act('finish:'+n,icon(isDone(n)?'tick':'check',18)+(isDone(n)?'已完成 · 撤销':'标记本分完成'),'btn little '+(!isDone(n)?'primary':''),'id="done"')
}
function reader(c){
 const n=c.day;
 return `<div class="wrap content-layout">${side(n)}<article class="reader">
 <div class="reader-bread">${link('read',icon('list',17)+'全部目录')}${act('jump',icon('list',17)+'本分导览','subtle jump')}${link('plan/'+n,'第 '+n+' 天 · '+c.minutes+' 分钟')}${link('read/'+n+'/note',icon('note',17)+'记笔记')}</div>
 <h1>${c.title}</h1><p class="lead">${c.theme}</p>
 <div id="mode-bar">${modeBar(c)}</div>
 <div id="prose">${prose(c)}</div>
 <div class="witness" id="witness">${act('compare:'+n,icon('scroll',17)+'原典校读　《大正藏》'+lineLabel(c.lines[0])+'–'+lineLabel(c.endLine)+icon('next',14),'subtle','aria-haspopup="dialog"')}</div>
 ${n===21?`<p class="source-note">版本提示　“尔时，慧命须菩提”至“是名众生”一段，各传本收录有别。本站依通行分本保留。${act('about','查看说明','enter')}</p>`:''}
 <div class="jumps">${[['words','名相注释'],['guide','经义解读'],['case','禅门公案'],['poem','诗文赏读'],['cross','跨学科'],['task','今日功课'],['note','我的笔记']].map(([k,t])=>link('read/'+n+'/'+k,t)).join('')}</div>
 ${head('名相注释','words')}${wordDefs(c)}
 ${head('经义解读','guide')}<p class="interpretation">${c.guide}</p>
 ${head('祖师注疏')}${feature(c,'dharma')}
 ${head('禅门公案')}${feature(c,'case')}
 ${head('诗文赏读')}${feature(c,'poem')}
 ${head('跨学科对读','cross')}<p class="source-note">以下是本站选读与联想，供比较思考。科学研究有各自的适用范围。</p>
 <div class="more-read">${['thought','history','science'].map(k=>`<details data-kind="${k}" ${extra===k?'open':''}><summary><strong>${subjects[k]}</strong><span>${c[k][0]}</span>${icon('down',17)}</summary>${feature(c,k)}</details>`).join('')}</div>
 ${head('今日功课','task')}${taskList(c)}
 <div class="flex completion">${link('plan/'+n,icon('calendar',18)+'学习计划','subtle')}${doneBtn(n)}</div>
 ${head('我的笔记','note')}${noteBox(n)}
 <div class="reader-nav">${n>1?link(readingLink(n-1),icon('prev',17)+D[n-2].title):link('read',icon('list',18)+'返回目录')}${n<32?link(readingLink(n+1),D[n].title+icon('next',17)):link('plan','回顾学习计划'+icon('next',17))}</div>
 </article></div><div class="reader-dock">${act('toc',icon('list',18)+'目录')}${link('read/'+n+'/words','注释')}${act('jump','参读')}${link('read/'+n+'/note','笔记')}${act('top','回顶')}</div>`
}
function full(){
 let n=D[+part-1]?+part:1;
 return `<div class="wrap content-layout">${side(n).replaceAll('#read/','#full/')}<article class="reader full"><div class="reader-bread">${link('read',icon('book',19)+'分段研读')}${act('fulltoc','跳至指定分','subtle')}<div id="full-size">${fontButtons()}</div></div><h1>金刚般若波罗蜜经</h1><p class="lead">姚秦三藏法师鸠摩罗什译</p>${D.map(c=>`<section class="prose" id="f${c.day}"><div class="flex"><h2>${c.title}</h2>${link('read/'+c.day,'研读 '+icon('next',14),'subtle')}</div>${c.paras.map(p=>`<p>${p}</p>`).join('')}</section>`).join('')}</article></div><div class="reader-dock">${act('fulltoc',icon('list',18)+'目录')}${act('smaller','字−')}${act('larger','字＋')}${act('top','回顶')}</div>`
}
function words(q=''){
 let hits=D.flatMap(c=>c.words.filter(([w,v])=>contains(w+v,q)).map(([w,v])=>`<div class="lex"><h3>${w}</h3><p>${v}</p>${link('read/'+c.day+'/words',c.title+' '+icon('next',15),'enter')}</div>`));
 return hits.join('')||empty('没有找到这个词，换一个经文中的字词试试。')
}
function glossary(){
 return heading('名相辞典','按经文顺序整理，一词多处出现时可对照不同语境。',link('read','返回研读','btn little'))+`<div class="wrap space">${inputSearch('word-filter','查找名相或释义')}<div class="lex-grid" id="dictionary">${words()}</div></div>`
}
function titleOf(c,k){return k==='dharma'?srcNames[c[k][0].split(' ')[0]]:k==='case'?c[k][1]:c[k][0]}
function tangSongIndex(q=''){
 const hits=TANG_SONG.filter(x=>contains([x.author,x.dynasty,x.work,x.quote,x.read,x.source].join(''),q));
 if(!hits.length)return empty('没有找到相关文人或诗句，可以试试“苏轼”“王维”或“空山”。');
 return `<div class="literati-note"><strong>怎样读这一栏</strong><p>这里选的是唐宋文人的诗文原句，再配本站的佛法对读。原句、作者自己的佛学见解、后人的称誉和本站联想，分开来看更稳妥。</p></div><div class="literati-grid">${hits.map(x=>`<article class="literati-card"><div class="literati-meta"><span>${x.dynasty}</span><b>${x.author}</b><small>${x.work}</small></div><blockquote>${x.quote}</blockquote><p>${x.read}</p><div class="literati-foot"><small>${x.source}</small>${link('read/'+x.day,'回到第 '+x.day+' 分 '+icon('next',14),'enter')}</div></article>`).join('')}</div>`;
}
function exploreRows(q=''){
 let k=Object.hasOwn(sections,part)?part:'dharma';
 if(k==='essay')return essayIndex(q);
 if(k==='tangsong')return tangSongIndex(q);
 let a=D.filter(c=>contains(c.title+c.number+c[k].join('')+titleOf(c,k),q));
 return a.length?a.map(c=>`<section class="item"><div class="itemline">${link('read/'+c.day+'/'+k,c.title+icon('next',14),'enter') }${ico('copyitem:'+c.day+':'+k,'copy','复制本条',17)}</div>${feature(c,k).replace(/ id="[a-z]+"/,'')}</section>`).join(''):empty('本栏没有匹配内容，可试试右上角的全站搜索。')
}
function explore(){
 let k=Object.hasOwn(sections,part)?part:'dharma';
 let intro={essay:'三十二篇串讲，从一句经文读到古注、诗文与哲思。点开篇名即可对读原译。',tangsong:'从唐宋文人的诗、词、散文和佛学语汇出发，读他们怎样面对空寂、无常、慈悲与观看。原句与本站联想分栏呈现。',dharma:'原典摘句下附本站解读。点击出处可在线查阅藏经原文。',case:'依《无门关》《坛经》《碧岩录》等重述，作为参究的线索。',poem:'一分一诗文，借古人的眼光，回看当日经句。',thought:'比较中西思想家提出的问题，保留各家不同的答案。',history:'从史传、文学和实物文献，读见经句之外的人与事。',science:'借研究方法和观察练习思考。这里的类比不作为佛法的科学论证。'};
 return heading('延伸阅读','沿着一首诗、一则公案或一个问题，走回经文。',link('words',icon('library',18)+'名相辞典','btn little'))+`<div class="wrap space"><div class="subtabs">${Object.entries(sections).map(([key,name])=>link('explore/'+key,name,key===k?'active':'')).join('')}</div>
 <div class="flex tools-row"><p class="muted">${intro[k]}</p>${inputSearch('x-filter','搜索本栏')}</div><div class="explore-grid${k==='essay'?' anthology':''}" id="results">${exploreRows()}</div></div>`
}
function noteRows(q=''){
 let a=Object.entries(S.notes).filter(([id,n])=>n.text.trim()&&contains((+id?D[id-1].title:'随笔')+n.text,q)).sort((a,b)=>b[1].time-a[1].time);
 if(!a.length)return empty(q?'没有匹配的笔记。':'暂时没有笔记。点击“写笔记”，或在研读页记下第一条心得。');
 return a.map(([id,n])=>`<article class="note-card"><div class="flex"><b>${+id?link('read/'+id+'/note',D[id-1].title):'我的随笔'}</b><div>${ico('edit:'+id,'note','编辑笔记',18)}${ico('delete:'+id,'trash','删除笔记',18)}</div></div><time>${new Date(n.time).toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'})}</time><p>${esc(n.text)}</p></article>`).join('')
}
function notes(){
 return heading('我的笔记','每分一篇笔记，另有一篇随笔。选中研读页文字即可摘录。',act('backup',icon('download',17)+'数据备份','btn little')+act('new',icon('plus',18)+'写笔记','btn little primary'))+
 `<div class="wrap space"><div class="flex tools-row">${tabs(part==='stars'?'stars':'notes',{notes:'笔记 '+Object.keys(S.notes).length,stars:'收藏 '+S.stars.length},'notes')}${part==='stars'?'':inputSearch('n-filter','搜索我的笔记')}</div>
 ${part==='stars'?`<div class="tiles">${S.stars.length?tiles(S.stars.map(n=>D[n-1])):empty('在研读页点击书签，便可收藏这一分。')}</div>`:`<div id="note-list">${noteRows()}</div>`}
 <p class="data-note">${icon('info',16)}${durable?'笔记和进度只保存在当前浏览器。换设备、换网址或清理数据前，请先导出备份。':'此浏览器无法保存数据，请在离开本页前导出备份。'}</p></div>`
}


// 串讲有自己的网址。读完回到经文时，仍沿用原先的阅读偏好。
const essayView=()=>route==='read'&&extra==='essay';
const pairView=()=>route==='read'&&/^p\d+$/.test(extra||'');
const readingMode=()=>essayView()?'essay':pairView()||extra==='translation'?'bilingual':S.mode;
const readingLink=n=>'read/'+n+(essayView()?'/essay':'');
const essayText=c=>[c.essay.title,c.essay.quote,c.essay.meaning,...c.essay.body].join('\n');
function essayIndex(q){
 const hits=D.filter(c=>contains(c.number+c.title+essayText(c),q));
 if(!hits.length)return empty('没找到相关串讲。可以输入篇名、经句或人名。');
 return hits.map(c=>link('read/'+c.day+'/essay',
   `<div class="anthology-head"><span>${c.number}　${c.name}</span>${icon('arrow',18)}</div>
   <h2>${c.essay.title}</h2><p>${c.essay.quote}</p>`,'anthology-entry')).join('');
}
function readEssay(c){
 const n=c.day,e=c.essay,seen=new Set();
 function annotate(s){
  const names=Object.keys(e.links).filter(x=>!seen.has(x)&&s.includes(x)).sort((a,b)=>s.indexOf(a)-s.indexOf(b));
  let out='',start=0;
  for(const name of names){
   const i=s.indexOf(name),k=e.links[name];
   if(i<start)continue;
   out+=esc(s.slice(start,i))+act('context:'+n+':'+k,esc(name),'marginal',`title="查阅${subjects[k]} · ${esc(titleOf(c,k))}" aria-haspopup="dialog"`);
   seen.add(name);start=i+name.length;
  }
  return out+esc(s.slice(start));
 }
 const onward=n<32?link('read/'+(n+1)+'/essay','下一篇　'+D[n].essay.title+icon('next',15),'enter'):link('explore/essay','回顾全部串讲 '+icon('next',15),'enter');
 return `<section class="essay" id="essay">
 <div class="verse"><blockquote>${e.quote}</blockquote>
 <p class="verse-meaning">${e.meaning}</p>
 <div class="verse-foot"><span>经文节选与今译</span>${link('read/'+n+'/p'+e.pair,'查看原译全段 '+icon('next',14),'enter')}</div></div>
 <div class="essay-head"><h2>${e.title}</h2>
 <div>${ico('copyessay:'+n,'copy','复制这篇串讲',18)}</div></div>
 <p class="reading-hint">本站串讲　点按带虚线的文字查阅出处与解读</p>
 <div class="essay-copy">${e.body.map(p=>`<p>${annotate(p)}</p>`).join('')}</div>
 <div class="essay-end">${link('explore/essay',icon('list',17)+'串讲目录','subtle')}${onward}</div></section>`
}
function contextWindow(c,k){
 const article=feature(c,k).replace(/ id="[a-z]+"/,'');
 popup(subjects[k],`${article}<div class="context-actions">${act('close','回到串讲','btn little primary')}${link('read/'+c.day+'/'+k,'在研读页展开 '+icon('next',15),'enter')}</div>`,'study-context')
}
const lineLabel=row=>row.slice(1);
function sourceGuide(c){
 const note=({
  10:'经文中的“燃灯”，《大正藏》本此处作“然燈”，指同一尊佛。',
  17:'两本“燃灯／然燈”“授记／受記”的写法有别。读时可留意授记者和受记者的关系。',
  21:'“尔时，慧命须菩提”以下六十二字，见第 751 页下栏第 16 至 19 行。宗密《疏论纂要》在“是名说法”后直接转入下一问。',
  26:'本分先是问答，后是偈颂。请连读至“不能见如来”，再回看须菩提如何改答。',
  32:'本分与上一分同在第 752 页中栏第 23 行交接。偈颂之后还有听众信受奉行的一段。'
 })[c.day]||'本站沿用通行分本。不同版本可能有字句、标点或分段差异，分题为后世所加。';
 popup('原典校读',`<div class="information"><h3>${c.title}</h3><p>${note}</p>
 <p>《大正藏》第八册第 235 号。a、b、c 分别表示上、中、下栏。左侧可回看本站原译，右侧联网打开 CBETA 对应段落的起行。</p></div>
 <ol class="canon-list">${c.paras.map((p,i)=>`<li>${link('read/'+c.day+'/p'+i,esc(p.replace(/^[“「]/,'').slice(0,14))+(p.length>14?'…':''))}<a href="https://cbetaonline.dila.edu.tw/zh/T08n0235_p${c.lines[i]}" target="_blank" rel="noreferrer" class="canon-line" aria-label="在 CBETA 查看第 ${i+1} 段，${lineLabel(c.lines[i])}">${lineLabel(c.lines[i])} ↗</a></li>`).join('')}</ol>
 <div class="context-actions">${act('close','返回阅读','btn little primary')}${act('about','版本与出处','enter')}</div>`)
}

let captured=null,activeClip=null;
function chapterMenu(){
 const items={prose:'原文与译文',essay:'诗意串讲',witness:'原典校读',words:'名相注释',guide:'经义解读',...subjects,task:'今日功课',note:'我的笔记'};
 popup(D[idx-1].title+' · 导览',`<div class="toc-list">${Object.entries(items).map(([k,v])=>link('read/'+idx+'/'+k,v)).join('')}</div><p class="small">在正文中选中文字，可将经句或资料摘录到本分笔记。</p>`);
}
function excerptDialog(){
 if(!captured)return;
 activeClip={...captured};let {n,txt,from}=activeClip;$('.clip-tool').hidden=true;
 popup('摘录到笔记',`<p class="muted small">${esc(D[n-1].title)}　${esc(from)}</p><blockquote class="clipping">${esc(txt)}</blockquote><textarea rows="4" class="clip-note" aria-label="摘录批注" placeholder="添加你的想法或补充资料（选填）"></textarea><div class="flex"><span class="status">追加到本分笔记末尾</span>${act('addclip','保存摘录','btn primary little')}</div>`)
}
function takeExcerpt(){
 if(!activeClip)return;
 const {n,from,txt}=activeClip,old=noteFor(n).trimEnd(),comment=$('.clip-note').value.trim();
 const text=(old?old+'\n\n':'')+'〔'+from+'〕\n'+txt+(comment?'\n'+comment:'');
 S.notes[n]={text,time:Date.now()};save();const area=$('#editor');
 if(area&&+area.dataset.id===n)area.value=text;
 activeClip=null;dialog.close();document.getSelection()?.removeAllRanges();say(durable?'摘录已加入本分笔记':'暂存本页，请导出备份')
}
const tool=$('.clip-tool');
tool.addEventListener('pointerdown',e=>e.preventDefault());
function updateSelection(){
 const sel=document.getSelection();
 if(sel.rangeCount!==1||!sel.toString().trim()||dialog.open){tool.hidden=true;return}
 const range=sel.getRangeAt(0),root=range.commonAncestorContainer;
 const textBlock=(root.nodeType===1?root:root.parentElement)?.closest('.prose,.feature,.interpretation,.definitions,.essay-copy,.verse,.essay-head');
 if(!textBlock||!textBlock.closest('.reader,.item')){tool.hidden=true;return}
 const isItem=textBlock.closest('.item'),n=isItem?Number(isItem.querySelector('a.enter').hash.split('/')[1]):route==='full'?Number(textBlock.id.slice(1)):idx;
 if(!D[n-1]){tool.hidden=true;return}
 const c=D[n-1],k=Object.keys(subjects).find(k=>textBlock.classList.contains(k));
 const node=range.startContainer,first=node.nodeType===1?node:node.parentElement;
 let from=k?subjects[k]+' · '+titleOf(c,k):textBlock.matches('.definitions')?'名相注释':textBlock.matches('.interpretation')?'经义解读':first.closest('.modern-text')?'白话译文':route==='read'&&first.closest('.pair')!==range.endContainer.parentElement?.closest('.pair')?'原文与译文':'经文';
 if(textBlock.matches('.verse'))from=first.closest('.verse-meaning')?'经句今译':'经文节选';
 if(textBlock.matches('.essay-copy,.essay-head'))from='诗意串讲 · '+c.essay.title;
 if(k==='case'||k==='dharma')from+=' '+c[k][0];
 captured={n,txt:sel.toString().trim(),from};
 let rect=range.getBoundingClientRect();tool.hidden=false;
 tool.style.top=Math.min(innerHeight-58,rect.top>135?rect.top-49:rect.bottom+7)+'px';
 tool.style.left=Math.max(10,Math.min(innerWidth-tool.offsetWidth-10,rect.left+rect.width/2-tool.offsetWidth/2))+'px';
}
document.addEventListener('selectionchange',updateSelection);
window.addEventListener('scroll',()=>tool.hidden=true,{passive:true});


const searchHints=['无住','点心摊前','须菩提','赵州洗钵','苏轼','三心不可得','阿基米德'];
const help=()=>`<p class="muted small">可以从这些词开始</p><div class="hints">${searchHints.map(x=>act('hint:'+x,x)).join('')}</div>`;
function search(q){
 if(!clean(q))return help();
 let count=0,results=[];
 function match(c,k,title,t,key,matchAll=false){
  const pos=clean(t).indexOf(clean(q));if(!matchAll&&pos<0)return;
  const i=Math.max(0,t.toLowerCase().indexOf(q.toLowerCase()));let start=Math.max(0,(i||pos)-15);
  let str=t.slice(start,start+85),hi=esc(str),cur=str.toLowerCase().indexOf(q.toLowerCase());
  if(cur>=0)hi=esc(str.slice(0,cur))+'<mark>'+esc(str.slice(cur,cur+q.length))+'</mark>'+esc(str.slice(cur+q.length));
  let item=link('read/'+c.day+(key?'/'+key:''),`<span>${c.title}　<em>${k}</em></span><p>${start?'…':''}${hi}${start+85<t.length?'…':''}</p>`,'hit');
  results.push({item,rank:matchAll?0:title&&contains(title,q)?1:k==='经文'?2:k==='注释'?3:4});count++
 }
 for(let t of TANG_SONG){
  const text=t.author+' '+t.work+' '+t.quote+' '+t.read+' '+t.source;
  if(contains(text,q)){results.push({item:link('explore/tangsong',`<span>${esc(t.author)}　<em>唐宋文人</em></span><p>${esc(t.quote)}</p>`,'hit'),rank:contains(t.author,q)?1:4});count++}
 }
 for(let c of D){
  const verse=c.paras.findIndex(p=>contains(p,q)),modern=c.translation.findIndex(p=>contains(p,q));
  const byTitle=contains(c.title+c.number,q)||q.trim()===String(c.day);
  match(c,'经文',c.title,c.paras.join(''),byTitle?'':'p'+Math.max(0,verse),byTitle);
  match(c,'译文','',c.translation.join(''),modern<0?'translation':'p'+modern);
  match(c,'诗意串讲',c.essay.title,'诗意串讲　'+essayText(c),'essay');
  match(c,'注释','',c.words.flat().join(' '),'words');
  match(c,'经义','',c.theme+'。'+c.guide,'guide');
  for(let [k,v]of Object.entries(subjects))match(c,v,titleOf(c,k),titleOf(c,k)+' '+c[k].slice(k==='case'?2:1).join(' '),k);
  match(c,'今日功课','',tasks(c).map(t=>t.slice(1).join(' ')).join(' '),'task');
  if(noteFor(c.day))match(c,'笔记','',noteFor(c.day),'note');
 }
 if(noteFor(0)&&contains(noteFor(0),q)){results.push({item:link('notes','我的随笔 · '+esc(noteFor(0).slice(0,72)),'hit'),rank:2});count++}
 return count?`<p class="muted small">找到 ${count} 项结果</p>`+results.sort((a,b)=>a.rank-b.rank).map(x=>x.item).join(''):empty('没有搜到结果，试试缩短关键词。')
}
function popup(title,body,kind=''){
 dialog.innerHTML=`<div class="pop-head"><h2 id="pop-title">${title}</h2>${ico('close','close','关闭')}</div><div class="pop-body">${body}</div>`;
 dialog.className=kind; if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;let focus=$('input[type="search"],textarea',dialog);if(focus)focus.focus({preventScroll:true});
}
const about=()=>popup('版本与出处',`<div class="information"><h3>金刚般若波罗蜜经</h3><p>姚秦鸠摩罗什译。本站依${source}所录通行分本整理，以简体字呈现，统一部分异体、标点和段落。“般若”读 bō rě。三十二分的标题沿用后世分科，宜与经文本身区别看待。</p>
<p>本书第二十一分保留从“尔时，慧命须菩提”到“是名众生”的六十二字。这一问答见于《大正藏》本第 751 页下栏第 16 至 19 行。唐代宗密《疏论纂要》在“是名说法”后转入下一问，未列出这一段。校读可参考<a href="https://cbetaonline.dila.edu.tw/zh/T0235" target="_blank" rel="noreferrer">《大正藏》第八册第235号 ↗</a>，各本个别字句有别。</p>
<h3>怎样读译注</h3><p>白话译文是本站依经文所作的释义译，适当补出问答中省略的意思。“即非”等处依不执自性的角度译出，提供一种入门读法。“诗意串讲”选取本分经句，配一句今译和散文解读。串讲中的场景、联想和设问为本站创作。白话、串讲、导读、课题及延伸解说均由 AI 辅助编写，未经宗教机构审订。</p>
<p>祖师注疏按《大正藏》标注经号与页、栏、行，底本参照 CBETA 电子佛典集成，节引处转为简体。所标位置为相关原文起行或邻近上下文，后附本站理解。公案为禅籍记述的节写，供参究，不据以断定历史细节。</p>
<p>诗文采用常见传本，异文从通行读法。新增“唐宋文人”栏收录王维、白居易、杜甫、苏轼等人的诗文原句，配以本站的佛法对读。作者是否直接研究《金刚经》、后世如何称誉，以及本站如何联想，分栏说明；个别传诗已标注归属有争议。哲学、文史和科学栏目是编者的比较阅读，不能视为所列人物对《金刚经》的直接评论或科学证明。外部原典链接需联网查看。</p>
<h3>书房与数据</h3><p>本地阅读，无需注册。进度、笔记、收藏保存在当前浏览器，可导出和导入。水墨山景、荷花与印章为本站绘制。题字使用马善政毛笔楷书，正文使用思源宋体的 Noto Serif SC 版本，均依 SIL 开放字体许可使用。</p></div>`);
const backup=()=>popup('数据备份',`<div class="information"><p>备份包含研习进度、收藏、个人笔记、阅读设置。可用备份文件在另一台设备或浏览器上恢复。</p>
 <div class="save-row">${act('json',icon('download',18)+'导出完整备份','btn primary little')}${act('markdown',icon('note',18)+'导出笔记文稿','btn little',Object.keys(S.notes).length?'':'disabled')}</div>
 <hr><p>选择之前导出的 JSON 文件，核对内容后再恢复。</p>${act('pickfile',icon('upload',17)+'导入备份','btn little')}<input type="file" id="file" accept=".json,application/json" hidden><div id="confirm"></div></div>`);
function download(filename,body,type){
 const url=URL.createObjectURL(new Blob([body],{type}));let a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function copy(text){
 const fallback=()=>{let box=document.createElement('textarea');box.value=text;box.style.cssText='position:fixed;opacity:0;top:0';
 (dialog.open?dialog:document.body).appendChild(box);box.select();let ok=false;try{ok=document.execCommand('copy')}catch{}box.remove();
 if(ok)say('已复制');else popup('选中文字复制',`<textarea readonly rows="8">${esc(text)}</textarea>`)};
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>say('已复制')).catch(fallback);else fallback()
}
function editForm(n){
 return `<div class="note-choice"><label for="note-day">归属</label><select id="note-day"><option value="0">我的随笔</option>${D.map(c=>`<option value="${c.day}" ${c.day===n?'selected':''}>${c.title}${noteFor(c.day)?'（已有笔记）':''}</option>`).join('')}</select></div><div id="noteform">${noteBox(n)}</div>`
}
function persistNote(el){
 let n=+el.dataset.id,t=el.value;if(t.trim())S.notes[n]={text:t,time:Date.now()};else delete S.notes[n];
 save();let st=$('#saved');if(st)st.textContent=durable?'已保存到本机':'暂存本页，请导出备份'
}
function updateTask(n){
 let c=D[n-1];
 const tm=$('[data-time="'+n+'"]');if(tm)tm.innerHTML=dayStatus(c);
 if(route==='plan'){
   $('.plan-progress').innerHTML=progress()+'<span>'+(S.done.length===32?'全经已完成':'还剩 '+(32-S.done.length)+' 分')+'</span>';
   $('.page-hero .action-set').innerHTML=link('read/'+target().day,icon('book',18)+(S.done.length===32?'重读第一分':'研读第 '+target().day+' 天'),'btn little primary')
 }
 const btn=$('#done');if(btn)btn.outerHTML=doneBtn(n);
 $$('input[data-day="'+n+'"]').forEach(el=>el.checked=S.checks[n]?.includes(+el.value)||false);
 const a=$('.side-scroll a.current');if(a)a.innerHTML='<span>'+c.number+'</span>'+c.name+(isDone(n)?icon('check',14):'');
}
function tasksChanged(n,keys){
 const old=isDone(n); S.checks[n]=keys;
 let finished=keys.length===3;if(old!==finished){S.done=toggle(S.done,n);say(finished?(S.done.length===32?'三十二分已全部研习完成':'第 '+n+' 天已完成'):'已撤销本分完成标记')}
 save();updateTask(n)
}
function setSize(delta){
 S.size=Math.max(17,Math.min(29,S.size+delta));save();theme();
 if($('#mode-bar'))$('#mode-bar').innerHTML=modeBar(D[idx-1]);
 if($('#full-size'))$('#full-size').innerHTML=fontButtons()
}
function go(to){dialog.close();if(location.hash==='#'+to)render();else location.hash=to}
function closeMenu(){
 $('#nav')?.classList.remove('shown');let b=$('.menu-btn');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','展开导航');b.innerHTML=icon('menu',24)}
}
function operate(val,el){
 let [key,arg,k]=val.split(':'),n=Number(arg),c=D[n-1];
 switch(key){
  case 'theme':S.dark=!S.dark;save();theme();header();break;
  case 'menu':{
   if($('#nav').classList.contains('shown'))closeMenu();else{$('#nav').classList.add('shown');el.setAttribute('aria-expanded','true');el.setAttribute('aria-label','收起导航');el.innerHTML=icon('close',24)}break
  }
  case 'top':window.scrollTo(0,0);break;
  case 'close':dialog.close();break;
  case 'about':about();break;
  case 'jump':chapterMenu();break;
  case 'excerpt':excerptDialog();break;
  case 'addclip':takeExcerpt();break;
  case 'find':popup('搜索书房',inputSearch('lookup','搜索经文、译注、公案、人物或唐宋文人')+'<div id="hits">'+help()+'</div>','search-pop');break;
  case 'hint':$('#lookup').value=arg;$('#hits').innerHTML=search(arg);$('#lookup').focus();break;
  case 'swap':heroQuote=(heroQuote+1)%lines.length;$('#daily').innerHTML=daily();break;
  case 'copyquote':{let [x,a,b]=lines[heroQuote];copy(a+b+'\n——《金刚经》'+D[x-1].title);break}
  case 'context':contextWindow(c,k);break;
  case 'compare':sourceGuide(c);break;
  case 'copyessay':copy(c.title+' · 诗意串讲《'+c.essay.title+'》\n\n经文节选　'+c.essay.quote+'\n今译　'+c.essay.meaning+'\n\n'+c.essay.body.join('\n\n')+'\n\n——般若书房 · 本站解读');break;
  case 'copy':copy(c.title+'\n\n'+c.paras.join('\n'));break;
  case 'copyitem':copy(c.title+' · '+subjects[k]+'\n'+(k==='dharma'||k==='case'?srcNames[c[k][0].split(' ')[0]]+'\n'+c[k].slice(1).join('\n'):c[k].join('\n')));break;
  case 'cat':cat=arg;$('#cat-tabs').innerHTML=catalogTabs();$('#chapters').innerHTML=listChapters();break;
  case 'mode':{
   if(arg==='essay'){if(!essayView())go('read/'+idx+'/essay');break}
   S.mode=arg;save();
   if(extra){history.replaceState(null,'','#read/'+idx);extra='';document.title=D[idx-1].title+' · 般若书房'}
   $('#mode-bar').innerHTML=modeBar(D[idx-1]);$('#prose').innerHTML=prose(D[idx-1]);
   $('[data-op="mode:'+arg+'"]').focus({preventScroll:true});break
  }
  case 'smaller':setSize(-2);break;
  case 'larger':setSize(2);break;
  case 'star':S.stars=toggle(S.stars,n);save();el.outerHTML=markBtn(n);say(isStar(n)?'已收藏，可在“我的笔记”查看':'已取消收藏');break;
  case 'term':{let [w,v]=c.words[+k];popup(w,`<p class="def-pop">${v}</p>${link('words','浏览名相辞典 '+icon('next',15),'enter')}`);break}
  case 'finish':tasksChanged(n,isDone(n)?[]:[0,1,2]);break;
  case 'toc':case 'fulltoc':popup('三十二分目录','<div class="toc-list">'+D.map(c=>link((key==='toc'?'read/':'full/')+c.day,c.title,c.day===idx?'here':'')).join('')+'</div>');break;
  case 'notes':go('notes/'+arg);break;
  case 'new':case 'edit':popup(key==='new'?'写笔记':'编辑笔记',editForm(n||0));break;
  case 'save':{const box=$('#editor');persistNote(box);if(dialog.open)dialog.close();say(durable?'笔记已保存':'暂存本页，请导出备份');break}
  case 'delete':popup('删除这篇笔记？',`<p>删除后无法撤销。${esc(noteFor(n).slice(0,50))}</p><div class="save-row">${act('close','保留','btn little')}${act('remove:'+n,'确认删除','btn little danger')}</div>`);break;
  case 'remove':delete S.notes[n];save();dialog.close();say('笔记已删除');break;
  case 'backup':backup();break;
  case 'json':download('般若书房-学习备份-'+Date.now()+'.json',JSON.stringify({book:'diamond-sutra-v1',data:S},null,2),'application/json;charset=utf-8');break;
  case 'markdown':download('金刚经-研习笔记.md','# 金刚经研习笔记\n\n'+Object.entries(S.notes).map(([id,n])=>'## '+(+id?D[id-1].title:'随笔')+'\n\n'+n.text).join('\n\n'),'text/markdown;charset=utf-8');break;
  case 'pickfile':$('#file').click();break;
  case 'restore':if(staged){S=staged;staged=null;save();dialog.close();theme();render(false);say(durable?'已恢复学习数据':'仅本次可用，请保留原备份')}break;
 }
}
document.addEventListener('click',e=>{
 const op=e.target.closest('[data-op]'),a=e.target.closest('a[href^="#"]');
 if(!e.target.closest('.menu-btn'))closeMenu();
 if(op){operate(op.dataset.op,op);return}
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!a.classList.contains('skip')){
  if(dialog.open)dialog.close();
  if(a.hash===location.hash){e.preventDefault();render()}
 }
});
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{dialog.innerHTML='';staged=null;if(route==='notes'){const y=scrollY;main.innerHTML=notes();window.scrollTo(0,y)}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu();
 if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();operate('find')}
 if(dialog.open&&e.key==='Enter'&&e.target.id==='lookup')$('#hits .hit')?.click();
});
document.addEventListener('input',e=>{
 let el=e.target,v=el.value;
 switch(el.id){
 case 'editor':persistNote(el);break;
 case 'lookup':$('#hits').innerHTML=search(v);break;
 case 'x-filter':$('#results').innerHTML=exploreRows(v);break;
 case 'n-filter':$('#note-list').innerHTML=noteRows(v);break;
 case 'word-filter':$('#dictionary').innerHTML=words(v);break;
 case 'filter':$('#chapters').innerHTML=listChapters();break
 }
});
document.addEventListener('change',async e=>{
 let el=e.target,n=+el.dataset.day;
 if(n)tasksChanged(n,toggle(S.checks[n]||[],+el.value));
 if(el.id==='note-day')$('#noteform').innerHTML=noteBox(+el.value);
 if(el.id==='file'&&el.files.length){
  let place=$('#confirm');staged=null;
  try{
   let info=JSON.parse(await el.files[0].text());if(info.book!=='diamond-sutra-v1')throw Error();staged=validate(info.data);
   place.innerHTML=`<p>备份里有 ${Object.keys(staged.notes).length} 篇笔记、${staged.stars.length} 个收藏、${staged.done.length} 天已完成。恢复将覆盖当前数据，建议先导出现有备份。</p>${act('restore','确认覆盖并恢复','btn little primary')}`;
  }catch{place.textContent='文件无法识别，请选择由般若书房导出的 JSON 备份。'}
 }
});
function render(scroll=true){
 if(dialog.open)dialog.close();$('.clip-tool').hidden=true;
 [route,part,extra]=location.hash.slice(1).split('/');
 if(!['home','read','words','notes','plan','explore','full'].includes(route))route='home';
 idx=D[+part-1]?+part:1;let area=route==='read'&&D[+part-1];
 let title=area?D[idx-1].title:({home:'金刚经研习',words:'名相辞典',full:'通读全经'})[route]||nav.find(([k])=>k===route)?.[1];
 document.title=title+' · 般若书房';document.body.dataset.page=route;
 if(area&&scroll&&S.last!==idx){S.last=idx;save()}
 if(area&&essayView())document.title=area.essay.title+' · 诗意串讲 · 般若书房';
 if(route==='explore'&&part==='essay')document.title='诗意串讲 · 般若书房';
 header();
 main.innerHTML=area?reader(D[idx-1]):({home,read:catalog,plan,explore,notes,full,words:glossary}[route])();
 let box=$('.side-scroll'),sel=$('.side-scroll .current');if(sel)box.scrollTop=sel.offsetTop-box.clientHeight*.4;
 if(scroll){
  window.scrollTo(0,0);
  let anchor=area&&extra&&extra!=='essay'?document.getElementById(extra==='translation'?'prose':extra):route==='full'&&part?document.getElementById('f'+idx):null;
  if(anchor&&main.contains(anchor)){
   const reveal=()=>{if(anchor.isConnected){anchor.scrollIntoView({block:'start'});if(extra==='note')$('#editor')?.focus({preventScroll:true})}};
   requestAnimationFrame(()=>{reveal();document.fonts.ready.then(reveal)});
  }
 }
}
window.addEventListener('hashchange',()=>render());
window.addEventListener('storage',e=>{if(e.key===storageKey&&e.newValue!==JSON.stringify(S)){if(document.activeElement?.id==='editor'){say('其他页面更新了笔记或进度，请核对');return}S=readState();theme();if(!dialog.open)render(false)}});
theme();render();
})();
