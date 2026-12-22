/* НЕСЕ! 0.8 — six individually sculpted Canvas characters.
   Game coordinates and collision remain owned by game.js. Local y=0 is the foot anchor. */
(function (root) {
"use strict";
const TAU=Math.PI*2, EDGE="#283546", LIGHT="#eff8ff", DARK="#233447";
const HERO=[
 // crown / shoulders / waist / hips / chest height / legs / hands / physique
 {coat:"#ed8a40",hat:"#efc34b",bag:"#355b83",boot:"#344756",skin:"#f2c7a5",hair:"#895939",pants:"#405b7b",headW:15.5,headH:16.2,jaw:.74,shoulder:19,waist:16,hip:16,body:39,legs:32,arm:30,limb:5.7,foot:10.1,neck:6.5,pace:1.06,shape:"round"},
 {coat:"#329a90",hat:"#e9d7ba",bag:"#8d5d44",boot:"#47394b",skin:"#dca580",hair:"#49322b",pants:"#40515e",headW:14.8,headH:16.9,jaw:.68,shoulder:16.8,waist:12.5,hip:17,body:44,legs:29,arm:29,limb:5.1,foot:10.0,neck:5.2,pace:.95,shape:"heart"},
 {coat:"#a9cd49",hat:"#304c64",bag:"#bfd94b",boot:"#314151",skin:"#bb835f",hair:"#392c29",pants:"#425667",headW:17.1,headH:15.6,jaw:.92,shoulder:22,waist:18,hip:17.8,body:40,legs:34,arm:33,limb:6.3,foot:11.1,neck:8,pace:1.17,shape:"square"},
 {coat:"#975cab",hat:"#ba7696",bag:"#8e496f",boot:"#483a54",skin:"#e9b89e",hair:"#b8bcc8",pants:"#64576e",headW:16.2,headH:15.4,jaw:.82,shoulder:19.6,waist:20,hip:21,body:43,legs:23,arm:26,limb:6.8,foot:10.3,neck:7,pace:.66,shape:"pear"},
 {coat:"#415b7b",hat:"#30445c",bag:"#355b83",boot:"#2d3d53",skin:"#e3ae95",hair:"#493d38",pants:"#425173",headW:13.7,headH:18.4,jaw:.59,shoulder:17.5,waist:13,hip:14,body:43,legs:40,arm:34,limb:4.9,foot:9.7,neck:5.6,pace:1.05,shape:"angular"},
 {coat:"#c3434c",hat:"#354e66",bag:"#763952",boot:"#344756",skin:"#dca378",hair:"#784a32",pants:"#343f56",headW:16.4,headH:16.0,jaw:.86,shoulder:25,waist:16.4,hip:17,body:40,legs:39,arm:34,limb:6.8,foot:11.4,neck:8.8,pace:1.34,shape:"strong"}
];
const tones=Object.create(null), portraitCache=new Map();
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function mix(a,b,k) {
 const key=a+"/"+b+"/"+k;if(tones[key])return tones[key];
 if(!/^#[0-9a-f]{6}$/i.test(a)||!/^#[0-9a-f]{6}$/i.test(b))return a;
 const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);
 let v=0;for(let sh of [16,8,0])v=(v<<8)|Math.round(((A>>sh)&255)*(1-k)+((B>>sh)&255)*k);
 return tones[key]="#"+v.toString(16).padStart(6,"0");
}
function shade(g,x,y,X,Y,c,hi=.25,lo=.35) {
 const p=g.createLinearGradient(x,y,X,Y);p.addColorStop(0,mix(c,"#fff1d8",hi));p.addColorStop(.38,c);p.addColorStop(.69,c);p.addColorStop(1,mix(c,DARK,lo));return p;
}
function fill(g,c,stroke=0,sc=EDGE) {
 g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=sc;g.lineWidth=stroke;g.lineCap="round";g.lineJoin="round";g.stroke()}
}
function path(g,a,c,e=0,sc=EDGE) {
 g.beginPath();for(let q of a){let [m,...v]=q;
 if(m==="M")g.moveTo(...v);else if(m==="L")g.lineTo(...v);else if(m==="Q")g.quadraticCurveTo(...v);else if(m==="C")g.bezierCurveTo(...v);else if(m==="Z")g.closePath();}
 fill(g,c,e,sc)
}
function ell(g,x,y,w,h,c,edge=0,angle=0) {
 g.beginPath();g.ellipse(x,y,Math.max(.01,w),Math.max(.01,h),angle,0,TAU);fill(g,c,edge)
}
function rr(g,x,y,w,h,r,c,e=0) {
 if(w<=0||h<=0)return;
 r=Math.min(r,w/2,h/2);g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else{
 g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
 }fill(g,c,e)
}
function line(g,c,w,...a) {
 g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
 g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.stroke();
}
function curve(g,c,w,x,y,a,b,C,D,u,v) {
 g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,C,D,u,v);g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.stroke()
}
function poly(g,a,c,e=0){path(g,[["M",...a.slice(0,2)],...Array.from({length:(a.length-2)/2},(_,i)=>["L",a[2+i*2],a[3+i*2]]),["Z"]],c,e)}
function boot(g,x,y,sgn,roll,d,front,grip,i) {
 g.save();g.translate(x,y);g.rotate(roll);let w=d.foot,b=i===3?11:i===5?12:10.5,y0=-11;
 const toe=front?sgn*2:sgn*1.4;
 path(g,[["M",-w*.66,y0],["Q",-w*.2,y0-2,w*.68,y0],["L",w*.74,-6],["Q",w+toe*.5,-2,w+toe,2],["Q",w+toe,5,w*.35+toe,5],["L",-w*.85+toe,5],["Q",-w-1,3,-w,-1],["Z"]],shade(g,-w,-10,w,5,d.boot,.30,.42),1.1);
 rr(g,-w-1+toe,3,w*2+1,b*.29,1.5,"#263748");line(g,"#dfeef1",.9,-w+toe,4.6,w+toe,4.6);
 if(front){for(let j=0;j<3;j++)line(g,"#dceaf1",.8,-w*.42,-6+j*2,w*.47,-6+j*2)}
 else{rr(g,-w*.58,-9,w*1.15,5,2,mix(d.boot,LIGHT,.24));line(g,"#c3e1e8",.95,-w*.35,-8,w*.31,-8)}
 if(i===5)line(g,"#f4dfcc",1.4,-w*.7,1,w*.7,1);
 if(grip)for(let j=-1;j<=1;j++)line(g,LIGHT,.85,j*w*.57,6,j*w*.57,8.5);
 g.restore();
}
function leg(g,p1,p2,p3,d,i,sgn,front,grip,rot) {
 let [x,y]=p1,[kx,ky]=p2,[bx,by]=p3,w=d.limb;
 g.save();
 // Long trousers have tapered shins and a soft knee, rather than rigid sticks.
 line(g,EDGE,w*2+2,x,y,kx,ky,bx,by-7);
 line(g,shade(g,x-w,y,bx+w,by,d.pants,.24,.40),w*2,x,y,kx,ky,bx,by-7);
 line(g,mix(d.pants,LIGHT,.32),i===5?1.9:.85,x+sgn*w*.68,y+2,kx+sgn*w*.62,ky,bx+sgn*w*.61,by-9);
 curve(g,"#1a293b50",.75,kx-w*.55,ky,kx-1,ky+2,kx+1,ky+2,kx+w*.54,ky+1);
 boot(g,bx,by,sgn,rot,d,front,grip,i);g.restore()
}
function arm(g,a,b,h,d,i,sgn,front) {
 const w=d.limb+.4, [x,y]=a,[kx,ky]=b,[hx,hy]=h;
 line(g,EDGE,w*2+2,x,y,kx,ky,hx,hy);
 line(g,shade(g,x-w,y,hx+w,hy,d.coat,.28,.42),w*2,x,y,kx,ky,hx,hy);
 line(g,mix(d.coat,LIGHT,.36),1.05,x-2.9,y+2,kx-3,ky);
 if(i===2||i===5){line(g,i===2?"#edf5bb":"#f1e9d3",2,kx-w*.75,ky+.8,kx+w*.68,ky+2.5)}
 line(g,mix(d.coat,DARK,.32),w*1.85,hx,hy-1,hx,hy+1);
 let mitt=i===3?"#e2c5da":i===1?"#724d44":i===5?"#e6e1cf":i===2?"#304752":mix(d.boot,LIGHT,.19);
 ell(g,hx,hy+2.7,w*.78,w*.98,shade(g,hx-w,hy-1,hx+w,hy+w,mitt,.30,.31),1.05,sgn*.10);
 ell(g,hx-sgn*w*.52,hy+1,w*.38,w*.48,mix(mitt,LIGHT,.13));
}
function torso(g,d,i,front,top,hip,coatId) {
 let sh=d.shoulder,wa=d.waist,hw=d.hip, chest=top+(hip-top)*.4, waistY=top+(hip-top)*.72,
 hem=hip+4+(i===1?3:i===3?5:0), collar=i===3?4:0;
 path(g,[["M",-sh+3,top+2],["Q",-sh-6,top+8,-sh-2,top+19],
 ["Q",-wa-1,chest,-wa,waistY],["Q",-hw-1,hem-8,-hw+1,hem],
 ["Q",0,hem+3,hw-1,hem],["Q",hw+2,hem-8,wa,waistY],
 ["Q",wa+1,chest,sh+2,top+19],["Q",sh+5,top+8,sh-3,top+2],
 ["Q",0,top-4,-sh+3,top+2],["Z"]],shade(g,-sh-4,top,sh+4,hem,d.coat,.30,.43),1.35);
 curve(g,"#f7fbfa91",1.2,-sh+1,top+10,-sh*.68,top+1,-9,top+1,-6,top+2);
 curve(g,"#1d334e5d",1,sh-5,top+10,wa+1,chest,wa-3,waistY,hw-4,hem-2);
 if([0,2,5].includes(i)){for(let j=1;j<=3;j++){
  let yy=top+8+(hem-top-8)*(j/4),w=sh+(hw-sh)*j/4-2;
  curve(g,"#152e4238",1,-w,yy,-w*.21,yy+2.4,w*.3,yy+2.4,w,yy);
  curve(g,"#f1fbf420",.6,-w,yy+1.2,-w*.21,yy+3,w*.3,yy+3,w,yy+1.2);
 }}
 else if(i===3){curve(g,"#e5c7e180",1.2,-hw+1,waistY,-4,waistY+4,4,waistY+3,hw-1,waistY);curve(g,"#1e32464d",.8,-hw+5,hem-2,-hw+4,waistY,-wa+5,chest,-sh+7,top+8)}
 else{curve(g,"#e5f6f341",1,-hw+3,hem-4,-wa+4,waistY,-wa+1,chest,-sh+5,top+10)}
 if(coatId==="redcoat"){rr(g,-hw+1,hem-6,(hw-1)*2,7,3,"#fff1dc");if(front)line(g,"#fff1dc",3.2,0,top+4,0,hem-5)}
 else if(coatId==="elf"){poly(g,[-sh+4,top+5,sh-4,top+5,sh-4,top+12,9,top+17,3,top+11,-4,top+17,-sh+4,top+12],"#e1efdb")}
 else if(coatId==="goldcoat"||coatId==="icecoat"){poly(g,[-sh+3,top+11,-sh+1,top+19,0,top+26,sh-1,top+19,sh-3,top+11,0,top+18],coatId==="goldcoat"?"#ffdf8e88":"#e0fbffc0")}
 if(front){
  line(g,"#243449cc",1.2,0,top+7,0,hem-5);line(g,"#eff8f7",1,1,top+12,1,top+15);
  for(let side of [-1,1])line(g,"#203544a2",1.25,side*(hw-6),hem-16,side*(hw-4),hem-9);
  if(i===3){for(let j=0;j<3;j++)ell(g,0,top+15+j*10,1.8,1.8,"#f5e6ce",.5)}
  if(i===5)poly(g,[-sh+3,top+7,-sh+9,top+7,-wa+7,hem-1,-hw+3,hem-1],"#f6f1e7c8");
 }else if(i===5){
  poly(g,[-sh+3,top+9,-sh+4,top+19,0,top+17,sh-4,top+23,sh-2,top+14,0,top+11],"#f5f1e9d9");
 }
 const nc=i===3?10:d.neck+3;
 rr(g,-nc,top-5+collar,nc*2,8,3.5,shade(g,-nc,top-4,nc,top+4,d.coat,.33,.36),.9)
}
function strap(g,a,color,w=3) {line(g,EDGE,w+1.15,...a);line(g,color,w,...a);line(g,mix(color,LIGHT,.17),.75,...a)}
function backpack(g,d,i,top,hip,front,o) {
 const y=top+7,h=hip-y+1;
 if(front){
  if([0,2,4].includes(i)||o.bag){strap(g,[-d.shoulder*.64,top+4,-d.shoulder*.72,top+16,-d.waist*.68,hip-4],d.bag);strap(g,[d.shoulder*.64,top+4,d.shoulder*.72,top+16,d.waist*.68,hip-4],d.bag)}
  if(i===1){path(g,[["M",-10,top+16],["L",10,top+16],["L",16,hip+4],["Q",0,hip+5,-16,hip+4],["Z"]],shade(g,-14,top+15,14,hip,"#d6b995"),1);line(g,"#e1c8a5",2.4,-8,top+5,-8,top+17);line(g,"#e1c8a5",2.4,8,top+5,8,top+17);rr(g,-9,hip-12,18,8,2,"#b99278")}
  return
 }
 if(i===2){
  const w=20;path(g,[["M",-w,top+11],["L",-w+5,top+5],["L",w-3,top+5],["L",w+3,top+11],["L",w+1,hip],["L",-w,hip],["Z"]],shade(g,-w,y,w+3,hip,d.bag,.34,.45),1.5);
  poly(g,[-w,top+11,-w+5,top+5,w-3,top+5,w+3,top+11],mix(d.bag,LIGHT,.42),.7);poly(g,[w-4,top+12,w+3,top+11,w+1,hip,w-4,hip],mix(d.bag,DARK,.34),.75);
  rr(g,-w+3,y+6,w*2-8,6,1.4,"#f3f6cf",.5);line(g,"#213444a0",1,-w+3,hip-8,w-6,hip-8);
  let cy=y+h*.58;poly(g,[-2,cy-7,4,cy-7,1,cy-1,5,cy-1,-3,cy+9,-1,cy+2,-6,cy+2],"#435b42");
 }else if(i===0||o.bag){
  const w=i===4?12:14.5;
  strap(g,[-d.shoulder*.62,top+2,-d.shoulder*.78,top+14,-w+4,hip],d.bag,2.5);strap(g,[d.shoulder*.62,top+2,d.shoulder*.78,top+14,w-4,hip],d.bag,2.5);
  rr(g,-w,y,w*2,h,6.5,shade(g,-w,y,w,hip,d.bag,.30,.45),1.25);rr(g,-w+3,y+4,w*2-6,h*.53,4,mix(d.bag,LIGHT,.14));rr(g,-w+3,hip-h*.33,w*2-6,h*.32,4,shade(g,-w,hip-12,w,hip,d.bag,.26,.25),.9);
  curve(g,"#d6edf3",.85,-w+5,y+4,-4,y-1,4,y-1,w-5,y+4);line(g,"#dceff1",.8,w-6,hip-9,w-6,hip-6);
  poly(g,[-3,y+13,0,y+9,3,y+13,0,y+17],"#f6bd7c");
 }else if(i===1){strap(g,[-13,top+5,12,hip-1],"#d2b28e",2.3);strap(g,[13,top+5,-12,hip-1],"#d2b28e",2.3);line(g,"#d7b28b",2.4,-15,hip-6,15,hip-6)}
 else if(i===4){
  strap(g,[-12,top+5,-3,top+12,5,hip-5,13,hip-5],"#8398b7",2.5);
  rr(g,-3,hip-17,27,16,3,shade(g,-3,hip-18,25,hip,d.bag,.31,.40),1.2);rr(g,-2,hip-17,24,8,2,mix(d.bag,LIGHT,.14));line(g,"#c4dfeb",1,2,hip-10,21,hip-10);rr(g,9,hip-10,3,4,.8,"#cbe2e8");
 }
}
function hairMass(g,d,i,front,y) {
 const w=d.headW,h=d.headH,hair=d.hair;
 if(i===1){
  // Two different braided silhouettes, tips still visible with an equipped hat.
  for(const s of [-1,1]){
   let xx=s*(w-1.4);
   path(g,[["M",xx,y-4],["Q",xx+s*5,y+1,xx+s*3,y+11],["Q",xx+s*5,y+24,xx+s*.5,y+30],["Q",xx-s*4,y+27,xx-s*2,y+17],["Q",xx-s*5,y+5,xx,y-4],["Z"]],shade(g,xx-5,y,xx+5,y+29,hair,.31,.47),.9);
   for(let j=0;j<5;j++){let yy=y+8+j*4;curve(g,"#b07c5f75",.9,xx-s*1,yy,xx+s*4,yy+1,xx+s*3,yy+4,xx-s*.6,yy+5)}
   rr(g,xx-2.5,y+25,5,2.8,1,"#d3a36d");
  }
 }
 if(i===3){
  // Silver nape and an unmistakable soft bun beneath the scarf.
  ell(g,0,y+14,w*.56,6.2,shade(g,-w*.6,y+8,w*.5,y+20,hair,.35,.33),.7);
  for(let k=-1;k<=1;k++)curve(g,"#edf1faad",.8,k*4-3,y+12,k*4,y+8,k*4+4,y+15,k*4+1,y+18);
 }
 if(i===4&&!front){for(let k=0;k<6;k++){let x=-w+2+k*(w*2-4)/5;ell(g,x,y-9+(k%2)*2.8,4.8,6.4,shade(g,x-4,y-14,x+5,y-2,hair,.20,.48),.65)}}
}
function head(g,d,i,front,y,o,roll) {
 g.save();g.translate(front?0:roll*3,y);
 const w=d.headW,h=d.headH,j=d.jaw, ch=w*j, skin=d.skin,hair=d.hair;
 // Sculpted skull path: broad forehead, differently angled lower face, jaw, and chin.
 const upper=-h*.88,low=h*.86,cheek=h*.31,backSkin=mix(skin,"#86584b",.13);
 hairMass(g,d,i,front,0);
 if(i!==3){ell(g,-w*.93,h*.15,3.3,h*.28,shade(g,-w-3,-2,-w+3,h*.4,skin,.24,.34),.75);ell(g,w*.93,h*.15,3.3,h*.28,shade(g,w-3,-2,w+3,h*.4,skin,.18,.35),.75)}
 let skull=[["M",0,upper],["C",-w*.76,upper-1,-w*.99,-h*.56,-w,-h*.05],
 ["Q",-w*1.04,cheek,-ch,low*.76],["Q",-ch*.46,low*1.11,0,low*1.05],
 ["Q",ch*.46,low*1.11,ch,low*.76],["Q",w*1.04,cheek,w,-h*.05],
 ["C",w*.99,-h*.56,w*.76,upper-1,0,upper],["Z"]];
 let flesh=shade(g,-w,-h,w,h,front?skin:backSkin,.33,.26);
 path(g,skull,flesh,1.1);
 // Nape/sideburns visible in every rear character despite winter hats.
 if(!front){
  path(g,[["M",-w*.88,-h*.28],["Q",-w*.72,-h*.96,0,-h*.90],["Q",w*.9,-h*.86,w*.9,-h*.25],["Q",w*.73,h*.4,w*.40,h*.5],["Q",0,h*.2,-w*.45,h*.53],["Q",-w*.79,h*.32,-w*.88,-h*.28],["Z"]],shade(g,-w,-h,w,h*.6,hair,.26,.45),.8);
  if([0,4].includes(i)){for(let k=0;k<5;k++){let xx=-w*.6+k*w*.3;curve(g,"#ffe4c65c",.9,xx,-h*.25,xx-2,-h*.1,xx+2,h*.08,xx-1,h*.24)}}
  if(i===2||i===5){for(let k=0;k<7;k++)line(g,mix(hair,skin,.28),.78,-w*.52+k*w*.17,h*.21,-w*.48+k*w*.17,h*.33)}
 }else{
  // Individual forelocks. Hat covers the upper portion but doesn't homogenize the face.
  if(i===0){for(let k=0;k<4;k++)ell(g,-w*.65+k*w*.36,-h*.57+(k%2)*2,4.7,5.4,shade(g,-w,-h,w,-h*.25,hair,.28,.35),.6)}
  if(i===1)path(g,[["M",-w*.87,-h*.4],["Q",-w*.6,-h*.96,w*.68,-h*.60],["Q",w*.2,-h*.18,-w*.25,-h*.42],["Q",-w*.65,-h*.13,-w*.87,-h*.12],["Z"]],shade(g,-w,-h,w,0,hair,.36,.43),.65)
  if(i===2)poly(g,[-w*.82,-h*.55,w*.8,-h*.55,w*.71,-h*.28,0,-h*.34,-w*.65,-h*.17],hair);
  if(i===4)for(let k=0;k<5;k++)ell(g,-w*.67+k*w*.34,-h*.58+(k%2)*2.5,4.9,6.1,shade(g,-w,-h,w,-h*.2,hair,.28,.43),.65);
  if(i===5)poly(g,[-w*.78,-h*.5,-w*.4,-h*.75,w*.65,-h*.68,w*.79,-h*.31,w*.13,-h*.42,-w*.65,-h*.2],hair)
 }
 const hatId=o.hatId;
 if(hatId==="santa"){
  path(g,[["M",-w-2,-h*.32],["Q",-w*.8,-h*1.3,3,-h*1.65],["Q",15,-h*1.82,24,-h*.73],["L",17,-h*.43],["Q",10,-h*1.02,7,-h*1.09],["L",w+1,-h*.35],["Z"]],shade(g,-w,-h*1.5,w,-h*.3,d.hat,.32,.46),1.15);
  ell(g,24,-h*.69,4.8,5.2,"#fff4df",.9);rr(g,-w-2,-h*.61,w*2+4,6.8,2.8,"#fff2de",.8)
 }else if(i===3&&!hatId){
  path(g,[["M",-w-3,-h*.12],["C",-w-5,-h*1.24,w+4,-h*1.28,w+4,-h*.10],
   ["Q",w+4,h*.62,w*.58,h*.92],["L",w*.28,h*.57],["Q",w*.85,h*.22,w*.72,-h*.21],
   ["Q",0,-h*.70,-w*.74,-h*.20],["Q",-w*.86,h*.19,-w*.3,h*.64],["L",-w*.56,h*.98],["Q",-w-2,h*.68,-w-3,-h*.12],["Z"]],shade(g,-w,-h,w,h,d.hat,.31,.44),1.05);
  poly(g,[-6,h*.77,0,h*.99,6,h*.72,10,h*1.20,0,h*1.12,-9,h*1.27],mix(d.hat,DARK,.20),.7);
  for(let k=-2;k<=2;k++){let xx=k*w*.31,yy=-h*.79+Math.abs(k)*1.6;poly(g,[xx,yy,xx+1.9,yy+2,xx,yy+4,xx-1.9,yy+2],"#f7d5ccbe")}
 }else if(i===4&&!hatId){
  curve(g,"#273746",3.8,-w-2,2,-w-4,-h*1.33,w+4,-h*1.33,w+2,2);
  rr(g,-w-5,-3,6.7,13.3,2.7,shade(g,-w-5,-4,-w+2,9,d.hat,.31,.38),.9);rr(g,w-2,-3,6.7,13.3,2.7,shade(g,w-2,-4,w+5,9,d.hat,.29,.39),.9);
  line(g,"#8bd8de",1.2,-w-3,1,-w-3,6);line(g,"#8bd8de",1.2,w+3,1,w+3,6);
 }else if(i===5&&!hatId){
  // Sport headband leaves haircut, broad temples and neck visible in silhouette.
  path(g,[["M",-w-1,-h*.46],["Q",0,-h*.78,w+1,-h*.46],["L",w+1,-h*.08],["Q",0,-h*.34,-w-1,-h*.08],["Z"]],shade(g,-w,-h*.6,w,0,d.hat,.31,.44),.95);
  curve(g,"#eaf0e9",1.1,-w+.1,-h*.38,-w*.15,-h*.62,w*.15,-h*.62,w-.1,-h*.38);
 }else {
  let brim=-h*(i===2?.31:.40), hw=w+1.3, hatTop=-h*(i===2?1.08:i===1?1.18:1.28);
  path(g,[["M",-hw,brim],["C",-hw*1.12,hatTop,hw*.95,hatTop,hw,brim],["Z"]],shade(g,-hw,hatTop,hw,brim,d.hat,.36,.43),1.12);
  if(i!==2||hatId){for(let k=-2;k<=2;k++){let xx=k*hw*.33;curve(g,"#32415c34",.7,xx*.6,hatTop+3,xx,hatTop+8,xx,brim-6,xx,brim-1)}}
  rr(g,-hw-1,brim-2,hw*2+2,5.8,2.1,shade(g,-hw,brim,hw,brim+4,d.hat,.24,.38),.8);
  for(let k=-4;k<=4;k++)line(g,"#23344540",.63,k*hw*.19,brim+.2,k*hw*.19,brim+2.4);
  if((i===0||i===1)&&!hatId||hatId==="bluehat"||hatId==="greenhat"){ell(g,-1,hatTop+3,4.9,5.1,shade(g,-6,hatTop-2,5,hatTop+7,d.hat,.35,.38),.85)}
  if(i===2&&!hatId){rr(g,4,brim-1,7,4,1,"#d5e3d8");line(g,"#3c5663",.75,5,brim+.8,10,brim+.8)}
 }
 if(front)face(g,d,i,o);
 else if(i===4){line(g,"#dceff2",1,-w-2,5,-w+2,7);line(g,"#dceff2",1,w+2,5,w-2,7)}
 g.restore()
}
function face(g,d,i,o){
 const w=d.headW,h=d.headH,skin=d.skin,hair=d.hair,eyeY=i===3?1:2,ex=w*.40,eyeW=i===0?2.25:i===1?2.4:i===4?1.9:2.1,eyeH=i===3?1.6:2.45;
 let stubble=[2,5].includes(i);
 if(stubble){path(g,[["M",-w*.75,5],["Q",-w*.6,11,0,h*.86],["Q",w*.6,11,w*.75,5],["L",w*.56,6.2],["Q",0,11,-w*.56,6.2],["Z"]],mix(skin,hair,i===2?.34:.45));}
 for(const s of [-1,1]){
  const x=s*ex;
  curve(g,i===3?"#8f858b":hair,i===5?1.9:1.25,x-3,eyeY-4.1,x-1,eyeY-5.7,x+1,eyeY-5.2,x+3,eyeY-3.8);
  ell(g,x,eyeY,eyeW+1.0,eyeH*.82,"#fff7ec");
  ell(g,x+s*.2,eyeY,eyeW*.79,eyeH,i===0?"#43677c":i===1?"#503f3a":i===3?"#597488":"#394a52");
  ell(g,x-.46,eyeY-.8,.74,.78,"#f9fbff");
  if(i===1){curve(g,"#594139",.9,x-2.7,eyeY-.8,x-1,eyeY-1.9,x+1.5,eyeY-2.0,x+2.8,eyeY-.7)}
  ell(g,s*w*.66,eyeY+4.8,i===3?3.2:2.5,1.65,mix(skin,"#ce6c65",.42));
  if(i===3){curve(g,"#a87a715b",.8,x-2.8,eyeY+3.6,x-.9,eyeY+4.8,x+1,eyeY+4.7,x+2.3,eyeY+3.6);line(g,"#a5777270",.55,s*w*.74,eyeY+1.4,s*w*.84,eyeY+2.7)}
  if(i===0||i===1)for(let k=0;k<2;k++)ell(g,s*(w*.51+k*2.1),eyeY+4.4+(k%2),.48,.52,"#a46958a8")
 }
 const nose=i===3?2.6:i===4?1.7:i===2?2.1:1.55;
 path(g,[["M",.0,eyeY-1],["Q",-nose*.4,eyeY+1.5,-nose,eyeY+4.2],["Q",0,eyeY+5.4,nose,eyeY+4.3],["L",.6,eyeY+1.5],["Z"]],mix(skin,"#b87462",.32));
 line(g,mix(skin,LIGHT,.49),.75,-.75,eyeY+.8,-1.1,eyeY+2.6);
 if(i===0||i===1)curve(g,"#a46861",1.1,-3.7,eyeY+8,-1.5,eyeY+10.2,1.9,eyeY+10.1,3.7,eyeY+7.6);
 else if(i===3){curve(g,"#9b625f",1,-4.4,eyeY+8,-1.5,eyeY+9.6,1.5,eyeY+9.4,4.2,eyeY+8);line(g,"#d09c89",.7,-2.7,eyeY+11,2.5,eyeY+11);for(let s of [-1,1])line(g,"#a6756a80",.7,s*5.7,eyeY+7.3,s*6.5,eyeY+10)}
 else{curve(g,"#814d4a",1.05,-3.3,eyeY+7.8,-.8,eyeY+8.8,1,eyeY+9.1,3.6,eyeY+7.4)}
 if(stubble){for(const s of [-1,1])for(let k=0;k<4;k++)ell(g,s*(4+k*1.7),eyeY+8-k*.45,.40,.48,"#4f3d384a")}
 if(i===3||i===4||o.goggles){
  const c=i===3?"#745e61":"#273b52",r=i===3?4.0:i===4?1.7:2.2,glw=eyeW+3.3;
  for(const s of [-1,1]){rr(g,s*ex-glw,eyeY-3.8,glw*2,7.8,r,o.goggles?"#87c9ec48":"#a9d5db1e",1.1);line(g,c,1.0,s*ex+glw*s,eyeY-1.3,s*w*.94,eyeY-2.1);line(g,"#f7fcff90",.62,s*ex-glw+1,eyeY-2.8,s*ex-glw+3,eyeY-2.8)}
  line(g,c,1.2,-ex+glw,eyeY-.4,ex-glw,eyeY-.4)
 }
}
function accessory(g,d,i,front,x,y,braking,airborne){
 if(i===1){
  const X=x+(front?4:2),Y=y+2;
  path(g,[["M",X-5,Y-6],["L",X+6,Y-6],["L",X+4,Y+7],["Q",X,Y+9,X-3,Y+7],["Z"]],shade(g,X-6,Y-5,X+6,Y+8,"#f4e2c5",.27,.32),.95);
  rr(g,X-6,Y-8,13,4,1.5,"#4a3a39",.6);rr(g,X-4,Y,8,4,1,"#ba8870");
 }else if(i===3&&!front){
  const X=x+(front?-5:10),Y=airborne?y+15:Math.min(-24,y+19);
  line(g,EDGE,3.2,x,y+1,X-6,Y-8,X-5,Y+2);line(g,"#c2d9e3",1.05,x,y+1,X-6,Y-8);
  path(g,[["M",X-11,Y-5],["Q",X+1,Y-10,X+13,Y-5],["L",X+13,Y+13],["L",X-10,Y+15],["Z"]],shade(g,X-12,Y-8,X+13,Y+16,d.bag,.27,.45),1.3);
  curve(g,"#e9cadd",.85,X-8,Y-2,X-1,Y-5,X+4,Y-5,X+10,Y-2);
  for(let j=0;j<3;j++)ell(g,X-4+j*5,Y+4+j%2*3,1.1,1.1,"#e6c4da");
  ell(g,X-7,Y+15,3.6,4.4,EDGE);ell(g,X+10,Y+14,4.2,4.8,EDGE);ell(g,X+10,Y+14,1.55,1.55,"#b0cad3");
 }
}
function drawRunner(g,o){
 if(!g||!o)return;
 let i=clamp(Math.trunc(o.hero)||0,0,5),base=HERO[i],d={...base,coat:o.coat||base.coat,hat:o.hat||base.hat,boot:o.shoe||base.boot,bag:o.bag||base.bag};
 const scale=Number.isFinite(o.scale)?clamp(o.scale,.001,15):1,front=!!o.front,vel=front?0:Number(o.velocity)||0,time=Number(o.time)||0,
 duck=!front&&!!o.duck,jump=!front&&!!o.airborne,brake=!front&&!!o.braking,pose=front?0:Math.sin(time*(i===3?5.3:7.5))*d.pace,
 roll=clamp(-vel*.062,-.28,.28),
 hip=-d.legs*(duck?.55:brake?.82:jump?.84:1),
 top=hip-d.body*(duck?.71:brake?.94:1)+(front?0:Math.abs(pose)*1.0),
 headY=top-d.headH*(duck?.73:.88)-4,
 ankleSpread=i===3?13:i===4?11:i===5?16:12.5;
 // Same ground anchor, no canvas squashing. Distinct skeleton profiles and joint poses.
 let footL=-ankleSpread-pose*(jump?2.5:duck?3:brake?7:6),footR=ankleSpread-pose*(jump?2.5:duck?3:brake?7:6);
 if(brake){footL-=4;footR+=4}
 const yL=jump?-7+pose*2.2:pose*.9, yR=jump?-12-pose*2.2:-pose*.9;
 const elbowL=[-d.shoulder-(duck?7:brake?9:4)-pose*1.6,top+14+(front?1:pose*3)],
 elbowR=[d.shoulder+(duck?7:brake?9:4)-pose*1.6,top+14-(front?1:pose*3)],
 handL=[-d.shoulder-(front?5:duck?13:jump?15:brake?13:11)-pose*3,top+d.arm*(front?.93:duck?.76:jump?.43:brake?.60:.83)+pose*2],
 handR=[d.shoulder+(front?6:duck?13:jump?15:brake?13:11)-pose*3,top+d.arm*(front?.93:duck?.76:jump?.43:brake?.60:.83)-pose*2];
 if(i===3&&!front){handR[0]-=3;handR[1]+=7;elbowR[0]-=2}
 g.save();g.translate(Number(o.x)||0,Number(o.y)||0);g.scale(scale,scale);g.rotate(roll);
 if(o.hit&&!front&&Math.floor(time*18)%2)g.globalAlpha*=.58;
 if(brake)g.transform(1,0,-.055,1,0,0);
 // Rear fur or hair below shoulder before clothing. Neck is set behind skull.
 rr(g,-d.neck,top-8,d.neck*2,13,3,shade(g,-d.neck,top-8,d.neck,top+3,d.skin,.25,.38),.8);
 let left=()=>leg(g,[-d.hip*.51,hip],[footL-(duck?4:brake?1.5:0),hip*.48-2+Math.abs(pose)*.6],[footL,yL],d,i,-1,front,o.hasGrip,front?-.045:roll*.32-.14);
 let right=()=>leg(g,[d.hip*.51,hip],[footR+(duck?4:brake?1.5:0),hip*.48-2+Math.abs(pose)*.6],[footR,yR],d,i,1,front,o.hasGrip,front?.045:roll*.32+.14);
 if(vel>0){right();left()}else{left();right()}
 arm(g,[-d.shoulder+2,top+9],elbowL,handL,d,i,-1,front);
 arm(g,[d.shoulder-2,top+9],elbowR,handR,d,i,1,front);
 torso(g,d,i,front,top,hip,o.coatId);
 backpack(g,d,i,top,hip,front,o);
 accessory(g,d,i,front,handR[0],handR[1],brake,jump);
 if(o.scarf){
  let sway=front?0:roll*18+Math.sin(time*9)*2.3, y=top+1;
  if(front)path(g,[["M",6,y],["L",13,y],["Q",14,y+12,16,y+20],["L",8,y+22],["Q",7,y+13,6,y],["Z"]],shade(g,6,y,15,y+21,o.scarf,.26,.35),.85);
  else path(g,[["M",4,y],["L",11,y],["Q",12+sway,y+10,17+sway,y+22],["L",10+sway,y+25],["Q",5+sway,y+15,4,y],["Z"]],shade(g,4,y,19+sway,y+24,o.scarf,.26,.37),.9);
  rr(g,-d.neck-4,top-5,(d.neck+4)*2,7,3,shade(g,-d.neck-3,top-5,d.neck+4,top+2,o.scarf,.24,.31),.9)
 }
 head(g,d,i,front,headY,o,roll);
 if(o.shield){
  g.beginPath();g.ellipse(0,(headY+hip)*.49,Math.max(40,d.shoulder+22),Math.max(42,-headY*.64),0,0,TAU);g.strokeStyle="#ffedb8e9";g.lineWidth=1.7;g.stroke();
  g.beginPath();g.ellipse(0,(headY+hip)*.49,Math.max(37,d.shoulder+19),Math.max(40,-headY*.61),0,-2.85,-.5);g.strokeStyle="#def5ffcf";g.lineWidth=1.05;g.stroke()
 }
 g.restore()
}
function portrait(hero,o={}){
 const width=clamp(Math.round(Number(o.width)||150),80,512),height=clamp(Math.round(Number(o.height)||178),96,512),
 id=clamp(Math.trunc(hero)||0,0,5),key=JSON.stringify([id,width,height,o.coat,o.hat,o.shoe,o.bag,o.scarf,o.hatId,o.coatId,o.goggles,o.hasGrip]);
 if(portraitCache.has(key))return portraitCache.get(key);
 try{
  let c;
  if(typeof document!=="undefined"){c=document.createElement("canvas");c.width=width;c.height=height}
  else if(typeof OffscreenCanvas!=="undefined")c=new OffscreenCanvas(width,height);
  if(!c||!c.toDataURL)return null;
  const g=c.getContext("2d");
  const grad=g.createLinearGradient(0,0,0,height);grad.addColorStop(0,"#263c58");grad.addColorStop(.68,"#536e87");grad.addColorStop(1,"#a4c6d4");
  g.fillStyle=grad;g.fillRect(0,0,width,height);
  // Subtle winter studio depth, consistent with in-game character rather than old unrelated portraits.
  g.fillStyle="#d9f3f51b";g.beginPath();g.ellipse(width*.5,height*.55,width*.37,height*.43,0,0,TAU);g.fill();
  g.fillStyle="#18364733";g.beginPath();g.ellipse(width*.5,height*.89,width*.30,height*.046,0,0,TAU);g.fill();
  for(let j=0;j<14;j++){let xx=(j*59+17)%width,yy=(j*31+9)%Math.floor(height*.73);ell(g,xx,yy,1+j%3*.32,1+j%2*.45,"#f4fbff6c")}
  drawRunner(g,{...o,hero:id,front:true,x:width*.5,y:height*.87,scale:Math.min(width/94,height/139),time:0,velocity:0});
  const value=c.toDataURL("image/png"); if(portraitCache.size>30)portraitCache.clear();portraitCache.set(key,value);return value;
 }catch(_){return null}
}
root.NESE_ART=Object.freeze({drawRunner,portrait,version:"0.8"});
})(window);
