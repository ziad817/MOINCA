const fs=require('fs'), assert=require('assert'),vm=require('vm');
const load=n=>fs.readFileSync('monica/dist/'+n,'utf8');
const url=n=>'data:image/'+(n.endsWith('jpg')?'jpeg':n.endsWith('svg')?'svg+xml':n.split('.').pop())+';base64,'+fs.readFileSync('monica/dist/'+n).toString('base64');
let html=load('index.html'),js=load('main.js'),css=load('style.css');
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
let stash={},tags=[...html.matchAll(/data-t="([^"]+)"/g)].map(m=>({dataset:{t:m[1]}}));
const get=k=>{assert(ids.includes(k.slice(1).split(' ')[0]),k);return stash[k]??={setAttribute(n,v){this[n]=v},selectedIndex:0,focus(){},scrollIntoView(){},classList:{toggle(){},contains(){return false}},children:Array(4).fill({focus(){}}),showModal(){this.open=true},close(){this.open=false}}};
const ctx={document:{documentElement:{dataset:{}},querySelector:get,querySelectorAll:s=>s==='[data-t]'?tags:[],addEventListener(){}},matchMedia:()=>({matches:false,addEventListener(){}}),localStorage:{},Intl,Date};
vm.createContext(ctx);vm.runInContext(js,ctx);
for(const lang of ['en','ar','zh']){
get('#languages').onclick({target:{lang}});assert(tags.every(x=>x.innerHTML));assert.equal(ctx.document.documentElement.lang,lang);
assert.equal(ctx.document.documentElement.dir,lang==='ar'?'rtl':'ltr');
const note=tags.find(x=>x.dataset.t==='privacyMessage').innerHTML;
assert(({en:/Right-click/,ar:/الخصوصية/,zh:/隐私/})[lang].test(note));
assert(!/motionButton|pauseFilm|playFilm|id="pause"/.test(html+css+js));
assert.equal(get('#morning').textContent,'10:00 – 12:00');assert.equal(get('#evening').textContent,'20:00 – 22:00');
get('#timeSwitch').onclick();console.log(lang,get('#zone').textContent,get('#morning').textContent,get('#evening').textContent);get('#timeSwitch').onclick();
get('#theme').onclick();assert.equal(ctx.localStorage.monicaTheme,'dark');get('#theme').onclick();assert.equal(ctx.localStorage.monicaTheme,'light');
get('#inquire').onclick();assert(get('#booking').open);get('#level').selectedIndex=2;get('#goal').selectedIndex=3;get('#goal').onchange();assert(decodeURIComponent(get('#wa').href).includes('HSK'));get('#dismiss').onclick();assert(!get('#booking').open);
for(const [i,n] of [16,9,4,3].entries()){get('#filters').onclick({target:{dataset:{filter:i}}});if(!get('#more').hidden)get('#more').onclick();let grid=get('#grid').innerHTML;assert.equal(new Set([...grid.matchAll(/video\/(\d+)/g)].map(m=>m[1])).size,n);for(let m of grid.matchAll(/src="(\d+\.(?:avif|webp))"/g))assert(fs.existsSync('monica/dist/'+m[1]))}
}
const covers={};for(let n of fs.readdirSync('monica/dist'))if(/\.(avif|webp)$/.test(n))covers[parseInt(n)]=url(n);
css=css.replace(/url\(([^)]+)\)/g,(_,n)=>'url("'+url(n)+'")');
js='const covers='+JSON.stringify(covers)+';\n'+js.replace('${a[0]}.${a[0]===16?"webp":"avif"}','${covers[a[0]]}');
html=html.replace(/"monica.jpg"/g,()=>'"'+url('monica.jpg')+'"').replace(/"flower.svg"/g,()=>'"'+url('flower.svg')+'"').replace('<link href="style.css" rel="stylesheet">',()=>'<style>'+css+'</style>').replace('<script defer src="main.js"></script>','').replace('</body>',()=>'<script>'+js+'</script></body>');
const updates=load('updates.js');
const cinema=load('cinema.js');
new vm.Script(cinema);
html=html.replace('<script defer src="cinema.js"></script>','').replace('</body>',()=>'<script>'+cinema+'</script></body>');
for (const name of ['spring.mp4','lanterns.mp4']) {
  const movie=fs.readFileSync('monica/dist/'+name);
  assert.equal(movie.toString('ascii',4,8),'ftyp');
  html=html.replace('"'+name+'"',()=>'"data:video/mp4;base64,'+movie.toString('base64')+'"');
}
assert.equal(html.match(/data:video\/mp4;base64,/g).length,2);
html=html.replace('<script defer src="updates.js"></script>','').replace('</body>',()=>'<script>'+updates+'</script></body>');
assert(!html.includes('.avif'));assert(!html.includes('lake.png'));assert(!html.includes('monica.jpg'));new vm.Script(js);new vm.Script(updates);assert(html.includes('https://www.tiktok.com/embed.js'));assert(!html.includes('10.5K'));assert(!html.includes('19.2K'));assert(!html.includes('src="updates.js"'));fs.writeFileSync('Chinese-with-Monica.html',html);console.log('Standalone verified',html.length);


