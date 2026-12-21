/* Ukrainian voiced cues for НЕСЕ!: Piper Ukrainian_TTS, mykyta, dataset CC0.
 * https://huggingface.co/rhasspy/piper-voices/tree/main/uk/uk_UA/ukrainian_tts/medium
 * Voice rendered ahead of time; no online TTS or browser speech synthesis.
 */
(()=>{
'use strict';
const cues=Object.freeze({"start":[0.0,1.85977,"Тримайся, понесло!"],"drift":[1.99977,1.64871,"Гарний поворот!"],"fall":[3.78848,1.35447,"Ой, бух!"],"revive":[5.28295,1.72576,"Є другий шанс!"],"win":[7.14871,1.29964,"Перемога!"],"frost":[8.58834,1.46322,"О, морозик!"],"gift":[10.19156,1.56408,"О, подарунок!"],"ability":[11.89565,1.30304,"Є сила!"]});
const path=new URL('voice-uk-07.mp3',document.currentScript?.src||document.baseURI).href;
const ranks={drift:0,ability:0,start:1,frost:2,gift:2,fall:3,revive:3,win:4};
const delay={drift:7000,ability:8000,start:1400,frost:2600,gift:2600,fall:1300,revive:1400,win:2200};
let enabled=true, ctx=null, mp3=null, pcm=null, pending=null, active=null, serial=0;
let lastAny=-Infinity; const used=Object.create(null);
function preload(){
 if(!mp3)mp3=fetch(path,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Voice not found');return r.arrayBuffer()}).catch(()=>{mp3=null;return null});
 return mp3;
}
function decode(){
 if(!ctx)return Promise.resolve(null);
 if(!pcm)pcm=preload().then(data=>{
  if(!data)throw Error('Voice not loaded');
  // Callbacks work with both modern and older WebKit implementations.
  return new Promise((resolve,reject)=>ctx.decodeAudioData(data.slice(0),resolve,reject));
 }).catch(()=>{pcm=null;return null});
 return pcm;
}
function unlock(shared){
 if(!enabled)return false;
 try{
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext;
   ctx=shared?.createBufferSource?shared:Audio?new Audio():null;
  }
  if(!ctx)return false;
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
  decode();return true;
 }catch(_){return false}
}
function stop(){
 serial++;pending=null;
 const old=active;active=null;
 if(old){try{old.source.stop()}catch(_){}}
}
function setEnabled(on){enabled=!!on;if(!enabled)stop();return enabled}
function play(key){
 const cue=cues[key], rank=ranks[key];
 if(!enabled||!cue||!unlock())return false;
 const now=performance.now();
 if(now-(used[key]??-Infinity)<delay[key])return false;
 // High-salience outcomes replace low-priority gameplay chatter.
 if(active||pending){
  if(rank<=Math.max(active?.rank??-1,pending?.rank??-1))return false;
  stop();
 }else if(rank<3&&now-lastAny<450)return false;
 const token=++serial;pending={rank};
 decode().then(buffer=>{
  if(token!==serial)return;
  pending=null;if(!enabled||!buffer||ctx.state!=='running')return;
  try{
   const [offset,duration]=cue,source=ctx.createBufferSource(),level=ctx.createGain();
   const length=Math.min(duration,buffer.duration-offset);
   if(length<=0)return;
   source.buffer=buffer;source.connect(level);level.connect(ctx.destination);level.gain.value=.45;
   active={source,rank};
   source.onended=()=>{if(active?.source===source)active=null;source.disconnect();level.disconnect()};
   source.start(0,offset,length);used[key]=lastAny=performance.now();
  }catch(_){active=null}
 });
 return true;
}
window.NESE_VOICE=Object.freeze({play,unlock,stop,setEnabled,caption:key=>cues[key]?.[2]||''});
preload();
})();
