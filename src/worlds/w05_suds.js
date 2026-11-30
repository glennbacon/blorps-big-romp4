/* ================= World 5: Soapsud Springs ================= */
/* Bath time among the hot springs: tiled pools and terraces of warm water, clawfoot tubs foaming over, towels on
   rails, rubber ducks everywhere and soap bubbles drifting up into a pastel sky. Every pit is warm water and can be
   swum out of. The world is the first in the game to show bubble lifts (its signature: ride them, chain them, ride
   them up out of the water), slippery soap floors, hot springs that throw the hero up (geysers) and giant soap bubbles
   to bounce on. Sponges are its bouncy blocks, steam rises in updrafts, and its moving ledges are rubber ducks.
   Its own creatures: Squeakers (rubber ducks who cannot be squashed and squeak a hero up high), Slicks (bars of soap
   that shoot along the floor) and Grumbletaps (taps in a temper, who spit hot drips). It ends with a climb up the
   inside of the bath-house at night. */

/* ---------- the tune ---------- */
/* @song */
/* "Bubble Waltz", B-flat major in three-four: a soft reedy tune over a music-box arpeggio, an oom-pah of chords and a
   tuba-ish bass, with little sine bloops for bubbles going pop on the last beat. The C7 brings in an E natural, a
   dreamy lift. Drums are a light kick, shaker and hats, and a wood block to finish each phrase. */
SONGS.suds=(()=>{
  const A=['D5 - F5 - Bb5 -','A5 - G5 - D5 -','Eb5 - G5 - Bb5 C6','A5 - - - F5 -','D5 - F5 - Bb5 -','D6 - C6 - Bb5 -','E5 - G5 - Bb5 G5','A5 - - - . .'];
  const A2=['D5 - F5 - Bb5 -','A5 - G5 - D5 -','Eb5 - G5 - Bb5 C6','A5 - - - F5 A5','G5 - Eb6 - D6 C6','C6 - A5 - F5 A5','Bb5 - - - D5 F5','Bb5 - - - . .'];
  const Bm=['G5 - - Bb5 Eb6 -','D6 - C6 - Bb5 -','F5 - - Bb5 D6 -','C6 - Bb5 - F5 -','Eb5 - - G5 C6 -','Bb5 - A5 - G5 -','A5 - C6 - F6 -','Eb6 - C6 - A5 -'];
  const lead=[...A,...A2,...Bm,...A2].join(' ');
  const ch='Bb Gm Eb F Bb Gm C7 F  Bb Gm Eb F Eb F Bb Bb  Eb Eb Bb Bb Cm Cm F F7  Bb Gm Eb F Eb F Bb Bb';
  return song({key:'Bb major',bpm:138,bpb:3,ec:0.5,fb:0.32},
    [{w:'triangle',v:0.12,h:2,lp:[6,2],s:0.55,vib:12,e:1,r:0.35,pan:-0.12},lead],
    [{w:'sine',v:0.05,h:4,g:0.35,pan:0.35,r:0.5},musArp(ch,6,'1 5 8 3^ 8 5','F3')],
    [{w:'square',v:0.02,g:0.35,lp:[4,1.5],pan:-0.3},musChord(ch,6,'. . x . x .','F3')],
    [{w:'triangle',v:0.24,g:0.75},musArp(ch,6,'1 - . . 5 .','Bb1')],
    [{w:'sine',v:0.045,g:0.18,a:0.002,pan:0.5,e:1},musArp(ch,6,'. . . 5^ . 8^','Bb4')],
    [{dr:1,v:0.75},'k . h r h r k . h r p . k . h r h r k b c b p w '.repeat(8)]);
})();
/* @endsong */

/* ---------- models: things in the bath ---------- */
const w5DuckCols=['#ffd23e','#ffd23e','#ff9cc4','#7fdcff','#b58cff'], w5TowelCols=['#ff8fb8','#7fd3d8','#ffd84a','#b58cff','#ffffff','#ff9a6a'], w5BottleCols=['#ff7aa8','#5fc8e8','#8fe08a','#c9a8ff','#ffb347'];
/* a rubber duck, facing right */
function w5dDuck(c){ c=c||'#ffd23e'; const d=shade(c,0.84), l=shade(c,1.12), o='#ff7a2a';
  return [[-3,0,-2.2,6,2.8,4.4,c],[-3.8,1,-1.8,1.4,1.8,3.6,d],[-4.2,2.2,-1,1,1.2,2,c],[0.2,2.6,-1.6,3,3,3.2,c],[0.6,5.6,-1.2,2.2,0.5,2.4,l],
    [3.2,3.4,-0.9,1.6,0.8,1.8,o],[3.2,3,-0.7,1.3,0.4,1.4,shade(o,0.8)],[1.8,4.4,1.6,0.8,0.8,0.2,INK],[1.8,4.4,-1.8,0.8,0.8,0.2,INK],[-2.2,1.2,2.2,3,1.2,0.2,d],[-2.2,1.2,-2.4,3,1.2,0.2,d]]; }
/* bars of soap in a little stack, with a bubble or two */
function w5dSoapStack(R){ const cols=['#ffb3cf','#b8f0dc','#d6c4ff','#fff1c9','#a8e0ff'], b=[]; let y=0; const n=1+((R()*3)|0);
  for(let i=0;i<n;i++){ const c=pick(R,cols), w=5+R()*1.5, dx=(R()-0.5)*1.2; b.push([dx-w/2,y,-1.8,w,1.6,3.6,c],[dx-w/2+0.6,y+1.6,-1.2,w-1.2,0.3,2.4,shade(c,1.08)]); y+=1.9; }
  b.push([-1,y,-0.6,1,1,1,WHITE],[0.3,y,0.2,0.7,0.7,0.7,'#eaf8ff']); return b; }
function w5dBottle(c){ const d=shade(c,0.8); return [[-1.3,0,-1.1,2.6,5,2.2,c],[-1,5,-0.8,2,0.8,1.6,d],[-0.5,5.8,-0.5,1,1.2,1,WHITE],[-0.5,7,-0.5,2.2,0.5,1,WHITE],[1.3,6.4,-0.3,0.4,0.6,0.6,WHITE],[-0.9,1.4,1.1,1.8,2,0.15,'#fff6e6'],[-0.5,2.2,1.25,1,0.4,0.1,d]]; }
/* a wooden bath bucket with two hoops and a handle, brim-full */
function w5dBucket(){ const w='#d9a066',d='#a8723f',h='#7a8399'; return [[-2,0,-2,4,3.4,4,w],[-2.2,0.6,-2.2,4.4,0.4,4.4,h],[-2.2,2.4,-2.2,4.4,0.4,4.4,h],[-1.6,3.4,-1.6,3.2,0.1,3.2,'#8fd8ec'],[-2,3.4,-0.4,0.6,2.4,0.8,d],[1.4,3.4,-0.4,0.6,2.4,0.8,d],[-2,5.4,-0.4,4,0.6,0.8,d]]; }
function w5dStool(){ const w='#e0b07a',d='#a8723f'; return [[-2.2,2.2,-1.6,4.4,0.8,3.2,w],[-2,0,-1.4,0.8,2.2,0.8,d],[1.2,0,-1.4,0.8,2.2,0.8,d],[-2,0,0.6,0.8,2.2,0.8,d],[1.2,0,0.6,0.8,2.2,0.8,d]]; }
/* a towel rail with a towel over it, a stripe along the hem */
function w5dTowelRail(c){ const m='#c9d2e2', d=shade(c,0.82); return [[-5,0,-0.4,0.8,11,0.8,m],[4.2,0,-0.4,0.8,11,0.8,m],[-5.4,0,-1,1.6,0.5,2,m],[3.8,0,-1,1.6,0.5,2,m],[-5,10.4,-0.5,10,0.6,1,m],
  [-3.8,4.6,0.5,7.6,6,0.5,c],[-3.8,6,-1,7.6,4.6,0.5,d],[-3.8,10.2,-1,7.6,1.2,2,c],[-3.8,5.2,1,7.6,0.6,0.1,WHITE],[-3.8,6.2,1,7.6,0.3,0.1,shade(c,1.15)]]; }
function w5dSponge(c){ const d=shade(c,0.78); return [[-2.5,0,-1.6,5,2.4,3.2,c],[-1.6,0.6,1.6,0.8,0.7,0.1,d],[0.4,1.3,1.6,0.7,0.6,0.1,d],[1.4,0.4,1.6,0.6,0.6,0.1,d],[-2,1.6,1.6,0.5,0.5,0.1,d],[-2.5,2.4,-1.6,5,0.5,3.2,'#4fbf7a']]; }
/* a loofah on a string from a hook */
function w5dLoofah(){ const c='#e8d29a',d='#c9ae6a'; return [[-0.4,0,-0.4,0.8,7,0.8,'#8a94ab'],[-1.6,0,-1.6,3.2,0.5,3.2,'#8a94ab'],[0.4,6.4,-0.2,2,0.4,0.4,'#8a94ab'],[2,4.4,-0.1,0.2,2,0.2,'#fff2c2'],[0.8,1.8,-1.2,2.6,2.8,2.4,c],[1.2,2.2,1.2,1.8,0.6,0.1,d],[1,3.4,1.2,2,0.5,0.1,d]]; }
function w5dFoam(R){ const b=[]; const n=3+((R()*3)|0); for(let i=0;i<n;i++){ const s=1.2+R()*1.6, x=(R()-0.5)*4, z=(R()-0.5)*3; b.push([x-s/2,0,z-s/2,s,s*0.8,s,i%2?WHITE:'#eef8ff']); } b.push([-0.6,1.4,-0.4,1.2,1,1,WHITE]); return b; }
/* a paper lantern on a post: the post, and the shade (lit at night) */
function w5dLanternPost(){ const k='#6b4a38'; return [[-0.4,0,-0.4,0.8,9.4,0.8,k],[-1.4,0,-1.4,2.8,0.6,2.8,k],[-0.4,9,-0.4,3.2,0.5,0.8,k],[2.2,8.4,-0.15,0.3,0.6,0.3,k]]; }
function w5dLanternShade(c){ return [[1.1,5.6,-1.2,2.4,2.8,2.4,c],[1.4,5.3,-0.9,1.8,0.3,1.8,'#c9343a'],[1.4,8.4,-0.9,1.8,0.3,1.8,'#c9343a']]; }
/* a potted palm, as bath-houses have */
function w5dPalm(R){ const p='#f4fbff', pd='#9fd8e0', t='#a8794f', g=['#4fbf7a','#3fae6a','#6fd08a'], b=[[-2.4,0,-2.4,4.8,3.4,4.8,p],[-2.8,3.4,-2.8,5.6,0.8,5.6,pd]]; const h=7+R()*4; let x=0;
  for(let y=4;y<h+4;y+=1.6){ b.push([x-0.6,y,-0.6,1.2,1.6,1.2,((y*0.625)|0)%2?t:shade(t,0.85)]); x+=0.25; }
  const top=h+4; for(let i=0;i<6;i++){ const a=i/6*6.283+R()*0.5, Lf=3.5+R()*2; for(let k=0;k<3;k++){ const r=(k+0.5)*Lf/3; b.push([x+Math.cos(a)*r-0.9,top-k*0.9+0.4,Math.sin(a)*r*0.8-0.6,1.8,0.5,1.2,g[(i+k)%3]]); } }
  return b; }
/* a shower on a pole, its head leaning out over the lane, and the taps on the pole */
function w5dShower(){ const m='#c9d2e2', d='#8a94ab'; return [[-0.5,0,-0.5,1,20,1,m],[-1.4,0,-1.4,2.8,0.6,2.8,d],[-0.5,19.4,-0.5,5,0.8,1,m],[3.6,17.4,-1.6,3.4,2,3.2,d],[3.8,17,-1.4,3,0.4,2.8,'#e6f6ff'],[-1,9,0.5,2,1.4,0.6,'#ff6b6b'],[-1,7.4,0.5,2,1.4,0.6,'#5aa8e8']]; }
function w5dShowerRain(){ const b=[]; for(let i=0;i<9;i++) b.push([4+(i%3)*1.1,4+((i*7)%9),-1.2+((i*5)%3)*1.1,0.25,1.6,0.25,'#d9f2ff']); return b; }
/* a clawfoot tub, foaming over, with its taps */
function w5dTub(c){ c=c||WHITE; const d=shade(c,0.86), g='#ffc928', b=[[-11,2,-5,22,7,10,c],[-12,8,-5.5,24,1.2,11,d],[-10.4,9.2,-4.4,20.8,0.2,8.8,'#8fd8ec']];
  for(const x of [-10,8]) for(const z of [-4.6,3.2]) b.push([x,0,z,1.8,2.4,1.4,g]);
  b.push([-11.6,9.2,-0.6,1.2,4,1.2,'#c9d2e2'],[-11.6,12.6,-0.6,3,1,1.2,'#c9d2e2'],[-9,11.4,-0.4,0.8,1.4,0.8,'#c9d2e2']);
  for(const q of [[-8,9.4,-3,4,2.6,4],[-4,9.4,-2,5,3.6,4],[1,9.4,-3.5,4.4,2.8,5],[5,9.4,-2,3.6,2,3.6],[-2,12.6,-1.2,3,1.6,2.6]]) b.push([q[0],q[1],q[2],q[3],q[4],q[5],WHITE]);
  return b; }
/* a puff of steam, a bubble for the sky, and a bather's duck for the duck ledges */
function w5mSteamPuff(){ return [[-2,-2,-2,4,4,4,WHITE],[-2.8,-1.2,-1.2,5.6,2.4,2.4,'#f4f8ff'],[-1.2,-2.8,-1.2,2.4,5.6,2.4,'#f4f8ff']]; }
function w5mSkyBubble(){ const a='#cfefff',p='#ffd6f0'; return [[-4,-4,-4,8,8,8,a],[-3,-5,-3,6,10,6,a],[-5,-3,-3,10,6,6,p],[-3,-3,-5,6,6,10,a],[-2.6,1.6,4.2,2,1.6,0.6,WHITE],[-1.2,2.8,4,0.8,0.6,0.6,WHITE]]; }
function w5mDuckPlat(w8){ const c='#ffd23e', d='#e8a41a', l='#fff0a0', o='#ff7a2a';
  return [[0,-5,-7,w8,5,14,c],[0.6,-0.3,-6.4,w8-1.2,0.3,12.8,l],[-1.6,-4.4,-5,2,3.6,10,c],[-3,-2.2,-3,2,2.6,6,d],[2,-3.8,7,w8-5,2.4,0.4,d],[2,-3.8,-7.4,w8-5,2.4,0.4,d],
    [w8-0.5,-1,-4.2,5.5,6,8.4,c],[w8,5,-3.4,4.5,0.6,6.8,l],[w8+4.6,1.2,-2.4,3,1.4,4.8,o],[w8+4.6,0.4,-2,2.6,0.8,4,shade(o,0.8)],
    [w8+2.4,2.8,4.2,1.4,1.6,0.2,WHITE],[w8+3,3.2,4.35,0.8,1,0.15,INK],[w8+2.4,2.8,-4.4,1.4,1.6,0.2,WHITE],[w8+3,3.2,-4.5,0.8,1,0.15,INK]]; }

/* ---------- the springs' own creatures ---------- */
/* Squeaker: a rubber duck on the march. He turns back at ledges, and he cannot be squashed: land on him and he
   squeaks flat and throws the hero about seven tiles up. His sides are as cross as anybody's; fire, a shell, a roll or
   a pound's shock still see him off. */
function w5mSqueaker(){ const c='#ffd23e', d='#e8a41a', l='#fff0a0', o='#ff7a2a'; return [
  [-3.4,0,-2.6,6.4,3.6,5.2,c],[-3.8,1.2,-2.2,1.2,2.6,4.4,c],[-4.6,2.6,-1.2,1.2,1.6,2.4,d],[-2.6,3.6,-2.2,4,0.5,4.4,l],
  [-2.2,1.6,2.6,3.6,1.6,0.3,d],[-2.2,1.6,-2.9,3.6,1.6,0.3,d],
  [0,3.4,-1.9,3.4,3.2,3.8,c],[0.4,6.6,-1.4,2.4,0.4,2.8,l],[3.4,4.2,-1.2,1.8,0.7,2.4,o],[3.4,3.6,-1,1.5,0.5,2,shade(o,0.8)],
  [1.8,5.1,1.9,1,1.1,0.2,WHITE],[2.3,5.3,2.05,0.5,0.6,0.15,INK],[1.8,5.1,-2.1,1,1.1,0.2,WHITE],[2.3,5.3,-2.2,0.5,0.6,0.15,INK],[1.6,6.2,1.9,1.4,0.35,0.2,d],[1.6,6.2,-2.1,1.4,0.35,0.2,d],
  [-3.4,0,-2.6,6.4,0.5,5.2,d]]; }
defEnemy('sudsSqueaker',{w:0.9,h:0.85,bouncy:true,flip:true, init(e){ e.vx=-1.4; e.sq=0; }, mesh:()=>G1('sudsSqueaker',w5mSqueaker),
  box:e=>[e.y,e.sq>0?0.5:e.h],
  bounced(e){ const p=player; p.vy=20; p.springHold=true; e.sq=0.45; soundAt(e.x); sfx.spring(); ring(e.x,e.y+0.6,WHITE,1.6,0.25); },
  tick(e,dt){ e.sq=Math.max(0,e.sq-dt); if(e.sq>0){ const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; return; } if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const k=e.sq>0?1-Math.sin(e.sq/0.45*Math.PI)*0.5:1, q=1/Math.sqrt(k); m.scale.set(q,k,q);
    m.rotation.y=e.vx>0?-0.45:Math.PI+0.45; m.rotation.z=e.sq>0?0:Math.sin(time*9+e.x)*0.12; }});
/* Slick: a bar of pink soap with a cheeky face. He lies still until a hero comes near on his level, shivers a froth of
   bubbles, then shoots along the floor at him and slithers to a stop (never off a ledge). Then he gets his breath back.
   A stomp does for him. */
function w5mSlick(){ const c='#ff9cc4', l='#ffd0e4', d='#d0628f'; return [
  [-3.6,0,-2.6,7.2,3,5.2,c],[-3.1,3,-2.1,6.2,0.6,4.2,l],[-3.9,0.4,-2.2,0.3,2.2,4.4,c],[3.6,0.4,-2.2,0.3,2.2,4.4,c],
  [-2.2,1.5,2.6,1.3,1.1,0.2,WHITE],[-1.8,1.6,2.75,0.6,0.7,0.15,INK],[1,1.5,2.6,1.3,1.1,0.2,WHITE],[1.4,1.6,2.75,0.6,0.7,0.15,INK],
  [-2.4,2.75,2.6,1.6,0.3,0.15,d],[0.9,2.6,2.6,1.6,0.3,0.15,d],[-0.9,0.6,2.6,1.8,0.35,0.15,d],[0.8,0.6,2.6,0.4,0.6,0.15,d],
  [-2.4,3.6,-1,1.4,0.2,2,d],[-0.5,3.6,-1,0.5,0.2,2,d],[0.6,3.6,-1,1.6,0.2,2,d],
  [-1,3.6,-0.4,1.4,1.4,1.4,WHITE],[0.9,3.6,0.6,0.9,0.9,0.9,'#eaf8ff']]; }
defEnemy('sudsSlick',{w:0.9,h:0.55,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.5+Math.random()*0.5; e.dir=-1; e.vx=0; },
  mesh:()=>G1('sudsSlick',w5mSlick), onKill(e){ burst(e.x,e.y+0.3,WHITE,8,4,0.12,0.4); burst(e.x,e.y+0.3,'#ffd0e4',5,3,0.1,0.4); },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=0; walk(e,dt); e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&e.onGround&&!p.dead&&Math.abs(p.x-e.x)<6.5&&Math.abs(p.y-e.y)<1.3){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.vx=e.dir*8; if(onScreen(e)){ soundAt(e.x); sfx.slide(); } } }
    else { e.vx-=sgn(e.vx)*3.4*dt; if(ledgeAhead(e)||Math.abs(e.vx)<0.7){ e.st=0; e.vx=0; e.stT=1.4; return; }
      if(walk(e,dt)){ e.st=0; e.vx=0; e.stT=1.4; if(onScreen(e)){ soundAt(e.x); sfx.bump(); } }
      else if(Math.random()<dt*16) spawnPart(e.x-e.dir*0.4,e.y+0.15+Math.random()*0.3,0.3,Math.random()<0.5?WHITE:'#ffd0e4',-e.dir*0.6,0.6,0,0.5,0.09,-0.4); } },
  anim(e,m,dt,time){ m.rotation.y=e.dir*0.35; m.rotation.z=e.st===1?Math.sin(time*60)*0.08:e.st===2?-e.dir*0.1:0;
    if(e.st===1&&Math.random()<dt*20) spawnPart(e.x+(Math.random()-0.5)*0.7,e.y+0.55,0.3,WHITE,0,1.2,0,0.5,0.1,-0.8); }});
/* Grumbletap: a chrome tap in a temper, fixed to the floor. When a hero is near, his handle spins, he grumbles, and
   out comes a hot drip, lobbed at where the hero stands. A stomp on his head unscrews him for good. */
function w5mTap(){ const c='#d9dfe8', l='#f6f9ff', d='#8a94ab'; return [
  [-3,0,-3,6,1,6,d],[-2,1,-2,4,4.6,4,c],[-2.4,5.6,-2.4,4.8,1.6,4.8,c],[-1.6,7.2,-1.6,3.2,0.6,3.2,l],
  [2,3.6,-1,3.4,1.6,2,c],[4.2,2.2,-1,1.2,1.8,2,c],[4.3,2,-0.8,1,0.3,1.6,d],
  [-1.6,4,2,1.2,0.9,0.2,WHITE],[-1.2,4.1,2.15,0.6,0.6,0.15,INK],[0.4,4,2,1.2,0.9,0.2,WHITE],[0.6,4.1,2.15,0.6,0.6,0.15,INK],
  [-1.9,5.1,2,1.6,0.4,0.2,INK],[0.3,5.1,2,1.6,0.4,0.2,INK],[-0.8,2.2,2,1.6,0.4,0.2,INK],[-1,2.6,2,0.4,0.4,0.2,INK],[0.4,2.6,2,0.4,0.4,0.2,INK],
  [-1.6,4,-2.2,1.2,0.9,0.2,WHITE],[0.4,4,-2.2,1.2,0.9,0.2,WHITE],[-1.2,4.1,-2.3,0.6,0.6,0.15,INK],[0.6,4.1,-2.3,0.6,0.6,0.15,INK]]; }
function w5mTapHandle(){ const r='#ff5a6a'; return [[-0.4,0,-0.4,0.8,1.4,0.8,'#8a94ab'],[-3,1.2,-0.6,6,0.8,1.2,r],[-0.6,1.2,-3,1.2,0.8,6,r],[-0.8,2,-0.8,1.6,0.6,1.6,WHITE]]; }
function w5mDrip(){ return [[-1.2,-1.2,-1.2,2.4,2.4,2.4,'#8fdcff'],[-0.8,1.2,-0.8,1.6,1,1.6,'#8fdcff'],[-0.4,2.2,-0.4,0.8,0.8,0.8,'#bfeeff'],[-0.6,0.2,1.2,0.8,0.8,0.2,WHITE]]; }
defEnemy('sudsTap',{w:0.9,h:1.05,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.8+Math.random(); e.dir=-1; e.spin=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.handle=vmesh('sudsTapHandle',w5mTapHandle); u.handle.position.set(0,7.8*S8,0); g.add(vmesh('sudsTap',w5mTap),u.handle); return g; },
  onKill(e){ spray(e.x,e.y+0.8,'#bfeeff',10,5); },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt); e.stT-=dt; if(e.st===0) e.dir=p.x<e.x?-1:1;
    if(e.st===0){ if(e.stT<=0){ if(!p.dead&&!p.goal&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-e.y)<5){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } else e.stT=0.4; } }
    else if(e.stT<=0){ const sx=e.x+e.dir*0.55, sy=e.y+0.45, vy=9, T_=2*vy/26, vx=clamp((p.x-sx)/T_,-8,8);
      throwAt(sx,sy,vx,vy,w5mDrip,'sudsDrip',{r:0.3,col:'#bfeeff'}); if(onScreen(e)){ soundAt(e.x); sfx.spit(); } e.st=0; e.stT=2.6; } },
  anim(e,m,dt,time){ const u=m.userData; e.spin=(e.spin||0)+dt*(e.st===1?18:0.4); u.handle.rotation.y=e.spin;
    m.rotation.y=e.dir>0?-0.25:Math.PI+0.25; const k=e.st===1?1+Math.sin(time*40)*0.05:1; m.scale.set(1,k,1);
    if(Math.random()<dt*(e.st===1?14:1.5)) spawnPart(e.x+e.dir*0.55,e.y+0.25,0.1,'#bfeeff',0,-1,0,0.5,0.07,6); }});
/* a giant soap bubble: a balloon's rules (one bounce, pop, back three seconds later) in a bubble's skin */
function w5mSoapBubble(){ const a='#9fdcff', p='#ffc2ea'; return [[-3.4,0.6,-3.4,6.8,6.8,6.8,a],[-2.4,-0.2,-2.4,4.8,8.6,4.8,a],[-4.2,1.6,-2.4,8.4,4.8,4.8,p],[-2.4,1.6,-4.2,4.8,4.8,8.4,a],[-2.6,5.2,3.4,1.6,1.4,0.8,WHITE],[-1,6.4,3,0.8,0.6,0.8,WHITE],[1.8,1.6,3.6,1.2,0.8,0.6,'#fff2fb']]; }
defEnemy('sudsBubble',Object.assign({},ETYPES.balloon,{mesh:()=>G1('sudsBubble',w5mSoapBubble),
  bounced(e){ e.pop=3; soundAt(e.x); sfx.pop(); burst(e.x,e.y+0.5,'#e6fbff',10,5,0.12,0.4); burst(e.x,e.y+0.5,'#ffd6f0',5,3,0.1,0.4); }}));

/* other bodies for shared monsters: a cloud of foam with a face for Petalpuff's rules, bubbles for kites, a twist of
   steam for Whirl */
function w5mFoamPuff(){ const w=WHITE,l='#eef8ff',p='#ffd6ea'; return [[-2.6,0.6,-2.4,5.2,4.6,4.8,w],[-3.4,1.4,-1.6,6.8,3,3.2,l],[-1.8,0,-1.6,3.6,6,3.2,w],[-1.6,4.6,-1.2,1.6,1.6,1.6,l],[0.4,4.8,-1,1.8,1.6,1.6,w],
  [-1.6,3,2.4,1,1.2,0.15,INK],[0.6,3,2.4,1,1.2,0.15,INK],[-0.6,2,2.4,1.2,0.4,0.15,INK],[-2.6,2.2,2.4,0.9,0.6,0.1,p],[1.7,2.2,2.4,0.9,0.6,0.1,p],[2.8,5.4,-0.4,1,1,1,l],[-3.8,4.6,0.2,0.8,0.8,0.8,l]]; }
function w5mKiteBubble(c){ const a=mixc(c,'#ffffff',0.35), b=mixc(c,'#ffffff',0.6); return [[-3.4,-3,-3.4,6.8,6.8,6.8,a],[-2.4,-3.8,-2.4,4.8,8.6,4.8,b],[-4.2,-2,-2.4,8.4,4.8,4.8,a],[-2.4,-2,-4.2,4.8,4.8,8.4,b],[-2.6,1.6,3.4,1.6,1.4,0.8,WHITE],[-1,2.8,3,0.8,0.6,0.8,WHITE],
  [-1.6,-0.6,3.5,0.8,1,0.15,INK],[0.8,-0.6,3.5,0.8,1,0.15,INK],[-0.6,-1.6,3.5,1.2,0.35,0.15,INK]]; }
function w5mSteamWhirl(){ const b=[]; [[1.2,0],[1.9,1.5],[2.6,3],[3.3,4.5],[4,6]].forEach((q,i)=>{ const r=q[0], y=q[1]; b.push([-r,y,-r*0.8,r*2,1.3,r*1.6,i%2?'#ffe6f0':WHITE],[-r*0.6,y+0.3,-r,r*1.2,0.9,r*2,i%2?WHITE:'#eef8ff']); });
  b.push([-1.9,4.9,3.2,1.2,1.4,0.2,INK],[0.7,4.9,3.2,1.2,1.4,0.2,INK],[-0.8,3.9,2.7,1.6,0.4,0.2,INK]); return b; }

/* ---------- tiled ledges, and sponges for bouncy blocks ---------- */
SEMI_LOOKS.sudsShelf=function(g,part){
  if(part===0){ PX(g,'#f4fbff',0,0,16,16); PX(g,'#a8dce4',7,0,1,16); PX(g,'#a8dce4',15,0,1,16); PX(g,'#a8dce4',0,7,16,1); PX(g,'#a8dce4',0,15,16,1); PX(g,WHITE,1,1,3,1); PX(g,WHITE,9,9,3,1); return; }
  PX(g,'#7fd3d8',0,0,16,8); PX(g,'#d9dfe8',0,0,16,2); PX(g,WHITE,0,0,16,1); PX(g,'#4f9fae',0,7,16,1); PX(g,'#4f9fae',7,2,1,5); PX(g,'#4f9fae',15,2,1,5); PX(g,'#a8ecee',1,3,2,1); PX(g,'#a8ecee',9,3,2,1);
  if(part===2){ PX(g,INK,5,3,1,2); PX(g,INK,10,3,1,2); PX(g,INK,6,5,4,1); PX(g,'#ff9cc4',3,4,2,1); PX(g,'#ff9cc4',11,4,2,1); } };
SEMI_UNDER.sudsShelf='#5fb0bc';
BOUNCE_LOOKS.sudsSponge=function(g,part,c){ PX(g,c[0],0,0,16,16);
  for(const q of [[2,3],[7,2],[12,5],[4,8],[10,10],[2,13],[13,13],[7,6]]){ PX(g,c[2],q[0],q[1],2,2); PX(g,c[1],q[0],q[1]-1,2,1); }
  if(part===1){ PX(g,'#4fbf7a',0,0,16,4); PX(g,'#8fe8a8',0,0,16,1); PX(g,'#2f8a58',0,4,16,1); PX(g,INK,5,8,1,2); PX(g,INK,10,8,1,2); PX(g,INK,6,11,4,1); } };

/* ---------- the far view's big pieces (tiles) ---------- */
/* a hot-spring terrace: tiers of cream stone, each holding a pool, dripping over its lip */
function w5Terrace(far,soft,x,y,z,R,water,w0){ const n=3+((R()*2)|0); let w=w0, yy=y;
  for(let i=0;i<n;i++){ const d=w*0.55; far.push([x-w/2,yy,z-d/2,w,1.6,d,i%2?'#fff4e6':'#f6e8d6'],[x-w/2+0.5,yy+1.6,z-d/2+0.5,w-1,0.2,d-1,water]);
    for(let k=0;k<3;k++) far.push([x-w/2+1+R()*(w-3),yy-0.9,z+d/2-0.05,0.7,1+R()*0.8,0.2,'#e6d4be']);
    yy+=1.6; w*=0.72; }
  for(let k=0;k<3;k++) soft.push([x-2+R()*3,yy+0.6+k*1.6,z-1,3+R()*2,1.2,2,k%2?'#ffffff':'#f6faff']); }
/* a bath-house: tiled walls, a turquoise dome, round windows and a steaming chimney */
function w5House(S,x,y,z,R,lit,k){ const far=[], gl=[], sf=[], wall='#fff4e6', band='#7fd3d8', dome=['#3fc2c8','#5fd6da','#7fe0e0','#a8ecee'];
  far.push([-9,0,-5,18,9,10,wall],[-9.2,0,-5.2,18.4,1.6,10.4,band],[-9.2,8.6,-5.2,18.4,0.8,10.4,'#ff9cc4'],[-3,0,5,6,5.5,0.3,'#6b4a38']);
  for(let i=0;i<4;i++){ const s=13-i*3.2; far.push([-s/2,9.4+i*1.6,-s/2,s,1.6,s,dome[i]]); }
  far.push([-0.3,15.8,-0.3,0.6,2,0.6,'#ffc928'],[-0.8,17.4,-0.8,1.6,0.8,1.6,'#ffc928'],[5,8,-3,2,6,2,'#ff9cc4'],[4.8,13.8,-3.2,2.4,0.6,2.4,'#d0628f']);
  for(const wx of [-6.5,4]) (lit?gl:far).push([wx,3,5.05,2.5,2.5,0.1,lit?'#ffd27a':'#9fe4ff']);
  for(let i=0;i<4;i++) sf.push([4.4+i*0.6,15+i*1.7,-3.4,2.6+i*0.6,1.4,2.6,'#ffffff']);
  const at=(from,to)=>{ for(const b of from) to.push([x+b[0]*k,y+b[1]*k,z+b[2]*k,b[3]*k,b[4]*k,b[5]*k,b[6]]); };
  at(far,S.far); at(gl,S.glowFar); at(sf,S.soft); }

THEMES.suds={ music:'suds', air:'bubbles',
  sky:['#6cc6f0','#c4ecff','#ffe6f0'], skyMid:0.5, glowCol:0xfff6e0, sunGlow:0.6, cloud:0.45, cloudCol:'#ffffff', cloudShade:'#ffd0e4', cloudY:0.66, spokes:0.35,
  fog:0xd6eef6, fogNear:18, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xd6eef0, hemiI:0.66, sunI:0.68, sunCol:0xfff4e6, sunDir:[-0.45,0.76,0.5],
  stone:true, top:'#f4fbff', topS:['#e6f4fa','#ffffff','#dff0f6','#eaf6fb'], dirt:'#86d6da', dirtS:['#94dee0','#a8e8e8','#78c8ce'], cap:'#f4fbff', capL:'#ffffff', capD:'#5fb0bc',
  brick:['#ff9cc4','#c9578a','#ffd0e4'], hard:['#e8eef4','#ffffff','#a8b8c8'], pipe:['#c9d2e2','#f6f9ff','#8a94ab','#2c3550'],
  semi:'sudsShelf', plat:['#ffd23e','#e8a41a'], dust:'#ffffff', back:-5.5, fringe:['#ffffff','#eef8ff','#dff4ff','#ffe6f0'],
  liquid:{kind:'water',a:'#2bb8c8',b:'#e0fbff',op:0.8,far:70,mirror:0.45,glint:'#ffffff',flow:0.35}, pool:{kind:'water',a:'#5fd8dc',b:'#f0ffff',op:0.6,mirror:0.25,flow:0.4},
  bounce:{kind:'sudsSponge',cols:['#ffd84a','#fff2a0','#c99a1a']}, bounceCol:'#fff6c0', geyser:['#e6f8ff','#ffffff'],
  crack:['#f0e0d0','#fff8ee','#c0a890'], cart:['#ff9cc4','#ffd0e4','#5a6a96'], rail:['#c9d2e2','#a8794f'], scale:['#ffd23e','#e8a41a'],
  kiteCols:['#7fdcff','#ff9cc4','#b58cff','#8fe8a8','#ffd84a'], wispCol:0xbff6ff,
  disc:['#ffe68a','#fff6c8','#e0a030'], bloom:0.75, hi:0.1, rays:0.3, sat:1.12, grade:{shadow:[0.96,0.98,1.05],high:[1.04,1.01,0.98]},
  skins:{puff:w5mFoamPuff,kite:w5mKiteBubble,whirl:w5mSteamWhirl},
  w5:{hill:['#9fd8c0','#8fd0b8','#b0e0c8'],mount:['#c8b8f0','#b8a8e6'],water:'#5fd8dc',bank:'#f6e8d6'},
  looks:[null,
    /* 2: a clear bright noon */
    {sky:['#4fb0f0','#a8e4ff','#e6fff8'],fog:0xdcf4f4,cloud:0.55,sunDir:[-0.3,0.85,0.45],grade:{shadow:[0.96,0.99,1.04],high:[1.03,1.02,0.98]}},
    /* 3: the steam terraces, all pink haze */
    {sky:['#e08ab8','#ffc8dc','#ffeee8'],skyMid:0.45,fog:0xf4d2e2,sunGlow:0.45,rays:0.18,fogNear:10,fogFar:100,hemiSky:0xfff0f6,hemiGround:0xf0d0dc,sunCol:0xffece6,cloud:0.7,cloudShade:'#f4c0d4',haze:0.0007,
      disc:['#fff0d6','#fffaf0','#e8a0a0'],w5:{hill:['#f0c8d8','#e8b8cc','#f8d8e4'],mount:['#e8c0e0','#dcb0d6'],water:'#7fe0e0',bank:'#fff0e6'},grade:{shadow:[1.0,0.96,1.03],high:[1.05,1.0,0.98]}},
    /* 4: sunset over the duck ponds */
    {sky:['#5a5ac0','#ff9a9a','#ffd89a'],fog:0xffc8b8,hemiSky:0xffe0d0,hemiGround:0xd0a8b8,sunCol:0xffb890,glowCol:0xffa070,sunDir:[-0.7,0.38,0.5],disc:['#ff9a3d','#ffd27a','#b3520f'],cloudCol:'#ffe3c9',cloudShade:'#f09a8a',rays:0.5,
      liquid:{kind:'water',a:'#4a9ad0',b:'#ffd9b8',op:0.8,far:70,mirror:0.6,glint:'#ffe0c0',flow:0.35},w5:{hill:['#c89ab8','#b88aa8','#d8aac0'],mount:['#9a7ac0','#8a6ab0'],water:'#7ab0e0',bank:'#ffd8c0'},grade:{shadow:[1.0,0.94,1.04],high:[1.08,1.0,0.93]}},
    /* 5: the bath-house at night, lanterns lit */
    {sky:['#141848','#33388a','#8a6aa8'],skyMid:0.5,fog:0x3a3c78,fogNear:14,fogFar:120,hemiSky:0xd8d8ff,hemiGround:0x6a6aa8,hemiI:0.55,sunI:0.42,sunCol:0xc8d0ff,glowCol:0xc0d0ff,sunGlow:0.4,stars:0.8,shoot:1,
      cloud:0.3,cloudCol:'#a8a8e0',cloudShade:'#5a5a9a',disc:['#fff6e0','#fffdf2','#c9b8e0'],rays:0.15,lit:true,
      liquid:{kind:'water',a:'#2a6aa8',b:'#c8e8ff',op:0.82,far:70,mirror:0.6,glint:'#ffe9b0',flow:0.3},w5:{hill:['#3a4a8a','#33407a','#44549a'],mount:['#2a2a6a','#24245a'],water:'#3a7ab8',bank:'#5a5a8a'},grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,0.98]}}],
  /* the far view: lilac mountains, hot-spring terraces steaming on green hills, bath-houses with domes, a lake with
     giant rubber ducks bobbing on it, tubs and showers on the near bank, and soap bubbles the size of houses drifting
     up into the sky. Inside the bath-house (5-5) it is a tiled wall instead, with windows on the night. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, lit=!!TH.lit, P=TH.w5||THEMES.suds.w5, LQ=L.liquidY;
    /* soap on the floor: a film of foam over every slippery tile */
    for(let y=0;y<H-1;y++) for(let x=0;x<W;x++) if(L.tiles[y*W+x]===ICE&&L.tiles[(y+1)*W+x]!==ICE){
      const b=[]; for(let k=0;k<4;k++){ const s=0.8+R()*1.4; b.push([R()*(8-s),0,-11+R()*22,s,0.35+R()*0.5,s,k%2?WHITE:'#ffe6f0']); }
      if(R()<0.4) b.push([2+R()*3,0,-3+R()*6,1.2,1.2,1.2,'#eaf8ff']);
      put(S.near,b,x*8,(y+1)*8,0); }
    /* the moving ledges that slide are rubber ducks */
    critters.push({done:false,tick(){ if(this.done) return; this.done=true; for(const pl of plats) if(pl.ax==='x'&&pl.mesh){ pl.mesh.geometry=tmpGeo(voxGeo(w5mDuckPlat(pl.w*8),S8)); } }});
    /* steam off every geyser and up every updraft */
    const steam=(x,y0,y1,n)=>{ for(let i=0;i<n;i++){ const m=new T.Mesh(geo('w5steam',w5mSteamPuff),MAT.soft), ph=i/n, sp=0.18+R()*0.1, jx=(R()-0.5)*0.8; world.add(m);
      critters.push({tick(dt,time){ const u=(time*sp+ph)%1; m.position.set(x+jx+Math.sin(time*1.3+ph*9)*0.3,y0+u*(y1-y0),-0.6-ph*0.8); m.scale.setScalar((0.5+u*1.4)*Math.min(1,(1-u)*4)); }}); } };
    for(const g of L.geysers) steam(g.x,g.y+g.h*0.6,g.y+g.h+3,4);
    for(const w of L.winds) if(w.ay>0) steam((w.x0+w.x1)/2,w.y0,w.y1+2,7);
    /* soap bubbles the size of houses, drifting up */
    for(let i=0;i<Math.ceil(W/26);i++){ const m=new T.Mesh(geo('w5skyBub',w5mSkyBubble),MAT.soft), x0=R()*W, z=-30-R()*45, s=1+R()*1.4, sp=0.5+R()*0.6, ph=R()*40, top=H+14;
      m.renderOrder=4; m.scale.setScalar(s); world.add(m);
      critters.push({tick(dt,time){ const y=((time*sp+ph)%(top+6))-6; m.position.set(x0+Math.sin(time*0.4+ph)*2,y,z); m.rotation.y=time*0.2+ph; }}); }
    S.addWeather('bubble'); S.addWeather('bubble',{n:14,z:6,size:[0.22,0.22],box:[46,18,4],op:0.45});
    if(S.L.indoor){
      /* the bath-house wall: courses of aqua tile, a pink skirting at every floor, chrome pipes, and arched windows on the night */
      const z=-7.4, x0=-14, x1=W+14;
      for(let y=-2;y<H+6;y+=2) far.push([x0,y,z,x1-x0,2,1,((y/2)|0)%2?'#a8e4e8':'#b8ecee'],[x0,y,z+1,x1-x0,0.12,0.06,'#6cbcc4']);
      for(let x=x0;x<x1;x+=2) far.push([x,-2,z+1,0.12,H+8,0.06,'#6cbcc4']);
      const floors=[2]; for(let y=3;y<H;y++) if(L.tiles[y*W+50]!==GROUND&&L.tiles[(y-1)*W+50]===GROUND) floors.push(y);
      for(const f of floors){ far.push([x0,f,z+0.9,x1-x0,1.3,0.5,'#ff9cc4'],[x0,f+1.3,z+0.9,x1-x0,0.25,0.6,'#ffd0e4'],[x0,f+5.6,z+1.1,x1-x0,0.45,0.45,'#c9d2e2']);
        for(let x=6+R()*6;x<W-4;x+=15+R()*6){ const wy=f+1.9;
          far.push([x-2.2,wy,z+1,4.4,0.4,0.4,WHITE],[x-2.2,wy,z+1,0.4,3.6,0.4,WHITE],[x+1.8,wy,z+1,0.4,3.6,0.4,WHITE],[x-1.8,wy+3.6,z+1,3.6,0.4,0.4,WHITE],[x-1.8,wy+0.4,z+0.95,3.6,3.2,0.1,'#1c2258']);
          S.glowFar.push([x-1.2+R()*2,wy+1.2+R()*1.6,z+1.08,0.18,0.18,0.05,'#fff6d0'],[x-1.4+R()*2.4,wy+0.8+R()*2,z+1.08,0.14,0.14,0.05,'#fff6d0'],[x+0.6,wy+2.4,z+1.08,0.8,0.8,0.05,'#fff2c0']);
          far.push([x+7,f+5.2,z+1.2,0.6,1.2,0.6,'#ff5a6a']);
          S.glowFar.push([x+6.6,f+3.6,z+1.6,1,1.2,1,'#ffc070']); far.push([x+6.65,f+4.8,z+1.65,0.9,0.25,0.9,'#c9343a'],[x+6.65,f+3.35,z+1.65,0.9,0.25,0.9,'#c9343a'],[x+7.05,f+5.05,z+2.05,0.1,0.9,0.1,'#6b4a38']);
          lamps.push({x:x+7.1,y:f+4,z:z+3,col:0xffb860,power:1.2,reach:7}); } }
      return; }
    /* mountains a long way back */
    for(let x=-80;x<W+80;x+=40+R()*30) hill(far,x,13+R()*8,-100-R()*20,50+R()*30,P.mount[0],R,false,P.mount[1]);
    /* green hills with terraces of hot springs steaming on them */
    for(let x=-60;x<W+60;x+=26+R()*22){ const zz=-48-R()*26, w=24+R()*16, top=4+R()*6;
      hill(far,x,top,zz,w,pick(R,P.hill),R,false);
      if(R()<0.55) w5Terrace(far,S.soft,x+(R()-0.5)*2,top-0.3,zz,R,P.water,w*0.36); }
    for(let i=0;i<Math.max(1,Math.round(W/140));i++){ const x=W*(0.15+0.7*R()), zz=-88-R()*8, y=6+R()*2; hill(far,x,y,zz,30,P.hill[0],R,false); w5House(S,x,y,zz,R,lit,0.6); }
    /* the near bank across the water: a tiled rim, and tubs, showers and palms on it */
    far.push([-40,LQ-1.6,-17,W+80,1.9,8,P.bank],[-40,LQ+0.3,-9.05,W+80,0.25,0.1,'#7fd3d8'],[-40,LQ-1.2,-9.02,W+80,0.3,0.06,'#ffb3cf']);
    for(let x=-20;x<W+20;x+=8+R()*12){ const zz=-11-R()*4, r=R();
      if(r<0.35) put(S.near,scaled(w5dTub(pick(R,[WHITE,'#ffd0e4','#bff0ea'])),1.3),x*8,(LQ+0.3)*8,zz*8);
      else if(r<0.55){ put(S.near,scaled(w5dShower(),1.3),x*8,(LQ+0.3)*8,zz*8); S.glow.push(...scaled(w5dShowerRain(),1.3).map(b=>[b[0]+x*8,b[1]+(LQ+0.3)*8,b[2]+zz*8,b[3],b[4],b[5],b[6]])); }
      else if(r<0.8) put(S.flora,scaled(w5dPalm(R),1.4),x*8,(LQ+0.3)*8,zz*8,0.25);
      else put(S.near,scaled(w5dTowelRail(pick(R,w5TowelCols)),1.3),x*8,(LQ+0.3)*8,zz*8); }
    /* giant rubber ducks afloat on the lake */
    for(let i=0;i<Math.ceil(W/60);i++){ const c=pick(R,w5DuckCols), m=new T.Mesh(geo('w5duck'+c,()=>w5dDuck(c)),MAT.vox), x0=R()*W, z=-26-R()*20, s=4+R()*3, ph=R()*9, sp=0.25+R()*0.3, dir=R()<0.5?-1:1;
      m.scale.setScalar(s); m.rotation.y=dir>0?0.4:Math.PI-0.4; world.add(m);
      critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.05*sp+ph)*8,LQ-0.25+Math.sin(time*1.3+ph)*0.08,z); m.rotation.z=Math.sin(time*1.1+ph)*0.05; }}); }
    for(let x=-50;x<W+50;x+=13+R()*13) S.addCloud(x,10+R()*8,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4));
    skyDisc(TH.disc,null,14);
    for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,lit?'#c8d0ff':'#fff6e0',-0.38);
  },
  /* on the tiles: tubs and towel rails at the back, showers, palms in pots, lanterns that light at night, and ducks,
     soap, bottles, buckets, sponges and foam along the lane */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.04&&D.free(4)&&D.open) put(S.near,w5dTub(pick(R,[WHITE,'#ffd0e4','#bff0ea','#fff1c9'])),D.jx(),y,D.zb(2.4,4.2));
    else if(r<0.08&&D.free(3)&&D.open) put(S.near,w5dTowelRail(pick(R,w5TowelCols)),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.105&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2.2,4.6); put(S.near,w5dShower(),x,y,z); S.glow.push(...w5dShowerRain().map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]])); }
    else if(r<0.15&&D.free(4)&&D.open) put(S.flora,w5dPalm(R),D.jx(),y,D.zb(2.2,4.8),0.4);
    else if(r<0.18&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4.4), c=pick(R,['#ff8fb8','#ffd27a','#fff6e6']); put(S.near,w5dLanternPost(),x,y,z);
      if(lit){ S.glow.push(...w5dLanternShade(c).map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]])); lamps.push({x:(x+2.3)/8,y:D.ty+0.9,z:z/8,col:0xffc080,power:1.2,reach:6}); }
      else put(S.near,w5dLanternShade(c),x,y,z); }
    else if(r<0.2&&D.free(2)) put(S.near,w5dLoofah(),D.jx(),y,D.zb(1.4,4.6));
    else if(r<0.28) put(S.near,w5dDuck(pick(R,w5DuckCols)),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.34) put(S.near,w5dSoapStack(R),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.39) put(S.near,w5dBottle(pick(R,w5BottleCols)),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.43) put(S.near,w5dBucket(),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.46) put(S.near,w5dStool(),D.jx(),y,D.zb(1.4,4.8));
    else if(r<0.5) put(S.near,w5dSponge(pick(R,['#ffd84a','#ff9cc4','#7fdcff'])),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.62) put(S.near,w5dFoam(R),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.12) put(S.near,w5dFoam(R),D.jx(),y,D.zf());
    else if(f<0.17) put(S.near,scaled(w5dDuck(pick(R,w5DuckCols)),0.55),D.jx(),y,D.zf());
  }
};

/* 1-1: a first dip. A rubber duck to bounce on, the first bubble lift (its twinkle hangs over the top of it), sponges,
   a bar of soap that shoots, a pool to swim with jellies in it, then two lifts one on top of the other to a high ledge.
   A tall tiled pillar for Blorp, a cracked hut for Tumble, and a drain down to a bubble room. */
function w5l1(){
  const B=LevelBuilder(252,'suds');
  B.room(0,223).room(228,251,0,15,true);
  B.ground(0,227).ground(228,251);
  B.coins(8,3,3).row(12,5,'?B?').sign(16,'A rubber duck cannot be squashed. Jump on him and he squeaks you up high!').enemy('sudsSqueaker',22);
  B.row(25,5,'BMB?').enemy('puff',30,7,{rx:3});
  /* the first bubble lift */
  B.sign(33,'A bubble lift! Ride a bubble up, and step off before it pops.');
  B.bubbles(36,2,7).ground(39,50,7).coinCol(37,4,3).twinkle(36,12);
  B.row(43,11,'?B?').enemy('sudsSlick',48,7).stairs(51,4,-1);
  /* sponges */
  B.sign(57,'A sponge is springy. Hold {jump} as you land on it to spring up high.');
  B.row(60,2,'JJ').coinCol(60,5,3).coinCol(61,5,3).row(63,10,'=====').coins(63,11,5);
  B.sign(71,'Bars of soap shoot along the floor when you come near. Jump them!').enemy('sudsSlick',78).row(81,5,'B?B');
  /* a pool with jellies */
  B.stairs(86,3).ground(89,111,5).clear(91,2,109,4).water(91,2,109,4).stairs(112,3,-1);
  B.coins(93,3,4).coins(101,2,5).enemy('jelly',97,3,{ry:0.7}).enemy('jelly',105,3,{ry:0.7}).row(98,9,'?F?');
  /* two lifts, one on top of the other, to a ledge high up */
  B.bubbles(117,2,6).fill(120,2,121,6,HARD).bubbles(120,7,7).row(124,12,'====').twinkle(125,13).coins(126,13,2).coinCol(118,4,3);
  B.checkpoint(132);
  /* Blorp's pillar, hanging clear of the floor: only a climber gets up it */
  B.fill(140,5,141,12,HARD).coinBox(140,13,141,15);
  B.enemy('sudsSqueaker',148).row(151,5,'B?B?B').enemy('puff',156,7,{rx:3}).enemy('sudsSqueaker',159);
  /* Tumble's stash: a tiled hut with a cracked wall */
  B.fill(165,2,171,4,HARD).clear(166,2,170,3).cracked(165,2,165,3).coinBox(166,2,170,3);
  B.enemy('sudsSlick',178).row(181,5,'?M?');
  B.warp(186,2,'in').enemy('sudsSqueaker',190).warp(194,3,'out',true);
  B.stairs(199,5).goal(206);
  /* the bubble room under the drain */
  B.fill(224,2,227,15,GROUND).fill(228,2,228,15,HARD).fill(251,2,251,15,HARD);
  B.warp(230,2,'in',true).warp(247,2,'out');
  B.coinBox(233,3,235,5).bubbles(238,2,8).row(241,9,'===').twinkle(242,10).coins(241,10,1).coins(243,10,1).row(233,8,'?L?');
  return B.L;
}

/* 1-2: the soap slide. Slippery soap tiles, giant soap bubbles to bounce up on (two of them reach the first twinkle),
   a stair of soap bars and a long bath to bounce across, with coins high over it for Pip. A rubber duck in a pen is
   the way to the second twinkle; a ledge out of reach is for Pogo; the third is in a soapy room down a drain. */
function w5l2(){
  const B=LevelBuilder(256,'suds');
  B.room(0,227).room(232,255,0,15,true);
  B.ground(0,231).ground(232,255);
  B.coins(7,3,3).row(11,5,'?M?').enemy('sudsSlick',18);
  B.sign(22,'Soapy tiles! They are slippery: start early, and stop early.');
  B.ice(25,36).clear(37,0,40,1).ice(41,55).arc(35,4,7).row(29,5,'B?B').row(45,5,'?B?').enemy('sudsSqueaker',51);
  /* giant soap bubbles */
  B.sign(58,'A giant soap bubble! Bounce on it and up you go. It pops, but it comes back.');
  B.enemy('sudsBubble',62,4).row(64,7,'=====').coins(64,8,5).enemy('sudsBubble',71,8).row(73,11,'====').twinkle(74,12).coins(75,12,2);
  B.enemy('sudsTap',82);
  /* a stair of soap bars, and a long bath with bubbles to cross it */
  B.fill(86,2,88,3,ICE).fill(89,2,91,5,ICE).fill(92,2,95,7,ICE).clear(96,0,109,1).enemy('sudsBubble',100,4).enemy('sudsBubble',105,4).coins(99,10,7);
  B.row(113,5,'B?B').enemy('sudsSlick',119);
  B.checkpoint(124);
  B.row(128,5,'?B?').enemy('sudsTap',133);
  /* a duck in a pen */
  B.fill(138,2,138,3,HARD).fill(145,2,145,3,HARD).enemy('sudsSqueaker',142).twinkle(141,10);
  /* Pogo's ledge */
  B.row(153,8,'===').coins(153,9,3);
  B.enemy('sudsSlick',160).stairs(164,3).ground(167,184,5).ice(167,184,4).enemy('sudsSlick',179,5).row(172,9,'?M?').stairs(185,3,-1);
  B.warp(192,2,'in').enemy('sudsSqueaker',196).warp(200,3,'out',true);
  B.stairs(204,5).goal(211);
  /* the soapy room */
  B.fill(228,2,231,15,GROUND).fill(232,2,232,15,HARD).fill(255,2,255,15,HARD);
  B.warp(234,2,'in',true).warp(251,2,'out');
  B.ice(237,249).coinBox(237,3,240,4).enemy('sudsBubble',244,4).row(246,7,'===').twinkle(247,8).coins(246,8,1).coins(248,8,1);
  return B.L;
}

/* 1-3: the steam terraces, in a pink haze. Grumbletaps, the first hot springs, three springs on posts in a hot pool
   (the tall one in the middle reaches the second twinkle), steam rising up the face of a tiled tower with the first
   twinkle on top and a cracked stash in its foot, terraces climbed by springs, a lone pillar for Blorp, and a spring
   room down a drain. */
function w5l3(){
  const B=LevelBuilder(246,'suds',20);
  B.room(0,217).room(222,245,0,19,true);
  B.ground(0,221).ground(222,245);
  B.coins(6,3,3).sign(10,'A grumpy tap spits hot drips at you. Keep moving, or bop him on the head.').row(13,5,'?M?').enemy('sudsTap',20);
  /* the first hot spring */
  B.sign(24,'A hot spring! It will not hurt. Ride it up, and jump from the top.');
  B.geyser(28,2,7,4.5).ground(31,46,8).coinCol(28,4,4);
  B.row(35,12,'B?B').enemy('sudsSqueaker',40,8).enemy('puff',44,12,{rx:2}).stairs(47,5,-1);
  B.enemy('sudsTap',56);
  /* three springs on posts in a hot pool, out of step; the middle one is tall */
  B.clear(60,0,76,1).ground(63,63,4).ground(68,68,4).ground(73,73,4);
  B.geyser(63,4,5,4,0).geyser(68,4,9,4,1.3).geyser(73,4,5,4,2.6).coinCol(63,6,3).coinCol(73,6,3).row(66,15,'====').twinkle(67,16).coins(66,16,1).coins(68,16,2);
  B.row(80,5,'?B?').enemy('sudsSlick',86);
  B.checkpoint(94);
  B.row(98,5,'?F?');
  /* steam up the face of a tiled tower */
  B.sign(102,'Warm steam rises. Stand in it, and float up.');
  B.wind(105,2,106,13,0,110).fill(108,2,117,11,GROUND).coinCol(105,6,5).twinkle(110,13).row(111,16,'?L?').enemy('sudsTap',115,12);
  B.clear(113,2,116,4).cracked(117,2,117,4).coinBox(113,2,116,3);
  B.enemy('sudsSqueaker',124).row(128,5,'?B?B?').enemy('puff',133,8,{rx:3});
  /* terraces, a spring up to each */
  B.geyser(138,2,6,4,0).ground(141,149,6).geyser(147,6,6,4,2).ground(150,160,10).enemy('sudsSlick',156,10).row(153,14,'B?B').coinCol(138,4,3);
  /* Blorp's pillar, hanging clear of the floor: only a climber gets up it */
  B.fill(168,5,169,15,HARD).coinBox(168,16,169,18);
  B.enemy('sudsTap',175).row(179,5,'?M?').enemy('sudsSlick',185);
  B.warp(189,2,'in').enemy('sudsSqueaker',194).warp(198,3,'out',true);
  B.stairs(201,5).goal(208);
  /* the spring room */
  B.fill(218,2,221,19,GROUND).fill(222,2,222,19,HARD).fill(245,2,245,19,HARD);
  B.warp(224,2,'in',true).warp(241,2,'out');
  B.geyser(229,2,9,4).row(231,10,'===').twinkle(232,11).coins(233,11,1).coinBox(234,3,238,5).row(235,9,'?L?');
  return B.L;
}

/* 1-4: the duck regatta, at sunset. Rubber ducks ferry the hero over the ponds; Inky lives in the big tub; three
   bubble lifts rise out of the water to a high terrace; a wall too tall to climb has a pipe through it; and the last
   pond has a flock of soap bubbles drifting over it, one of which bounces the hero up to the second twinkle. A ledge
   across a wide gap is for Pip, one out of reach for Pogo. */
function w5l4(){
  const B=LevelBuilder(266,'suds');
  B.room(0,237).room(242,265,0,15,true);
  B.ground(0,241).ground(242,265);
  B.coins(6,3,3).row(10,5,'?M?').enemy('sudsSqueaker',16).enemy('puff',21,7,{rx:3});
  /* the first duck: across the pond, with a twinkle over the middle */
  B.clear(26,0,42,1).plat(27,2,3,'x',11,0.8).twinkle(34,6).coins(29,5,3).coins(37,5,3);
  B.row(46,5,'B?B').enemy('sudsSlick',52);
  /* the big tub, and Inky in it */
  B.stairs(56,3).ground(59,80,5).clear(61,2,78,4).water(61,2,78,4).stairs(81,3,-1);
  B.enemy('inky',70,2.5).coins(63,3,3).coins(74,3,3).row(68,9,'?F?');
  /* Pogo's ledge */
  B.row(90,8,'===').coins(90,9,3);
  /* bubble lifts out of the water, up to the terrace */
  B.sign(94,'Bubbles rise out of the water. Hop from lift to lift.');
  B.clear(97,0,115,1).bubbles(99,1,9).bubbles(105,1,9).bubbles(111,1,9).ground(116,134,9).coinCol(99,4,3).coinCol(105,6,3);
  B.row(121,13,'?O?').enemy('sudsSlick',129,9).stairs(135,6,-1);
  /* Pip's ledge, across the gap from the terrace */
  B.row(146,8,'===').coins(146,9,3).row(147,12,'L');
  B.checkpoint(143);
  B.row(151,5,'?B?');
  /* a wall that cannot be climbed, and a pipe through it */
  B.sign(154,'This pipe goes somewhere. Stand on it and press {down}.');
  B.warp(157,2,'wall').fill(161,2,164,15,GROUND).warp(167,2,'wall').enemy('sudsTap',174);
  /* the last pond: two ducks, and soap bubbles drifting over */
  B.clear(178,0,206,1).plat(179,2,3,'x',8,0.9).plat(192,2,3,'x',8,0.9,3.1416).flock(176,208,4.5,2.4,-1,0.3).twinkle(190,9).coins(183,5,3).coins(196,5,3);
  B.row(208,5,'?M?').warp(211,2,'in').enemy('sudsSqueaker',214).warp(217,3,'out',true);
  B.stairs(220,4).goal(226);
  /* the bath under the pipe */
  B.fill(238,2,241,15,GROUND).fill(242,2,242,15,HARD).fill(265,2,265,15,HARD);
  B.warp(243,2,'in',true).warp(262,2,'out');
  B.fill(246,2,246,4,HARD).fill(259,2,259,4,HARD).water(247,2,258,4).twinkle(253,2).enemy('jelly',250,3,{ry:0.5}).coins(248,3,3).coins(255,3,3).row(250,8,'?L?');
  return B.L;
}

/* 5-5: the bath-house at night, climbed from the inside. Four floors and a roof, walked right, left, right, left and
   right, and a way up at the end of each: a bubble lift, a hot spring, a column of steam and another lift. A tub,
   soap floors, a duck ferrying over a hole in the floor, a lift to a nook with the first twinkle, a cracked cupboard
   for Tumble, a drain to a bubble room, and on the roof a spring and a soap bubble up to a chimney for the second
   twinkle, and a ledge out of reach for Pogo. A fall lands on the floor below. */
function w5l5(){
  const B=LevelBuilder(140,'suds',48);
  B.set('indoor',1);
  B.room(0,111,0,47).room(116,139,0,15,true);
  B.ground(0,139);
  B.fill(0,2,1,47,GROUND).fill(110,2,115,47,GROUND).fill(116,16,139,47,GROUND).fill(139,2,139,15,HARD);
  /* the floors */
  B.fill(2,9,101,10,GROUND).fill(6,18,109,19,GROUND).fill(2,27,103,28,GROUND).fill(6,36,109,37,GROUND);
  /* ground floor, rightward: a tub with a puffer in it, soap, sponges, and a lift up at the end */
  B.coins(5,3,3).row(9,5,'?M?').enemy('sudsSlick',16).row(20,2,'J').coinCol(20,5,3);
  B.stairs(23,2).ground(25,40,4).clear(27,2,38,3).water(27,2,38,3).stairs(41,2,-1).enemy('puffer',32,2.4,{rx:3}).coins(29,7,3).coins(34,7,3);
  B.enemy('sudsSqueaker',47).enemy('sudsTap',53).ice(57,70).enemy('sudsSlick',66).row(74,5,'?F?').row(80,2,'JJ').coinCol(80,5,3).coinCol(81,5,3).enemy('puff',87,6,{rx:2}).enemy('sudsSqueaker',93);
  B.bubbles(102,2,10).coinCol(103,4,4);
  /* first floor, leftward: a tap, a duck over a hole, a hot spring to a shelf with the first twinkle, soap, Tumble's cupboard, a spring up at the end */
  B.coins(95,12,3).enemy('sudsTap',91,11).clear(80,9,88,10).plat(81,11,3,'x',5,1);
  B.geyser(74,11,4,4).row(71,15,'===').twinkle(72,16).coinCol(74,13,2);
  B.ice(58,66,10).enemy('sudsSlick',61,11).row(54,14,'?O?');
  B.fill(44,11,49,13,GROUND).clear(45,11,48,12).cracked(49,11,49,12).coinBox(45,11,48,12);
  B.enemy('sudsSqueaker',38,11).enemy('sudsTap',25,11).row(30,14,'?B?').coins(12,12,3);
  B.geyser(3,11,10,4).coinCol(3,13,4);
  /* second floor, rightward */
  B.checkpoint(9,20);
  B.coins(14,21,3).row(18,24,'?M?').enemy('sudsSlick',24,20).row(29,20,'J').coinCol(29,23,2);
  B.bubbles(34,20,5).row(37,24,'===').coins(37,25,1).coins(39,25,1);
  B.enemy('sudsTap',46,20).fill(52,20,53,22,GROUND).fill(63,20,64,22,GROUND).water(54,20,62,22).enemy('puffer',58,20.4,{rx:3}).coins(55,24,7);
  B.clear(70,18,76,19).plat(70,20,3,'x',4,1);
  B.enemy('sudsSqueaker',84,20).row(89,24,'?L?').enemy('sudsTap',99,20).coins(94,21,3);
  B.wind(105,20,106,31,0,110).coinCol(105,23,5);
  /* third floor, leftward: soap, a tap, a drain to the bubble room, and a lift up at the end */
  B.coins(98,30,3).enemy('sudsSlick',94,29).row(88,32,'?M?').enemy('sudsSqueaker',82,29);
  B.ice(66,76,28).enemy('sudsSlick',68,29).enemy('sudsTap',60,29).row(54,29,'JJ').coinCol(54,32,2).coinCol(55,32,2);
  B.warp(44,2,'in',false,29).enemy('puff',38,32,{rx:2}).warp(26,2,'out',true,29).enemy('sudsSqueaker',18,29).coins(10,30,3);
  B.bubbles(3,29,10).coinCol(4,32,4);
  /* the roof, rightward: a spring and a bubble up to a chimney, Pogo's ledge, and the flag */
  B.coins(10,39,3).enemy('sudsSlick',20,38).row(26,41,'?B?');
  B.geyser(34,38,3,4).enemy('sudsBubble',36,43).fill(38,38,39,45,HARD).twinkle(38,46);
  B.enemy('sudsTap',46,38).row(54,44,'===').coins(54,45,3).enemy('sudsSqueaker',62,38).row(68,41,'?M?');
  B.stairs(74,4,1,38).fill(78,38,78,42,HARD);
  B.goal(84,38);
  /* the bubble room */
  B.warp(118,2,'in',true).warp(135,2,'out');
  B.coinBox(121,3,124,5).bubbles(127,2,8).row(130,9,'===').twinkle(131,10).coins(130,10,1).coins(132,10,1).row(121,9,'?L?');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the landmark: a clawfoot tub as big as a house on a tiled plinth, foaming over, a shower arching above it with the
   water running, a duck afloat in it, and bubbles going up */
function w5mpTub(){ const w=WHITE, d='#d9e6ee', g='#ffc928', m='#c9d2e2', b=[[-12,0,-10,24,1.2,20,'#f4fbff'],[-11,1.2,-9,22,0.6,18,'#7fd3d8'],
  [-10,3.6,-5,20,7,10,w],[-11,10,-5.6,22,1.4,11.2,d],[-9.4,11.2,-4.4,18.8,0.2,8.8,'#8fd8ec']];
  for(const x of [-9,7.2]) for(const z of [-4.6,3.2]) b.push([x,1.8,z,1.8,2.4,1.4,g]);
  b.push([10.6,1.8,-0.8,1.6,30,1.6,m],[-4.2,31,-0.8,16.4,1.6,1.6,m],[-6.2,27.8,-2.6,4.4,3.2,5.2,'#8a94ab'],[-6,27.4,-2.4,4,0.4,4.8,'#e6f6ff'],[9.8,14,0.8,1.6,1.2,1.2,'#ff6b6b'],[9.8,12,0.8,1.6,1.2,1.2,'#5aa8e8']);
  for(const q of [[-8,11.4,-3,4,2.6,4],[-4,11.4,-2,5,3.6,4],[1,11.4,-3.5,4.4,2.8,5],[5,11.4,-2,3.6,2,3.6],[-2,14.6,-1.2,3,1.6,2.6],[-10.6,8,4,3,2.4,2],[6,7.4,4.2,2.6,3,1.6]]) b.push([q[0],q[1],q[2],q[3],q[4],q[5],w]);
  return b; }
function w5mpShowerRain(){ const b=[]; for(let i=0;i<14;i++) b.push([-5.6+(i%4)*1.1,13+((i*5)%13),-2+((i*3)%4)*1.1,0.3,2,0.3,'#d9f2ff']); return b; }
defWorld({name:'Soapsud Springs',theme:'suds',levels:[w5l1,w5l2,w5l3,w5l4,w5l5],
  map:{
    /* white tiles, aqua tiles in the dips, a pink tile here and there */
    ground:(h,p)=>[p<0.22?['#ffc2da','#ffb3d0']:h<=2?['#9fe2e4','#8fd8dc']:p<0.6?['#e2f4f2','#cfeceb']:['#bfeae8','#b0e2e2'],['#5fbcc6','#4fb0bc']],
    pond:['#bff6f2','#5fd6dc','#2fa8c0'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(2)) M.put(M.flora,w5dPalm(c.R),c.x,c.y,c.z,0.55,0.3);
      else if(r<0.13&&c.clear(1.5)) M.put(M.land,w5dTowelRail(pick(c.R,w5TowelCols)),c.x,c.y,c.z,0.6);
      else if(r<0.17){ M.put(M.land,w5dLanternPost(),c.x,c.y,c.z,0.6); M.put(M.glow,w5dLanternShade('#ffd27a'),c.x,c.y,c.z,0.6); if(c.r2<0.5) M.lamp(c.x+0.15,c.y+0.5,c.z+0.2,0xffc080,1,4); }
      else if(r<0.27) M.put(M.land,w5dDuck(pick(c.R,w5DuckCols)),c.x,c.y,c.z,0.8);
      else if(r<0.33) M.put(M.land,w5dBucket(),c.x,c.y,c.z,0.8);
      else if(r<0.39) M.put(M.land,w5dSoapStack(c.R),c.x,c.y,c.z,0.8);
      else if(r<0.46) M.put(M.land,w5dFoam(c.R),c.x,c.y,c.z,0.9);
      if(r>0.86) M.mote({kind:0,x:c.x,y:c.y+0.2,z:c.z,col:'#e6fdff',size:0.06,span:1.4,rate:0.22+c.r2*0.2}); },
    /* the pools: ducks afloat, steam, and bubbles rising */
    pondScatter(M,c){ const r=c.r;
      if(r<0.14){ const m=M.part(w5dDuck(pick(c.R,w5DuckCols)),c.x,c.y-0.1,c.z,0.9); m.rotation.y=c.r2*6; M.bob(m,0.04,1.2+c.r2,0.06); }
      else if(r<0.4) M.smoke({x:c.x,y:c.y,z:c.z,col:'#ffffff',rise:1.1,drift:0.25,size:0.24,rate:0.16+c.r2*0.1});
      else if(r<0.55) M.mote({kind:0,x:c.x,y:c.y,z:c.z,col:'#e6fdff',size:0.05,span:1,rate:0.3+c.r2*0.2}); },
    landmark(M,x,y,z){ M.put(M.land,w5mpTub(),x,y,z,1.2); M.put(M.soft,w5mpShowerRain(),x,y,z,1.2);
      const d=M.part(w5dDuck('#ffd23e'),x+0.4,y+1.72,z,1.3); d.rotation.y=-0.5; M.bob(d,0.04,1.4,0.08);
      for(let i=0;i<16;i++) M.mote({kind:0,x:x-1.2+(i%8)*0.32,y:y+1.6,z:z-0.4+((i*3)%5)*0.2,col:i%3?'#e6fdff':'#ffd6f0',size:0.09+(i%3)*0.03,span:2.4+(i%4)*0.4,rate:0.12+(i%5)*0.03});
      M.smoke({x:x,y:y+1.5,z:z,col:'#ffffff',rise:2,drift:0.4,size:0.4,rate:0.14});
      M.lamp(x,y+2.2,z+1.2,0xbff6ff,1.2,6); }
  }});
