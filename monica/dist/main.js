const $=s=>document.querySelector(s),root=document.documentElement;
const copy={
privacyMessage:['Right-click is disabled for privacy. You don’t need it here.','هذا للحفاظ على الخصوصية، أنت لا تحتاج إلى هذا.','为保护隐私，已禁用右键菜单。这里无需使用右键。'],
statsLink:['Videos & followers','الفيديوهات والمتابعون','视频与粉丝'],
latest:['Latest on TikTok','جديد مونيكا على تيك توك','TikTok 最新动态'],
freshText:['See Monica’s newest clips, follower count and likes here. For more lessons, browse the collection below.','شوف أحدث فيديوهات مونيكا وعدد المتابعين والإعجابات هنا. وهتلاقي دروس أكتر في المكتبة تحت.','在这里查看 Monica 的最新视频、粉丝数和获赞数。下方还有更多精选课程。'],
openProfile:['View on TikTok','افتح حساب مونيكا','在 TikTok 上查看'],
fetching:['Loading Monica’s TikTok profile…','بنحمّل حساب مونيكا…','正在加载 Monica 的 TikTok 主页…'],
retry:['Try again','حاول تاني','重试'],
unavailable:['TikTok didn’t load. Open Monica’s profile directly or try again.','تيك توك ما فتحش. افتح حساب مونيكا مباشرة أو حاول تاني.','TikTok 加载失败，请直接打开 Monica 的主页或重试。'],
offline:['You’re offline. The lesson covers are still available below.','مفيش اتصال بالإنترنت. أغلفة الدروس لسه موجودة تحت.','当前处于离线状态，仍可浏览下方课程封面。'],
home:['Home','الرئيسية','首页'],lessons:['Video lessons','دروس الفيديو','视频课'],live:['Live classes','البث المباشر','直播课'],private:['1-on-1 lessons','دروس فردية','一对一课程'],
follow:['Follow on TikTok','تابع مونيكا','关注 TikTok'],heading:['Learn Chinese<br>with <em>Monica</em>','اتعلّم الصينية<br>مع <em>مونيكا</em>','跟 <em>Monica</em><br>一起学中文'],
description:['Speak Mandarin with confidence through short videos, live classes, and personal lessons.','اتكلّم صيني بثقة مع مونيكا من خلال فيديوهات قصيرة وبث مباشر ودروس فردية.','从短视频、直播课到一对一练习，自信开口说中文。'],
watch:['Watch lessons','شاهد الدروس','观看课程'],schedule:['Live schedule','مواعيد البث','直播时间'],followers:['Followers','متابع','粉丝'],likes:['Likes','إعجاب','获赞'],
videos:['Video lessons','دروس الفيديو','视频课'],filters:[['All','Everyday','Vocabulary','Grammar'],['الكل','محادثة','مفردات','قواعد'],['全部','日常会话','词汇','语法']],
show:['View all lessons','كل الدروس','查看更多课程'],less:['Show fewer','عرض أقل','收起'],liveTitle:['Join Monica live','اتعلّم مع مونيكا لايف','来直播间一起学习'],
timesText:['Bring a question or a phrase you’d like to try. These are Monica’s usual TikTok Live hours. Check her profile for changes.','حضّر سؤال أو جملة حابب تجرّبها. دي مواعيد مونيكا المعتادة على تيك توك. راجع حسابها لأي تغيير.','带着你的问题或想练习的句子来吧。这里是 Monica 通常的直播时段，如有变动请查看她的 TikTok 主页。'],
openLive:['Open TikTok LIVE','افتح البث على تيك توك','打开 TikTok 直播'],
first:['Session 1','الفترة الأولى','第一场'],second:['Session 2','الفترة التانية','第二场'],china:['China time','توقيت الصين','北京时间'],local:['Your time','توقيتك المحلي','当地时间'],
oneTitle:['Your own Mandarin lesson','حصتك مع مونيكا','专属你的中文课'],oneText:['Practicing for a trip, working on your tones, or just starting out? Tell Monica what you want to learn and ask about times and prices.','مسافر الصين؟ عايز تضبط النطق أو تبدأ من الصفر؟ اختار مستواك وقول لمونيكا هدفك واسألها عن المواعيد والأسعار.','准备旅行、练习声调，还是刚刚入门？告诉 Monica 你的学习目标，咨询上课时间和费用。'],
ask:['Ask about a lesson','استفسر عن حصة','咨询课程'],allLinks:['Monica’s links','روابط مونيكا','更多链接'],coffee:['Support via PayPal','ادعم مونيكا عبر PayPal','通过 PayPal 支持 Monica'],
bookInfo:['Choose your level and goal. Review the message on WhatsApp before sending it to Monica.','اختار مستواك وهدفك. هتقدر تراجع الرسالة بالإنجليزي على واتساب قبل ما تبعتها لمونيكا.','请选择你的中文水平和学习目标。发送前可在 WhatsApp 上查看消息。'],
level:['My level','مستواي','中文水平'],goal:['My goal','هدفي','学习目标'],wa:['Continue to WhatsApp','متابعة على واتساب','前往 WhatsApp'],
levels:[['Complete beginner','Beginner','Intermediate','Advanced'],['ببدأ من الصفر','مبتدئ','متوسط','متقدم'],['零基础','初级','中级','高级']],
goals:[['Everyday conversation','Pronunciation and tones','Travel','HSK preparation'],['المحادثة اليومية','النطق والنغمات','السفر','الاستعداد لاختبار HSK'],['日常会话','发音和声调','旅行中文','备考 HSK']],
theme:['Switch appearance','تغيير المظهر','切换外观'],menu:['Menu','القائمة','菜单'],close:['Close','إغلاق','关闭'],lang:['Language','اللغة','语言']
};
const lessons=[
[2,'7704986763428777247',1,'Textbook vs. real-life Chinese','الصيني في الكتب وفي الحياة','课本中文和日常中文'],
[1,'7711399618516471070',1,'Make a friend’s day','كلمات تفرّح أصحابك','让朋友开心的一句话'],
[3,'7695956029623864606',2,'What does 海王 mean?','يعني إيه 海王؟','网络用语「海王」'],
[5,'7722347972230450462',3,'How to use 得','استخدام 得 في الجملة','「得」的用法'],
[8,'7721276457225391391',2,'Everyday vocabulary','مفردات يومية','日常词汇'],
[4,'7722727963795459341',1,'“You’re the boss” in Chinese','إزاي تقول «القرار ليك»؟','用中文说「你做主」'],
[10,'7720826661985324318',3,'Building a sentence','تركيب الجملة','中文句子结构'],
[11,'7720351098963299615',3,'Sentences with 把','جمل باستخدام 把','把字句'],
[12,'7720130759196953887',2,'Words that use 说','كلمات فيها 说','和「说」有关的词汇'],
[16,'7718762295429467423',2,'When to use 开 and 关','إمتى تستخدم 开 و关؟','生活中的「开」和「关」'],
[14,'7719381905459744030',1,'Useful daily phrases','عبارات للمحادثة اليومية','日常实用短语'],
[6,'7721980375274196254',1,'Real-life Chinese · 1','الصينية في الحياة اليومية ١','生活中文 1'],
[7,'7721645066510437662',1,'Real-life Chinese · 2','الصينية في الحياة اليومية ٢','生活中文 2'],
[13,'7720129887566155039',1,'Real-life Chinese · 3','الصينية في الحياة اليومية ٣','生活中文 3'],
[15,'7718959868106870030',1,'Real-life Chinese · 4','الصينية في الحياة اليومية ٤','生活中文 4'],
[17,'7718032887144058143',1,'Real-life Chinese · 5','الصينية في الحياة اليومية ٥','生活中文 5']];
const languages=['en','ar','zh'];
let lang=0,filter=0,expanded=false,localTime=false;
try{lang=Math.max(0,languages.indexOf(localStorage.monicaLang))}catch{}
const t=k=>copy[k][lang];
function videos(){
 const list=lessons.filter(a=>!filter||filter===a[2]);
 const count=matchMedia('(max-width:940px)').matches?6:5;
 $('#filters').innerHTML=t('filters').map((name,i)=>'<button aria-pressed="'+(i===filter)+'" data-filter="'+i+'">'+name+'</button>').join('');
 $('#grid').innerHTML=list.slice(0,expanded?list.length:count).map(a=>`<a class="lesson" target="_blank" rel="noopener" href="https://www.tiktok.com/@monicachinese1/video/${a[1]}"><div class="cover"><img loading="lazy" src="${a[0]}.${a[0]===16?"webp":"avif"}" alt=""><svg aria-hidden="true"><use href="#tiktok"/></svg><span class="circle"><svg aria-hidden="true"><use href="#play"/></svg></span></div><h3>${a[lang+3]}</h3></a>`).join('');
 $('#more').hidden=list.length<=count;
 $('#more').textContent=t(expanded?'less':'show');
 if(typeof window!=='undefined') window.dispatchEvent(new Event('lessonsrendered'));
}
$('#filters').onclick=e=>{if(e.target.dataset.filter==null)return;filter=Number(e.target.dataset.filter);expanded=false;videos();$('#filters').children[filter].focus({preventScroll:true})};
$('#more').onclick=()=>{expanded=!expanded;videos();if(!expanded)$('#lessons').scrollIntoView()};
matchMedia('(max-width:940px)').addEventListener('change',videos);
function times(){
 const zone=localTime?Intl.DateTimeFormat().resolvedOptions().timeZone:'Asia/Shanghai';
 const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const date=new Date(Date.now()+8*3600000);
 function hour(h){return formatter.format(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),h-8))}
 $('#zone').textContent=t(localTime?'local':'china')+' · '+zone.replaceAll('_',' ');
 $('#timeSwitch').textContent=t(localTime?'china':'local');
 $('#morning').textContent=hour(10)+' – '+hour(12);
 $('#evening').textContent=hour(20)+' – '+hour(22);
}
$('#timeSwitch').onclick=()=>{localTime=!localTime;times()};
function draft(){
 const level=$('#level').selectedIndex,goal=$('#goal').selectedIndex;
 const msg=lang===2?`Monica 你好！我想咨询一对一中文课。我的水平是${t('levels')[level]}，我想学习${t('goals')[goal]}。请问有什么时间可以上课，费用是多少？`:`Hi Monica! I’m interested in one-to-one Mandarin lessons. My level is ${copy.levels[0][level].toLowerCase()} and my goal is ${copy.goals[0][goal].toLowerCase().replace('hsk','HSK')}. Could you share your availability and prices?`;
 $('#wa').href='https://wa.me/8613558037374?text='+encodeURIComponent(msg);
}
$('#level').onchange=$('#goal').onchange=draft;
$('#inquire').onclick=()=>$('#booking').showModal();
$('#dismiss').onclick=()=>$('#booking').close();
$('#booking').onclick=e=>{if(e.target===$('#booking')&&!e.target.matches(':hover'))e.target.close()};
function theme(){
 let dark=root.dataset.theme==='dark';
 $('#theme use').setAttribute('href',dark?'#sun':'#moon');
 $('#theme').setAttribute('aria-pressed',dark);
}
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.monicaTheme=root.dataset.theme}catch{}theme()};
function menu(show){$('#navigation').classList.toggle('open',show);$('#toggle').setAttribute('aria-expanded',show);$('#toggle use').setAttribute('href',show?'#close':'#menu')}
function language(show){$('#languages').hidden=!show;$('#language').setAttribute('aria-expanded',show)}
$('#toggle').onclick=()=>menu(!$('#navigation').classList.contains('open'));
$('#language').onclick=()=>language($('#languages').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('.language'))language(false);if(!e.target.closest('#toggle'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){language(false);menu(false)}});
function render(){
 root.lang=languages[lang];root.dir=lang===1?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(el=>el.innerHTML=t(el.dataset.t));
 $('#language span').textContent=['EN','عربي','中文'][lang];
 document.querySelectorAll('#languages button').forEach(b=>b.classList.toggle('active',b.lang===root.lang));
 for(let [id,key] of [['theme','theme'],['language','lang'],['toggle','menu'],['dismiss','close']])$('#'+id).setAttribute('aria-label',t(key));
 for(let id of ['level','goal'])$('#'+id).innerHTML=t(id+'s').map(k=>'<option>'+k+'</option>').join('');
 theme();videos();times();draft();
}
$('#languages').onclick=e=>{if(!e.target.lang)return;lang=languages.indexOf(e.target.lang);try{localStorage.monicaLang=languages[lang]}catch{}language(false);render();$('#language').focus()};
render();


