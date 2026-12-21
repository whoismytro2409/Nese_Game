/* НЕСЕ! 0.7 — original mobile Canvas character renderer.
   The simulation drives the foot anchor and jump position. Nothing here affects collision or input. */
(function (root) {
  "use strict";
  const TAU = Math.PI * 2, EDGE = "#202c41", RIM = "#ebf7ff";
  const HERO = [
    { coat:"#ed8a40", hat:"#efc34b", bag:"#355b83", boot:"#344756", skin:"#efc4a1", trousers:"#3e5979", w:1.00, h:1.00, sh:22, stride:1.00 },
    { coat:"#329a90", hat:"#e9d7ba", bag:"#8d5d44", boot:"#47394b", skin:"#edbd95", trousers:"#344b58", w:.91, h:.98, sh:20, stride:.94 },
    { coat:"#a9cd49", hat:"#304c64", bag:"#bfd94b", boot:"#314151", skin:"#d99c77", trousers:"#3a4e60", w:1.10, h:1.04, sh:23, stride:1.14 },
    { coat:"#975cab", hat:"#ba7696", bag:"#8e496f", boot:"#483a54", skin:"#efc9ac", trousers:"#555269", w:1.14, h:.84, sh:24, stride:.65 },
    { coat:"#415b7b", hat:"#30445c", bag:"#355b83", boot:"#2d3d53", skin:"#e4ab8e", trousers:"#384868", w:.89, h:1.08, sh:20, stride:1.02 },
    { coat:"#c3434c", hat:"#354e66", bag:"#763952", boot:"#344756", skin:"#e5b38b", trousers:"#303f60", w:1.07, h:1.12, sh:24, stride:1.30 }
  ];
  const shades = Object.create(null);
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  function mix(a,b,k) {
    const key = a+b+k;
    if (shades[key]) return shades[key];
    if (!/^#[0-9a-f]{6}$/i.test(a)) return a;
    const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);
    let out=0;
    for(const shift of [16,8,0])out=(out<<8)|Math.round(((A>>shift)&255)*(1-k)+((B>>shift)&255)*k);
    return (shades[key]="#"+out.toString(16).padStart(6,"0"));
  }
  function mat(g,x1,y1,x2,y2,c,hi=.25,low=.35) {
    const o=g.createLinearGradient(x1,y1,x2,y2);
    o.addColorStop(0,mix(c,"#f4e7e0",hi));o.addColorStop(.44,c);o.addColorStop(1,mix(c,"#182941",low));return o;
  }
  function rr(g,x,y,w,h,r,c,edge=0) {
    g.beginPath();
    if(g.roundRect)g.roundRect(x,y,w,h,Math.min(r,w*.5,h*.5));
    else {
      r=Math.min(r,w*.5,h*.5);
      g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
      g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
    }
    g.fillStyle=c;g.fill();
    if(edge){g.strokeStyle=EDGE;g.lineWidth=edge;g.stroke()}
  }
  function oval(g,x,y,w,h,c,edge=0) {
    g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fillStyle=c;g.fill();
    if(edge){g.strokeStyle=EDGE;g.lineWidth=edge;g.stroke()}
  }
  function p(g,coords,color,edge=0) {
    g.beginPath();g.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
    g.closePath();g.fillStyle=color;g.fill();
    if(edge){g.strokeStyle=EDGE;g.lineJoin="round";g.lineWidth=edge;g.stroke()}
  }
  function l(g,c,w,...a) {
    g.beginPath();g.moveTo(a[0],a[1]);
    for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
    g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.stroke();
  }
  function curve(g,color,width,x,y,a,b,c,d,u,v) {
    g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,u,v);
    g.strokeStyle=color;g.lineWidth=width;g.lineCap="round";g.stroke();
  }
  function sleeve(g,x,y,kx,ky,hx,hy,c,mitten,mark) {
    const base=mat(g,x-7,y,hx+7,hy,c,.22,.34);
    l(g,EDGE,15,x,y,kx,ky,hx,hy);l(g,base,12.4,x,y,kx,ky,hx,hy);
    l(g,mix(c,RIM,.38),1.1,x-2,y+2,kx-2,ky);
    if(mark)l(g,"#e3f3bf",2.1,(kx+hx)*.5-4,(ky+hy)*.5,(kx+hx)*.5+4,(ky+hy)*.5+1);
    oval(g,hx,hy+5,5.1,6.2,mat(g,hx-6,hy,hx+6,hy+9,mitten,.22,.24),1.15);
    oval(g,hx-2,hy+5,1.25,1.8,"#efecde61");
  }
  function boot(g,x,y,sign,rot,d,front,grip) {
    g.save();g.translate(x,y);g.rotate(rot);
    const tip=front?4:1, outer=sign*3.5;
    p(g,[-7,-11,5,-11,7,-4,11+outer*.5,1+tip,11+outer*.5,5+tip,-10,5+tip,-10,0],
      mat(g,-10,-11,13,7,d.boot,.27,.45),1.35);
    rr(g,-10,3+tip,22,4,1.7,"#233044");
    l(g,"#d2e5e8",1,-9,4+tip,10,4+tip);
    if(front){for(let i=0;i<3;i++)l(g,"#d8ebef",.82,-5,-3+i*2,6,-3+i*2)}
    else {
      p(g,[-6,-9,4,-9,6,-2,-7,-2],mix(d.boot,"#c0dbdf",.25));
      l(g,"#b1d3df",1,-4,-8,2,-8);
    }
    if(grip){for(let i=0;i<3;i++)l(g,"#e7f5fa",1.05,-7+7*i,6+tip,-7+7*i,8+tip)}
    g.restore();
  }
  function leg(g,ax,ay,kx,ky,bx,by,sign,rot,d,index,front,grip) {
    const face=mat(g,ax-9,ay,bx+7,by,d.trousers,.24,.36);
    l(g,EDGE,index===3?15:15.7,ax,ay,kx,ky,bx,by-6);
    l(g,face,12.5,ax,ay,kx,ky,bx,by-6);
    l(g,mix(d.trousers,RIM,index===5?.7:.37),index===5?2.05:1.05,ax+sign*4,ay+2,kx+sign*4,ky,bx+sign*4,by-7);
    boot(g,bx,by,sign,rot,d,front,grip);
  }
  function torso(g,d,index,front,top,hip,coatId) {
    const w=d.sh,bottom=Math.max(w-4,15);
    g.beginPath();g.moveTo(-w+3,top+4);g.quadraticCurveTo(-w-3,top+13,-w,top+20);
    g.lineTo(-bottom,hip-2);g.quadraticCurveTo(-bottom+1,hip+3,-bottom+7,hip+3);
    g.lineTo(bottom-5,hip+3);g.quadraticCurveTo(bottom,hip+2,bottom,hip-3);
    g.lineTo(w+2,top+17);g.quadraticCurveTo(w+2,top+4,w-4,top+3);
    g.quadraticCurveTo(0,top-5,-w+3,top+4);g.closePath();
    g.fillStyle=mat(g,-w-7,top,w+7,hip,d.coat,.28,.43);g.fill();
    g.strokeStyle=EDGE;g.lineWidth=1.65;g.stroke();
    const mid=top+(hip-top)*.52;
    curve(g,"#f5f9ed77",1.3,-w+1,top+11,-w*.6,top+1,-7,top+1,-7,top+2);
    curve(g,"#1a284d82",1.0,w-5,top+12,w-11,mid,w-7,hip-7,w-9,hip);
    if(index!==1&&index!==4){for(let i=1;i<=3;i++){let y=top+9+(hip-top-10)*i/4;curve(g,"#13233f45",.92,-bottom+2,y,-7,y+3,7,y+3,bottom-2,y)}}
    if(coatId==="redcoat"){
      rr(g,-bottom,hip-7,bottom*2,9,4,"#fff0d9");
      if(front)l(g,"#fff0d9",3.25,0,top+5,0,hip-3);
    }else if(coatId==="elf"){
      p(g,[-w+3,top+6,w-3,top+6,w-5,top+14,8,top+16,1,top+11,-5,top+16,-w+4,top+13],"#d9eee0");
    }else if(coatId==="goldcoat"||coatId==="icecoat"){
      p(g,[-w+3,top+13,-w+1,top+25,0,top+35,w-1,top+25,w-3,top+13,0,top+21],coatId==="goldcoat"?"#ffe5ae77":"#dff8ff9e");
    }
    if(front){
      l(g,"#182941d0",1.45,0,top+4,0,hip-5);
      l(g,"#e7eced",1.6,1,top+10,1,top+14);
      l(g,"#1829419d",1.4,-w+8,hip-16,-w+5,hip-9);
      l(g,"#1829419d",1.4,w-8,hip-16,w-5,hip-9);
    } else if(index===5){
      p(g,[-w+1,top+12,-w+3,top+24,0,top+19,w-1,top+30,w+1,top+20,1,top+12],"#fdf5e5eb");
      l(g,"#384158",1.45,0,top+3,1,hip-3);
      if(!coatId)rr(g,7,hip-13,8,5,1,"#f1cc7c");
    }
  }
  function strap(g,coords,color,width=3.5) {
    l(g,"#233043",width+1.65,...coords);l(g,color,width,...coords);
  }
  function pack(g,d,i,top,hip,front) {
    const y=top+8, tall=hip-y-2;
    if (front) {
      if(i===0||i===2||i===4){strap(g,[-11,top+1,-13,top+11,-14,top+22],d.bag);strap(g,[11,top+1,13,top+11,14,top+22],d.bag)}
      if(i===1){
        p(g,[-11,top+16,11,top+16,15,hip+1,-15,hip+1],mat(g,-14,top+12,15,hip,"#d8c0a2"),1.15);
        l(g,"#d8c0a2",3,-10,top+3,-10,top+17);l(g,"#d8c0a2",3,10,top+3,10,top+17);
        rr(g,-8,hip-13,16,8,2,"#b29076");l(g,"#f5ead6",.8,-7,hip-11,7,hip-11);
      }
      return;
    }
    if(i===0) {
      strap(g,[-13,top+1,-16,top+16,-10,hip-1],d.bag);
      strap(g,[13,top+1,16,top+16,10,hip-1],d.bag);
      rr(g,-15,y,31,tall,7,mat(g,-16,y,17,hip,d.bag,.28,.43),1.5);
      rr(g,-12,y+5,24,tall-14,5,mix(d.bag,"#97c0d7",.16));
      curve(g,"#daeafa",1.0,-9,y+6,-3,y+1,5,y+1,9,y+6);
      rr(g,-11,hip-16,22,11,4,mat(g,-12,hip-15,10,hip,d.bag,.39,.16),.9);
      l(g,"#1829419c",1.0,-8,hip-13,7,hip-13); l(g,RIM,1,7,hip-13,7,hip-10);
      p(g,[-3,y+12,0,y+9,3,y+12,0,y+15],"#ffdea2");
    }else if(i===1) {
      strap(g,[-12,top+3,10,top+19,11,hip], "#d5bd9a",2.65);
      strap(g,[12,top+3,-10,top+19,-11,hip], "#d5bd9a",2.65);
      l(g,"#d0a77a",3,-17,hip-7,0,hip-6,17,hip-7);
      rr(g,8,hip-10,4,6,1,"#f3d9b4");
    }else if(i===2) {
      const w=21;
      p(g,[-w,top+12,-w+5,top+5,w-2,top+6,w+3,top+12,w+1,hip-1,-w,hip-2],mat(g,-w,y,w,hip,d.bag,.34,.44),1.8);
      p(g,[-w,top+12,-w+5,top+5,w-2,top+6,w+3,top+12],mix(d.bag,"#f3f6c8",.5),1);
      p(g,[w-4,top+12,w+3,top+12,w+1,hip-1,w-5,hip-1],mix(d.bag,"#233545",.38),1);
      p(g,[-18,top+15,15,top+15,15,top+20,-18,top+21],"#f5f6db");
      l(g,"#26313c",1.3,-17,hip-6,15,hip-6);
      p(g,[-1,top+22,4,top+22,1,top+28,6,top+28,-2,top+36,-1,top+30,-6,top+30],"#3a4752");
    }else if(i===4) {
      strap(g,[-12,top+2,-5,top+11,4,top+24,13,hip-4], "#89a8bc",3.2);
      rr(g,-3,hip-18,29,16,3,mat(g,-3,hip-18,26,hip,d.bag,.26,.4),1.45);
      rr(g,-2,hip-18,27,8,2,mix(d.bag,"#a7d2d9",.18));
      l(g,"#a7d2d9",1.05,3,hip-12,20,hip-12); rr(g,10,hip-12,4,4,1,"#d5eced");
    }
  }
  function cap(g,d,index,front,y,hatId,goggles) {
    const side= !front && (index===1||index===3), hair=index===1?"#5c3c34":"#594538";
    if(side&&index===1){
      p(g,[-14,y-2,-19,y+8,-18,y+21,-14,y+31,-8,y+18,-9,y+2],mat(g,-20,y,-5,y+24,hair,.22,.44),1);
      p(g,[14,y-2,19,y+8,18,y+21,14,y+31,8,y+18,9,y+2],mat(g,9,y,20,y+28,hair,.31,.4),1);
      l(g,"#c99469",1,-14,y+6,-15,y+15,-13,y+23);l(g,"#bf8964",1,14,y+6,15,y+15,13,y+23);
    }
    oval(g,-15,y+3,3.3,5.1,d.skin,.85);oval(g,15,y+3,3.3,5.1,d.skin,.85);
    oval(g,0,y,15.8,17.2,mat(g,-11,y-13,15,y+14,front?d.skin:hair,.34,.32),1.3);
    if(hatId==="santa"){
      g.beginPath();g.moveTo(-18,y-4);g.quadraticCurveTo(-11,y-23,3,y-33);g.quadraticCurveTo(14,y-36,23,y-16);
      g.lineTo(17,y-9);g.quadraticCurveTo(8,y-22,7,y-20);g.lineTo(17,y-4);g.closePath();
      g.fillStyle=mat(g,-15,y-25,18,y-4,d.hat,.30,.42);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.3;g.stroke();
      oval(g,23,y-14,5.5,6,"#fff0d9",.85);rr(g,-18,y-10,36,8,3,"#fff0d9",.85);
    }else if(index===3&&!hatId) {
      oval(g,0,y-1,20.5,20,mat(g,-20,y-14,20,y+14,d.hat,.32,.44),1.35);
      if(front){oval(g,0,y+2,13,12,mat(g,-11,y-8,13,y+14,d.skin,.3,.19));p(g,[-3,y+13,0,y+16,3,y+13,9,y+21,1,y+19,-9,y+22],d.hat,1)}
      else{p(g,[-9,y+8,-2,y+15,10,y+13,8,y+21,1,y+19,-8,y+22],mix(d.hat,"#182941",.19),1.05)}
      for(const x of [-12,-5,3,10]){
        const yy=y-14+(Math.abs(x)/5);
        p(g,[x,yy,x+2,yy+2.3,x,yy+4.6,x-2,yy+2.3],"#f4d7c0b6");
      }
    }else if(index===4&&!hatId){
      for(let i=0;i<5;i++)oval(g,-11+i*5.3,y-12+(i%2)*1.35,6.8,7.1,mat(g,-14,y-21,15,y-4,hair,.23,.24));
      curve(g,"#27374d",4.3,-17,y+3,-18,y-22,17,y-22,17,y+3);
      rr(g,-20,y-3,7,14,3,mat(g,-21,y-6,-12,y+10,d.hat,.34,.36),1.2);
      rr(g,13,y-3,7,14,3,mat(g,12,y-8,20,y+12,d.hat,.35,.34),1.2);
      l(g,"#82d0de",1.4,-17,y+3,-17,y+7);l(g,"#82d0de",1.4,17,y+3,17,y+7);
    }else {
      const low=(index===5&&!hatId)?y-1.5:y-5.4;
      g.beginPath();g.moveTo(-17,low);g.bezierCurveTo(-19,y-25,18,y-26,17,low);g.closePath();
      g.fillStyle=mat(g,-15,y-19,17,low,d.hat,.38,.42);g.fill();g.strokeStyle=EDGE;g.lineWidth=1.32;g.stroke();
      rr(g,-18,low-2,36,6,2.5,mat(g,-14,low-3,18,low+4,d.hat,.25,.37),.9);
      for(let i=-13;i<=13;i+=4.3)l(g,"#28344550",.8,i,low-.8,i,low+2.7);
      if ((!hatId&&index!==2&&index!==5)||hatId==="bluehat"||hatId==="greenhat")
        oval(g,0,y-23,5.5,5.1,mix(d.hat,"#f8e6cf",.23),1.0);
      if(index===5&&!hatId)l(g,"#f7e5c8",1.65,-15,low,15,low);
    }
    if(front) {
      oval(g,-5.7,y+2.1,1.72,2.1,"#27354c");oval(g,5.7,y+2.1,1.72,2.1,"#27354c");
      oval(g,-9.5,y+6.1,2.6,1.5,"#e99a83a6");oval(g,9.5,y+6.1,2.6,1.5,"#e99a83a6");
      curve(g,"#9d6c64",1.15,-3.9,y+8.4,-1.2,y+10.2,1.2,y+10.2,3.9,y+8.4);
      if(goggles||index===3||index===4){
        rr(g,-12,y-1.75,10,7.6,2,"#adcdd34a",1.15);rr(g,2,y-1.75,10,7.6,2,"#adcdd34a",1.15);
        l(g,EDGE,1.3,-2,y+1,2,y+1);
      }
    }
  }
  function accessory(g,i,front,hx,hy,turn,d) {
    if(i===1) {
      const x = hx+(front?3:4), y=hy+2;
      p(g,[x-4,y-5,x+5,y-5,x+4,y+6,x-2,y+6],mat(g,x-6,y-5,x+5,y+7,"#eee0c8",.21,.31),1);
      rr(g,x-5,y-7,11,3.7,1.2,"#4a3b44",1);l(g,"#b38570",1.6,x-2,y,x+4,y);
    }else if(i===3&&!front) {
      const x=hx+8, y=hy+21;
      l(g,"#263448",3.4,hx+1,hy+1,x-3,y-4,x-1,y+4);
      l(g,"#c6dde3",1.0,hx+1,hy+1,x-3,y-4);
      p(g,[x-6,y-2,x+10,y-4,x+15,y+14,x-3,y+15],mat(g,x-7,y-7,x+15,y+15,d.bag,.29,.41),1.55);
      l(g,"#f1c7b4",1.0,x-3,y+2,x+10,y-1);
      for(let j=0;j<3;j++)oval(g,x-1+j*4,y+6+j%2*3,1,1,"#e5bfdb");
      oval(g,x-3,y+16,3.8,3.8,EDGE);oval(g,x+13,y+15,4.3,4.3,EDGE);oval(g,x+13,y+15,1.6,1.6,"#a6c5ce");
    }
  }
  function drawRunner(g,o) {
    if(!g||!o)return;
    const i=clamp(Math.trunc(o.hero)||0,0,5), defaults=HERO[i], front=!!o.front;
    const d={...defaults,coat:o.coat||defaults.coat,hat:o.hat||defaults.hat,boot:o.shoe||defaults.boot,bag:o.bag||defaults.bag};
    const scale=Number.isFinite(o.scale)?Math.max(.001,o.scale):1;
    const tm=Number.isFinite(o.time)?o.time:0, vel=front?0:Number(o.velocity)||0;
    const roll=clamp(-vel*.064,-.24,.24), slide=front?0:Math.sin(tm*(i===3?4.8:7.3))*d.stride;
    const aerial=!front&&!!o.airborne, crouch=!front&&!!o.duck, brake=!front&&!!o.braking;
    const knees=crouch?16:brake?7:0, hip=-35+knees*.53+(aerial?3:0);
    const top=-83+knees+(aerial?2:0)+(front?0:Math.abs(slide)*1.6), headY=top-14+(crouch?3:0);
    const shoulder=d.sh-3, spread=(crouch?1:0)+(brake?5:0);
    const lhx=-shoulder-9-spread-(aerial?4:0)-slide*3;
    const rhx=shoulder+9+spread+(aerial?4:0)-slide*3;
    const lhy=top+(front?33:(crouch?32:aerial?21:28))+slide*2.2;
    const rhy=top+(front?33:(crouch?32:aerial?21:28))-slide*2.2;
    const mitten=indexMitten(i,d);
    g.save();
    if(o.hit&&!front&&Math.floor(tm*18)%2===1)g.globalAlpha*=.64;
    g.translate(Number(o.x)||0,Number(o.y)||0);g.scale(scale*d.w,scale*d.h);g.rotate(roll);
    if(brake)g.transform(1,0,-.07,1,0,0);
    const footL=-15-slide*(aerial?1.5:5.5), footR=15-slide*(aerial?1.5:5.5);
    const footLY=(aerial?-7:0)+slide*(aerial?3.8:1.55),footRY=(aerial?-11:0)-slide*(aerial?3.8:1.55);
    // Front-to-back ordering is explicit; only the graphical pose bends. Foot anchor and hitbox stay put.
    const drawLeg=(sign)=>{const x=sign<0?footL:footR, y=sign<0?footLY:footRY;
      leg(g,sign*10,hip,x+sign*(crouch?3.5:1.25),hip*.53,x,y,sign,sign*(front?.05:.11)+roll*.55,d,i,front,o.hasGrip);};
    if(vel>0){drawLeg(1);drawLeg(-1)}else{drawLeg(-1);drawLeg(1)}
    sleeve(g,-shoulder,top+9,lhx-1,(top+12+lhy)*.5,lhx,lhy,d.coat,mitten,i===2||i===5);
    sleeve(g,shoulder,top+9,rhx+1,(top+12+rhy)*.5,rhx,rhy,d.coat,mitten,i===2||i===5);
    torso(g,d,i,front,top,hip,o.coatId);
    pack(g,d,i,top,hip,front);
    accessory(g,i,front,rhx,rhy,roll,d);
    if(o.scarf) {
      const x=front?6:7;
      const y=top+1;
      if(!front){
        const drift=roll*23+2*Math.sin(tm*11),diag=brake?8:0;
        p(g,[x,y,x+8,y-1,x+15+drift+diag,y+22,x+7+drift+diag,y+25],mat(g,x,y,x+14+drift,y+25,o.scarf,.25,.4),1);
        l(g,mix(o.scarf,RIM,.32),1,x+7+drift+diag,y+22,x+13+drift+diag,y+20);
      }
      if(front)p(g,[x-3,y,x+5,y,x+5,y+21,x-3,y+20],o.scarf,1);
      rr(g,-15,y-5,30,7.5,3.4,mat(g,-16,y-5,15,y+2,o.scarf,.26,.34),1);
    }else{
      rr(g,-15,top-4,30,7,3,mat(g,-16,top-4,15,top+3,d.coat,.33,.4),1);
    }
    cap(g,d,i,front,headY,o.hatId,o.goggles);
    if(o.shield){
      const cy=(headY+hip)*.47;
      g.beginPath();g.ellipse(0,cy,43,Math.min(72,-headY*.61),0,0,TAU);
      g.strokeStyle="#fff0bcd9";g.lineWidth=1.65;g.stroke();
      g.beginPath();g.ellipse(0,cy,39.5,Math.min(68,-headY*.56),0,-2.55,-.65);
      g.strokeStyle="#e8fbffba";g.lineWidth=.85;g.stroke();
    }
    g.restore();
  }
  function indexMitten(i,d){return i===3?"#d3b1cc":i===2?"#2e4854":i===1?"#755650":i===5?"#e6e1cf":mix(d.boot,RIM,.16)}
  root.NESE_ART=Object.freeze({drawRunner});
})(window);
