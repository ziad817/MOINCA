const assert = require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('monica/dist/updates.js','utf8');
class Elem extends EventTarget{
  constructor(){super();this.dataset={};this.classes=new Set;this.classList={add:(x)=>this.classes.add(x),contains:x=>this.classes.has(x),toggle:(k,v)=>v?this.classes.add(k):this.classes.delete(k),remove:x=>this.classes.delete(x)}; this.style={setProperty(){}}}
  setAttribute(k,v){this[k]=v}
  fire(kind){let e=new Event(kind,{cancelable:true});this.dispatchEvent(e);return e}
  matches(){return this.hover}
  contains(x){return x===this.child && !!x}
  replaceChildren(a){this.child=a}
  querySelector(){return this.child}
  remove(){}
}
let dom={}, $=k=>dom[k]??=new Elem,doc=new Elem,win=new Elem,clock=1000000,deadline,check,detect,show,script,flags={onLine:true},reduced=new Elem,lesson=new Elem;
reduced.matches=false;doc.body=new Elem;doc.documentElement={scrollHeight:2000};doc.createElement=()=>new Elem;
doc.body.appendChild=n=>{n.parentNode=doc.body;if(n!==$('#privacyNotice'))script=n};doc.querySelectorAll=()=>[lesson];
$('#booking').appendChild=n=>{n.parentNode=$('#booking')};
$('#creatorCard').content={cloneNode(){return {}}};
const ctx={window:win,document:doc,navigator:flags,$,t:x=>x,Date:{now:()=>clock},matchMedia:q=>q.includes('reduced')?reduced:{matches:true},setTimeout:fn=>deadline=fn,clearTimeout:()=>deadline=null,setInterval:fn=>check=fn,requestAnimationFrame:fn=>fn(),MutationObserver:class{constructor(fn){detect=fn}observe(){}disconnect(){}},IntersectionObserver:class{constructor(fn){show=fn}observe(){}unobserve(){}disconnect(){}}};
win.IntersectionObserver=ctx.IntersectionObserver;win.innerHeight=800;win.scrollY=600;
let timers=new Set();
ctx.setTimeout=(fn,ms)=>{if(ms===3400)timers.add(fn);else deadline=fn;return fn};
ctx.clearTimeout=fn=>{timers.delete(fn);if(fn===deadline)deadline=null};
vm.runInNewContext(code,ctx);
assert.equal(script.src,'https://www.tiktok.com/embed.js');
assert(doc.fire('contextmenu').defaultPrevented);assert(!doc.fire('click').defaultPrevented);
const notice=$('#privacyNotice');
assert.equal(notice.hidden,false);assert.equal(notice.parentNode,doc.body);
$('#booking').open=true;assert(doc.fire('contextmenu').defaultPrevented);
assert.equal(notice.parentNode,$('#booking'));assert.equal(timers.size,1);
for(const callback of timers)callback();assert(notice.hidden);
$('#booking').open=false;doc.fire('contextmenu');assert(!notice.hidden);assert.equal(notice.parentNode,doc.body);
console.log('PASS: right-click message, repeated click, dialog placement and auto-dismiss');
assert.equal($('.reading-line').style.transform,'scaleX(0.5)');
assert(lesson.classes.has('enter'));show([{target:lesson,isIntersecting:true}]);assert(lesson.classes.has('seen'));reduced.matches=true;reduced.fire('change');assert(!lesson.classes.has('enter'));
const host=$('#feedHost'),note=$('#feedNote'),frame=new Elem;host.child=frame;let loads=0;
Object.defineProperty(frame,'src',{get:()=>'https://www.tiktok.com/embed/creator',set:()=>loads++});
detect();frame.fire('load');assert(note.hidden);assert(!deadline);assert(!host.inert);
clock+=299999;check();assert.equal(loads,0);
clock++;doc.hidden=true;check();assert.equal(loads,0);doc.hidden=false;doc.fire('visibilitychange');assert.equal(loads,1);frame.fire('load');assert(!deadline);
clock+=300000;host.hover=true;check();assert.equal(loads,1);host.hover=false;doc.activeElement=frame;check();assert.equal(loads,1);doc.activeElement=null;check();assert.equal(loads,2);
deadline();assert.equal($('#feedMessage').textContent,'unavailable');assert(!note.hidden);assert(!$('#retry').hidden);
$('#retry').fire('click');assert.equal($('#feedMessage').textContent,'fetching');script.onerror();assert.equal($('#feedMessage').textContent,'unavailable');
flags.onLine=false;win.fire('offline');assert.equal($('#feedMessage').textContent,'offline');
flags.onLine=true;win.fire('online');assert.equal($('#feedMessage').textContent,'fetching');
console.log('Passed: initial render, 5 min refresh, hidden tab, hover/focus deferral, timeouts, reconnect, retry, right click, scroll, reduced motion');

