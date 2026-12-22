/* НЕСЕ! — original procedural city art. No network assets.
 * Scenic routes are fictional composites; never use these as street maps. */
(() => {
 'use strict';
 const zones=[
   ['Площа Ринок','Проспект Свободи','Галицькі вулички','Привокзальний район'],
   ['Подільські схили','Верхнє місто','Печерські пагорби','Дніпрова набережна'],
   ['Приморський бульвар','Одеський порт','Дерибасівські квартали','Ланжерон'],
   ['Січеславська набережна','Монастирський острів','Центральний проспект','Вечірня набережна']
 ];
 const colors=[
   {sky:['#383f66','#b88480','#ffd0a2'],far:'#86708b',main:'#70464f',shade:'#463745',snow:'#fce8df',glow:'#ffe2a5',border:'#887187',sign:'#6d3d44'},
   {sky:['#294871','#827ca6','#ffc9a8'],far:'#73769d',main:'#537090',shade:'#344a68',snow:'#eaf1ff',glow:'#ffdda0',border:'#648198',sign:'#205272'},
   {sky:['#286580','#82b8bc','#ffcdac'],far:'#68989f',main:'#df9d72',shade:'#75666d',snow:'#ffeddb',glow:'#ffedc2',border:'#5899a7',sign:'#247785'},
   {sky:['#252b56','#6b619f','#ef9fb9'],far:'#625b83',main:'#465f81',shade:'#323b62',snow:'#e7e7ff',glow:'#aef4fc',border:'#757a9e',sign:'#4c4f82'}
 ];
 const phase=d=>Math.floor(Math.max(0,d)/250)%4;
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
 const blend=(c,x,y,X,Y,a,b)=>{let g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const arched=(c,fill,x,y,w,h)=>{c.fillStyle=fill;c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w*.46);c.quadraticCurveTo(x,y,x+w/2,y);c.quadraticCurveTo(x+w,y,x+w,y+w*.46);c.lineTo(x+w,y+h);c.closePath();c.fill()};
 function glass(c,x,y,w,h,lit=true,arch=false){const dark='#303e59',litgrad=blend(c,x,y,x,y+h,lit?'#fff0bb':'#9ab8c9',lit?'#d1a071':'#4b677f');if(arch){arched(c,dark,x-1.7,y-1,w+3.4,h+2);arched(c,litgrad,x,y,w,h)}else{part(c,dark,x-1.3,y-1.2,w+2.6,h+2.4);part(c,litgrad,x,y,w,h)}part(c,'#b7a4a17a',x+w*.46,y,w*.09,h);part(c,'#c6b4ad8c',x,y+h*.48,w,1.15);part(c,'#ffefd98a',x-2,y+h+1.2,w+4,2)}
 function snowTree(c,x,y,s,p,lights=false){c.save();c.translate(x,y);c.scale(s,s);oval(c,'#53638042',0,1,17,4);part(c,'#64505a',-2,-12,4,12);for(let k=0;k<4;k++){let w=17-k*3,y0=-6-k*12;shape(c,['#2d5d59','#41766a','#386d68','#538779'][k],-w,y0,1,-34-k*9,w,y0);shape(c,p.snow,-w,y0,-2,y0-6,1,-34-k*9,4,y0-9,w,y0);if(lights)for(let j=0;j<3;j++)oval(c,['#ffd285','#f39796','#b4e4ff'][j],(j-1)*(w*.53),y0-2,1.4,1.5)}c.restore()}
 function bareTree(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);oval(c,'#424e644a',2,0,22,4);stroke(c,'#625769',4,0,1,0,-37);stroke(c,'#8c7880',2.2,0,-17,-17,-31,-22,-40);stroke(c,'#776677',2,0,-23,19,-40,22,-48);stroke(c,'#81717e',1.4,-8,-22,-20,-24,-25,-32);stroke(c,'#887683',1.6,0,-31,-7,-44,-7,-52);stroke(c,'#f6e7eb',1.4,-17,-32,-22,-40);stroke(c,'#f6e7eb',1.4,2,-25,19,-40);stroke(c,'#f7e8e4',1,0,-39,-7,-49);c.restore()}
 function chapel(c,x,y,s,p,spire=true){c.save();c.translate(x,y);c.scale(s,s);part(c,'#6c5667',-34,-37,68,38);part(c,'#c69c84',-33,-38,63,37);shape(c,'#8a626d',-42,-38,0,-67,40,-38);stroke(c,p.snow,3,-42,-39,0,-67,40,-39);glass(c,-6,-27,12,23,true,true);glass(c,-24,-30,8,16,true,true);glass(c,16,-30,8,16,true,true);
  if(spire){for(let i of [-1,1]){let xx=i*30;part(c,'#bd957d',xx-7,-71,14,72);part(c,'#9f7973',xx+3,-72,4,71);shape(c,'#416b6a',xx-10,-71,xx,-108,xx+10,-71);stroke(c,p.snow,1.6,xx-10,-71,xx,-108);stroke(c,'#b9c3bb',1.5,xx,-116,xx,-105);stroke(c,'#b9c3bb',1,xx-4,-111,xx+4,-111);glass(c,xx-3,-66,6,14,false,true)}}c.restore()}
 function historic(c,x,y,w,height,col,p,k=0,side=1){c.save();c.translate(x,y);const top=-height;let dep=w*.18;shape(c,'#655363',dep,top+5,w+dep,top+1,w+dep,0,dep,0);part(c,blend(c,0,top,w,top,col,'#8f6c75'),0,top,w,height);part(c,col,0,top+2,w*.87,height-3);shape(c,['#655263','#8f5d67','#486c73'][k%3],-3,top+1,w*.5,top-w*.45,w+3,top+1);shape(c,p.snow,-4,top,w*.5,top-w*.45,w*.52,top-w*.31,-1,top+4);stroke(c,'#d9d1d0',2,w*.5,top-w*.45,w+3,top+1);part(c,'#ede7e5',w*.65,top-w*.39,7,w*.16);part(c,'#726071',w*.65-1,top-w*.43,9,3);
 const floors=Math.max(2,Math.round(height/22)),cols=w>49?3:2;for(let r=0;r<floors;r++){let yy=top+8+r*(height-9)/floors;part(c,'#f5e3d29a',0,yy-2,w,1.4);for(let j=0;j<cols;j++){let ww=w*.18,xx=(j+.5)*w/cols-ww/2;glass(c,xx,yy,ww,11,(r*3+j+k)%4!==0,true)}}part(c,p.snow,-1,-2,w+dep+3,3);c.restore()}
 function tower(c,x,y,w,h,col,p,variant){const top=y-h,dep=w*.23;shape(c,'#354d70',x+w,top,x+w+dep,top+8,x+w+dep,y,x+w,y);part(c,blend(c,x,top,x+w,top,col,'#648298'),x,top,w,h);part(c,p.snow,x-1,top-2,w+2,3);part(c,'#c4c9d8',x+w*.25,top-8,w*.45,6);for(let r=1;r<h/9;r++)for(let j=0;j<Math.max(2,Math.floor(w/7));j++){let xx=x+3+j*6,yy=top+r*8;part(c,((r+j+variant)%4===0?'#ffdc98':'#b1c3ce6c'),xx,yy,3.4,3.4)}stroke(c,'#d2e5ed85',1,x+w*.33,top,x+w*.33,y);stroke(c,'#c7d0db65',1,x+w*.70,top,x+w*.70,y)}
 function ship(c,x,y,s,p,freight=false){c.save();c.translate(x,y);c.scale(s,s);shape(c,'#3d5c72',-72,-4,-63,4,65,4,79,-6);shape(c,'#6e8390',-64,-7,65,-7,79,-6,65,0,-63,0);part(c,p.snow,-62,-9,125,3);if(freight){for(let j=0;j<7;j++){let xx=-37+j*12;part(c,['#bd7868','#6d9097','#c8a676','#a88b97'][j%4],xx,-24,11,15);stroke(c,'#e2daaa55',1,xx+1,-21,xx+10,-21)}part(c,'#eee8d9',-54,-20,16,12);part(c,'#d5dce4',-49,-29,12,10)}else{part(c,'#dddbe1',-43,-19,91,10);part(c,'#e8e7e5',-24,-31,43,12);for(let j=0;j<9;j++)part(c,'#638499',-37+j*9,-16,5,4);part(c,'#895d63',11,-40,8,9)}stroke(c,'#cae8f598',1,-80,6,87,6);c.restore()}
 function suspension(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);const steel='#9da9c3';part(c,'#7880a4',-145,-18,290,5);for(let pole of [-57,57]){part(c,'#afb7d0',pole-3,-65,6,51);part(c,'#e2e2e8',pole-6,-62,12,3);for(let k=0;k<8;k++){let xx=pole+(k-4)*10;stroke(c,'#c2bed6',.7,pole,-60,xx,-18)}}for(let k=0;k<28;k++)part(c,p.glow,-140+k*10,-19,2,1.5);c.restore()}
 function operaOd(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);oval(c,'#e5c2a2',0,-41,49,38);part(c,'#a98677',-65,-40,130,41);part(c,'#e2c3a3',-61,-42,118,41);part(c,p.snow,-64,-45,125,4);for(let k=0;k<7;k++){let xx=k*17-52;glass(c,xx,-33,11,20,true,true);part(c,'#f4e4d0',xx-3,-38,2.6,36)}shape(c,'#af8b7e',-35,-47,0,-70,35,-47);arched(c,'#b58d80',-31,-59,62,14);for(let k=-2;k<=2;k++)glass(c,k*11-3,-56-Math.abs(k)*2,6,9,k!==0,true);oval(c,'#d5b195',0,-76,7,7);stroke(c,p.snow,2,-35,-47,0,-70,35,-47);part(c,p.snow,-67,-2,134,3);c.restore()}
 function marketArch(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);part(c,'#c1847e',-49,-50,98,51);part(c,'#dbb9a6',-47,-50,94,48);arched(c,'#776777',-23,-46,46,47);arched(c,'#8492a8',-18,-40,36,41);stroke(c,'#ecddce',4,-49,-51,49,-51);for(let side of [-1,1]){glass(c,side*34-4,-43,10,16,true,true);glass(c,side*34-4,-22,10,16,true,true);}txt(c,'#8c5862',9,'ПАСАЖ',0,-53);c.restore()}
 function station(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);part(c,'#af8c8a',-70,-31,140,32);part(c,'#d4afa0',-67,-33,134,32);part(c,'#f5e2ce',-73,-35,146,3);for(let k=-5;k<=5;k++)glass(c,k*11-4,-25,8,20,true,true);part(c,'#cfad97',-26,-57,52,58);shape(c,'#586d7f',-30,-57,-22,-69,22,-69,30,-57);stroke(c,p.snow,3,-30,-57,-22,-69,22,-69,30,-57);glass(c,-18,-46,36,27,true,true);part(c,'#dce3dd',-16,-18,32,4);txt(c,'#35465e',7,'ЛЬВІВ',0,-53);c.restore()}
 function kyivHill(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);part(c,'#c7d6bd',-34,-31,68,31);part(c,'#92b190',-21,-58,42,44);part(c,'#e6ead9',-17,-63,34,4);for(let i=-1;i<=1;i++){let xx=i*22,yy=i?-34:-70;part(c,'#d4e0d0',xx-7,yy,14,17);oval(c,'#4a877c',xx,yy-2,10,13);shape(c,'#73baa0',xx-8,yy-6,xx,yy-23,xx+8,yy-6);stroke(c,'#f0d490',1.6,xx,yy-27,xx,yy-20)}c.restore()}
 function skyGlow(c,p,h,city,st){let g=c.createLinearGradient(0,0,0,h+1);g.addColorStop(0,st===3?'#202f58':p.sky[0]);g.addColorStop(.52,st===3?'#776b9c':p.sky[1]);g.addColorStop(1,st===3?'#cf98a5':p.sky[2]);part(c,g,0,0,390,h+1);let sx=[315,75,305,75][city],sy=h*[.31,.28,.34,.30][city],rad=c.createRadialGradient(sx,sy,0,sx,sy,68);rad.addColorStop(0,'#ffe4b8b8');rad.addColorStop(.38,'#ffd6b35b');rad.addColorStop(1,'#fff2bb00');part(c,rad,0,0,390,h);oval(c,'#fff1d0',sx,sy,13,13);if(st===3)oval(c,'#bfb7d4',sx+6,sy-5,12,12);for(let i=0;i<9;i++){let x=vary(20*city+i*53,390),y=8+vary(31+i*93,Math.max(24,Math.floor(h*.46)));oval(c,i%2?'#f6d6da22':'#f0e7eb23',x,y,28+vary(i*5,38),1.5+vary(i*7,3))}for(let i=0;i<24;i++)if(st===3||i%4===0)oval(c,'#fff0e778',vary(91+i*753,390),5+vary(i*37,Math.floor(h*.5)),.7,.7)}
 function scene(c,city,h,st){
  const p=colors[city];skyGlow(c,p,h,city,st);
  if(city===0){
    hills(c,'#a49ab6',h,[31,37,52,25,40,51,46,66,32]);hills(c,'#847d9c',h,[16,34,30,42,22,38,28,43,20]);
    for(let i=0;i<17;i++)historic(c,i*23-5,h-10,23,22+vary(15+i*11+st*7,38),['#ae9a97','#c0a08f','#b18b8f','#a48d9e'][i%4],p,i+st);
    if(st===0){lvivHall(c,194,h+3,1.24,p);chapel(c,87,h,.89,p);historic(c,311,h,68,69,'#ad8b77',p,3)}
    else if(st===1){opera(c,201,h+4,1.40,p);historic(c,20,h,56,68,'#c4a183',p,2);lvivHall(c,307,h-13,.62,p);}
    else if(st===2){chapel(c,183,h+2,1.26,p);historic(c,20,h,64,77,'#be977e',p,1);lvivHall(c,280,h-16,.66,p)}
    else {station(c,190,h+4,1.37,p);chapel(c,40,h-11,.70,p)}
    for(let i=0;i<9;i++){let x=i*48-4;if(x<130||x>260)bareTree(c,x,h-2,.55,p)}
  }else if(city===1){
    hills(c,'#8592af',h,[33,56,73,60,43,27,43,60,38]);hills(c,'#788ba2',h,[20,38,58,61,33,28,39,50,29]);
    if(st===3){sea(c,h,p,true);for(let i=0;i<10;i++)tower(c,7+i*39,h-30,21+vary(i*7,12),15+vary(i*5,37),'#889aaf',p,i);suspension(c,190,h-8,1.4,p)}
    else {for(let i=0;i<10;i++){const x=i*39-4;if(st===0)historic(c,x,h-7,39,30+vary(i*11,31),['#c3af96','#bb9e94','#a2b3af'][i%3],p,i);else tower(c,x,h-13,30,30+vary(i*7+st,40),'#a6afc0',p,i)}}
    if(st===0){kyivHill(c,175,h-12,1.25,p);domes(c,290,h-16,.71,p)}
    if(st===1){domes(c,188,h+2,1.55,p);kyivHill(c,72,h-16,.76,p)}
    if(st===2){domes(c,105,h-7,.95,p);kyivMonument(c,258,h+1,1.37,p)}
    if(st===3){kyivMonument(c,305,h-31,.76,p);ship(c,113,h-12,.50,p)}
    for(let i=0;i<7;i++)if(st!==3&&(i<2||i>4))bareTree(c,i*65-4,h,.70,p);
  }else if(city===2){
    if(st!==2){sea(c,h,p,false);for(let i=0;i<8;i++)stroke(c,'#f6e1c89b',1.3,i*59-23,h-30-vary(i*7,12),i*59+16,h-30-vary(i*7,12));ship(c,77,h-15,.56,p,st===1);ship(c,324,h-9,.70,p,true)}
    if(st===0){colonnade(c,287,h-44,1.06,p);stairs(c,175,h+1,1.68,p);for(let i=0;i<4;i++)bareTree(c,i*35+10,h+2,.74,p)}
    else if(st===1){cranes(c,h-16,p);ship(c,188,h-10,1.35,p,true);for(let j=0;j<7;j++){part(c,['#c8a77d','#a77976','#6d939a'][j%3],j*57,h-7,43,9);part(c,p.snow,j*57,h-8,43,2)}}
    else if(st===2){for(let i=0;i<11;i++)historic(c,i*40-5,h,41,31+vary(i*9,28),['#dab99c','#cfa1a6','#bcbfaf'][i%3],p,i);marketArch(c,292,h,1.1,p);operaOd(c,130,h+1,1.34,p)}
    else{colonnade(c,196,h-8,1.5,p);ship(c,310,h-30,.4,p);for(let i=0;i<6;i++)if(i<2||i>3)bareTree(c,i*65+19,h,.76,p);}
  }else{
    sea(c,h,p,true);for(let i=0;i<14;i++)tower(c,i*29-5,h-28,19+vary(i*3,9),20+vary(i*11+st*9,57),['#8f91b1','#7489a8','#9d9ab9'][i%3],p,i+st);
    if(st===0){dniproBridge(c,196,h-1,1.49,p);ship(c,72,h-6,.57,p)}
    else if(st===1){island(c,176,h-5,1.64,p);suspension(c,299,h-8,.78,p)}
    else if(st===2){for(let i=0;i<8;i++)tower(c,i*52-4,h,36,31+vary(i*31,57),['#69879e','#819bb0','#a29ab6'][i%3],p,i);tower(c,135,h-2,31,124,'#8097b1',p,2);tower(c,182,h,23,108,'#a7b4c6',p,1)}
    else{suspension(c,197,h-6,1.46,p);island(c,55,h-15,.61,p);ship(c,274,h-7,.66,p)}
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
         if(backgrounds.size>=20)backgrounds.delete(backgrounds.keys().next().value);
         backgrounds.set(key,canvas);
       }
     }
     return canvas;
   }
   const canvas=layer(st),into=Math.max(0,distance)%250;
   c.save();
   if(canvas){
     // Fade in the next stylized district over the first 28 m.
     const previous=distance>=250&&into<28?layer((st+3)%4):null;
     if(previous)c.drawImage(previous,0,0,w,horizon+1);
     if(previous){const v=into/28;c.globalAlpha*=v*v*(3-2*v);}
     c.drawImage(canvas,0,0,w,horizon+1);
   }else{c.scale(w/390,horizon/hz);scene(c,city,hz,st);}
   c.restore();
 }
 // Ground is a cached illustration beneath the collision road; no projected gameplay geometry is altered.
 const grounds=new Map();
 function drawGround(c,city,h,hz,st){const p=colors[city],y=hz;part(c,blend(c,0,0,0,h,city===1?'#c5cedd':city===0?'#d7cdd0':city===2?'#dedaca':'#c9cde6','#ecf4f7'),0,y,390,h-y);
  // River/sea to the right only in waterfront districts; snowy parapet stops the perspective water.
  let coast=(city===2&&st!==2)||(city===3&&st!==2)||(city===1&&st===3);
  if(coast){shape(c,blend(c,0,y,390,h,city===2?'#74aeba':'#8193b4', '#49768f'),203,y,390,y,390,h,355,h,264,y+(h-y)*.46);for(let i=0;i<42;i++){let yy=y+vary(i*45,Math.floor(h-y)),frac=(yy-y)/(h-y),xx=226+frac*128+vary(i*541,Math.max(8,Math.floor(150-frac*102)));stroke(c,'#d8e8e96b',.35+frac*1.1,xx,yy,Math.min(390,xx+8+frac*38),yy)}}
  for(let side of [-1,1]){let start=195+side*6,end=195+side*143;shape(c,city===0?'#b9a8aa':city===1?'#b6c6d3':city===2?'#d5c4b1':'#aab8cc',start,y,start+side*15,y,end+side*84,h,end,h);shape(c,'#fff6f388',start+side*15,y,start+side*17,y,end+side*89,h,end+side*84,h);
    if(side===-1||!coast)for(let i=0;i<20;i++){let f=(i/20)**1.85,yy=y+(h-y)*f;stroke(c,city===0?'#8d84925e':'#8295aa35',.7,195+side*(8+134*f),yy,195+side*(23+205*f),yy)}
    if(city===0||city===2)for(let i=1;i<=6;i++)stroke(c,'#aa98974c',.8,195+side*(4+i*2),y,195+side*(126+i*12),h)
    if(side===-1||!coast){
      for(let i=0;i<54;i++){
       const f=(vary(i*783+st*31,1000)/1000)**1.35,yy=y+(h-y)*f;
       const lo=8+134*f,hi=22+205*f,xx=195+side*(lo+(hi-lo)*vary(i*819+city*73,100)/100);
       if(city===0){stroke(c,'#81778844',.3+f,xx,yy,xx+side*(1+f*6),yy+.9*f)}
       else if(city===2){stroke(c,'#a3978754',.6+f*.7,xx,yy,xx+side*(2+f*9),yy)}
       else{oval(c,'#fcfafaab',xx,yy,1.2+f*3,.5+f*2)}
      }
    }
  }
 }
 function ground(c,{city,w,h,horizon,distance=0}){let st=phase(distance),hz=Math.round(horizon*390/w),H=Math.round(h*390/w),key=[city,hz,H,st].join(':');let cv=grounds.get(key);if(!cv){cv=surface(390,H);if(cv){drawGround(cv.getContext('2d'),city,H,hz,st);if(grounds.size>=9)grounds.delete(grounds.keys().next().value);grounds.set(key,cv)}}if(cv)c.drawImage(cv,0,0,w,h);else{c.save();c.scale(w/390,w/390);drawGround(c,city,H,hz,st);c.restore()}}
 function tile(c,city,kind,st,variant,side){
   const p=colors[city],skin=[
    ['#c88d6e','#e1b68c','#b88283','#a8b49e'],
    ['#9cb5cb','#c8baaa','#91a6bb','#a3afae'],
    ['#e8bd90','#d3aca0','#e8cc9e','#b8c9b9'],
    ['#8da0b9','#a0a8c5','#829bb2','#9b9cab']][city][variant];
   // 180 × 245 transparent sprite, baseline 244, center 90.
   c.save();if(side<0){c.translate(180,0);c.scale(-1,1)}
   if(kind==='rail'){
    const classical=city===2||city===0;
    part(c,'#64768a55',8,238,163,6);
    if(classical){part(c,'#c6b29f',14,225,150,14);part(c,p.snow,13,223,152,4);part(c,'#e4cbb4',14,194,150,5);part(c,p.snow,13,190,152,4);
      for(let i=0;i<8;i++){let x=20+i*19;shape(c,'#d9c1ae',x-3,222,x-1,213,x-3,204,x-5,200,x+5,200,x+3,204,x+1,213,x+3,222);part(c,'#ad9997',x-1,207,2,12)}}
    else {for(let i=0;i<7;i++){let x=17+i*24;stroke(c,'#6f859d',3,x,240,x,194);oval(c,p.glow,x,191,4.2,4.2);stroke(c,'#c5d7e8',2,x-6,197,x+6,197)}
      stroke(c,'#76849f',5,9,201,172,201);stroke(c,'#b6c9d9',2,9,216,172,216);part(c,p.snow,10,239,163,4)}
    c.restore();return
   }
   if(kind==='tree'){if(variant%2)snowTree(c,90,241,2.1,p,true);else bareTree(c,90,242,2.1,p);c.restore();return}
   if(kind==='lamp'){const x=90;stroke(c,'#33495c',7,x,240,x,79);stroke(c,'#7a8798',2,x-2,229,x-2,87);stroke(c,'#3d586b',3,x,83,x+19,77,x+22,88);oval(c,'#ffdd8c22',x+21,93,25,26);shape(c,'#be9b84',x+9,88,x+32,88,x+29,91,x+13,91);part(c,'#fff2ce',x+14,92,14,17);stroke(c,'#596a7e',2,x+12,110,x+30,110);part(c,'#9ea0aa',x-8,236,16,4);c.restore();return}
   if(kind==='tram'||kind==='bus'){
    const tram=kind==='tram';let col=city===0?'#447caa':city===1?'#dea75b':city===2?'#629b9c':'#637eac';oval(c,'#394e6670',86,241,66,6);shape(c,'#29384c',33,132,136,130,166,156,166,236,33,240);part(c,blend(c,33,0,137,0,col,'#6b8eaa'),34,132,102,106);shape(c,'#dddce1',132,132,164,155,164,230,132,236);part(c,'#eef3e9',36,137,98,24);shape(c,'#849aae',137,139,158,155,158,164,137,152);
    for(let k=0;k<4;k++){let x=39+k*23;part(c,'#b6d6de',x,166,18,27);part(c,'#3d596c',x+1,168,16,24);part(c,'#b2e2ec72',x+2,169,13,4)}part(c,'#ebd995',34,202,101,4);part(c,'#71839a',38,229,96,10);for(let x of [56,111]){oval(c,'#293747',x,240,10,6);oval(c,'#92a3b1',x,240,4,3)}oval(c,'#fff0b0',156,214,4,5);if(tram){stroke(c,'#273c54',2,83,132,73,113,105,95,115,96);stroke(c,'#eff4f5',1.6,8,94,171,94)}else if(city===3){stroke(c,'#444d65',2,84,131,63,104);stroke(c,'#444d65',2,94,131,74,104)}c.restore();return
   }
   if(kind==='sign'){
     stroke(c,'#394e63',5,90,243,90,154);
     part(c,'#4c4a62',17,148,146,29);part(c,p.sign,19,150,142,24);part(c,p.snow,19,149,142,2);if(side<0){c.restore();c.save()}txt(c,p.snow,9.7,zones[city][st],90,165);c.restore();return
   }
   if(kind==='landmark'){
     oval(c,'#47597140',91,242,75,5);
     if(city===0){if(st===0)lvivHall(c,91,240,1.64,p);else if(st===1)opera(c,90,240,1.24,p);else if(st===2)chapel(c,92,241,1.56,p);else station(c,89,241,1.18,p)}
     if(city===1){if(st===0)kyivHill(c,90,240,1.7,p);else if(st===1)domes(c,90,241,1.65,p);else if(st===2)kyivMonument(c,96,240,1.70,p);else tower(c,59,241,42,160,'#a1b2c6',p,2)}
     if(city===2){if(st===0)stairs(c,92,241,1.20,p);else if(st===1)cranes(c,239,p);else if(st===2)operaOd(c,90,241,1.24,p);else colonnade(c,90,239,1.62,p)}
     if(city===3){if(st===0)dniproBridge(c,87,240,.56,p);else if(st===1)island(c,90,240,1.25,p);else {tower(c,27,242,52,169,'#9aacc2',p,1);tower(c,92,242,42,143,'#9faece',p,3);part(c,p.snow,21,239,139,4)}}
     c.restore();return
   }
   if(kind==='market'){
    oval(c,'#5d505a50',90,241,68,6);part(c,'#9d7e6c',18,172,143,68);part(c,'#d7b692',21,175,138,45);part(c,'#695b65',24,183,131,37);
    shape(c,'#66a4b0',13,181,32,153,151,153,166,181);for(let k=0;k<10;k++)shape(c,k%2?'#e7d6be':'#4e8799',13+k*15.3,181,32+k*11.9,153,32+(k+1)*11.9,153,13+(k+1)*15.3,181);stroke(c,p.snow,3,32,151,151,151);
    for(let j=0;j<3;j++){let xx=25+j*42;part(c,'#9e785b',xx,210,40,25);part(c,'#c1a077',xx+2,211,36,20);for(let k=0;k<6;k++)oval(c,['#f3ad61','#d87567','#d9bf7b'][j],xx+5+k*6,207+(k%2)*4,4,3)}
    if(side<0){c.restore();c.save();txt(c,'#fff3d6',12,'ПРИВОЗ',90,169)}else txt(c,'#fff3d6',12,'ПРИВОЗ',90,169);
    c.restore();return
   }
   if(kind==='port'){oval(c,'#435d7f50',90,236,73,7);for(let i=0;i<3;i++){part(c,['#bf8079','#7b9eac','#c6a86f'][i],14+i*49,186,47,54);for(let k=0;k<6;k++)stroke(c,'#f3dec85b',1.2,17+i*49+k*7,191,17+i*49+k*7,234);part(c,p.snow,13+i*49,185,49,3)}
     stroke(c,'#69869a',7,130,184,130,64,45,64);stroke(c,'#abbfc8',1.6,124,64,130,70,136,82,124,94,136,106,124,118,136,130,124,142,136,154,124,166);stroke(c,'#8199a8',2,54,65,54,133);shape(c,'#d9d8cb',49,134,59,134,59,139,54,143,49,139);c.restore();return}
   const old=(city===0)||(city===2)||(city===1&&st===0);
   let top=old?(78+variant*10):(35+variant*12);
   if(city===0&&variant===3)top=59;if(city===2&&st===2)top=61;if(city===3&&variant===0)top=22;
   const left=15,right=138,depth=36; // front plane and side plane.
   oval(c,'#60637b33',99,240,72,6);
   shape(c,old?'#82717d':'#596c89',right,top,right+depth,top+16,right+depth,243,right,243);
   part(c,blend(c,left,0,right,0,skin,old?'#a9807f':'#7189a4'),left,top,right-left,243-top);
   part(c,skin,left,top+4,right-left-12,238-top);
   // roof geometry, snow cap, attic dormers and cornices.
   if(old&&city!==2){shape(c,'#75586b',left-3,top+3,77,top-34,right+4,top+3);shape(c,'#9d7b81',77,top-34,right+depth,top-12,right+depth+1,top+18,right+4,top+3);shape(c,p.snow,left-4,top,77,top-35,81,top-25,47,top-11,24,top+3);stroke(c,'#e5d6d7',3,77,top-34,right+5,top+3);part(c,'#937987',111,top-26,10,19);part(c,p.snow,109,top-29,14,4);for(let xx of [47,96]){shape(c,'#a38583',xx-8,top-6,xx,top-19,xx+8,top-6);glass(c,xx-3,top-11,7,7,false,true)}}
   else{shape(c,'#ced5da',left-3,top,right,top,right+depth+2,top+15,right-1,top+13,left-3,top+4);part(c,p.snow,left-3,top-4,right-left+5,5);part(c,'#dfdbd4',left-4,top+6,right-left+8,4);if(city===2){part(c,'#b29991',left-5,top-9,right-left+8,6);part(c,p.snow,left-6,top-12,right-left+10,4)}}
   let floors=old?3:5, start=top+16,step=(196-start)/floors,W=old?19:14,H=old?21:14, cols=old?3:4;
   if(city===2){for(let xx of [18,51,85,118])part(c,'#e9dcc9',xx,top+12,4,184-top);part(c,'#e6d8c4',16,top+12,123,5)}
   if(city===1&&st>0&&variant===2){part(c,'#6e869e',left+42,top+10,42,175-top);stroke(c,'#f3f3df84',2,left+60,top+10,left+60,175)}
   for(let r=0;r<floors;r++){
     let yy=start+r*step;
     for(let j=0;j<cols;j++){let xx=left+8+j*(right-left-13)/cols;glass(c,xx,yy,W,H,(r*7+j*5+variant+st)%5!==0,old);if(city===2&&(r===1||variant%2===0&&r===0)){part(c,'#6f657c',xx-4,yy+H-1,W+8,4);for(let k=0;k<6;k++)stroke(c,'#777284',.85,xx-3+k*5,yy+H-10,xx-3+k*5,yy+H+2);stroke(c,'#7b7281',1.5,xx-5,yy+H-10,xx+W+5,yy+H-10)}}
     part(c,old?'#f4e8dca3':'#dde8ec5a',left-1,yy+H+5,right-left+4,2);
     for(let j=0;j<2;j++){let xx=right+5+j*14;part(c,old?'#aeb4b2':'#95a6b3',xx,yy+7+j*2,9,H-2);part(c,p.glow,xx+1,yy+8+j*2,6,H-4)}
   }
   // Distinct storefronts facing the runner, snow piled along sills.
   if(old){part(c,'#4c4b5d',19,205,112,31);for(let j=0;j<3;j++)glass(c,25+j*34,210,25,22,true,true);
     let banner=city===0?['КАВА','ПЕКАРНЯ','КНИГАРНЯ','ЛЬВІВ'][variant]:city===2?['ПАСАЖ','БУЛЬВАР','КНИГИ','КАФЕ'][variant]:['ПОДІЛ','КНИГИ','ГАЛЕРЕЯ','КАВА'][variant];part(c,p.sign,25,186,103,16);
     if(side<0){c.restore();c.save();txt(c,'#fff0d9',9.6,banner,180-76,197);c.translate(180,0);c.scale(-1,1)}else txt(c,'#fff0d9',9.6,banner,76,197);
     for(let j=0;j<12;j++){shape(c,j%2?p.sign:'#e8d3bd',20+j*9.5,202,29.5+j*9.5,202,29.5+j*9.5,211,20+j*9.5,212)}}
   else{part(c,'#3d526b',22,194,111,44);for(let j=0;j<3;j++){part(c,'#8eb0c0',29+j*34,204,25,30);part(c,'#48677d',31+j*34,208,21,25)}
    if(city===1&&variant%2===0){oval(c,'#2b916f',76,199,14,13);if(side<0){c.restore();c.save();txt(c,'#fff',17,'М',104,205);c.translate(180,0);c.scale(-1,1)}else txt(c,'#fff',17,'М',76,205)}
    else for(let j=0;j<10;j++)oval(c,['#ffd49b','#addef5','#dbadc2'][j%3],26+j*11,197,2.3,2.3)}
   part(c,p.snow,13,237,126,6);shape(c,'#e6dce3',138,237,175,237,175,243,138,243);
   c.restore();
 }
 function roadside(c,{city,side,x,y,scale,index,distance=0,w=390}){
   if(!colors[city])return false;
   const st=phase(distance),id=Math.abs(index),variant=id%4,open=city===2&&side===1&&st!==2||city===3&&side===1&&st!==2||city===1&&side===1&&st===3;
   let kind=id%13===0?'sign':open?'rail':id%9===0?'lamp':id%17===0?'landmark':id%8===0?'tree':
      city===2&&st===1&&id%4!==0?'port':city===2&&st===2&&id%4===0?'market':
      city===0&&id%11===0?'tram':city===1&&id%11===0?'bus':city===2&&st===2&&id%10===0?'tram':city===3&&id%11===0?'bus':'wall';
   const key=[city,kind,st,variant,side].join(':');
   let cv=tiles.get(key);
   if(!cv){cv=surface(180,245);if(cv){tile(cv.getContext('2d'),city,kind,st,variant,side);if(tiles.size>=120)tiles.delete(tiles.keys().next().value);tiles.set(key,cv)}}
   const k=Math.max(.045,scale*Math.min(1.32,w/390)),xx=x+side*(open?9:kind==='wall'||kind==='port'||kind==='landmark'||kind==='market'?22:28)*k;
   if(cv)c.drawImage(cv,xx-90*k,y-244*k,180*k,245*k);else{c.save();c.translate(xx-90*k,y-244*k);c.scale(k,k);tile(c,city,kind,st,variant,side);c.restore()}
   return true
 }
 window.NESE_CITY=Object.freeze({draw,ground,roadside,zone,label:zone});
})();