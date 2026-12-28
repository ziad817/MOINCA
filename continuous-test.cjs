const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('monica/dist/cinema.js','utf8');
class El extends EventTarget{
 constructor(){super();this.dataset={};this.classList={add(){},remove(){}}}
 hasAttribute(k){return k in this}removeAttribute(k){delete this[k]}setAttribute(k,v){this[k]=v}
 pause(){this.playing=false;this.paused=true}play(){this.playing=true;this.paused=false;return Promise.resolve()}load(){this.paused=true;this.playing=false}
 showModal(){this.open=true}close(){this.open=false;this.fire('close')}
 replaceChildren(c){this.child=c}
 fire(name){const evt=new Event(name,{cancelable:true});this.dispatchEvent(evt);return evt.defaultPrevented}
}
let store={},$=k=>store[k]??=new El,win=new El,doc=new El,root=new El,change,iv,reduced=new El,location={protocol:'file:'};
doc.createElement=()=>new El;
const v=$('#cinema');v.dataset={day:'spring.mp4',night:'lanterns.mp4'};
const args={window:win,document:doc,root,$,t:x=>x,localStorage:{getItem(){},setItem(){}},matchMedia:()=>reduced,location,MutationObserver:class{constructor(cb){change=cb}observe(){}},IntersectionObserver:class{constructor(cb){iv=cb}observe(){}}};win.IntersectionObserver=args.IntersectionObserver;
vm.runInNewContext(code,args);assert(v.playing&&v.muted&&v.loop&&v.autoplay);assert.equal(v.src,'spring.mp4');iv([{isIntersecting:false}]);assert(v.playing);doc.hidden=true;doc.fire('visibilitychange');assert(v.playing);v.pause();doc.hidden=false;doc.fire('visibilitychange');assert(v.playing);v.pause();win.fire('pageshow');assert(v.playing);v.pause();v.fire('ended');assert(v.playing&&v.currentTime===0);root.dataset.theme='dark';change();assert(v.playing&&v.src==='lanterns.mp4');v.pause();doc.fire('pointerdown');assert(v.playing);assert(!store['#motionButton']);
const html=fs.readFileSync('Chinese-with-Monica.html','utf8');
const sources=[...html.matchAll(/data-(day|night)="data:video\/mp4;base64,([^"]+)"/g)];assert.equal(sources.length,2);
for (const [,name,data] of sources)assert(Buffer.from(data,'base64').equals(fs.readFileSync('monica/dist/'+v.dataset[name])));
assert(!/youtube|youtu\.be|5RQpGUArDhE|JVnlq8vxZiY|#yt\x22|movieScreen|tourName/i.test(html));assert(html.includes('autoplay muted loop playsinline'));console.log('PASS: autoplay, looping, page return, theme switch and no external film references');
