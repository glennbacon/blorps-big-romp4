/* ================= World 9: Scrapheap Shuffle ================= */
/* A junkyard of old machines at the end of the working day: heaps of rust, crushed cars stacked like bricks, towers of
   tyres, cranes swinging cars on magnets, oil drums, a compactor and its chimneys, pylons, and the sodium lamps coming
   on one by one as the sparks fly. Rust, teal and safety yellow. The pits are black oil with a rainbow glint, or the
   glow of the furnace.
   It is the first world to show Volt, lasers, Zapbots, red and blue blocks on a switch and on the beat, Clonk the
   crusher and sticky tar; and everywhere there are belts, which are the yard's rhythm, with chutes rolling drums, boost
   pads, carts on gantries, flame jets, bouncy tyres and levels that go dark. Its own creatures are the Rivet Rat, who
   scurries and stops and darts; Torchbot, a welding robot who stops to weld whatever is in front of him; and Magnet
   Mag, a crane's magnet swinging on its cable, whose top is safe to bounce on. The last level is the compactor itself:
   a climb with the oil rising behind and the belts running the wrong way. */

/* ---------- the tune ---------- */
/* @song */
/* A dorian, a shuffle at 126 with a swing on the off-beats: a square-wave lead that clanks out a riff and answers it,
   a metal-bar arpeggio (a triangle with an out-of-tune partial, like a struck pipe), off-beat stabs on a buzzy saw, a
   plucked saw bass that walks, and a kit of kick, snare, hats, a wood block and rim clicks for the hammers. The middle
   eight climbs through F and C to an E that leans back into A. */
SONGS.scrap=(()=>{
  const a='A4 . A4 C5 . D5 E5 .  F#5 - E5 D5 . A4 . .  A4 . A4 C5 . D5 E5 G5  F#5 - - D5 E5 - . . ';
  const e1='G5 . E5 G5 . E5 C5 .  D5 - B4 D5 . G5 - .  F#5 - E5 - D5 - C5 -  D5 - - - . A4 B4 C5 ';
  const e2='E5 . G5 C6 . B5 G5 .  D5 - G5 - B5 - A5 G5  A5 - - E5 C5 - B4 -  A4 - - - . . . . ';
  const b='C6 - - A5 F5 - A5 .  G5 - - E5 C5 - E5 .  D5 - G5 - B5 - D6 -  C6 - B5 A5 - - E5 .  F5 . A5 C6 . A5 F5 .  E5 . G5 C6 . G5 E5 .  G#5 - - B5 - - D6 -  E6 - - - D6 C6 B5 G#5 ';
  const ch='Am D Am D C G D D  Am D Am D C G Am Am  F C G Am F C E7 E7  Am D Am D C G Am Am';
  const d='k . h w s . h n ', d2='k . h w s k h n ', d3='k w h k s . T T ', fill='k m m l s s s z ';
  const sec=d+d+d+d2+d+d+d3+fill;
  return song({key:'A dorian',bpm:126,sw:0.16,ec:0.5,fb:0.28},
    [{w:'square',v:0.05,det:7,g:0.55,lp:[5,1.4],e:1,r:0.25,pan:-0.1},a+e1+a+e2+b+a+e2],
    [{w:'triangle',v:0.05,h:2.76,g:0.35,lp:[8,1.5],r:0.3,pan:0.35},musArp(ch,8,'1 5 8 5 3^ 5 8 3^','A3')],
    [{w:'sawtooth',v:0.017,g:0.3,lp:[3,0.8],r:0.35,pan:-0.35},musChord(ch,8,'. . x . . x . x','A3')],
    [{w:'sawtooth',v:0.07,g:0.7,lp:[4,1]},musArp(ch,8,'1 . 1 8 . 5 1 5','A1')],
    [{dr:1,v:0.9},'kx . h w s . h n '+d+d+d2+d+d+d3+fill+sec+sec+sec]);
})();
/* @endsong */

/* ---------- models ---------- */
const w9Cars=['#c94a3a','#3f8fb0','#e8c34a','#6aa86a','#9a8fb0','#d97a2e','#4f8a8b'];
const w9DrumCols=['#3f8f8c','#c94a3a','#e8a92a','#5a6aa0','#7a3418'];
/* a stack of old tyres, each a little off the one under it */
function w9dTyres(R){ const b=[], n=2+((R()*3)|0); let x=0;
  for(let i=0;i<n;i++){ const y=i*1.9; b.push([x-3,y,-3,6,1.9,6,'#26232a'],[x-3.2,y+0.6,-3.2,6.4,0.7,6.4,'#3a3640']); if(i===n-1) b.push([x-1.4,y+1.9,-1.4,2.8,0.06,2.8,'#0c0b0e']); x+=(R()-0.5)*1.1; }
  if(R()<0.5) b.push([3.2,0,-1.6,1.9,6,6,'#26232a'],[3.15,2,0.6,2,2,0.4,'#0c0b0e']);
  return b; }
/* an oil drum standing, with its two hoops, a lid, a bung and a label */
function w9dDrum(c){ const d=shade(c,0.72), l=shade(c,1.2); return [[-2,0,-2,4,6.4,4,c],[-2.15,1.6,-2.15,4.3,0.5,4.3,d],[-2.15,4.3,-2.15,4.3,0.5,4.3,d],
  [-1.8,6.4,-1.8,3.6,0.25,3.6,l],[0.5,6.65,0.4,0.9,0.3,0.9,'#3a3a40'],[-1.2,2.5,2.02,2.4,1.4,0.1,'#f2e9d0'],[-0.5,2.8,2.1,1,0.8,0.06,'#c9302a']]; }
/* a drum on its side, leaking into a puddle with a rainbow in it */
function w9dDrumLying(c){ const d=shade(c,0.72); return [[-3.2,0,-2,6.4,4,4,c],[-1.7,0,-2.15,0.5,4.15,4.3,d],[1.2,0,-2.15,0.5,4.15,4.3,d],[-3.3,0.6,-1.4,0.1,2.8,2.8,shade(c,1.15)],
  [-7,0,-1,4,0.08,3.4,'#141016'],[-6.2,0.08,-0.2,1.6,0.03,1.2,'#7a5ab0'],[-5,0.08,0.4,1.2,0.03,0.8,'#5fd0b0']]; }
/* a car that has been through the crusher: flat, its roof pushed down, its wheels gone */
function w9dCar(c){ const d=shade(c,0.75), l=shade(c,1.18), k='#1c1a20'; return [
  [-7,0.4,-3.5,14,2.8,7,c],[-7,3.2,-3.5,14,0.4,7,l],[-4,3.6,-3,7.5,1.4,6,d],[-3.6,3.8,3.02,6.6,1,0.1,'#8fc8d0'],[-0.4,3.8,3.04,0.6,1,0.1,d],
  [-5.8,0,3.1,2.4,1.6,0.5,k],[3.4,0,3.1,2.4,1.6,0.5,k],[-5.8,0,-3.6,2.4,1.6,0.5,k],[3.4,0,-3.6,2.4,1.6,0.5,k],
  [6.9,1.6,1.4,0.2,0.9,1.4,'#fff1c2'],[6.9,1.6,-2.8,0.2,0.9,1.4,'#fff1c2'],[-7.1,1.6,1.6,0.2,0.7,1.2,'#ff4f4f'],
  [-6.8,1.2,3.52,13.6,0.3,0.1,d],[1,2,3.55,2.6,1.2,0.1,'#8a4a2a'],[-5,0.9,3.55,1.6,0.8,0.1,'#8a4a2a']]; }
function w9dCarStack(R,n){ const b=[]; let y=0;
  for(let i=0;i<n;i++){ const c=pick(R,w9Cars), dx=(R()-0.5)*2.4; for(const q of w9dCar(c)) b.push([q[0]+dx,q[1]+y,q[2],q[3],q[4],q[5],q[6]]); y+=5; } return b; }
/* a sodium lamp on a tall post, with a band of hazard paint at the foot; the light under its head is a model of its own */
function w9dLamp(){ const p='#3a3f48',d='#24272e'; return [[-1.2,0,-1.2,2.4,1,2.4,d],[-0.5,1,-0.5,1,21,1,p],[-0.5,21.4,-0.5,6,0.8,1,p],[3.2,20.4,-1.2,3.2,1.4,2.4,d],
  [-0.6,3,-0.6,1.2,0.7,1.2,'#f2b632'],[-0.6,3.7,-0.6,1.2,0.7,1.2,'#1c1a20'],[-0.6,4.4,-0.6,1.2,0.7,1.2,'#f2b632']]; }
function w9dLampGlow(c){ return [[3.4,19.9,-1,2.8,0.5,2,c]]; }
function w9dCone(){ const o='#ff7a1f'; return [[-1.6,0,-1.6,3.2,0.4,3.2,o],[-1.1,0.4,-1.1,2.2,1.4,2.2,o],[-0.8,1.8,-0.8,1.6,0.8,1.6,'#ffffff'],[-0.55,2.6,-0.55,1.1,1.2,1.1,o]]; }
/* a great cog stood on its edge */
function w9dGear(c){ const d=shade(c,0.7), b=[[-3.6,1.4,-0.6,7.2,7.2,1.2,c],[-2.6,0.4,-0.6,5.2,9.2,1.2,c],[-4.6,2.4,-0.6,9.2,5.2,1.2,c],[-1.2,3.8,0.6,2.4,2.4,0.3,d],[-0.5,4.5,0.9,1,1,0.2,'#1c1a20']];
  for(let i=0;i<8;i++){ const a=i/8*6.283+0.39, x=Math.cos(a)*5.2, y=5+Math.sin(a)*5.2; b.push([x-0.9,Math.max(0,y-0.9),-0.5,1.8,1.8,1,c]); } return b; }
function w9dFridge(c){ const d=shade(c,0.8); return [[-2.6,0,-2.2,5.2,9.6,4.4,c],[-2.4,6,2.2,4.8,0.25,0.15,d],[1.4,6.6,2.25,0.5,2,0.3,'#c9d2dc'],[1.4,2.4,2.25,0.5,2.4,0.3,'#c9d2dc'],
  [-2,1.5,2.22,1.4,1.6,0.1,'#b5562e'],[-0.6,8,2.22,1.6,0.8,0.1,'#b5562e'],[-2.6,9.6,-2.2,5.2,0.3,4.4,shade(c,1.1)]]; }
/* a road barrier: a board striped yellow and black on two legs */
function w9dHazard(){ const y='#f2b632',k='#1c1a20', b=[[-4.4,0,-0.4,0.8,4.4,0.8,'#6a6e78'],[3.6,0,-0.4,0.8,4.4,0.8,'#6a6e78'],[-4.8,0,-1.2,1.6,0.4,2.4,k],[3.2,0,-1.2,1.6,0.4,2.4,k],[-5,3,0.4,10,1.6,0.3,y]];
  for(let i=0;i<5;i++) b.push([-4.6+i*2,3,0.72,0.9,1.6,0.06,k]); return b; }
/* nuts, bolts and a spanner, for the front lip */
function w9dBits(R){ const g=['#8a94a0','#6a6e78','#b5562e','#c9d2dc'], b=[]; for(let i=0;i<3;i++) b.push([(R()-0.5)*4,0,(R()-0.5)*1.5,0.6+R()*1.2,0.3+R()*0.4,0.6+R()*0.8,pick(R,g)]); return b; }
function w9dHubcap(){ return [[-1.6,0,-1.6,3.2,0.3,3.2,'#c9d2dc'],[-0.7,0.3,-0.7,1.4,0.25,1.4,'#8a94a0']]; }
/* a heap of odds and ends on a bed of dirt */
function w9dHeap(R){ const cols=['#b5562e','#9a4526','#3f8f8c','#6a6e78','#f2b632','#8a7a6a','#c9d2dc'], b=[[-5,0,-3,10,1.6,5,'#5a4638'],[-3,1.6,-2.4,6,1.2,4,'#5a4638']];
  for(let i=0;i<9;i++){ const w=1.5+R()*3.5, h=0.8+R()*2.2, x=(R()-0.5)*8, y=Math.max(0,(3-Math.abs(x)*0.6))*R(); b.push([x-w/2,y,-2.5+R()*1.5,w,h,1.5+R()*2.5,pick(R,cols)]); } return b; }
/* an old television on its back legs, its screen long dead */
function w9dTV(){ return [[-2.4,1,-2,4.8,4,4,'#7a6450'],[-1.8,1.7,2.02,3.2,2.6,0.1,'#22302f'],[-1.4,3.6,2.1,1,0.4,0.05,'#4a6a68'],[1.5,2,2.02,0.6,0.6,0.15,'#c9d2dc'],[1.5,3,2.02,0.6,0.6,0.15,'#c9d2dc'],
  [-2,0,-1.6,0.5,1,0.5,'#3a3036'],[1.5,0,-1.6,0.5,1,0.5,'#3a3036'],[-0.2,5,-0.2,0.3,2.4,0.3,'#8a94a0'],[0.4,5,0.2,0.3,2,0.3,'#8a94a0']]; }
function w9dFlame(){ return [[-1.5,6.5,-1.5,3,1,3,'#ff7a1f'],[-1,7.5,-1,2,1.3,2,'#ffb02e'],[-0.5,8.8,-0.5,1,1,1,'#ffe14d']]; }
/* the crane's load, in whole tiles: the cable hangs from the origin, the magnet on it, and a car on the magnet */
function w9LoadM(len,c){ return [[-0.07,-len,-0.07,0.14,len,0.14,'#24262c'],[-0.9,-len-0.55,-0.9,1.8,0.55,1.8,'#c9302a'],[-0.95,-len-0.7,-0.95,1.9,0.15,1.9,'#c9d2dc'],
  [-1.8,-len-1.9,-0.9,3.6,1.2,1.8,c],[-1.1,-len-1.25,-0.8,2.2,0.55,1.6,shade(c,0.8)],[-1.5,-len-2.05,0.5,0.7,0.5,0.45,'#1c1a20'],[0.8,-len-2.05,0.5,0.7,0.5,0.45,'#1c1a20']]; }
function w9PuffM(){ const c='#9a9088'; return [[-0.6,-0.5,-0.6,1.2,1,1.2,c],[-0.8,-0.3,-0.3,1.6,0.6,0.6,c],[-0.3,-0.3,-0.8,0.6,0.6,1.6,c]]; }
function w9CrateM(){ return [[-0.45,0,-0.45,0.9,0.9,0.9,'#b5793f'],[-0.47,0.4,-0.47,0.94,0.1,0.94,'#7d4f24']]; }
/* a gull, and its wings to flap */
function w9GullM(){ return [[-2,-0.6,-1,4,2,2,'#ffffff'],[2,0.2,-0.8,2,1.8,1.6,'#ffffff'],[4,0.6,-0.3,1.4,0.6,0.6,'#f2b632'],[3,1.2,0.8,0.5,0.6,0.1,INK],[-3.6,-0.2,-0.6,1.8,1,1.2,'#c9d2dc']]; }
function w9GullWingM(sx){ return sx>0?[[0,0,-1,3.6,0.5,2,'#dfe4ea'],[3.4,0.2,-0.8,1.6,0.4,1.6,'#3a3a40']]:[[-3.6,0,-1,3.6,0.5,2,'#dfe4ea'],[-5,0.2,-0.8,1.6,0.4,1.6,'#3a3a40']]; }

/* one-way ledges are yellow girders, and bouncy blocks are tyres */
SEMI_LOOKS.scrapGirder=(g,part)=>{ const y='#f2b632',l='#ffe08a',d='#9a6a10';
  PX(g,y,0,0,16,16); PX(g,l,0,0,16,1); PX(g,d,0,7,16,1);
  if(part===0){ for(let x=1;x<16;x+=4) PX(g,d,x,3,2,2); PX(g,d,0,15,16,1); return; }
  for(let x=0;x<16;x+=8) PX(g,'#1c1a20',x+1,1,3,2); for(let x=2;x<16;x+=5) PX(g,'#5a3a08',x,4,2,2);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.scrapGirder='#7a5208';
BOUNCE_LOOKS.scrapTyre=(g,part,c)=>{
  if(part===0){ PX(g,c[2],0,0,16,16); PX(g,c[0],1,1,14,14); PX(g,c[1],3,3,10,10); PX(g,'#8a8f99',5,5,6,6); PX(g,'#c9d2dc',6,6,4,4); PX(g,'#5a5f68',7,7,2,2); return; }
  PX(g,c[0],0,0,16,16); for(let x=0;x<16;x+=4){ PX(g,c[2],x,1,2,3); PX(g,c[2],x+2,5,2,3); PX(g,c[2],x,9,2,3); }
  PX(g,c[1],0,13,16,1); PX(g,'#d8d8d0',0,14,16,1); PX(g,c[2],0,15,16,1); };

/* ---------- the world's own creatures ---------- */
/* the Zapbot, in safety yellow with teal ear-plates; and the chute's drums */
function w9mZapbot(){ return mDrone('#e8a92a','#9a6a10','#ffe08a').concat([[-3.9,2.6,-1,0.4,1.6,2,'#3f8f8c'],[3.5,2.6,-1,0.4,1.6,2,'#3f8f8c'],[-2.6,4.2,2.4,1.6,0.6,0.2,'#b5562e']]); }
function w9mDrumRoll(){ const c='#3f8f8c',d='#2a5a58'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.8,-3.8,-3.7,7.6,7.6,0.9,d],[-3.8,-3.8,2.8,7.6,7.6,0.9,d],[-3.8,-3.8,-0.5,7.6,7.6,0.9,d],
  [-1.6,-1.6,3.7,3.2,3.2,0.15,'#f2b632'],[-0.5,-0.5,3.85,1,1,0.15,'#1c1a20'],[1.6,1.8,3.7,1,1,0.3,'#c9d2dc']]; }

/* The Rivet Rat: grey, pink-eared, a collar of rivets down its back. Seen from the side, nose to the right. */
function w9mRat(){ const c='#8a7a72',d='#5a4c48',p='#ff9aa8',s='#c9d2dc'; return scaled([
  [-3,0.8,-2,6,3,4,c],[-3.4,1.4,-1.6,1,2,3.2,d],[2.6,1.2,-1.4,2.6,2.2,2.8,c],[5,1.6,-0.6,1,1,1.2,p],
  [2.6,3.2,-1.8,1.2,1.4,0.6,p],[2.6,3.2,1.2,1.2,1.4,0.6,p],...eye(3.4,2.4,1.4,1.1,1.1,0.6,0.7,0.4,0.2),
  [-6.5,1.2,-0.3,3.6,0.5,0.6,p],[-7.5,1.7,-0.3,1.2,0.5,0.6,p],[5.6,1.9,1.1,1.4,0.15,0.1,'#e0d8d0'],[5.6,1.4,1.1,1.4,0.15,0.1,'#e0d8d0'],
  [-2.4,0,-1.8,1.2,0.8,1,d],[1.2,0,-1.8,1.2,0.8,1,d],[-2.4,0,0.8,1.2,0.8,1,d],[1.2,0,0.8,1.2,0.8,1,d],
  [-2,3.8,-0.5,0.8,0.4,0.8,s],[-0.4,3.8,-0.5,0.8,0.4,0.8,s],[1.2,3.8,-0.5,0.8,0.4,0.8,s]],0.85); }
/* It scurries, stops to sniff the air, and then darts off, toward the hero if he is near and on its level. */
defEnemy('scrapRat',{w:0.8,h:0.55,stomp:true, init(e){ e.vx=-2; e.st=0; e.stT=0.8+Math.random()*1.2; e.fast=0; },
  mesh:()=>G1('scrapRat',w9mRat),
  tick(e,dt){ e.stT-=dt; e.fast=Math.max(0,e.fast-dt);
    if(e.st===0){ e.vx=sgn(e.vx)*(e.fast>0?3.6:2); if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); if(e.stT<=0){ e.st=1; e.stT=0.45+Math.random()*0.4; } }
    else { const v=e.vx; e.vx=0; walk(e,dt); e.vx=v;
      if(e.stT<=0){ const p=player; if(!p.dead&&Math.abs(p.y-e.y)<1.5&&Math.abs(p.x-e.x)<8) e.vx=(p.x<e.x?-1:1)*2; e.st=0; e.fast=0.7; e.stT=1.2+Math.random()*1.4; } } },
  anim(e,m,dt,time){ m.scale.x=e.vx<0?-1:1; m.rotation.y=0.25*(e.vx<0?-1:1); const run=e.st===0;
    m.position.y=e.y+(run?Math.abs(Math.sin(time*(e.fast>0?30:20)+e.x))*0.05:0); m.rotation.z=run?0:Math.sin(time*14)*0.05; }});

/* Torchbot: a teal welding robot on tracks, an arm with a torch out in front. Side on, facing right. */
function w9mWelder(){ const c='#3f8f8c',l='#6fc0b8',d='#2a5a58',y='#f2b632',k='#1c1a20'; return [
  [-3.4,0,-2.6,6.8,1.6,5.2,k],[-3.8,0.3,-2.8,0.8,1,5.6,'#4a4552'],[3,0.3,-2.8,0.8,1,5.6,'#4a4552'],[-2.4,0.5,2.62,1,0.6,0.1,'#8a94a0'],[1.4,0.5,2.62,1,0.6,0.1,'#8a94a0'],
  [-2.8,1.6,-2.2,5.6,4.4,4.4,c],[-2.8,6,-2.2,5.6,0.5,4.4,l],[-1.6,2.4,2.2,3.2,1.4,0.2,y],[-1.2,2.5,2.4,0.6,1.2,0.1,k],[0.2,2.5,2.4,0.6,1.2,0.1,k],
  [-1.8,6.5,-1.8,3.8,2.8,3.6,c],[2,6.8,-1.6,0.4,1.9,3.2,k],[2.1,7.3,-1.1,0.4,0.8,2.2,'#7df3c8'],[-1.2,6.9,1.8,1.2,1.2,0.2,d],
  [-0.4,9.3,-0.3,0.6,1.6,0.6,d],[-0.7,10.9,-0.6,1.2,0.6,1.2,'#ff4f4f'],
  [2.8,3.6,-0.5,2.4,1,1,d],[5,3.2,-0.6,1.2,1.8,1.2,'#8a94a0'],[6.2,3.7,-0.3,0.8,0.8,0.6,'#ff7a1f'],[-3.6,2.4,-1.4,0.8,3,2.8,d]]; }
function w9mWeldFlame(){ return [[7,3.4,-0.8,4,1.4,1.6,'#ffe14d'],[10,3.6,-0.6,4.5,1,1.2,'#7df3ff'],[14,3.8,-0.4,3,0.6,0.8,'#ffffff'],[7,3.8,-0.4,9,0.6,0.8,'#fff3c2']]; }
/* He trundles about, turning at ledges. Every few seconds he stops, turns to face the hero, his torch sputters for a
   moment, and then it burns for a second and a bit, two tiles out in front of him. From above he is a plain stomp. */
defEnemy('scrapWelder',{w:0.9,h:1.1,stomp:true,fireproof:true, init(e){ e.vx=-1; e.dir=-1; e.st=0; e.stT=1.5+Math.random()*1.5; },
  mesh(){ const g=G1('scrapWelder',w9mWelder), u=g.userData; u.flame=vmesh('scrapWeldFlame',w9mWeldFlame,MAT.glow); u.flame.castShadow=false; u.flame.visible=false; g.add(u.flame); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; e.dir=e.vx<0?-1:1; walk(e,dt);
      if(e.stT<=0&&e.onGround){ e.st=1; e.stT=0.7; e.dir=p.x<e.x?-1:1; if(onScreen(e)){ soundAt(e.x); sfx.fuse(); } } }
    else { const v=e.vx; e.vx=0; walk(e,dt); e.vx=v;
      if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=1.3; if(onScreen(e)){ soundAt(e.x); sfx.laser(); } } }
      else { const a=e.x+e.dir*0.55, b=e.x+e.dir*2.1, lo=Math.min(a,b), hi=Math.max(a,b);
        if(!p.dead&&p.x+p.w/2>lo&&p.x-p.w/2<hi&&p.y<e.y+0.95&&p.y+p.h>e.y+0.3) hurtPlayer();
        if(e.stT<=0){ e.st=0; e.stT=2.2+Math.random()*1.2; e.vx=e.dir; } } } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir; m.rotation.y=0.3*e.dir;
    u.flame.visible=e.st===2||(e.st===1&&((time*20|0)%3===0)); if(u.flame.visible) u.flame.scale.set(0.9+Math.random()*0.2,0.8+Math.random()*0.4,1);
    if(e.st===2){ glowAt(e.x+e.dir*1.2,e.y+0.5,0.4,0x9fe8ff,1.3,5); if(Math.random()<dt*40) spawnPart(e.x+e.dir*(1+Math.random()),e.y+0.5,0.2,Math.random()<0.5?'#ffe14d':'#ffffff',(Math.random()-0.5)*4,1+Math.random()*3,(Math.random()-0.5)*2,0.35,0.05,16,true); }
    m.rotation.z=e.st===0?Math.sin(time*8+e.x)*0.03:0; }});

/* Magnet Mag: a crane's electromagnet, red, with a grumpy face, hung on a cable from somewhere above. */
function w9mMagnet(){ const r='#c9302a',l='#ff6a5a',k='#1c1a20',y='#f2b632'; return [
  [-6,1.6,-3,12,4,6,r],[-6,5.6,-3,12,0.6,6,l],[-6.4,0,-3.2,12.8,1.6,6.4,'#c9d2dc'],[-6.45,0,-3.25,12.9,0.4,6.5,'#8a94a0'],
  [-2,6.2,-1.4,4,1.2,2.8,k],[-0.7,7.4,-0.7,1.4,0.8,1.4,y],[-6,1.6,3.02,12,0.5,0.1,y],
  [-4.6,2.6,3,2,2,0.2,WHITE],[2.6,2.6,3,2,2,0.2,WHITE],[-3.9,2.9,3.2,1.2,1.3,0.15,k],[3.1,2.9,3.2,1.2,1.3,0.15,k],[-5,4.4,3,3,0.5,0.25,k],[2,4.4,3,3,0.5,0.25,k]]; }
function w9mCable(){ return [[-0.4,0,-0.4,0.8,8,0.8,'#24262c']]; }
/* It swings on its cable for ever: `len` tiles of cable above its top, `amp` the swing in radians, `sp` how fast. Its
   sides and its underside hurt; its top bounces whoever lands on it. (x, y) is the foot of the swing. */
defEnemy('scrapMagnet',{w:1.5,h:0.9,fly:true,heavy:true,fireproof:true,bouncy:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.len=d.len||6; e.amp=d.amp===undefined?0.7:d.amp; e.sp=d.sp||1.2; e.t=d.phase||0; e.a=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('scrapMagnet',w9mMagnet); u.cable=vmesh('scrapCable',w9mCable); u.cable.castShadow=false; u.cable.position.y=0.9; g.add(u.body,u.cable); return g; },
  tick(e){ e.a=e.amp*Math.sin(e.t*e.sp); e.x=e.ox+Math.sin(e.a)*e.len; e.y=e.oy+(1-Math.cos(e.a))*e.len; },
  bounced(e){ sfx.clonk(); burst(e.x,e.y+0.9,'#ffe14d',5,3,0.08,0.3,true); },
  anim(e,m,dt,time){ const u=m.userData; u.cable.rotation.z=e.a; u.cable.scale.y=e.len; u.body.rotation.z=e.a*0.5;
    if(Math.random()<dt*3) spawnPart(e.x+(Math.random()-0.5)*1.4,e.y,0.4,'#bfeaff',(Math.random()-0.5)*2,-1,0,0.25,0.05,0,true); }});

/* ---------- the theme ---------- */
THEMES.scrap={ music:'scrap', air:'hum',
  /* late afternoon: a hazy blue going to amber over the heaps */
  sky:['#5d7fa6','#d9a27a','#ffd39a'], skyMid:0.55, glowCol:0xffc070, sunGlow:0.8, cloud:0.4, cloudCol:'#ffe6c8', cloudShade:'#b07a6a', cloudY:0.7,
  fog:0xd8a888, fogNear:16, fogFar:140,
  hemiSky:0xfff0dc, hemiGround:0x9a7a6a, hemiI:0.6, sunI:0.75, sunCol:0xffd8a8, sunDir:[-0.5,0.62,0.5],
  /* packed dirt and gravel with flecks of rust and teal, and a yellow line along the lip */
  top:'#7a6a5a', topS:['#8a7a68','#6a5a4c','#9a6a4a','#5f8a84'], dirt:'#5a4638', dirtS:['#4a3a2e','#6a5242','#3f342c'], cap:'#6a5a4a', capL:'#f2b632', capD:'#2a221c',
  brick:['#b5562e','#7a3418','#e08a5a'], hard:['#4f8a8b','#8ccfc8','#2f5658'], pipe:['#e8a92a','#ffe08a','#9a6a10','#2a1c0a'],
  semi:'scrapGirder', plat:['#f2b632','#9a6a10'], dust:'#d9c2a8', back:-5.5,
  liquid:{kind:'oil',a:'#141018',b:'#6a4a9a',op:1,far:60,mirror:0.5,glint:'#6ff0c8',flow:0.25},
  bounce:{kind:'scrapTyre',cols:['#2a262e','#4a4552','#141216']}, bounceCol:'#7a7480',
  sticky:['#231d24','#4a3f4c','#0f0c10'], stickyCol:'#1a141c',
  laser:'#ff3b2e', crack:['#9a9088','#c4bab0','#6a625c'], cart:['#e8a92a','#ffe08a','#2a2a30'], rail:['#6a7078','#4a3a2e'], rollerCol:'#3f8f8c', heapCol:'#6a5a4a',
  disc:['#ffd27a','#fff0c0','#e0782a'], bloom:0.95, hi:0.18, rays:0.35, sat:1.08, grade:{shadow:[0.95,0.97,1.06],high:[1.07,1.0,0.92]},
  skins:{drone:w9mZapbot, roller:w9mDrumRoll},
  looks:[null,
    /* knocking-off time: the sun going down red behind the cranes */
    {sky:['#3e4f8f','#e07a6a','#ffc27a'],skyMid:0.52,fog:0xd88a74,sunCol:0xffb080,hemiSky:0xffd8c0,hemiGround:0x8a5a5a,glowCol:0xff8a40,sunGlow:1,sunDir:[-0.65,0.42,0.5],
      disc:['#ff8a3d','#ffd27a','#b3420f'],cloudCol:'#ffc0a0',cloudShade:'#a0587a',rays:0.5,grade:{shadow:[1.0,0.93,1.04],high:[1.08,0.99,0.9]}},
    /* dusk: the lamps coming on, one by one */
    {sky:['#1e2a5a','#7a4a7a','#e88a6a'],skyMid:0.5,fog:0x6a4a6a,hemiSky:0xc0b0e0,hemiGround:0x7a5a5a,hemiI:0.56,sunI:0.45,sunCol:0xffa070,glowCol:0xff7a4a,sunGlow:0.55,stars:0.3,
      sunDir:[-0.7,0.3,0.5],disc:['#ff7a3a','#ffb070','#a03a1a'],cloud:0.35,cloudCol:'#a06a8a',cloudShade:'#3a2a4a',rays:0.25,lit:true,
      liquid:{kind:'oil',a:'#100c16',b:'#8a5ab0',op:1,far:60,mirror:0.55,glint:'#ffb070',flow:0.25},grade:{shadow:[0.94,0.93,1.1],high:[1.08,0.98,0.94]}},
    /* the night shift: a teal night, a moon, and the furnace glowing in the pits */
    {sky:['#060a18','#122848','#2a5a6a'],skyMid:0.55,fog:0x1a2a3a,hemiSky:0x8ab0d0,hemiGround:0x6a4a3a,hemiI:0.5,sunI:0.35,sunCol:0x9ab8e0,glowCol:0x9ab8e0,sunGlow:0.35,
      stars:0.75,shoot:1,sunDir:[-0.4,0.7,0.5],disc:['#eef4ff','#ffffff','#a0b0c8'],cloud:0.3,cloudCol:'#2a3a5a',cloudShade:'#0a1020',rays:0.15,lit:true,night:true,
      liquid:{kind:'slag',a:'#ff5a1f',b:'#ffd23e',op:1,mask:0.7,glint:'#fff2c0',flow:0.4},darkAmb:0x2a2c44,grade:{shadow:[0.9,0.96,1.14],high:[1.06,1.0,0.96]}},
    /* inside the compactor: smoke, furnace light from below, and the walls of crushed cars going up and up */
    {sky:['#1a0a0a','#6a2a1a','#ff7a2e'],skyMid:0.6,fog:0x6a2a1e,fogNear:12,fogFar:110,hemiSky:0xffb080,hemiGround:0xff6a2a,hemiI:0.66,sunI:0.5,sunCol:0xffa060,glowCol:0xff7a2e,
      sunGlow:0.5,stars:0,cloud:0.55,cloudCol:'#8a3a2a',cloudShade:'#2a0a0a',cloudY:0.78,disc:null,rays:0,haze:0.0012,lit:true,furnace:true,
      liquid:{kind:'oil',a:'#120a0a',b:'#ff7a2e',op:1,far:60,mirror:0.5,glint:'#ffb02e',flow:0.3},grade:{shadow:[1.04,0.94,0.98],high:[1.08,1.0,0.9]}}],
  /* the far view: heaps on the skyline and pylons striding across it, the compactor plant and its chimneys smoking,
     cranes swinging cars on their magnets, car stacks along the yard, gulls, and sparks
     flying from welders at work somewhere behind */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, lit=!!TH.lit, night=!!TH.night, furnace=!!TH.furnace, LV=S.L||L, fy=1.85;
    const rust=['#9a5a3a','#8a4a30','#a8683e','#7a4a34'];
    /* the floor of the yard behind the lane, over the oil */
    far.push([-120,fy-3,-70,W+240,3,64.5,furnace?'#3a2620':'#5a4a3c']);
    /* heaps on the skyline */
    for(let x=-90;x<W+90;x+=16+R()*20){ const z=-78-R()*18, w=20+R()*22, top=6+R()*9;
      hill(far,x,top,z,w,furnace?pick(R,['#4a2a22','#5a3226']):pick(R,rust),R,false);
      for(let k=0;k<5;k++){ const px=x+(R()-0.5)*w*0.5, s=1.5+R()*2.5; far.push([px-s/2,top-1.2+R()*1.5,z-1+R()*2,s,s*0.6,s,pick(R,['#3f8f8c','#c9d2dc','#e8a92a','#6a6e78','#c94a3a'])]); } }
    /* nearer heaps on the yard floor, with junk sticking out of them */
    for(let x=-60;x<W+60;x+=13+R()*16){ const z=-34-R()*16, w=9+R()*12, top=fy+2.5+R()*4.5;
      hill(far,x,top,z,w,furnace?pick(R,['#4a2a22','#5a3226']):pick(R,['#7a5a44','#8a5a3a','#6a5040']),R,false);
      for(let k=0;k<4;k++){ const px=x+(R()-0.5)*w*0.45, s=0.8+R()*1.6; far.push([px-s/2,top-0.8+R()*0.9,z+R()*1.5,s*(1+R()),s*0.6,s,pick(R,['#3f8f8c','#c9d2dc','#e8a92a','#6a6e78','#c94a3a','#26232a'])]); } }
    /* pylons, and the wires between them */
    if(!furnace){ let px=-70+R()*20, prev=null;
      for(;px<W+90;px+=44+R()*10){ const z=-60, h=16+R()*3, c=night?'#141a24':'#4a4e5a';
        for(let k=0;k<8;k++){ const w=3.4*(1-k/9); far.push([px-w/2,fy+k*h/8,z-0.4,w,h/8,0.8,c]); }
        far.push([px-4,fy+h-2,z-0.3,8,0.3,0.6,c],[px-3,fy+h-4.5,z-0.3,6,0.3,0.6,c],[px-0.2,fy+h,z-0.2,0.4,1.4,0.4,c]);
        if(prev!==null) for(const q of [[-3.8,-2.1],[3.6,-2.1],[-2.8,-4.6],[2.6,-4.6]]) far.push([prev+q[0],fy+h+q[1],z-0.05,px-prev,0.08,0.1,c]);
        if(night||lit) gf.push([px-0.25,fy+h+1.4,z-0.25,0.5,0.5,0.5,'#ff3b2e']);
        prev=px; } }
    /* the plant: a long shed with lit windows, and its chimneys, smoking */
    for(let i=0;i<Math.max(1,Math.round(W/170));i++){ const x=W*(0.15+0.7*R())+(i*W/3), z=-62-R()*6, w=26+R()*10, h=7+R()*3;
      far.push([x-w/2,fy,z-6,w,h,8,furnace?'#3a2a26':'#7a6e66'],[x-w/2-0.5,fy+h,z-6.5,w+1,0.6,9,furnace?'#2a1a18':'#5a5048'],[x-w/2,fy+h*0.55,z+2.01,w,0.6,0.05,'#f2b632']);
      for(let wx=x-w/2+1.5;wx<x+w/2-2;wx+=2.6) (lit||furnace?gf:far).push([wx,fy+h*0.25,z+2.02,1.4,1.4,0.05,lit||furnace?'#ffc860':'#3a4448']);
      for(let k=0;k<3;k++){ const sx=x-w/2+5+k*(w-10)/2, sh=h+9+R()*5, sz=z-3;
        far.push([sx-1,fy,sz-1,2,sh,2,'#9a8a7a'],[sx-1.05,fy+sh-3,sz-1.05,2.1,1,2.1,'#c94a3a'],[sx-1.05,fy+sh-1,sz-1.05,2.1,0.8,2.1,'#f2f0ea'],[sx-1.2,fy+sh,sz-1.2,2.4,0.4,2.4,'#5a5048']);
        if(lit) gf.push([sx-0.2,fy+sh+0.4,sz-0.2,0.4,0.4,0.4,'#ff3b2e']);
        for(let j=0;j<5;j++){ const m=new T.Mesh(geo('w9Puff',w9PuffM,1),MAT.vox), ph=j/5, top=fy+sh+0.4; world.add(m);
          critters.push({tick(dt,time){ const u=(time*0.11+ph+sx*0.013)%1; m.position.set(sx+u*7,top+u*10,sz-u*2); m.scale.setScalar(0.5+u*2.6); }}); } } }
    /* cranes, each with a car hanging from its magnet */
    for(let x=10+R()*30;x<W+20;x+=42+R()*26){ const z=-30-R()*8, h=13+R()*5, jib=7+R()*3, yl='#e8a92a', d='#9a6a10';
      far.push([x-0.7,fy,z-0.7,1.4,h,1.4,yl],[x-1.6,fy,z-1.6,3.2,0.8,3.2,'#4a4e58']);
      for(let y=fy+1;y<fy+h-1;y+=1.4) far.push([x-0.75,y,z+0.68,1.5,0.18,0.06,d],[x-0.75,y+0.7,z+0.68,0.18,0.7,0.06,d]);
      far.push([x-1.2,fy+h,z-1.1,2.4,1.6,2.2,yl],[x-4.5,fy+h+1.6,z-0.4,jib+4.5,0.6,0.8,yl],[x-4.8,fy+h+0.6,z-0.6,1.8,1,1.2,'#5a5f68'],[x-0.2,fy+h+2.2,z-0.2,0.4,2.4,0.4,yl]);
      gf.push([x-0.9,fy+h+0.5,z+1.12,1.8,0.7,0.05,lit?'#ffd27a':'#bfe0e8']); if(lit) gf.push([x+jib-0.3,fy+h+2.2,z-0.2,0.4,0.4,0.4,'#ff3b2e']);
      const len=5+((R()*4)|0), c=pick(R,w9Cars), m=new T.Mesh(geo('w9Load'+len+c,()=>w9LoadM(len,c),1),MAT.vox), ph=R()*9; m.position.set(x+jib-0.5,fy+h+1.6,z); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=Math.sin(time*0.7+ph)*0.09; m.rotation.y=Math.sin(time*0.3+ph)*0.3; }}); }
    /* walls of crushed cars along the yard, between the lane and the cranes */
    for(let x=-30;x<W+30;x+=8+R()*10){ const z=-11-R()*6, n=furnace?4+((R()*3)|0):1+((R()*3)|0); put(S.near,scaled(w9dCarStack(R,n),1.3),x*8,fy*8,z*8);
      if(R()<0.4) put(S.near,scaled(w9dTyres(R),1.6),(x+4)*8,fy*8,(z+1.5)*8); }
    /* in the compactor: its walls go up out of sight, and the rams above them come down and go up */
    if(furnace){ for(let x=-40;x<W+40;x+=7){ const z=-16-R()*3, h=24+R()*14; far.push([x,fy,z-3,6.6,h,3,pick(R,['#5a3a2e','#4a2e26','#6a4434'])]);
        for(let y=fy+0.6;y<h;y+=0.9+R()*0.6) if(R()<0.7) far.push([x+0.3+R()*4.6,y,z+0.01,0.7+R()*1.2,0.35+R()*0.3,0.1,shade(pick(R,w9Cars),0.75)]); }
      for(let x=10;x<W;x+=40){ const m=new T.Mesh(geo('w9Ram',()=>[[-6,0,-2,12,1.6,4,'#4a4e58'],[-6,1.6,-2,12,0.3,4,'#f2b632'],[-1,1.9,-1,2,20,2,'#8a94a0']],1),MAT.vox), ph=x; m.position.set(x,30,-13); world.add(m);
        critters.push({tick(dt,time){ m.position.y=27+Math.sin(time*0.25+ph)*4; }}); }
      for(let x=-20;x<W+20;x+=11+R()*9) gf.push([x,fy+0.05,-14.5,2+R()*3,0.3,0.2,pick(R,['#ff7a2e','#ff5a1f'])]); }
    /* gulls over the heaps */
    if(!night&&!furnace) for(let i=0;i<Math.ceil(W/60);i++){ const g=new T.Group(), wl=new T.Mesh(geo('w9GullL',()=>w9GullWingM(-1)),MAT.vox), wr=new T.Mesh(geo('w9GullR',()=>w9GullWingM(1)),MAT.vox);
      g.add(new T.Mesh(geo('w9Gull',w9GullM),MAT.vox),wl,wr); const x0=R()*W, y0=11+R()*5, z=-14-R()*14, ph=R()*9, rr=4+R()*5; g.position.set(x0,y0,z); world.add(g);
      critters.push({tick(dt,time){ const a=time*0.4+ph; g.position.x=x0+Math.cos(a)*rr; g.position.y=y0+Math.sin(a*2)*0.6; g.rotation.y=Math.sin(a)>0?Math.PI:0; const f=Math.sin(time*7+ph)*0.6; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    if(TH.disc) skyDisc(TH.disc,null,13.5);
    for(let x=-50;x<W+50;x+=16+R()*16) S.addCloud(x,12+R()*7,-40-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.3));
    /* dust in the air, and sparks */
    S.addWeather('dust',{n:60,size:[0.16,0.16],cols:furnace?['#ffb08a','#c87a5a']:['#f0dcc0','#d8bc98'],vel:[0.6,0.2,0],op:0.18,sway:[0.8,0.4,0.4],box:[46,16,10],z:-5});
    S.addWeather('ember',{n:night||furnace?70:22});
    for(let x=14;x<W;x+=30+R()*20) if(!night) S.addShaft(x,4+R()*3,-4-R()*2,2+R()*2,10,furnace?'#ff9a5a':lit?'#ffb080':'#ffe6b8',-0.45);
    /* welders somewhere behind the heaps: a shower of sparks now and then */
    critters.push({tick(dt){ if(!(dt>0)) return; if(Math.random()<dt*(lit?1.4:0.8)){ const x=camX+(Math.random()-0.5)*2*viewHalfW, z=-6-Math.random()*9, y=fy+1+Math.random()*3;
      for(let i=0;i<10;i++) spawnPart(x,y,z,Math.random()<0.5?'#ffe14d':'#ffb02e',(Math.random()-0.5)*3,1+Math.random()*3,(Math.random()-0.5),0.6+Math.random()*0.4,0.06,14,true); } }});
    /* the lamps a dark level asks for: posts by the lane, at the places it names */
    for(const lx of LV.lampsAt||[]){ let ty=0; while(ty<LV.H&&SOLID[LV.tiles[ty*LV.W+lx]]) ty++;
      put(S.near,w9dLamp(),lx*8,ty*8,-14); put(S.glow,w9dLampGlow('#ffb347'),lx*8,ty*8,-14); lamps.push({x:lx+0.6,y:ty+2.5,z:-1.6,col:0xffa040,power:1.6,reach:10}); }
  },
  /* on the ground: the yard fence along the back, and in front of it car stacks, sodium lamps, tyres, drums standing
     and lying in their puddles, cogs, a fridge, a television, hazard signs, heaps of odds and ends, cones, fire
     barrels when it is dark; on the lip, nuts and bolts and hubcaps */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, bz=D.back*8, lit=!!TH.lit;
    S.near.push([D.x*8,y,bz+0.3,8,0.35,0.3,'#7a828c'],[D.x*8,y+9.6,bz+0.3,8,0.35,0.3,'#7a828c']);
    for(let i=1;i<8;i+=2) S.near.push([D.x*8+i,y+0.35,bz+0.4,0.18,9.25,0.12,'#5f6770']);
    if(D.x%4===0) S.near.push([D.x*8-0.4,y,bz,0.8,11,0.8,'#4a5058']);
    if(!D.free(2)) return;
    const x=D.jx(), open=D.open;
    if(r<0.04&&D.free(6)&&open) put(S.near,w9dCarStack(R,2+((R()*2)|0)),x,y,D.zb(3.4,4.6));
    else if(r<0.075&&D.free(4)&&open){ const z=D.zb(2,4.4); put(S.near,w9dLamp(),x,y,z); put(S.glow,w9dLampGlow(lit?'#ffb347':'#fff0d0'),x,y,z); if(lit) lamps.push({x:x/8+0.6,y:D.ty+2.4,z:z/8,col:0xffa040,power:1.4,reach:9}); }
    else if(r<0.13) put(S.near,w9dTyres(R),x,y,D.zb(1.6,4.6));
    else if(r<0.18) put(S.near,w9dDrum(pick(R,w9DrumCols)),x,y,D.zb(1.5,4.6));
    else if(r<0.21) put(S.near,w9dDrumLying(pick(R,w9DrumCols)),x,y,D.zb(1.8,4.6));
    else if(r<0.25&&D.free(3)&&open) put(S.near,w9dCar(pick(R,w9Cars)),x,y,D.zb(2.4,4.4));
    else if(r<0.28&&D.free(3)&&open) put(S.near,w9dGear(pick(R,['#8a94a0','#9a5a3a','#6a6e78'])),x,y,D.zb(2,4.6));
    else if(r<0.31&&D.free(3)&&open) put(S.near,w9dFridge(pick(R,['#e8e4d8','#9fd0c8','#f0c8a0'])),x,y,D.zb(1.8,4.6));
    else if(r<0.34&&open) put(S.near,w9dHazard(),x,y,D.zb(1.4,3));
    else if(r<0.39) put(S.near,w9dHeap(R),x,y,D.zb(2,4.8));
    else if(r<(lit?0.45:0.41)){ const z=D.zb(1.6,4.4); put(S.near,w9dDrum('#5a3a2a'),x,y,z); if(lit){ put(S.glow,w9dFlame(),x,y,z); lamps.push({x:x/8,y:D.ty+1.3,z:z/8,col:0xff7a2e,power:1.2,reach:6}); } }
    else if(r<0.49) put(S.near,w9dTV(),x,y,D.zb(1.4,4.6));
    else if(r<0.54) put(S.near,w9dCone(),x,y,D.zb(1.2,4.6));
    else if(r<0.6){ const z=D.zb(1.3,4.6); S.near.push([x-3,y,z-1.5,6,0.08,3,'#18141c'],[x-1.5,y+0.08,z-0.6,2,0.03,1,'#7a5ab0'],[x+0.4,y+0.08,z-0.2,1.4,0.03,0.7,'#5fd0b0']); }
    const f=R(); if(f<0.14) put(S.near,w9dBits(R),D.jx(),y,D.zf()); else if(f<0.2) put(S.near,w9dHubcap(),D.jx(),y,D.zf());
  }
};

/* 9-1: the belt yard, late in the afternoon. Belts that help and belts that hinder, the first Volt, tyres to bounce up
   to a girder, Clonk the crusher under a gantry, a chute that rolls drums down a heap, and a boost pad over the oil.
   Twinkles: on the girder over the tyres; on a second Clonk's head, reached by bouncing on him as he climbs back up;
   in the tyre shed down the pipe. For Blorp, a crane mast with a life over it; for Tumble, a cracked door into a store
   of coins. */
function w9l1(){
  const B=LevelBuilder(262,'scrap');
  B.room(0,229).room(234,261,0,15,true);
  B.ground(0,40).ground(45,96).ground(101,150).ground(155,233);
  B.coins(7,3,3).row(11,5,'?M?').enemy('scrapRat',17);
  B.sign(21,'A belt carries whoever stands on it. Run with it, and fly!');
  B.conveyor(24,35,1,1).coins(25,3,10).row(29,6,'B?B');
  B.arc(38,4,8);
  /* the first Volt */
  B.sign(48,'Volt crackles for half of every three seconds. Stomp him while he is quiet.');
  B.enemy('volt',55).row(58,5,'B?B');
  /* tyres: a held bounce reaches the girder and the first twinkle */
  B.sign(61,'Old tyres bounce. Hold {jump} as you land to go high.');
  B.row(64,2,'JJ').coinCol(64,5,3).coinCol(65,5,3).row(66,9,'====').coins(66,10,2).twinkle(68,10);
  B.conveyor(72,83,1,-1).row(75,5,'?B?').enemy('scrapRat',80);
  /* Clonk under a gantry: he comes down on whoever walks under, and only there is the way on */
  B.sign(85,'Clonk drops on whoever walks under him. Let him rise, then run!');
  B.fill(88,9,94,9,HARD).enemy('clonk',91,7).coins(89,2,5);
  B.arc(95,4,7);
  B.checkpoint(105);
  B.row(109,5,'BOB').enemy('volt',113,2,{phase:1.5});
  /* for Blorp: a crane mast standing on nothing, a life over its top */
  B.fill(118,6,119,12,HARD).coins(118,13,2).row(118,15,'L');
  B.enemy('scrapRat',123);
  /* for Tumble: a cracked door, and a store of coins behind it */
  B.fill(126,2,131,4,HARD).clear(127,2,130,3).cracked(126,2,126,3).coinBox(127,2,130,3).coins(127,5,4);
  /* a chute at the top of a heap rolls drums down the steps */
  B.sign(134,'Drums roll out of the chute. Jump them, or bounce off the top.');
  B.ground(137,139,3).ground(140,142,4).ground(143,145,5).ground(146,150,7).chute(146,5,3.6,-1).coins(147,8,3);
  B.arc(150,8,6);
  /* a second Clonk in the open: bounce on his head as he climbs, and ride him up to the twinkle */
  B.enemy('clonk',161,7).coins(160,2,3).twinkle(161,9);
  /* a boost pad and a long jump over the oil */
  B.sign(166,'A boost pad fires you along. Keep running and jump at the edge!');
  B.boost(170,174,1).clear(175,0,183,1).coins(177,6,5);
  B.row(188,5,'?B?').enemy('scrapRat',191);
  B.warp(194,2,'in').enemy('volt',198).warp(201,3,'out',true);
  B.stairs(204,6).fill(210,2,210,7,HARD);
  B.goal(216);
  /* the tyre shed: a belt that runs backwards, a tyre, and the third twinkle on a girder */
  B.fill(230,2,233,15,GROUND).fill(234,2,234,15,HARD).fill(261,2,261,15,HARD).ground(234,261);
  B.warp(236,2,'in',true).warp(257,2,'out');
  B.conveyor(240,253,1,-1).coinBox(240,3,243,4).row(247,2,'J').coinCol(247,5,3).row(249,9,'===').twinkle(250,10).coins(252,6,3).row(243,8,'?L?');
  return B.L;
}

/* 9-2: magnet mile, at sunset. The first lasers, the first Zapbot, a cart on a gantry over a long pit of oil, two lasers
   out of step, Magnet Mag swinging over the floor, then over a post in the oil, and lasers that shine up from the floor.
   Twinkles: over the cart's run; over the post, from a bounce off Mag's top; in the laser vault down the pipe. For
   Pogo, a girder seven up with a life over it; for Pip, coins far out over the oil from the top of the crates. */
function w9l2(){
  const B=LevelBuilder(270,'scrap');
  B.room(0,237).room(242,269,0,15,true);
  B.ground(0,38).ground(43,86).ground(101,148).ground(153,155,3).ground(160,241);
  B.coins(6,3,3).row(10,5,'?M?').enemy('scrapRat',16);
  B.sign(19,'A laser! It flickers, then fires. Wait for it to go out, and walk under.');
  B.fill(23,7,25,7,HARD).laser(24,7,'d',5,4.5,0,{duty:0.35}).coins(26,3,3);
  B.row(30,5,'B?B').arc(36,4,8);
  /* the first Zapbot, and a block to hide behind */
  B.sign(45,'A Zapbot beeps three times, then fires straight across. Jump the shot, or stomp the bot.');
  B.fill(49,2,49,3,HARD).enemy('drone',55,4.5,{ry:2}).row(58,5,'?').enemy('scrapRat',62);
  /* for Pogo: a girder seven up, with a life over it */
  B.row(66,8,'===').coins(66,9,3).row(67,12,'L');
  /* the crates, and the cart over the oil; from the top of the crates a flying leap reaches the coins far out */
  B.stairs(73,3).fill(76,2,79,4,HARD).coins(76,5,4).enemy('scrapRat',83);
  B.cart(87,2,3,[[11,0]],4.5).twinkle(93,5).coins(88,8,9);
  B.checkpoint(106);
  B.sign(110,'Two lasers, out of step. There is room to wait between them.');
  B.fill(113,7,121,7,HARD).laser(114,7,'d',5,4,0,{duty:0.4}).laser(120,7,'d',5,4,2,{duty:0.4}).coins(115,3,4);
  B.row(124,5,'?N?').enemy('scrapRat',127);
  /* Magnet Mag sweeps the floor */
  B.sign(130,'Magnet Mag swings on his cable. Run under as he swings away, or bounce on his top.');
  B.enemy('scrapMagnet',138,2.5,{len:7,amp:0.62,sp:1.3}).coins(136,3,5);
  B.row(144,5,'B?B');
  /* a post in the oil, and Mag swinging over it: from his top, a bounce to the second twinkle */
  B.enemy('scrapMagnet',154,5.6,{len:6,amp:0.6,sp:1.2,phase:1.5}).twinkle(154,10).arc(148,6,5);
  B.row(164,5,'?B?').enemy('volt',168);
  B.sign(171,'These lasers shine up from the floor. Hop each one while it is dark.');
  B.laser(175,2,'u',6,3.2,0).laser(179,2,'u',6,3.2,1.6).coins(176,3,3);
  B.fill(184,2,184,3,HARD).enemy('drone',189,4.5,{ry:2});
  B.row(192,5,'B?B').enemy('scrapRat',195);
  B.warp(198,2,'in').enemy('scrapRat',202).warp(206,3,'out',true);
  B.stairs(212,6).fill(218,2,218,7,HARD);
  B.goal(224);
  /* the laser vault: two beams down from the roof, and the third twinkle between them */
  B.fill(238,2,241,15,GROUND).fill(242,2,242,15,HARD).fill(269,2,269,15,HARD).ground(242,269);
  B.warp(244,2,'in',true).warp(265,2,'out');
  B.fill(249,7,259,7,HARD).laser(251,7,'d',5,3.6,0,{duty:0.4}).laser(257,7,'d',5,3.6,1.8,{duty:0.4}).twinkle(254,2).coins(252,4,5).coinBox(247,3,248,5).row(253,10,'?L?');
  return B.L;
}

/* 9-3: the switchyard, at dusk. The first switch: a red gate, and a blue bridge over the oil. Torchbots, flame jets,
   a second switch that brings red back, a switch on a post to pound, and red lasers on a switch. Every gate has its
   switch before it, so whichever colour the hero brings, the way is open.
   Twinkles: over the blue bridge; at the top of the red steps, for whoever turns red back on; in the switch room down
   the pipe, up the blue steps. For Tumble, a crawl-way one tile high into a store of coins; for Blorp, a lamp mast. */
function w9l3(){
  const B=LevelBuilder(272,'scrap');
  B.room(0,239).room(244,271,0,15,true);
  B.ground(0,36).ground(46,98).ground(103,138).ground(148,160).ground(165,243);
  B.coins(6,3,3).row(10,5,'?M?').enemy('scrapWelder',17);
  B.sign(20,'Torchbot stops to weld whatever is in front of him. Stomp him from above!');
  B.row(23,5,'B?B').enemy('scrapRat',27);
  /* the first switch: a red gate, and a blue bridge */
  B.sign(29,'A switch! Bump it from below. Red blocks go, and blue blocks come.');
  B.row(32,5,'X').fill(35,2,35,6,RED).fill(35,7,35,15,HARD);
  B.row(37,2,'UUUUUUUUU').coins(38,4,3).twinkle(41,5).coins(43,4,2);
  B.sign(48,'Flame jets flare in turn. Wait for the flame to drop.');
  B.jet(52,2,3,3).jet(56,2,3,3,1.5).coins(53,3,3).row(59,5,'?B?').enemy('scrapWelder',64);
  /* the second switch brings red back: red steps up to a girder and the second twinkle */
  B.row(70,5,'X').row(74,4,'RR').row(77,7,'RR').row(80,10,'===').twinkle(81,11);
  B.enemy('scrapRat',86).row(89,5,'B?B').enemy('volt',93);
  B.arc(97,4,7);
  B.checkpoint(107);
  B.row(111,5,'BOB').enemy('scrapWelder',115);
  /* for Tumble: a crawl-way one tile high, and coins at the end of it */
  B.fill(119,2,126,4,HARD).clear(119,2,122,2).clear(123,2,125,3).coinBox(123,2,125,3).coins(120,5,6);
  /* a switch on a post: it can only be pounded. Beyond it, a red gate and a blue bridge again */
  B.sign(129,'This switch is on a post. Jump on top and press {down} to pound it.');
  B.fill(133,2,133,3,HARD).row(133,4,'X').fill(137,2,137,6,RED).fill(137,7,137,15,HARD);
  B.row(139,2,'UUUUUUUUU').coins(140,4,7);
  B.enemy('volt',152).row(155,5,'?B?');
  B.arc(159,4,7);
  /* for Blorp: a lamp mast on nothing, a life over it */
  B.fill(170,5,170,11,HARD).coins(170,12,1).row(170,14,'L');
  B.enemy('scrapWelder',175).row(178,5,'B?B');
  /* red lasers, on while red is solid; the switch before them puts them out */
  B.row(183,5,'X').fill(187,9,188,15,HARD).laser(187,8,'d',6,0,0,{sw:'red'}).laser(188,8,'d',6,0,0,{sw:'red'});
  B.warp(192,2,'in').enemy('scrapRat',197).warp(202,3,'out',true);
  B.jet(207,2,3,2.8).coins(208,3,2).enemy('scrapRat',210);
  B.stairs(214,6).fill(220,2,220,7,HARD);
  B.goal(226);
  /* the switch room: blue steps to the third twinkle, and a switch to bring them if they are not there */
  B.fill(240,2,243,15,GROUND).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD).ground(244,271);
  B.warp(246,2,'in',true).warp(267,2,'out');
  B.row(250,5,'X').row(254,4,'UU').row(257,7,'UU').row(260,10,'===').twinkle(261,11).coinBox(262,3,264,4).coins(254,6,2).coins(257,9,2);
  return B.L;
}

/* 9-4: the night shift. A dark yard lit by sodium lamps, the furnace glowing in the pits, and everything on the beat:
   the red and blue blocks change over every two seconds. Tar to wade through and to kick up, a beat bridge over the
   furnace, a cart over it, a chute down a heap in the dark, and Torchbots lighting it up.
   Twinkles: over the middle of the beat bridge; on top of a pair of tar walls, kicked up between them; in the furnace
   room down the pipe, behind a door that opens on the beat. For Pip, a ledge across a gap of eleven from the top of
   the stairs; for Pogo, a girder seven up with a hidden life over it. */
function w9l4(){
  const B=LevelBuilder(276,'scrap');
  B.room(0,241).room(246,275,0,15,true).beat(2).set('dark',0.55).set('lightR',5.4).liquid(1);
  B.set('lampsAt',[9,36,66,94,121,154,183,211,231,250,266]);
  B.ground(0,52).ground(64,88).ground(93,140).ground(152,190).ground(196,245);
  B.coins(6,3,3).row(10,5,'?M?').enemy('volt',16);
  /* tar */
  B.sign(19,'Tar! It slows your feet, and you cannot jump high from it.');
  B.sticky(23,1,32,1).coins(24,3,8).enemy('scrapRat',29);
  /* the beat, over solid ground */
  B.sign(36,'Red and blue blocks swap on the beat. Three ticks, and they change over.');
  B.row(40,4,'RR').row(44,4,'UU').coins(40,6,2).coins(44,6,2).row(48,7,'===').coins(48,8,3);
  /* a bridge on the beat over the furnace, with a post between the colours */
  B.sign(50,'A bridge on the beat. Wait on a post for the next colour.');
  B.row(53,2,'RRR').fill(56,0,56,2,HARD).row(57,2,'UUU').fill(60,0,60,2,HARD).row(61,2,'RRR').coins(53,4,3).coins(61,4,3).twinkle(58,6);
  B.enemy('scrapWelder',70).row(73,5,'?B?');
  /* two tar walls: slide, kick, and climb to the second twinkle at the top */
  B.sign(77,'Slide down tar and you all but stop. Kick between two tar walls to climb.');
  B.sticky(80,4,80,12).sticky(84,4,84,12).coinCol(82,5,6).twinkle(82,13);
  B.arc(88,4,6);
  B.checkpoint(97);
  B.row(100,5,'?F?').enemy('volt',104).enemy('scrapRat',108);
  /* for Pip: from the top of the stairs, a ledge eleven tiles off, with a life over it */
  B.stairs(111,6).fill(117,2,117,7,HARD).row(129,7,'===').coins(129,8,3).row(130,11,'L');
  B.enemy('scrapWelder',124).row(134,5,'B?B');
  /* a cart over the furnace */
  B.cart(141,2,3,[[8,0]],4.2).coins(143,5,7);
  /* a chute at the top of a heap, in the dark */
  B.ground(156,158,3).ground(159,161,4).ground(162,170,6).chute(162,4,3.4,-1).coins(163,7,5);
  B.enemy('scrapRat',176).row(173,5,'?B?');
  /* for Pogo: a girder seven up, and a hidden life over it */
  B.row(180,8,'===').coins(180,9,3).row(181,12,'I');
  B.enemy('volt',186);
  /* beat stairs over the last of the furnace */
  B.row(191,3,'UU').row(193,3,'RR').coins(191,5,4);
  B.sticky(199,1,205,1).enemy('scrapWelder',203);
  B.warp(208,2,'in').enemy('scrapRat',213).warp(214,3,'out',true);
  B.stairs(216,6).fill(222,2,222,7,HARD);
  B.goal(228);
  /* the furnace room: a vault whose door opens on the beat, and the third twinkle in it */
  B.fill(242,2,245,15,GROUND).fill(246,2,246,15,HARD).fill(275,2,275,15,HARD).ground(246,275);
  B.warp(248,2,'in',true).warp(271,2,'out');
  B.coinBox(252,3,254,4).fill(257,2,265,7,HARD).clear(258,2,264,5).fill(257,2,257,5,RED).twinkle(262,2).coinBox(260,3,264,4).row(267,5,'?L?');
  return B.L;
}

/* 9-5: the compactor. A climb from the bottom of the crusher to its rim, with the oil rising behind, and every belt
   running the wrong way. Tyres to bounce up, Clonk crushing, a cart that runs up a gantry, a lift, drums down a heap,
   Mag swinging over the deck, and Torchbots and Zapbots on the way.
   Twinkles: over the first backward belt; over Mag, from a bounce off his top; and in a hollow under the deck, through
   a cracked floor. For Blorp, a girder mast standing on nothing with a life over it; for Tumble, a cracked door to a
   store of coins. */
function w9l5(){
  const B=LevelBuilder(230,'scrap',34);
  B.rise(0.14,22,14);
  B.ground(0,20).ground(24,45,5).ground(46,48,6).ground(52,82,9).ground(93,118,13).ground(122,142,17).ground(143,145,19).ground(146,175,21).ground(180,229,25);
  B.coins(5,3,3).row(8,5,'?M?').enemy('scrapRat',14);
  B.sign(11,'The compactor is filling with oil. Climb, and keep climbing!');
  B.arc(19,4,6);
  /* floor two: a belt that runs the wrong way, and the first twinkle over it */
  B.sign(26,'The belts in here all run the wrong way. Keep pushing!',5);
  B.conveyor(28,41,4,-1).coins(29,6,4).twinkle(34,7).coins(36,6,4).enemy('scrapRat',43,5);
  B.coins(46,7,3);
  /* floor three: Clonk, a Zapbot, a backward belt and a Torchbot */
  B.enemy('clonk',58,14).coins(57,9,3).row(62,12,'?O?').enemy('drone',67,11.5,{ry:2});
  B.conveyor(70,80,8,-1).enemy('scrapWelder',76,9).coins(71,11,4);
  /* a cart that runs up a gantry to the next deck */
  B.cart(83,9,3,[[3,0],[4,4]],3.8).coins(84,11,2).coins(88,14,2);
  B.checkpoint(97,13);
  /* a hollow under the deck, through a cracked floor: the third twinkle */
  B.clear(99,10,105,11).cracked(100,12,101,12).twinkle(104,10).coins(102,10,2);
  B.enemy('volt',108,13).conveyor(106,116,12,-1).coins(107,15,3);
  /* a lift up to the next deck */
  B.plat(119,13,3,'y',5,0.9).coinCol(120,15,3);
  /* floor five: Mag over the deck, and a bounce off his top to the second twinkle; a mast for Blorp */
  B.enemy('scrapMagnet',128,20.2,{len:7,amp:0.55,sp:1.2}).twinkle(128,24).coins(124,18,2);
  B.fill(136,20,137,27,HARD).coins(136,28,2).row(136,31,'L');
  B.enemy('scrapRat',140,17);
  /* drums down the heap from the top deck */
  B.chute(146,19,3.6,-1).coins(143,20,3);
  B.conveyor(148,158,20,-1).enemy('scrapWelder',154,21).row(150,24,'?F?');
  /* for Tumble: a cracked door into a store of coins */
  B.fill(160,21,165,23,HARD).clear(161,21,164,22).cracked(160,21,160,22).coinBox(161,21,164,22).coins(161,24,4);
  B.enemy('drone',170,23.5,{ry:1.5});
  /* a tyre at the edge, to bounce over the last of the oil to the rim */
  B.row(174,21,'J').coinCol(174,24,3).arc(176,26,5);
  B.enemy('scrapRat',184,25);
  B.stairs(186,4,1,25).fill(190,25,190,28,HARD);
  B.goal(196,25);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the great crane: a lattice mast on a plinth, its cab and jib, a counterweight, and a chimney beside it */
function w9mpCrane(){ const y='#e8a92a',d='#9a6a10',k='#3a3f48', b=[[-11,0,-11,22,1.4,22,'#6a5a4a'],[-4.4,1.4,-4.4,8.8,2,8.8,k],[5,1.4,4,4,1.2,4,'#5a4a3c']];
  for(let i=0;i<4;i++){ const px=i%2?2.2:-3.2, pz=i<2?-3.2:2.2; b.push([px,3.4,pz,1,30,1,y]); }
  for(let h=5;h<33;h+=3.2) b.push([-3.4,h,-3.4,6.8,0.5,0.6,d],[-3.4,h,2.8,6.8,0.5,0.6,d],[-3.4,h,-3.4,0.6,0.5,6.8,d],[2.8,h,-3.4,0.6,0.5,6.8,d],[-2.4,h+1.6,2.9,4.8,0.4,0.4,d]);
  b.push([-4,33.4,-4,8,4,8,y],[-3.6,34.4,4.02,3,2,0.2,'#9fd8e0'],[-12,37.4,-1.2,26,1.6,2.4,y],[-12,39,-0.6,26,0.4,1.2,d],[-13,34.6,-2,5,2.8,4,k],
    [-0.6,37.4,-0.6,1.2,7,1.2,y],[-8,40.4,-0.2,7,0.4,0.4,k],[0.6,42,-0.2,6,0.4,0.4,k],[6.6,40.4,-0.2,6,0.4,0.4,k],
    [-9,1.4,4,3,13,3,'#9a8a7a'],[-9.1,11,3.9,3.2,1,3.2,'#c94a3a'],[-9.1,13,3.9,3.2,0.8,3.2,'#f2f0ea']);
  return b; }
/* what hangs from the jib, drawn from the hook down: the cable, the magnet and a car on it */
function w9mpLoad(){ const c='#3f8fb0'; return [[-0.3,-12,-0.3,0.6,12,0.6,'#24262c'],[-3,-14,-3,6,2,6,'#c9302a'],[-3.2,-14.6,-3.2,6.4,0.6,6.4,'#c9d2dc'],
  [-6,-18.6,-3,12,4,6,c],[-3.6,-16.2,-2.6,7.2,1.6,5.2,shade(c,0.8)],[-3.2,-16,2.65,6.4,1.2,0.1,'#9fd8e0'],[-5,-19.2,1.8,2.2,1.2,1.4,'#1c1a20'],[2.8,-19.2,1.8,2.2,1.2,1.4,'#1c1a20'],[5.9,-17.6,1,0.3,1,1.4,'#fff1c2']]; }
defWorld({name:'Scrapheap Shuffle',theme:'scrap',levels:[w9l1,w9l2,w9l3,w9l4,w9l5],
  map:{
    /* packed dirt and gravel, rust on the heaps */
    ground:(h,p)=>[h>=3?(p<0.5?['#a0583a','#94502f']:['#8a4a30','#7e4429']):p<0.3?['#8a7a64','#82725c']:['#7a6a58','#726250'],['#5a4638','#4e3c30']],
    pond:['#4a3a5a','#2a2036','#141018'],
    scatter(M,c){ const r=c.r, R=c.R;
      if(r<0.1&&c.clear(1.6)) M.put(M.land,w9dCarStack(R,2+((c.r2*2)|0)),c.x,c.y,c.z,0.55);
      else if(r<0.2) M.put(M.land,w9dTyres(R),c.x,c.y,c.z,0.8);
      else if(r<0.28) M.put(M.land,w9dDrum(pick(R,w9DrumCols)),c.x,c.y,c.z,0.8);
      else if(r<0.33&&c.clear(2.4)){ M.put(M.land,w9dLamp(),c.x,c.y,c.z,0.5); M.put(M.glow,w9dLampGlow('#ffb347'),c.x,c.y,c.z,0.5); if(c.r2<0.5) M.lamp(c.x+0.2,c.y+1.2,c.z,0xffa040,1.1,5); }
      else if(r<0.42) M.put(M.land,w9dHeap(R),c.x,c.y,c.z,0.7);
      else if(r<0.47) M.put(M.land,w9dCone(),c.x,c.y,c.z,0.9);
      else if(r<0.52) M.put(M.land,w9dGear(pick(R,['#8a94a0','#9a5a3a'])),c.x,c.y,c.z,0.6);
      else if(r<0.56) M.put(M.land,w9dDrumLying(pick(R,w9DrumCols)),c.x,c.y,c.z,0.8);
      if(r>0.94) M.mote({kind:0,x:c.x,y:c.y+0.3,z:c.z,col:'#ffb02e',size:0.04,span:0.8,rate:0.9}); },
    /* the crane, a car swaying on its magnet, and smoke from the chimney at its foot */
    landmark(M,x,y,z){ M.put(M.land,w9mpCrane(),x,y,z,1);
      M.bob(M.part(w9mpLoad(),x+10*S8,y+37.4*S8,z),0.03,0.8,0.05);
      M.glow.push([x+0.4*S8,y+34.6*S8,z+4.1*S8,1.6*S8,1.2*S8,0.1*S8,'#ffd27a']);
      for(let i=0;i<3;i++) M.smoke({x:x-7.5*S8,y:y+14.6*S8,z:z+5.5*S8,col:'#b8b0a8',size:0.28,rise:1.6,drift:0.6,rate:0.22,ph:i/3});
      M.lamp(x,y+1,z+1.4,0xffa040,1.4,6); M.lamp(x+10*S8,y+4.2,z,0xff7a2e,1.1,5); }
  }});
