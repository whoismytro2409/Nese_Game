/* НЕСЕ! 0.8: 75 pre-rendered Ukrainian speech cues. Native uk_UA Piper
 * Ukrainian TTS voices Lada, Mykyta, Tetiana; dataset CC0.
 * https://huggingface.co/rhasspy/piper-voices/tree/main/uk/uk_UA/ukrainian_tts/medium
 * No microphone, online TTS, browser speech synthesis or external runtime request.
 */
(()=>{
'use strict';
const cues=Object.freeze({"start":[{"event":"start","speaker":1,"hero":0,"text":"Встигнути б на пари!","offset":0.0,"duration":1.803447},{"event":"start","speaker":0,"hero":1,"text":"Кава чекає на мене!","offset":2.043447,"duration":1.484989},{"event":"start","speaker":1,"hero":2,"text":"Доставка має бути вчасно!","offset":3.768435,"duration":2.313469},{"event":"start","speaker":2,"hero":3,"text":"Ох, і слизько сьогодні!","offset":6.321905,"duration":1.989206},{"event":"start","speaker":1,"hero":4,"text":"Маршрут обчислено. Рушаймо!","offset":8.551111,"duration":2.778685},{"event":"start","speaker":1,"hero":5,"text":"Ну що, погнали!","offset":11.569796,"duration":1.554104},{"event":"start","speaker":1,"text":"Тримайся, понесло!","offset":119.87093,"duration":1.560544},{"event":"start","speaker":0,"text":"Готова! Рушаймо!","offset":121.671474,"duration":1.745397},{"event":"start","speaker":2,"text":"Ну, поїхали обережно!","offset":123.656871,"duration":1.710567}],"ability":[{"event":"ability","speaker":1,"hero":0,"text":"Ще маю кілька хвилин!","offset":13.3639,"duration":1.629297},{"event":"ability","speaker":0,"hero":1,"text":"Дайте подвійне еспресо!","offset":15.233197,"duration":1.756553},{"event":"ability","speaker":1,"hero":2,"text":"Доставка в режимі турбо!","offset":17.229751,"duration":2.105306},{"event":"ability","speaker":2,"hero":3,"text":"Я ще й не таке бачила!","offset":19.575057,"duration":1.675737},{"event":"ability","speaker":1,"hero":4,"text":"Є коротший шлях!","offset":21.490794,"duration":1.63619},{"event":"ability","speaker":1,"hero":5,"text":"А тепер вище голови!","offset":23.366984,"duration":1.849887}],"hit":[{"event":"hit","speaker":1,"hero":0,"text":"Ой, ледь не впав!","offset":25.456871,"duration":1.838277},{"event":"hit","speaker":0,"hero":1,"text":"Ай! Обережніше!","offset":27.535147,"duration":1.605669},{"event":"hit","speaker":1,"hero":2,"text":"Пакунок цілий?","offset":29.380816,"duration":1.257778},{"event":"hit","speaker":2,"hero":3,"text":"Ой, мої коліна!","offset":30.878594,"duration":1.292608},{"event":"hit","speaker":1,"hero":4,"text":"Щось пішло не за планом!","offset":32.411202,"duration":1.710567},{"event":"hit","speaker":1,"hero":5,"text":"Нічого, тримаюся!","offset":34.361769,"duration":1.834195},{"event":"hit","speaker":1,"text":"Ай! Невдалий маневр!","offset":108.728617,"duration":2.046485},{"event":"hit","speaker":0,"text":"Ой! Треба уважніше!","offset":111.015102,"duration":1.879229},{"event":"hit","speaker":2,"text":"Ой лишенько!","offset":113.134331,"duration":1.222948},{"event":"hit","speaker":1,"text":"Ледь утримався!","offset":114.597279,"duration":1.658231},{"event":"hit","speaker":0,"text":"Тільки не падати!","offset":116.49551,"duration":1.347392},{"event":"hit","speaker":2,"text":"Аж дух перехопило!","offset":118.082902,"duration":1.548027}],"drift":[{"event":"drift","speaker":1,"text":"Оце поворот!","offset":36.435964,"duration":1.339048},{"event":"drift","speaker":0,"text":"Який гарний дрифт!","offset":38.015011,"duration":1.394331},{"event":"drift","speaker":2,"text":"Майстерно!","offset":39.649342,"duration":0.989206},{"event":"drift","speaker":1,"text":"Оце так занесло!","offset":40.878549,"duration":1.571247}],"jump":[{"event":"jump","speaker":1,"text":"Опа, перестрибнув!","offset":42.689796,"duration":1.571247},{"event":"jump","speaker":0,"text":"Вище!","offset":44.501043,"duration":0.77034},{"event":"jump","speaker":2,"text":"Гоп!","offset":45.511383,"duration":0.735329},{"event":"jump","speaker":1,"text":"Ну ж бо, стрибок!","offset":46.486712,"duration":1.408707},{"event":"jump","speaker":0,"text":"Опа, перестрибнула!","offset":131.076009,"duration":1.450794},{"event":"jump","speaker":2,"text":"Гоп, оце стрибнула!","offset":132.766803,"duration":2.024036}],"duck":[{"event":"duck","speaker":1,"text":"Голову нижче!","offset":48.13542,"duration":1.644263},{"event":"duck","speaker":0,"text":"Пригнися!","offset":50.019683,"duration":0.851429},{"event":"duck","speaker":2,"text":"Обережно зверху!","offset":51.111111,"duration":1.339048}],"skid":[{"event":"skid","speaker":1,"text":"Ой, заносить!","offset":52.690159,"duration":1.397098},{"event":"skid","speaker":0,"text":"Тримай рівновагу!","offset":54.327256,"duration":1.257778},{"event":"skid","speaker":2,"text":"Не поспішай!","offset":55.825034,"duration":1.15932},{"event":"skid","speaker":1,"text":"Ще трохи, і впаду!","offset":57.224354,"duration":2.209796}],"fall":[{"event":"fall","speaker":1,"text":"Ой, бух!","offset":59.67415,"duration":1.060408},{"event":"fall","speaker":0,"text":"От і приїхали.","offset":60.974558,"duration":1.199728},{"event":"fall","speaker":2,"text":"Ох, отакої!","offset":62.414286,"duration":1.263265},{"event":"fall","speaker":1,"text":"Та ну цей лід!","offset":63.917551,"duration":1.350658}],"revive":[{"event":"revive","speaker":1,"text":"Другий шанс!","offset":65.508209,"duration":1.350658},{"event":"revive","speaker":0,"text":"Спробуймо ще раз!","offset":67.098866,"duration":1.516236},{"event":"revive","speaker":2,"text":"Не здаємося!","offset":68.855102,"duration":1.20254},{"event":"revive","speaker":1,"text":"Ще побігаю!","offset":70.297642,"duration":1.280998}],"win":[{"event":"win","speaker":1,"text":"Є! Дістався!","offset":71.818639,"duration":1.80458},{"event":"win","speaker":0,"text":"Ура! Я на місці!","offset":73.86322,"duration":1.362268},{"event":"win","speaker":2,"text":"Ох, добралися!","offset":75.465488,"duration":1.258367},{"event":"win","speaker":1,"text":"Місія виконана!","offset":76.963855,"duration":1.513197}],"frost":[{"event":"frost","speaker":1,"text":"Оце рідкісний морозик!","offset":78.717052,"duration":1.849887},{"event":"frost","speaker":0,"text":"Який блискучий!","offset":80.806939,"duration":1.32381},{"event":"frost","speaker":2,"text":"Знайшли морозик!","offset":82.370748,"duration":1.364172}],"gift":[{"event":"gift","speaker":1,"text":"О, подаруночок!","offset":83.974921,"duration":1.350658},{"event":"gift","speaker":0,"text":"Це мені?","offset":85.565578,"duration":0.758549},{"event":"gift","speaker":2,"text":"Святковий сюрприз!","offset":86.564127,"duration":1.3678}],"bonus":[{"event":"bonus","speaker":1,"text":"Вчасний бонус!","offset":88.171927,"duration":1.548027},{"event":"bonus","speaker":0,"text":"Оце пощастило!","offset":89.959955,"duration":1.315828},{"event":"bonus","speaker":2,"text":"Саме те, що треба!","offset":91.515782,"duration":1.362268}],"milestone":[{"event":"milestone","speaker":1,"text":"Ще трохи, і вдома!","offset":93.11805,"duration":1.861497},{"event":"milestone","speaker":0,"text":"Чудово йдемо!","offset":95.219546,"duration":1.072018},{"event":"milestone","speaker":2,"text":"Не зупиняйся!","offset":96.531565,"duration":1.309796}],"district":[{"event":"district","city":0,"speaker":2,"text":"Львівська бруківка — то ще та пригода!","offset":98.081361,"duration":3.048254},{"event":"district","city":1,"speaker":1,"text":"Київ завжди поспішає!","offset":101.369615,"duration":1.961905},{"event":"district","city":2,"speaker":0,"text":"Одеса, тримай шапку — вітер!","offset":103.571519,"duration":2.112608},{"event":"district","city":3,"speaker":1,"text":"Дніпровський спуск, тримайся!","offset":105.924127,"duration":2.56449}],"unwrap":[{"event":"unwrap","speaker":1,"text":"Що тут у нас?","offset":125.607438,"duration":1.234558},{"event":"unwrap","speaker":0,"text":"Відкриваємо подарунок!","offset":127.081995,"duration":1.606077},{"event":"unwrap","speaker":2,"text":"Яка гарна несподіванка!","offset":128.928073,"duration":1.907937}]});
const path=new URL('voice-uk-08.mp3',document.currentScript?.src||document.baseURI).href;
const ranks={start:5,ability:3,hit:5,drift:2,jump:0,duck:0,skid:4,fall:8,revive:8,win:9,frost:6,gift:6,bonus:2,milestone:1,district:1,unwrap:5};
const cooldown={start:1300,ability:8000,hit:5000,drift:12000,jump:18000,duck:18000,skid:9500,fall:1200,revive:900,win:1300,frost:3500,gift:4200,bonus:10000,milestone:24000,district:20000,unwrap:3500};
const heroVoices=[1,0,1,2,1,1];
let enabled=true,ctx=null,mp3=null,pcm=null,pending=null,active=null,serial=0,lastAny=-Infinity;
const used=Object.create(null),lastChoice=Object.create(null),spoken=Object.create(null);
function preload(){
 if(!mp3)mp3=fetch(path,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Voice not found');return r.arrayBuffer()}).catch(()=>{mp3=null;return null});
 return mp3;
}
function decode(){
 if(!ctx)return Promise.resolve(null);
 if(!pcm)pcm=preload().then(data=>{
   if(!data)throw Error('Voice not loaded');
   // Callback API supports both older and modern WebKit.
   return new Promise((resolve,reject)=>ctx.decodeAudioData(data.slice(0),resolve,reject));
 }).catch(()=>{pcm=null;return null});
 return pcm;
}
function unlock(shared){
 if(!enabled)return false;
 try{
  if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;ctx=shared?.createBufferSource?shared:Audio?new Audio():null}
  if(!ctx)return false;
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
  decode();return true;
 }catch(_){return false}
}
function stop(){
 serial++;pending=null;const old=active;active=null;
 if(old){try{old.source.stop()}catch(_){}}
}
function setEnabled(on){enabled=!!on;if(!enabled)stop();return enabled}
function choose(key,hero,city){
 const source=cues[key]||[];
 let pool=source;
 if(key==='district'&&Number.isInteger(city)&&city>=0&&city<4){
  pool=source.filter(q=>q.city===city);
 }else if(Number.isInteger(hero)&&hero>=0&&hero<6){
  const matching=source.filter(q=>q.hero===hero||(q.hero==null&&q.city==null&&q.speaker===heroVoices[hero]));
  if(matching.length)pool=matching;
 }else{
  const generic=source.filter(q=>q.hero==null);
  if(generic.length)pool=generic;
 }
 if(!pool.length)return null;
 const choiceKey=key+':'+String(hero)+':'+String(city);
 const others=pool.filter(q=>q.offset!==lastChoice[choiceKey]);
 if(others.length)pool=others;
 return {cue:pool[Math.floor(Math.random()*pool.length)],choiceKey};
}
function play(key,hero,city){
 // Pausing also cuts voice playback; no dialogue on menu taps.
 if(key==='pause'){stop();return false}
 if(!enabled||!Object.prototype.hasOwnProperty.call(cues,key)||!unlock())return false;
 if(hero&&typeof hero==='object'){city=hero.city;hero=hero.hero}
 let rank=ranks[key],now=performance.now();
 if(now-(used[key]??-Infinity)<cooldown[key])return false;
 const restart=key==='start'||key==='revive';
 if(active||pending){
  if(!restart&&rank<=Math.max(active?.rank??-1,pending?.rank??-1))return false;
  stop();
 }else if(rank<4&&now-lastAny<2500)return false;
 else if(rank<6&&now-lastAny<1100&&!restart)return false;
 const selection=choose(key,hero,city);
 if(!selection)return false;
 const {cue,choiceKey}=selection;
 const token=++serial;
 pending={rank};
 decode().then(buffer=>{
  if(token!==serial)return;
  pending=null;
  if(!enabled||!buffer||ctx.state!=='running')return;
  try{
   const source=ctx.createBufferSource(),level=ctx.createGain(),length=Math.min(cue.duration,buffer.duration-cue.offset);
   if(length<=0)return;
   source.buffer=buffer;source.connect(level);level.connect(ctx.destination);level.gain.value=.48;
   active={source,rank};
   source.onended=()=>{if(active?.source===source)active=null;try{source.disconnect();level.disconnect()}catch(_){}};
   source.start(0,cue.offset,length);
   used[key]=lastAny=performance.now();lastChoice[choiceKey]=cue.offset;spoken[key]=cue.text;
  }catch(_){active=null}
 });
 return true;
}
window.NESE_VOICE=Object.freeze({play,unlock,stop,setEnabled,caption:key=>spoken[key]||cues[key]?.[0]?.text||''});
preload();
})();
