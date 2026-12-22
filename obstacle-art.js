/* НЕСЕ! 0.8 — original winter street props, locally generated 2.5D Canvas.
 * Local coordinates: lane centre x=0, ground y=0, up is negative Y.
 * Renderer's existing perspective transform controls position / depth. */
(()=>{
'use strict';
const INK='#22384e', WHITE='#f2fbff', GOLD='#ffd162', COLD='#b9ddf0';
const PALETTES=[
 {bus:'#f1c252',accent:'#b13d4f',trim:'#f9f6d3',route:'6',metro:'ТРАМ',coat:'#a76372'},
 {bus:'#e7c04f',accent:'#37699b',trim:'#f0f8f6',route:'24',metro:'КИЇВ',coat:'#405c87'},
 {bus:'#cfdfd6',accent:'#2b90a1',trim:'#fbe9c9',route:'5',metro:'МОРЕ',coat:'#c8754c'},
 {bus:'#4a83b6',accent:'#24466d',trim:'#d7e8f4',route:'1',metro:'ДНІПРО',coat:'#5a627e'}
];
function poly(c,color,pts,outline=null,width=1){c.beginPath();for(let i=0;i<pts.length;i++){const [x,y]=pts[i];if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.closePath();if(color){c.fillStyle=color;c.fill()}if(outline){c.strokeStyle=outline;c.lineWidth=width;c.lineJoin='round';c.stroke()}}
function round(c,x,y,w,h,r){r=Math.max(0,Math.min(w/2,h/2,r));c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else{c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y)}c.closePath()}
function box(c,x,y,w,h,r,fill,stroke=null,sw=1){round(c,x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke()}}
function line(c,color,w,pts){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<pts.length;i++){let [x,y]=pts[i];i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
function ellipse(c,x,y,rx,ry,fill,stroke=null,sw=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}}
function grd(c,x,y,X,Y,...cs){let gr=c.createLinearGradient(x,y,X,Y);cs.forEach((cl,i)=>gr.addColorStop(i/(cs.length-1),cl));return gr}
function text(c,t,x,y,s,fill=WHITE,weight=700){c.fillStyle=fill;c.font=weight+' '+s+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)}
const snow=(c,x,y,w,h=5)=>{box(c,x,y,w,h,3,grd(c,0,y,0,y+h,WHITE,'#bbdce7'));line(c,'#fff',1.2,[[x+3,y+1],[x+w-3,y+1]])};
function softGround(c,w=31){ellipse(c,1,2,w,5.5,'#193c5b30');ellipse(c,1,0,w*.75,3.5,'#24445f2a')}
function lamp(c,x,y,r=5){ellipse(c,x,y,r+3,r+2,'#fff0b83d');ellipse(c,x,y,r,r,'#ffd372',INK,1);ellipse(c,x-.8,y-1,r*.57,r*.53,'#fff8da')}
function glass(c,x,y,w,h){box(c,x,y,w,h,4,grd(c,x,y,x+w,y+h,'#bfe8f0','#5588a5','#26425e'),INK,1.6);poly(c,'#e8fcff42',[[x+4,y+3],[x+w-2,y+3],[x+w-2,y+8],[x+7,y+h-3],[x+3,y+h-3]]);line(c,'#a6deed80',1,[[x+3,y+h-2],[x+w-3,y+h-2]])}
function striped(c,x,y,w,h,base='#e67e49',stripe='#fff1cf'){box(c,x,y,w,h,3,base,INK,1);c.save();round(c,x,y,w,h,3);c.clip();for(let n=-h;n<w+h;n+=20)poly(c,stripe,[[x+n,y+h],[x+n+8,y+h],[x+n+8+h,y],[x+n+h,y]]);c.restore()}
function badge(c,y,action){
 let conf=action==='jump'?['#12575f','#ecfffe']:action==='duck'?['#254f8b','#edf7ff']:['#a94d38','#fff3d6'];
 const b=y-5;ellipse(c,0,b+1,14,12,'#20395235');box(c,-12,b-11,24,20,9,conf[0],conf[1],1.4);
 let col=conf[1];if(action==='jump')line(c,col,2.6,[[0,b+4],[0,b-6],[-4,b-2],[0,b-6],[4,b-2]]);else if(action==='duck')line(c,col,2.6,[[0,b-6],[0,b+4],[-4,b],[0,b+4],[4,b]]);else{
 line(c,col,2,[[0,b-1],[-7,b-1],[-3,b-5],[-7,b-1],[-3,b+3]]);
 line(c,col,2,[[0,b-1],[7,b-1],[3,b-5],[7,b-1],[3,b+3]])}
 poly(c,conf[0],[[-3,b+8],[3,b+8],[0,b+12]]);
}
function transit(c,p,type){
 let isTram=type==='tram',isVan=type==='deliveryvan',w=isVan?31:35,h=isTram?116:isVan?89:107,t=-h;
 softGround(c,36);box(c,-w+1,-22,11,24,5,'#26374a');box(c,w-12,-22,11,24,5,'#26374a');
 if(isTram){line(c,'#3b5060',2,[[-19,t+9],[-11,t-2],[4,t-10],[14,t-1],[25,t+9]]);line(c,'#ecf9ff',1.5,[[-2,t-10],[17,t-10]])}
 // Shadow-side and a gently curved snow roof; window band, bumper and lights.
 box(c,-w,t,w*2,h,9,grd(c,-w,t,w,t,p.accent,p.bus,p.accent),INK,2);
 poly(c,'#2f52684a',[[w-9,t+6],[w-2,t+12],[w-2,-10],[w-9,-4]]);
 box(c,-w+4,t+3,w*2-8,16,6,p.trim);snow(c,-w+6,t,2*w-12,6);
 box(c,-w+8,t+14,w*2-16,14,3,'#1c3443',INK,1);
 if(isVan){text(c,'ДОСТАВКА',0,t+21,7.3,'#ffecae')}else{text(c,p.route,-w+17,t+21,11,'#ffd66a',800);text(c,isTram?p.metro:'МІСТО',11,t+21,7.4,'#ebdfb9',800)}
 glass(c,-w+7,t+31,2*w-14,isVan?29:38);
 line(c,'#daf0f4',2.2,[[0,t+33],[0,t+(isVan?58:67)]]);
 line(c,'#20374a',2,[[-w+13,t+57],[-1,t+42]]);
 line(c,'#20374a',1.6,[[w-13,t+57],[4,t+43]]);
 box(c,-w+4,-30,2*w-8,7,1,p.trim);
 if(isVan){box(c,-14,-21,28,11,3,'#3c5061');for(let i=0;i<4;i++)line(c,'#8db0b8',1,[[-11,-19+i*2],[11,-19+i*2]])}else{box(c,-10,-23,20,6,2,p.accent);text(c,isTram?'ЕЛЕКТР':'МІСЬКИЙ',0,-20,5.8,WHITE)}
 lamp(c,-w+10,-17,5);lamp(c,w-10,-17,5);
 box(c,-w+5,-7,2*w-10,7,3,grd(c,0,-7,0,0,'#5e7481','#24394a'),INK,1);box(c,-8,-8,16,5,1,'#e0e6e8');
 return t-(isTram?12:0)
}
function bench(c){softGround(c,31);
 line(c,'#263e50',5,[[-22,-10],[-24,0]]);line(c,'#263e50',5,[[22,-10],[24,0]]);
 line(c,'#314e64',3,[[-26,-39],[-29,-11],[-20,-4]]);line(c,'#314e64',3,[[26,-39],[29,-11],[20,-4]]);
 box(c,-28,-37,56,22,3,grd(c,-23,-37,20,-15,'#bd835a','#82533f'),INK,1);for(let i=0;i<3;i++)line(c,'#d9ac76',1.4,[[-25,-33+i*6],[25,-33+i*6]]);
 poly(c,'#ad7950',[[-30,-16],[30,-16],[27,-10],[-27,-10]],INK,1);box(c,-27,-10,54,5,2,'#6b493d');snow(c,-29,-40,58,6);snow(c,-27,-18,53,4);return -41
}
function scooter(c){softGround(c,29);for(let x of [-22,21]){ellipse(c,x,-5,8,8,'#263a4b',INK,1);ellipse(c,x,-5,3.5,3.5,'#88a5b7');}
 poly(c,'#3caaa8',[[-26,-12],[16,-12],[23,-7],[17,-3],[-26,-5]],INK,1.5);
 line(c,'#2f6f77',7,[[21,-7],[26,-40]]);line(c,'#7be1d0',2,[[22,-11],[26,-39]]);
 line(c,'#283d52',5,[[16,-40],[36,-40]]);line(c,'#7a8b97',1,[[18,-41],[34,-41]]);
 lamp(c,28,-34,2.5);box(c,-24,-11,10,3,1,'#e48b70');return -42
}
function cafe(c){softGround(c,32);line(c,'#684b40',6,[[0,-29],[0,-5]]);ellipse(c,0,-3,15,4,'#253a4c');
 ellipse(c,0,-28,31,7,'#a46f49',INK,1.4);ellipse(c,0,-30,29,6,'#e0b583');snow(c,-22,-35,44,4);
 box(c,-11,-46,17,14,4,'#f9e6bd',INK,1);ellipse(c,-2,-46,8,3,'#5e3a29');ellipse(c,9,-40,5,4,null,'#f8e3be',2);box(c,-23,-38,8,9,1,'#bd514e');
 return -49
}
function sled(c){softGround(c,28);
 for(let x of [-20,19]){line(c,'#574135',4,[[x-4,-2],[x+13,-2],[x+18,-9]]);line(c,'#9aacbd',1.5,[[x-3,-2],[x+10,-2]])}
 line(c,'#584132',4,[[-19,-4],[-19,-16]]);line(c,'#584132',4,[[19,-4],[19,-16]]);
 poly(c,'#bc7c51',[[-29,-22],[21,-22],[29,-12],[-26,-12]],INK,1.5);
 for(let i=0;i<4;i++)line(c,'#e0b981',1.4,[[-25,-20+i*2],[22+i,-20+i*2]]);
 line(c,'#c1544e',2,[[24,-17],[31,-28],[37,-29]]);return -30
}
function crate(c,x,y,w,h,p='#ca9462',fruit=false){poly(c,'#e2b47f',[[x,y],[x+7,y-6],[x+w+6,y-6],[x+w,y]],INK,1);
 poly(c,'#976348',[[x+w,y],[x+w+6,y-6],[x+w+6,y+h-5],[x+w,y+h]],INK,1);
 box(c,x,y,w,h,1,p,INK,1);for(let i=6;i<h;i+=7)line(c,'#704c397e',1,[[x+2,y+i],[x+w-2,y+i]]);
 if(fruit){for(let i=0;i<4;i++)ellipse(c,x+5+i*(w-10)/3,y-6,4.5,4.8,['#e9a343','#f3b850','#d87c3d','#e6924b'][i],INK,.6)}
 else{poly(c,'#e9c790',[[x+3,y+2],[x+7,y+2],[x+w-4,y+h-4],[x+w-8,y+h-4]],'#987356',.6)}
}
function boxes(c,fruit){softGround(c,30);crate(c,-28,-35,53,35,'#b97c4d',fruit);crate(c,-20,-52,36,17,'#d29b65',fruit);return fruit?-63:-58}
function cart(c,market){softGround(c,33);for(let x of [-22,22]){ellipse(c,x,-3,7,7,'#243a4d',INK,1.4);ellipse(c,x,-3,3,3,'#a9c3cf')}
 box(c,-30,-33,60,28,4,grd(c,-30,-33,30,-5,'#b8ccd2','#7995a6'),INK,1.8);
 for(let i=-23;i<24;i+=8)line(c,'#d7e7ec',1.4,[[i,-30],[i,-8]]);
 line(c,'#2c4b60',3,[[29,-30],[33,-40],[37,-40]]);
 crate(c,-22,-50,40,17,'#c58c58',market);
 if(market){box(c,-26,-57,51,5,2,'#b3544e');for(let i=-20;i<25;i+=13)box(c,i,-57,6,5,0,'#f5ebcf')}return market?-59:-58
}
function human(c,p,crowd){softGround(c,crowd?34:22);let people=crowd?[[-21,.86,p.coat],[18,.88,'#457e80'],[-2,1.0,'#a45f79']]:[[0,1.0,p.coat]];
 for(let [x,s,coat] of people){c.save();c.translate(x,0);c.scale(s,s);
 line(c,'#263c50',9,[[-6,-27],[-9,-2]]);line(c,'#334b5b',9,[[6,-27],[11,-2]]);
 box(c,-15,-7,12,8,3,'#1f394a');box(c,7,-7,13,8,3,'#22384a');
 line(c,coat,10,[[-10,-51],[-17,-28]]);line(c,coat,10,[[10,-51],[15,-30]]);
 box(c,-15,-58,30,38,7,grd(c,-15,0,15,0,'#dfbdaf',coat,'#465464'),INK,1.3);
 for(let i=0;i<3;i++)line(c,'#fff5e22b',1,[[-10,-48+i*8],[11,-48+i*8]]);
 line(c,'#354653',1.5,[[0,-55],[0,-23]]);
 ellipse(c,0,-67,10,12,'#e7b59a',INK,1.1);ellipse(c,-4,-67,1.3,1.4,INK);ellipse(c,4,-67,1.3,1.4,INK);line(c,'#784c46',1,[[-2,-62],[2,-62]]);
 box(c,-12,-81,24,12,6,'#e8c46f',INK,1.4);box(c,-12,-74,24,5,2,'#8d6454');
 box(c,-11,-59,22,6,3,'#b24455');box(c,8,-56,5,13,2,'#b24455');
 if(!crowd){box(c,-24,-31,15,18,2,'#bd534e',INK,1.2);line(c,'#f0d4a8',1.5,[[-21,-32],[-21,-39],[-13,-39],[-13,-32]])}
 c.restore()}return -83
}
function barrier(c,roadworks=false){softGround(c,35);
 if(roadworks){for(let x of [-25,25]){poly(c,'#e47742',[[x-11,0],[x+11,0],[x+4,-26],[x-4,-26]],INK,1);box(c,x-7,-12,14,5,0,'#fff1d7');box(c,x-13,-2,26,4,1,'#3f5968')}}
 else{line(c,'#344b60',6,[[-21,-37],[-25,0]]);line(c,'#344b60',6,[[21,-37],[25,0]])}
 striped(c,-35,-48,70,30,'#db7543','#fff1ce');
 box(c,-34,-49,68,4,2,'#f7b679');lamp(c,-24,-51,4);lamp(c,24,-51,4);
 if(roadworks){box(c,-15,-40,30,13,3,'#e7eff4',INK,1);text(c,'РЕМОНТ',0,-33,6.3,INK,800)}return -56
}
function metro(c){softGround(c,36);
 box(c,-34,-38,68,38,4,grd(c,-34,-38,34,0,'#9bb7c5','#55778f'),INK,1.6);box(c,-26,-35,52,35,1,'#345368');
 for(let i=0;i<5;i++){box(c,-24+i,-31+i*6,48-i*2,4,0,['#c5dfeb','#b9cfda'][i%2]);line(c,'#24445a',1,[[-22+i,-27+i*6],[22-i,-27+i*6]])}
 line(c,'#b2d0db',3,[[-30,-1],[-30,-47],[-24,-47]]);line(c,'#b2d0db',3,[[30,-1],[30,-47],[24,-47]]);
 line(c,'#324b60',5,[[0,-40],[0,-84]]);box(c,-14,-84,28,27,5,grd(c,0,-84,0,-57,'#69c59d','#32876a'),INK,1.5);text(c,'М',0,-70,20);snow(c,-14,-86,28,4);return -88
}
function fir(c){softGround(c,29);box(c,-4,-16,8,17,2,'#78543f');for(let i=0;i<3;i++){let y=-78+i*18,w=14+i*7;
 poly(c,grd(c,-w,y,w,y,'#3b625e','#588b78','#285b55'),[[0,y-10],[-w,y+24],[w,y+24]],INK,1);
 poly(c,'#dfedf1',[[0,y-10],[-w*.46,y+7],[-w*.12,y+4],[w*.3,y+9],[w*.54,y+7]]);
 }for(let [x,y] of [[-10,-43],[12,-30],[-6,-17],[5,-59],[1,-35]])ellipse(c,x,y,2.8,2.8,'#f9c56c');
 return -89
}
function bollard(c){softGround(c,28);for(let x of [-19,19]){ellipse(c,x,0,11,3,'#354d60');box(c,x-6,-34,12,34,4,grd(c,x-6,-34,x+6,-34,'#dfb378','#b07a39','#7c592d'),INK,1.3);box(c,x-6,-24,12,5,1,'#ffefba');snow(c,x-6,-35,12,5)}
 line(c,'#5a6a73',2.6,[[-18,-23],[-7,-14],[8,-14],[18,-23]]);for(let i=-14;i<18;i+=6)ellipse(c,i,-17+(Math.abs(i)<10?3:0),2.1,1.5,null,'#b5b4a6',1);
 return -38
}
function bank(c){softGround(c,35);
 poly(c,grd(c,0,-31,0,0,'#f4fcff','#bdd9e8','#8caabd'),[[-34,-2],[-36,-14],[-27,-20],[-16,-26],[-3,-37],[10,-33],[20,-24],[29,-22],[35,-12],[39,-2]],'#7496ae',1.3);
 line(c,'#f8fdff',3,[[-29,-14],[-15,-20],[-3,-29],[10,-26],[21,-17]]);
 line(c,'#a2c8db',2,[[-26,-4],[-15,-9],[-3,-7],[9,-10],[28,-6]]);
 for(let [x,y] of [[-24,-17],[-13,-18],[2,-21],[16,-16],[26,-11]])ellipse(c,x,y,2,1.4,'#ffffffbd');
 return -38
}
function puddle(c){softGround(c,34);ellipse(c,0,-3,35,9,'#d9f6ff', '#416986',1.6);ellipse(c,0,-3,28,6,grd(c,-25,-8,23,-1,'#53718c','#2e506d','#86becd'));
 line(c,'#d5f6ff',1.4,[[-24,-3],[-13,-6],[-4,-4],[12,-6],[24,-3]]);
 line(c,'#a2d9ee',.9,[[-12,1],[-5,-2],[2,0],[13,-2],[20,0]]);
 ellipse(c,-19,-5,3,1,'#edf9ff');return -14
}
function overhead(c,type,p){softGround(c,33);let y=type==='icicles'?-82:-72;
 for(let x of [-32,32]){box(c,x-4,-6,8,7,2,'#354d62');box(c,x-2.6,y,5.2,-y-5,2,grd(c,x-3,y,x+3,y,'#a7c3d3','#526b80'),INK,1)}
 if(type==='cables'){
  line(c,'#27394b',5,[[-33,y],[-16,y+5],[0,y+8],[16,y+4],[33,y]]);
  for(let x of [-20,1,22]){poly(c,'#e9b751',[[x-6,y+3],[x+6,y+4],[x+5,y+17],[x-6,y+17]],INK,1);line(c,'#fff2bf',2,[[x-4,y+7],[x+4,y+13]])}
 }else if(type==='icicles'){
  poly(c,p.accent,[[-36,y-5],[34,y-5],[30,y+10],[-32,y+10]],INK,1.5);snow(c,-35,y-8,68,6);
  for(let i=0;i<7;i++){let x=-29+i*9,h=[14,24,19,27,15,24,18][i];poly(c,grd(c,x,y+8,x+8,y+8,'#e7fbff','#75b4d4'),[[x,y+8],[x+8,y+8],[x+3,y+8+h]],'#8abcd4',.7)}
 }else{
  striped(c,-35,y,70,18,'#d69f47','#fff2ce');if(type==='signboard'){
   box(c,-29,y-9,58,28,4,p.accent,INK,1.4);text(c,'ОБЕРЕЖНО',0,y-2,7.3);text(c,'ВИВІСКА',0,y+9,8.2,'#ffebbe');
  }else{
   for(let i=-26;i<30;i+=13)ellipse(c,i,y+9,2,2,'#fff7d2');lamp(c,-27,y-3,3);lamp(c,27,y-3,3)
  }
 }return y-(type==='signboard'?10:type==='icicles'?9:4)
}
const actions={bench:'jump',scooter:'jump',cafe:'jump',fruit:'jump',sled:'jump',bollard:'jump',snowbank:'jump',puddle:'jump',bar:'duck',cables:'duck',signboard:'duck',icicles:'duck'};
const types=['tram','bench','scooter','bar','cafe','cart','metro','barrier','box','fruit','sled','tree','person','crowd','bollard','snowbank','cables','deliveryvan','puddle','marketcart','signboard','roadworks','bus','icicles'];
function render(c,type,city,action){
 const p=PALETTES[city]||PALETTES[0];let top;
 switch(type){
 case'tram':case'bus':case'deliveryvan':top=transit(c,p,type);break;
 case'bench':top=bench(c);break;case'scooter':top=scooter(c);break;case'cafe':top=cafe(c);break;case'sled':top=sled(c);break;
 case'box':case'fruit':top=boxes(c,type==='fruit');break;case'cart':case'marketcart':top=cart(c,type==='marketcart');break;
 case'person':case'crowd':top=human(c,p,type==='crowd');break;case'barrier':case'roadworks':top=barrier(c,type==='roadworks');break;
 case'metro':top=metro(c);break;case'tree':top=fir(c);break;case'bollard':top=bollard(c);break;case'snowbank':top=bank(c);break;case'puddle':top=puddle(c);break;
 case'bar':case'cables':case'signboard':case'icicles':top=overhead(c,type,p);break;default:return false;
 }
 badge(c,top-7,action);return true
}
// Cache every static obstacle, including city-specific livery, with transparent pixels.
// Fallback direct draw in non-browser/native Canvas mocks; no assets fetched.
const cache=new Map(),SIZE={w:94,h:180,left:47,ground:168},DPR=2;
function surface(){try{if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(SIZE.w*DPR,SIZE.h*DPR);if(typeof document!=='undefined'){let v=document.createElement('canvas');v.width=SIZE.w*DPR;v.height=SIZE.h*DPR;return v}}catch(_){}return null}
function draw(c,opts={}){
 let type=opts.type;if(!types.includes(type))return false;
 let city=Number(opts.city)||0,a=opts.action;
 if(!['jump','duck','dodge'].includes(a))a=actions[type]||'dodge';
 let key=type+'|'+city+'|'+a,v=cache.get(key);
 if(v===undefined){v=surface();if(v){let cc=v.getContext('2d');if(cc){cc.scale(DPR,DPR);cc.translate(SIZE.left,SIZE.ground);render(cc,type,city,a)}else v=null}cache.set(key,v||null)}
 c.save();
 try{if(v)c.drawImage(v,-SIZE.left,-SIZE.ground,SIZE.w,SIZE.h);else render(c,type,city,a)}finally{c.restore()}
 return true
}
const api={draw,types:Object.freeze(types.slice()),actions:Object.freeze({...actions})};
if(typeof window!=='undefined'){window.NESE_HAZARDS=api;window.NESE_OBSTACLE=api}
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
