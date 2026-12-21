/* НЕСЕ! — original procedural city art. No network assets.
 * Scenic routes are fictional composites; never use these as street maps. */
(() => {
 'use strict';
 const zones=[
   ['Площа Ринок','Проспект Свободи','Старе місто'],
   ['Подільські схили','Печерські пагорби','Дніпрові тераси'],
   ['Приморський бульвар','Одеський порт','Старі квартали'],
   ['Січеславська набережна','Монастирський острів','Вечірня набережна']
 ];
 const colors=[
   {sky:['#383f66','#b88480','#ffd0a2'],far:'#86708b',main:'#70464f',shade:'#463745',snow:'#fce8df',glow:'#ffe2a5',border:'#887187',sign:'#6d3d44'},
   {sky:['#294871','#827ca6','#ffc9a8'],far:'#73769d',main:'#537090',shade:'#344a68',snow:'#eaf1ff',glow:'#ffdda0',border:'#648198',sign:'#205272'},
   {sky:['#286580','#82b8bc','#ffcdac'],far:'#68989f',main:'#df9d72',shade:'#75666d',snow:'#ffeddb',glow:'#ffedc2',border:'#5899a7',sign:'#247785'},
   {sky:['#252b56','#6b619f','#ef9fb9'],far:'#625b83',main:'#465f81',shade:'#323b62',snow:'#e7e7ff',glow:'#aef4fc',border:'#757a9e',sign:'#4c4f82'}
 ];
 const phase=d=>Math.floor(Math.max(0,d)/340)%3;
 const zone=(city,distance)=>zones[city]?.[phase(distance)] || '';
 const tiles=new Map(), backgrounds=new Map();
 const part=(c,f,x,y,w,h)=>{if(w<=0||h<=0)return;c.fillStyle=f;c.fillRect(x,y,w,h)};
 const shape=(c,f,...xy)=>{c.fillStyle=f;c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.closePath();c.fill()};
 const stroke=(c,f,w,...xy)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.stroke()};
 const oval=(c,f,x,y,rx,ry)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()};
 const txt=(c,f,size,s,x,y)=>{c.font='700 '+size+'px system-ui,sans-serif';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y)};
 function surface(w,h){
   try{
    if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(w,h);
    if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;}
   }catch(_){}
   return null;
 }
 const vary=(i,n=1)=>((Math.imul(i,1013904223) ^ i>>>3)>>>0)%n;
 function hills(c,f,y,ys){
   shape(c,f,0,y,...ys.flatMap((h,i)=>[i*390/(ys.length-1),y-h]),390,y);
 }
 function buildings(c,y,from,to,base,max,p,style=0) {
   for(let x=from,i=0;x<to;i++){
     const w=11+vary(i+base,12),h=max*(.25+.07*vary(i+base*3,10));const b=y-h;
     part(c,i%3?p.far:p.main,x,b,w,h);
     if(style===1)shape(c,p.main,x-1,b,x+w*.48,b-w*.39,x+w+1,b);
     else part(c,p.far,x+3,b-4,w-6,4);
     for(let yy=b+5;yy<y-3;yy+=7)for(let xx=x+3;xx<x+w-2;xx+=5)
       if(vary(i*73+yy*11+xx,5)>1)part(c,'#ffdf9b58',xx,yy,1.7,2);
     x+=w+1;
   }
 }
 function lvivHall(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   part(c,p.shade,-36,-31,72,33);part(c,'#c29b85',-33,-30,66,30);part(c,p.snow,-34,-32,68,4);
   part(c,'#d4ad8c',-13,-108,26,112);part(c,'#94746f',7,-108,8,112);
   for(let k=0;k<4;k++)part(c,p.main,-16,-37-k*16,33,2.6);
   part(c,p.shade,-16,-113,32,11);part(c,p.snow,-17,-115,34,3);
   shape(c,'#547c80',-13,-115,-11,-124,11,-124,13,-115);
   part(c,p.shade,-1,-137,2,13);shape(c,'#62a5cf',1,-138,13,-136,1,-134);
   stroke(c,'#f4d567',1,1,-134,11,-133);
   oval(c,'#f8e9ca',0,-89,8,8);oval(c,p.main,0,-89,6.2,6.2);
   stroke(c,'#fff1cb',1.3,0,-94,0,-89,3,-87);
   for(let k=0;k<3;k++) {part(c,p.shade,-7,-78+13*k,4.5,8);part(c,p.glow,1,-78+13*k,4.5,8);}
   c.restore();
 }
 function opera(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   part(c,p.shade,-63,-37,126,38);part(c,'#d0a891',-61,-36,122,36);
   part(c,'#a68079',-65,-40,130,8);part(c,p.snow,-66,-41,132,2);
   shape(c,'#c4a087',-50,-40,0,-69,50,-40);stroke(c,p.snow,2,-50,-40,0,-69,50,-40);
   oval(c,'#79606b',0,-48,12,5);
   for(let i=0;i<7;i++){
     const xx=i*16-48;part(c,p.shade,xx-3,-32,7,18);part(c,p.glow,xx-2,-29,4,11);
     if(i%2===0)part(c,p.snow,xx-7,-33,2.8,31);
   }
   for(const xx of [-49,0,49]){
     stroke(c,'#655363',2,xx,-42-(xx?0:27),xx,-52-(xx?0:26));
     oval(c,'#857177',xx,-53-(xx?0:26),3,3);
   }
   c.restore();
 }
 function kyivMonument(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   shape(c,'#597486',-35,0,-26,-22,26,-22,35,0);
   shape(c,'#b3c7d3',-15,-23,-11,-55,-6,-78,8,-80,13,-54,18,-23);
   shape(c,'#7893a9',0,-25,1,-75,11,-75,17,-24);
   oval(c,'#d3dde2',0,-86,5.5,7);stroke(c,'#c3d7e0',6,-6,-76,-15,-85,-23,-99);
   stroke(c,'#c6dce2',5,8,-76,23,-83,24,-103);
   shape(c,'#a9bdca',14,-114,37,-114,37,-91,25,-83,14,-91);
   stroke(c,'#5f7385',1.1,20,-108,20,-99,25,-95,31,-99,31,-108);
   stroke(c,'#5f7385',1.1,25,-110,25,-95);
   stroke(c,'#d9e8ed',3,-23,-99,-29,-128);stroke(c,'#adc6d4',2.4,-31,-101,-19,-104);
   c.restore();
 }
 function domes(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   part(c,'#a09fa9',-50,-33,100,34);part(c,p.snow,-35,-43,70,42);
   for(const [xx,b,k] of [[-35,-37,.8],[-19,-47,.8],[0,-56,1], [19,-47,.8],[35,-37,.8]]){
     part(c,'#cad7d8',xx-6*k,b,12*k,12);oval(c,'#be884d',xx,b,7*k,9*k);
     shape(c,'#f0cb6d',xx-5*k,b-3,xx,b-14*k,xx+4*k,b-3);stroke(c,'#efcf86',1,xx,b-14*k,xx,b-21*k);
     part(c,p.main,xx-1.5,b+4,3,4);
   }
   c.restore();
 }
 function sea(c,y,p,river){
   const grad=c.createLinearGradient(0,y-38,0,y);grad.addColorStop(0,river?'#7780a9':'#8eb8c0');grad.addColorStop(1,river?'#384f78':'#397791');
   part(c,grad,0,y-36,390,36);
   for(let i=0;i<20;i++){const x=vary(i+20,380),dy=2+vary(i*3,35);stroke(c,i%3?'#d7e8ee74':'#ffe3ae72',dy>21?1.15:.55,x,y-37+dy,x+5+vary(i*7,30),y-37+dy);}
 }
 function stairs(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   shape(c,'#bb8c77',-17,-57,19,-57,67,1,-56,1);
   shape(c,p.snow,-12,-55,15,-55,58,0,-47,0);
   for(let k=0;k<11;k++){const y=-54+k*5,w=11+k*3.6;stroke(c,k%3===0?'#8a7482':'#be9d94',k%3===0?2.2:1.1,-w,y,w+1.4*k,y);}
   for(const side of [-1,1])for(let k=0;k<3;k++){
     const xx=side*(19+k*14),yy=-55+k*19;
     part(c,p.main,xx-1,yy-9,2.5,10);oval(c,p.glow,xx+.3,yy-10,2.2,2.6);
   }
   c.restore();
 }
 function colonnade(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   part(c,'#927076',-44,-7,88,8);oval(c,'#edc6a0',0,-47,42,8);
   part(c,'#f3d9b5',-43,-47,86,4);
   for(let i=0;i<9;i++){
     const xx=(i-4)*9.5,b=Math.abs(i-4);
     part(c,i%2?'#fce8c6':'#e5bc95',xx-1.6,-43-b*.65,3.2,37+b*.65);
   }
   part(c,p.snow,-44,-8,88,4);c.restore();
 }
 function cranes(c,y,p){
   for(const [x,s,a] of [[39,.72,1],[105,.64,-1],[269,.8,1],[336,.62,-1]]){
     c.save();c.translate(x,y);c.scale(a*s,s);
     const k='#456d83';stroke(c,k,3,0,0,0,-42,40,-42);
     stroke(c,k,1.3,0,-36,28,-42,39,-42,39,-21);
     stroke(c,k,1.1,-6,-28,6,-41,-6,-41,6,-28,-6,-28,-6,0,6,0,6,-40);
     part(c,p.glow,35,-22,5,2);c.restore();
   }
 }
 function dniproBridge(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   const base='#baa7b6',shade='#62546b';
   part(c,shade,-144,-31,288,7);part(c,base,-144,-26,288,4);
   for(let i=-3;i<=2;i++){
     const xx=i*45;
     c.beginPath();c.moveTo(xx,-1);c.quadraticCurveTo(xx+5,-23,xx+22.5,-23);c.quadraticCurveTo(xx+40,-23,xx+45,-1);
     c.strokeStyle=base;c.lineWidth=5;c.stroke();
     for(let k=1;k<4;k++)part(c,base,xx+k*11-1,-23,2,k===2?4:9);
     part(c,shade,xx-2,-3,4,5);
   }
   for(let i=0;i<20;i++)part(c,p.glow,-135+i*14,-29,3,1.6);
   c.restore();
 }
 function island(c,x,y,s,p){
   c.save();c.translate(x,y);c.scale(s,s);
   shape(c,'#606b82',-68,0,-52,-12,-32,-16,-25,-21,-2,-23,16,-21,48,-10,71,0);
   for(let i=0;i<12;i++){
     const xx=(i-6)*9,h=7+vary(i+40,11);shape(c,['#4b6176','#5e7684'][i%2],xx-5,-10,xx,-10-h,xx+5,-10);
   }
   part(c,p.snow,-11,-49,22,28);part(c,'#a5acc9',3,-47,8,26);
   part(c,p.snow,-6,-57,13,11);oval(c,'#6c8696',.3,-59,7,6);
   shape(c,'#92a3bf',-4,-59,0,-68,4,-59);stroke(c,p.snow,.9,0,-69,0,-74);
   stroke(c,p.snow,.9,-2,-72,2,-72);part(c,p.glow,-1,-39,3,8);
   c.restore();
 }
 function scene(c,city,h,st){
   const p=colors[city];
   const sky=c.createLinearGradient(0,0,0,h+6);
   sky.addColorStop(0,p.sky[0]);sky.addColorStop(.62,p.sky[1]);sky.addColorStop(1,p.sky[2]);
   part(c,sky,0,0,390,h+1);
   const sunX=[312,66,295,84][city],sunY=h*[.34,.39,.43,.34][city];
   oval(c,'#ffe3c555',sunX,sunY,23,23);oval(c,p.glow,sunX,sunY,16,16);
   for(let i=0;i<6;i++){
     const x=vary(20*city+i*53,390),y=28+vary(31+i*93,78);
     stroke(c,i%2?'#efe9fa37':'#ffe9cb31',i%3+1,x,y,x+35+vary(i*5,39),y);
   }
   if(city===0){
     hills(c,p.far,h,[26,34,22,35,26,25,45,33,17]);
     buildings(c,h,-5,395,8+st,62,p,1);
     if(st===1){lvivHall(c,94,h-2,.64,p);opera(c,209,h+1,1.15,p);}
     else{opera(c,st===0?297:223,h+4,.78,p);lvivHall(c,st===0?190:135,h+2,1.10,p);}
   }else if(city===1){
     hills(c,'#626481',h,[31,40,67,68,52,26,38,55,44]);
     if(st===2){sea(c,h,p,true);buildings(c,h-26,0,390,31,34,p);}
     else buildings(c,h-12,-9,400,31,41,p);
     domes(c,st===0?123:131,h-20,st===0?1.05:.76,p);
     kyivMonument(c,st===0?275:245,h-8,st===0?.76:1.04,p);
     if(st===0)stroke(c,p.snow,1,15,h-20,70,h-62,75,h-62);
   }else if(city===2){
     sea(c,h,p,false);cranes(c,h-19,p);
     if(st===0){colonnade(c,271,h-62,1.0,p);stairs(c,185,h,1.18,p);}
     else if(st===1){ shape(c,'#3e6379',60,h-8,83,h-13,272,h-13,292,h-23,281,h,79,h);part(c,p.snow,89,h-19,159,5);part(c,'#dbad89',115,h-25,91,6);stairs(c,319,h-7,.59,p);}
     else{stairs(c,232,h+1,.77,p);colonnade(c,133,h-52,1.17,p);}
   }else{
     sea(c,h,p,true);buildings(c,h-31,0,390,95+st,59,p);
     dniproBridge(c,st===1?164:200,h-2,st===0?1.32:1.1,p);
     island(c,st===1?244:308,h-18,st===1?1.18:.77,p);
   }
 }
 function draw(c,{city,w,h,horizon,distance=0}){
   if(!colors[city]||!(w>0&&h>0&&horizon>0))return;
   const hz=Math.max(110,Math.round(horizon*390/w)),st=phase(distance);
   function layer(stage){
     const key=city+':'+hz+':'+stage;
     let canvas=backgrounds.get(key);
     if(!canvas){
       canvas=surface(390,hz+1);
       if(canvas){scene(canvas.getContext('2d'),city,hz,stage);
         if(backgrounds.size>=14)backgrounds.delete(backgrounds.keys().next().value);
         backgrounds.set(key,canvas);
       }
     }
     return canvas;
   }
   const canvas=layer(st),into=Math.max(0,distance)%340;
   c.save();
   if(canvas){
     // Fade in the next stylized district over the first 28 m.
     const previous=distance>=340&&into<28?layer((st+2)%3):null;
     if(previous)c.drawImage(previous,0,0,w,horizon+1);
     if(previous){const v=into/28;c.globalAlpha*=v*v*(3-2*v);}
     c.drawImage(canvas,0,0,w,horizon+1);
   }else{c.scale(w/390,horizon/hz);scene(c,city,hz,st);}
   c.restore();
 }
 function tile(c,city,kind,st,variant){
   const p=colors[city];
   // 128 × 208 transparent sprite. Baseline at y=207 and center x=64.
   if(kind==='rail'){
     if(city===2){
       for(let i=0;i<5;i++){const x=19+i*22;stroke(c,'#a57872',2.3,x,199,x,169);oval(c,p.glow,x,168,2.9,2.9);}
       stroke(c,'#774b56',3,14,178,111,178);stroke(c,'#c99e91',1.3,14,190,111,190);
     }else{
       for(let i=0;i<5;i++){const x=16+i*24;stroke(c,'#64759a',2.3,x,204,x,172);oval(c,p.glow,x,173,2.9,2.9);}
       stroke(c,'#596992',4,10,179,116,179);stroke(c,'#a6cde0',1.3,10,188,116,188);
     }
     part(c,p.snow,8,202,110,4);return;
   }
   if(kind==='sign'){
     stroke(c,p.shade,5,64,205,64,128);
     part(c,p.shade,8,126,112,25);part(c,p.sign,10,128,108,21);
     stroke(c,p.snow,1,12,130,116,130);
     txt(c,p.snow,8.7,zones[city][st],64,143);
     return;
   }
   const skin=[
    ['#a56861','#bb8d6e','#935c70','#b27d75'],
    ['#667c9a','#7996a6','#8d7d8d','#726a88'],
    ['#cd9174','#e5ac7d','#c68c87','#bb9a86'],
    ['#60749d','#676594','#627788','#5d6680']
   ][city][variant];
   const y=[83,city===1&&variant===3?59:42,91,variant%2?25:58][city]+variant*3;
   shape(c,p.shade,19,y+5,95,y,110,y+15,110,207,19,207);
   part(c,skin,20,y+2,76,204-y);part(c,p.snow,18,200,94,7);
   const rows=city===0||city===2?3:6;
   if(city===0){
     shape(c,'#705766',16,y+4,58,y-24,100,y+4);
     stroke(c,p.snow,3.5,18,y+3,58,y-22,98,y+3);
     oval(c,p.shade,58,y-3,5,5);
   }else if(city===2){
     part(c,p.snow,16,y,87,6);part(c,'#947582',18,y+8,82,3);
   }else{
     part(c,p.snow,17,y,85,4);part(c,p.far,65,y-7,13,8);
   }
   for(let i=0;i<rows;i++){
     const yy=y+19+i*((169-y)/rows),height=city===0||city===2?18:12;
     for(let j=0;j<3;j++){
       const x=29+j*21,lit=(i+j+variant)%3!==0;
       part(c,p.shade,x,yy,13,height);
       if (city===0||city===2) oval(c,p.shade,x+6.5,yy,6.5,5);
       part(c,lit?p.glow:'#496881',x+2,yy+2,9,height-3);
       stroke(c,p.shade,.85,x+6.5,yy,x+6.5,yy+height);
       if(city===2&&i===1){part(c,'#805f76',x-2,yy+height-1,17,4);for(let a=0;a<4;a++)stroke(c,'#805f76',.6,x+a*4,yy+height-6,x+a*4,yy+height+1);}
     }
     if(city!==0)part(c,'#e8eef254',18,yy+height+2,79,1.1);
   }
   if(city===0||city===2){
     const f=city===0?'КАВА':variant%2?'ПАСАЖ':'БУЛЬВАР';
     part(c,p.sign,27,174,60,14);txt(c,p.snow,8.5,f,57,184);
     for(let i=0;i<7;i++)part(c,i%2?p.snow:p.sign,25+i*9.4,190,9,4+i%2);
   }else if(city===1&&variant%2===0){
     oval(c,'#2e8b70',56,184,11,10);txt(c,'#f3fff6',12,'М',56,188);
   }else{
     for(let i=0;i<5;i++)part(c,i%2?p.glow:'#d6a0ed',32+i*10,184,3,3);
   }
 }
 function roadside(c,{city,side,x,y,scale,index,distance=0,w=390}){
   if(!colors[city])return false;
   const st=phase(distance),id=Math.abs(index),variant=id%4;
   const open= city===2&&side===1 || city===3&&side===1&&(st!==2||id%3===0) || city===1&&side===1&&st===2;
   const kind=id%7===0?'sign':open?'rail':'wall';
   const key=[city,kind,kind==='sign'?st:variant].join(':');
   let cv=tiles.get(key);
   if(!cv){
     cv=surface(128,208);
     if(cv){tile(cv.getContext('2d'),city,kind,st,variant);tiles.set(key,cv);}
   }
   const k=Math.max(.045,scale*Math.min(1.32,w/390));const xx=x+side*(kind==='wall'?22:29)*k;
   // Pull near scenery out of the central running lanes; road and hazards stay legible.
   if(cv)c.drawImage(cv,xx-64*k,y-207*k,128*k,208*k);
   else{c.save();c.translate(xx-64*k,y-207*k);c.scale(k,k);tile(c,city,kind,st,variant);c.restore();}
   return true;
 }
 window.NESE_CITY=Object.freeze({draw,roadside,zone,label:zone});
})();
