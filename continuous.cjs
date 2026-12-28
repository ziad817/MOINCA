const fs=require('fs'),dir='monica/dist/';
function edit(file,apply){const s=fs.readFileSync(dir+file,'utf8').replace(/\r\n/g,'\n');fs.writeFileSync(dir+file,apply(s))}
edit('index.html',s=>s.replace(/^<symbol id="yt".*\n/m,'').replace(/<dialog id="theater"[\s\S]+?<\/dialog>\n/,'').replace(/<a id="tour"[\s\S]*?<\/a>\n/,'').replace('muted loop playsinline preload="none"','autoplay muted loop playsinline preload="auto"').replace('<div class="screen-tools">\n','').replace(/(<button id="motionButton".*?)\n<\/div>\n<\/div>/,'</div>\n$1'));
edit('main.js',s=>s.replace(/^(dayTour|nightTour|fullTour):.*\n/gm,''));
edit('style.css',s=>s.replace(/^\s*(?:\.screen-tools|#tour|#filmLink|#theater|\.theater-top|#filmTitle|#exitFilm|#movieScreen|#motionButton)[^\n]*\n/gm,'\n')+
'\n#motionButton{position:absolute;inset-inline-end:0;bottom:40px;width:42px;height:42px;background:color-mix(in srgb,var(--surface) 68%,transparent);z-index:2}\n#motionButton svg{width:17px;height:17px}\n@media(max-width:740px){#motionButton{bottom:36px;width:38px;height:38px}}\n');
const test=fs.readFileSync('check-cinema.cjs','utf8');
fs.writeFileSync('continuous-test.cjs',test.slice(0,test.indexOf('vm.runInNewContext'))+
"vm.runInNewContext(code,args);assert(v.playing&&v.muted&&v.loop&&v.autoplay);assert.equal(v.src,'spring.mp4');assert(!iv);doc.hidden=true;doc.fire('visibilitychange');assert(v.playing);v.pause();doc.hidden=false;doc.fire('visibilitychange');assert(v.playing);v.pause();win.fire('pageshow');assert(v.playing);v.fire('ended');assert(v.playing&&v.currentTime===0);root.dataset.theme='dark';change();assert(v.playing&&v.src==='lanterns.mp4');$('#motionButton').fire('click');assert(!v.playing);win.fire('focus');assert(!v.playing);$('#motionButton').fire('click');assert(v.playing);\n"+
test.slice(test.indexOf('const html='),test.indexOf('console.log('))+
"assert(!/youtube|youtu\\.be|5RQpGUArDhE|JVnlq8vxZiY|#yt\\x22|movieScreen|tourName/i.test(html));assert(html.includes('autoplay muted loop playsinline'));console.log('PASS: autoplay, looping, page return, theme switch and no external film references');");
