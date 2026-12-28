const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('monica/dist/cinema.js','utf8');
class El extends EventTarget{
 constructor(){super();this.dataset={};this.classList={add(){},remove(){}}}
 hasAttribute(k){return k in this}removeAttribute(k){delete this[k]}setAttribute(k,v){this[k]=v}
 pause(){this.playing=false}play(){this.playing=true;return Promise.resolve()}load(){}
 showModal(){this.open=true}close(){this.open=false;this.fire('close')}
 replaceChildren(c){this.child=c}
 fire(name){const evt=new Event(name,{cancelable:true});this.dispatchEvent(evt);return evt.defaultPrevented}
}
let store={},$=k=>store[k]??=new El,win=new El,doc=new El,root=new El,change,iv,reduced=new El,location={protocol:'file:'};
doc.createElement=()=>new El;
const v=$('#cinema');v.dataset={day:'spring.mp4',night:'lanterns.mp4'};
const args={window:win,document:doc,root,$,t:x=>x,localStorage:{getItem(){},setItem(){}},matchMedia:()=>reduced,location,MutationObserver:class{constructor(cb){change=cb}observe(){}},IntersectionObserver:class{constructor(cb){iv=cb}observe(){}}};win.IntersectionObserver=args.IntersectionObserver;
vm.runInNewContext(code,args);assert(v.playing&&v.muted);assert.equal(v.src,'spring.mp4');assert($('#tour').href.includes('5RQpGUArDhE'));assert(!$('#tour').fire('click'));$('#motionButton').fire('click');assert(!v.playing);
root.dataset.theme='dark';change();assert(!v.playing);$('#motionButton').fire('click');assert(v.playing);assert.equal(v.src,'lanterns.mp4');assert($('#tour').href.includes('JVnlq8vxZiY'));
iv([{isIntersecting:false}]);assert(!v.playing);iv([{isIntersecting:true}]);assert(v.playing);
location.protocol='https:';assert($('#tour').fire('click'));assert($('#movieScreen').child.src.includes('youtube-nocookie.com/embed/JVnlq8vxZiY'));assert(!v.playing);$('#exitFilm').fire('click');assert(v.playing&&!$('#movieScreen').child);
const html=fs.readFileSync('Chinese-with-Monica.html','utf8');
const sources=[...html.matchAll(/data-(day|night)="data:video\/mp4;base64,([^"]+)"/g)];assert.equal(sources.length,2);
for (const [,name,data] of sources)assert(Buffer.from(data,'base64').equals(fs.readFileSync('monica/dist/'+v.dataset[name])));
console.log('Passed: local videos, pause, theme switching, visibility, web film, offline link and both embedded movies');
