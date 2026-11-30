/* ================= World 1: Pinwheel Prairie ================= */
/* Rolling green hills under a big breezy sky: windmills turning far off, pinwheels spinning in the grass, kites up on
   the wind, dandelion clocks, hay ricks, white fences and a slow canal along the bottom of every field. It is the
   title screen's backdrop and the player's first five minutes, so it teaches the game: running and jumping, the four
   heroes' own moves, hay bales to bounce on, wall kicks, pipes and a first secret room, swimming, the ground pound,
   and the new things, all first here: boost pads, Whirls, Copycats, flocks of kites, the frostberry, and windmill
   sails that carry you round. A fall lands in the canal, which can always be swum out of. From morning in 1-1,
   through noon and afternoon, to golden hour and dusk in 1-5. Its own creature is Hopsy the grasshopper. */

/* ---------- the tune ---------- */
/* @song */
/* F major in six-eight, a jig on the wind: a tin whistle with a breath of vibrato carries the tune, a plucked banjo
   rolls the chords underneath, an accordion goes oom-pah on the off-beats, and a shaker, a wood block and two toms
   keep it skipping. The middle eight lifts to B flat and floats, like a kite catching a gust, before the tune comes
   home. */
SONGS.prairie=(()=>{
  const a1='A4 - C5 F5 - A5  G5 - E5 C5 - .  D5 - F5 A5 - G5  F5 - D5 Bb4 - .  A4 - C5 F5 - G5  ';
  const a='A5 - Bb5 A5 - F5  G5 - E5 C5 - D5  E5 - - - . C5  ';
  const a2='Bb5 - A5 G5 - F5  E5 - G5 C6 - E5  F5 - - - . .  ';
  const b='D5 - - F5 - -  C5 - - A4 - -  Bb4 - D5 G5 - F5  F5 - - D5 - -  D5 - F5 Bb5 - A5  A5 - - F5 - C5  Bb4 - D5 G5 - Bb5  A5 - G5 E5 - C5  ';
  const lead=a1+a+a1+a2+b+a1+a2;
  const ch='F C Dm Bb F Bb C C  F C Dm Bb F Bb C F  Bb F Gm Dm Bb F Gm C  F C Dm Bb F Bb C F';
  const d1='k . r s . r ', d2='k . w s r r ';
  const eight=b=>(b?'kx . r s . r ':d1)+d2+d1+d2+d1+d2+d1+'k m m l s s ';
  return song({key:'F major',bpm:100,spb:3,bpb:2,ec:0.67,fb:0.28},
    [{w:'sine',v:0.15,h:2,vib:16,vr:6,a:0.012,s:0.65,g:0.92,e:1,r:0.3,pan:-0.12},lead],
    [{w:'sawtooth',v:0.045,lp:[7,1.1],g:0.45,r:0.2,pan:0.35},musArp(ch,6,'1 5 8 3^ 8 5','C4')],
    [{w:'square',v:0.028,det:9,a:0.03,s:0.7,g:0.8,lp:[2.4,2.4],r:0.35,pan:0.18},musChord(ch,6,'. x - . x -','F3')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,6,'1 - . 5 - 5','F2')],
    [{dr:1,v:0.85},eight(1)+eight(0)+eight(1)+eight(0)]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
/* a box turned a quarter-turn about the z axis, k times: for sails and pinwheel blades */
const w1Rot=(b,k)=>{ let x=b[0],y=b[1],w=b[3],h=b[4]; for(let i=0;i<k;i++){ const nx=-(y+h), ny=x; x=nx; y=ny; const t=w; w=h; h=t; } return [x,y,b[2],w,h,b[5],b[6]]; };
const w1Spin4=(blade,cols)=>{ const out=[]; for(let k=0;k<4;k++) for(const b of blade) out.push(w1Rot(b.slice(0,6).concat([b[6]==='*'?cols[k%cols.length]:b[6]]),k)); return out; };
const w1PinCols=[['#ff4f6b','#ffffff'],['#ffc62e','#36c9e8'],['#9a6cff','#ffe14d'],['#36c9e8','#ff8a2e'],['#ff8fc7','#7fe07a']];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a pinwheel: a striped stick, and a head of four folded blades that the wind turns */
function w1dPinStick(){ return [[-0.35,0,-0.35,0.7,7.4,0.7,'#f6f0e2'],[-0.36,1.5,-0.36,0.72,0.6,0.72,'#ff4f6b'],[-0.36,4,-0.36,0.72,0.6,0.72,'#ff4f6b'],[-0.6,6.8,-0.9,1.2,1.2,0.8,'#e0d6c0']]; }
function w1dPinHead(c1,c2){ return w1Spin4([[0.2,0,0,1.6,2.6,0.25,'*'],[0.2,2.6,0,0.9,0.8,0.25,'*'],[0.2,0.2,0.22,0.6,1.4,0.12,'#ffffff']],[c1,c2]).concat([[-0.45,-0.45,0.2,0.9,0.9,0.5,'#ffe14d']]); }
/* a run of white picket fence, two posts and two rails */
function w1dFence(){ const w='#f8f5ec',s='#d9d2c2', b=[[0,0,-0.6,1.6,7.6,1.2,s],[14.4,0,-0.6,1.6,7.6,1.2,s],[0,2,-0.3,16,0.9,0.6,s],[0,4.8,-0.3,16,0.9,0.6,s]];
  for(let i=0;i<6;i++){ const x=1.9+i*2.2; b.push([x,0.4,0.3,1.3,6,0.5,w],[x+0.3,6.4,0.3,0.7,0.8,0.5,w]); } return b; }
/* a hay rick: a dome of straw with a darker band and a tuft on top */
function w1dRick(){ const h='#f0cc5a',d='#d8a93a',l='#ffe48a', b=[];
  const rows=[[5,2],[5.4,1.6],[5.1,1.4],[4.5,1.2],[3.7,1.1],[2.7,1],[1.6,0.9]]; let y=0;
  rows.forEach((q,i)=>{ const r=q[0]; b.push([-r,y,-r*0.8,2*r,q[1],r*1.6,i%2?h:l]); if(i===2) b.push([-r-0.05,y+0.5,-r*0.8-0.05,2*r+0.1,0.5,r*1.6+0.1,'#8a5a2b']); y+=q[1]; });
  b.push([-0.5,y,-0.5,1,0.9,1,d],[-3.6,0,4.2,1.4,0.6,0.4,d],[2.4,0.4,4.2,1.2,0.5,0.4,d]); return b; }
/* a round bale lying on its side, its spiral face to the camera */
function w1dBale(){ const h='#ecc455',d='#c99a30',l='#ffe08a'; return [[-3,0,-3,6,7,5.6,h],[-3.8,1,-3,7.6,5,5.6,h],[-2.4,0.7,2.6,4.8,5.6,0.2,l],[-1.4,1.8,2.8,2.8,3.4,0.15,d],[-0.6,2.6,2.9,1.2,1.6,0.12,l],[-3.85,3.2,-3.05,7.7,0.6,5.7,'#8a5a2b']]; }
/* a dandelion clock: a white seed ball on a long stalk, or a yellow flower */
function w1dDandelion(ripe){ const g='#4fae3a', b=[[-0.25,0,-0.25,0.5,5.2,0.5,g],[-1.6,0,-0.4,1.4,0.6,0.8,'#5fbf44'],[0.3,0,-0.4,1.4,0.6,0.8,'#5fbf44']];
  if(ripe) b.push([-1.4,4.8,-1.4,2.8,2.8,2.8,'#ffffff'],[-1.7,5.3,-0.9,3.4,1.8,1.8,'#f4f4ea'],[-0.9,5.3,-1.7,1.8,1.8,3.4,'#f4f4ea'],[-0.3,4.6,-0.3,0.6,0.5,0.6,'#9ad07a']);
  else b.push([-1.1,4.8,-1.1,2.2,1,2.2,'#ffd21e'],[-0.7,5.8,-0.7,1.4,0.5,1.4,'#ffb81e']);
  return b; }
/* buttercups and daisies in a little clump */
function w1dClump(c){ const g='#4fae3a', b=[]; for(const q of [[-1.6,2.4],[0.4,3.4],[1.8,2]]) b.push([q[0]-0.2,0,-0.2,0.4,q[1],0.4,g],[q[0]-0.8,q[1],-0.8,1.6,0.6,1.6,c],[q[0]-0.3,q[1]+0.4,-0.3,0.6,0.4,0.6,c==='#ffffff'?'#ffd21e':'#fff3a0']); b.push([-2.4,0,-1,4.8,0.8,2,'#5fbf44']); return b; }
/* an oak: a stout trunk and a round, lumpy crown */
function w1dOak(R){ const t='#8a5a32',t2='#6f4626', c=pick(R,['#5fbf44','#6cc84e','#57b03e']), l=shade(c,1.15), d=shade(c,0.85), h=10+R()*4;
  const b=[[-1.6,0,-1.6,3.2,h,3.2,t],[-2.2,0,-2.2,4.4,1.2,4.4,t2],[1.4,h-3,-0.6,4,1.2,1.2,t2],[-5,h-2,-0.6,3.6,1.2,1.2,t2]];
  b.push([-8,h,-6,16,6,12,c],[-9.5,h+2,-4.5,19,4,9,d],[-6.5,h+6,-5,13,4,10,l],[-4,h+10,-3.5,8,2.5,7,c],[-7,h+1,5.2,4,3,1.2,l],[2,h+3,5.2,4,3,1.2,l],[-2,h+7,4.4,3,2,1.2,shade(l,1.08)]);
  if(R()<0.4) b.push([2.6,h+4,6.1,1.2,1.2,0.4,'#ff4f6b'],[-4.6,h+2,6.1,1.2,1.2,0.4,'#ff4f6b'],[-0.6,h+8,5.3,1.2,1.2,0.4,'#ff4f6b']);
  return b; }
/* a scarecrow on his pole; his head is a separate piece that turns to watch the hero go by */
function w1dScarecrow(){ const k='#8a5a32',r='#d8503a',y='#f2c84a',s='#f0cc5a',bl='#4a6ab8';
  return [[-0.5,0,-0.5,1,10.4,1,k],[-6.4,9,-0.5,12.8,1,1,k],[-3,5.6,-1.4,6,5,2.8,r],[-3.02,7.4,-1.42,6.04,0.4,2.84,y],[-3.02,9.2,-1.42,6.04,0.4,2.84,y],[-1.2,5.6,-1.42,0.4,5,2.84,y],[1,5.6,-1.42,0.4,5,2.84,y],
    [-6,8.5,-1,3.2,1.9,2,r],[2.8,8.5,-1,3.2,1.9,2,r],[-7.4,8.6,-0.7,1.4,1.6,1.4,s],[6,8.6,-0.7,1.4,1.6,1.4,s],[-2.6,3,-1.2,5.2,2.8,2.4,bl],[-2.2,1.8,-1,1.6,1.4,2,bl],[0.6,1.8,-1,1.6,1.4,2,bl],
    [-2.4,1.2,-0.8,1.2,0.8,1.6,s],[1.2,1.2,-0.8,1.2,0.8,1.6,s],[-1,5.2,1.3,2,0.6,0.2,s],[-2,3.8,1.25,1.4,1.4,0.1,'#6a8ad0']]; }
function w1dScareHead(){ const k='#8a5a32', s='#f0cc5a'; return [[-2,0,-2,4,4,4,'#e8d4a0'],[-1.3,2,2.02,0.8,0.8,0.1,'#2c2447'],[0.5,2,2.02,0.8,0.8,0.1,'#2c2447'],[-1.3,0.8,2.02,2.6,0.3,0.1,k],[-0.9,0.5,2.02,0.25,0.9,0.1,k],[0.6,0.5,2.02,0.25,0.9,0.1,k],
  [-0.4,1.3,2.02,0.8,0.6,0.15,'#ff8a5a'],[-3.4,3.6,-3.4,6.8,0.6,6.8,'#8a6a3a'],[-2.1,4.2,-2.1,4.2,2.6,4.2,'#9a7a4a'],[-2.15,4.3,-2.15,4.3,0.6,4.3,'#d8503a'],[-2.6,-0.4,-1.2,1,1.6,2.4,s],[1.6,-0.4,-1.2,1,1.6,2.4,s],[1.4,4.8,2.1,1.2,1.2,0.2,'#ffe14d']]; }
/* a farm wind pump: a galvanised lattice tower, a red tail vane, and a many-bladed wheel that spins */
function w1dPump(){ const m='#a8b2bc',d='#7f8a96', b=[[-5,0,-5,10,0.8,10,'#c9bfa8']];
  for(let i=0;i<10;i++){ const y=0.8+i*3.2, k=4.2-i*0.28; for(const q of [[-1,-1],[1,-1],[-1,1],[1,1]]) b.push([q[0]*k-0.45,y,q[1]*k-0.45,0.9,3.3,0.9,m]); if(i%2) b.push([-k,y+1.4,k-0.3,2*k,0.4,0.4,d],[-k,y+1.4,-k-0.1,2*k,0.4,0.4,d]); }
  b.push([-2,32.8,-2,4,1,4,d],[-0.5,33.8,-0.5,1,2.4,1,m],[-0.3,35,-9,0.6,0.6,9,d],[-0.3,33.6,-12,0.6,4.2,3.4,'#d8503a'],[-0.32,34.8,-11.4,0.64,1.6,2.4,'#ffffff']);
  return b; }
function w1dPumpWheel(){ const blade=[[-0.4,1,0,0.8,6.4,0.3,'#e8ecf0'],[-0.2,1,0.3,0.4,6.4,0.2,'#c0c8d0']]; const b=w1Spin4(blade,[]); return b.concat([[-6.6,-0.3,0.4,13.2,0.6,0.2,'#d8503a'],[-0.3,-6.6,0.4,0.6,13.2,0.2,'#d8503a'],[-1,-1,-0.4,2,2,1.4,'#7f8a96']]); }
/* a lantern on a crook, for the dusk */
function w1dLantern(){ const k='#5a4a3a'; return [[-0.5,0,-0.5,1,12,1,k],[-0.5,11.4,-0.5,4,0.8,1,k],[2.6,10.4,-0.2,0.4,1,0.4,k],[1.8,7.6,-1,2,2.8,2,'#3a3040'],[1.6,10.2,-1.2,2.4,0.4,2.4,k]]; }

/* the big windmill: a whitewashed tower on a stone foot, a gallery round its middle and a red cap. Its sails are a
   separate piece, hub at the origin, so they can turn. */
function w1Mill(){ const w='#fbf4e6',ws='#ece2d0',st='#cdbd9c',r='#c8503a',r2='#e0664e',k='#7a5232', b=[[-8,0,-8,16,2.4,16,st],[-7.2,2.4,-7.2,14.4,0.6,14.4,shade(st,0.9)]];
  for(let i=0;i<6;i++){ const s=12.6-i*1.15, y=3+i*3.8; b.push([-s/2,y,-s/2,s,3.8,s,i%2?ws:w],[-s/2-0.5,y,-s/2+1.2,s+1,3.8,s-2.4,i%2?w:ws],[-s/2+1.2,y,-s/2-0.5,s-2.4,3.8,s+1,i%2?w:ws]); }
  b.push([-8,13,-8,16,0.8,16,'#a87a4a'],[-8,13.8,7.4,16,1.6,0.4,'#c49a64'],[-8,13.8,-8,0.4,1.6,16,'#c49a64'],[7.6,13.8,-8,0.4,1.6,16,'#c49a64']);
  b.push([-6.4,25.8,-6.4,12.8,1.6,12.8,r],[-5.4,27.4,-5.4,10.8,1.6,10.8,r2],[-4,29,-4,8,1.6,8,r],[-2.4,30.6,-2.4,4.8,1.4,4.8,r2],[-0.6,32,-0.6,1.2,2.4,1.2,'#4a3a2a'],[-1.8,33.6,-0.2,3.6,1,0.4,'#ffc62e']);
  b.push([-1.8,3,6.3,3.6,6,0.4,k],[-2.1,8.6,6.25,4.2,0.6,0.5,'#5a3a22'],[-1,17,5.2,2,2.6,0.4,'#4d6a8f'],[-1,10.2,6.05,2,2.4,0.4,'#4d6a8f'],[-1.2,22,4.5,2.4,2.6,2.4,k]);
  return b; }
function w1MillGlow(){ return [[-0.8,17.2,5.65,1.6,2.2,0.12,'#ffd27a'],[-0.8,10.4,6.5,1.6,2,0.12,'#ffd27a'],[-1.4,3.4,6.75,2.8,3,0.1,'#ffc060']]; }
function w1Sails(){ const blade=[[-0.6,1.4,0.6,1.2,17,0.8,'#7a5232'],[0.6,4,0.4,4.6,14,0.3,'#fff4dc'],[-5.2,4,0.4,4.6,14,0.3,'*']];
  for(let k=0;k<6;k++) blade.push([0.6,4+k*2.6,0.75,4.6,0.4,0.3,'#7a5232']);
  blade.push([0.6,4,0.75,0.4,14,0.3,'#7a5232'],[4.8,4,0.75,0.4,14,0.3,'#7a5232']);
  const b=w1Spin4(blade,['#e8d8b8','#f2e6cc']); b.push([-1.6,-1.6,0,3.2,3.2,2.2,'#5a3a22'],[-0.6,-0.6,2.2,1.2,1.2,0.6,'#ffc62e']); return b; }
/* far away, in whole tiles: a lollipop tree, a hedge, a narrowboat on the canal, a kite on the wind */
function w1fTree(R){ const c=pick(R,['#5fbf44','#6cc84e','#4fa83c','#7fd05a']); return [[-0.25,0,-0.25,0.5,2,0.5,'#7a5232'],[-1.6,1.6,-1.6,3.2,2.6,3.2,c],[-1.1,4.2,-1.1,2.2,0.9,2.2,shade(c,1.12)],[-1.9,2.2,-1.2,3.8,1.4,2.4,shade(c,0.92)]]; }
function w1fPoplar(){ return [[-0.2,0,-0.2,0.4,1.4,0.4,'#7a5232'],[-0.7,1.2,-0.7,1.4,5,1.4,'#4f9a3c'],[-0.5,6.2,-0.5,1,1.4,1,'#5aa844']]; }
function w1fBoat(c){ return [[-3,0,-0.6,6,0.7,1.2,'#2f6a4a'],[-3.02,0.45,-0.62,6.04,0.16,1.24,'#ffc62e'],[-2.3,0.7,-0.5,3.8,0.9,1,c],[-2.4,1.6,-0.55,4,0.16,1.1,'#2f6a4a'],[-2,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],[-1,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],[0.4,1.0,0.51,0.5,0.4,0.02,'#fff4dc'],
  [1.1,1.76,-0.1,0.2,0.5,0.2,'#2c2447'],[-1.8,1.76,-0.2,0.5,0.3,0.4,'#ff4f6b'],[-1.2,1.76,-0.2,0.5,0.3,0.4,'#ffe14d'],[2.4,0.7,-0.15,0.3,0.5,0.3,'#8a5a32']]; }
function w1fKite(c){ const l=shade(c,1.25), b=[[-0.18,-1.3,0,0.36,2.6,0.1,c],[-0.6,-0.85,0,1.2,1.7,0.1,c],[-1,-0.3,0,2,0.6,0.1,c],[-0.05,-1.3,0.1,0.1,2.6,0.05,'#fff4dc'],[-1,-0.05,0.1,2,0.1,0.05,'#fff4dc'],[-0.6,0,0.02,0.6,0.8,0.1,l]];
  for(let k=0;k<5;k++) b.push([-0.04+(k%2?0.12:-0.12),-1.9-k*0.55,0,0.08,0.55,0.05,'#fff4dc'],[-0.22+(k%2?0.12:-0.12),-2.1-k*0.55,0,0.44,0.2,0.08,k%2?'#ffffff':c]);
  return b; }
/* Hopsy the grasshopper, a ripe-corn orange to stand out from the grass; head toward +x */
function w1mHopper(){ const g='#ff9a2e',d='#d8641a',l='#ffe08a',k='#2c2447', b=[[-3.6,1.6,-1.6,6,2.6,3.2,g],[-3.2,1.2,-1.4,5,0.6,2.8,l],[1.8,1.8,-1.8,2.8,3.4,3.6,'#ffb04a'],[2.2,1.4,-1.4,2.4,0.6,2.8,l],[-3.6,4.1,-1.3,4.8,0.5,2.6,d],[-4.6,3.4,-0.9,1.4,0.8,1.8,d]];
  for(const z of [1.7,-2.1]){ b.push([2.4,3.6,z,1.6,1.8,0.4,'#ffffff'],[3.4,4,z+(z>0?0.25:-0.05),0.6,0.9,0.2,k]);
    b.push([-3.4,3,z,3.4,1.2,0.6,d],[-4.2,3.6,z,1.2,1.4,0.6,d],[-4.6,0,z,0.8,4.2,0.6,g],[-5.2,0,z-0.2,1.6,0.5,1,d],[1,0,z*0.75,0.5,1.8,0.5,d],[-0.6,0,z*0.75,0.5,1.8,0.5,d]); }
  b.push([4.5,2.6,-0.8,0.2,0.3,1.6,k],[3.6,5.2,-0.9,0.3,2.2,0.3,d],[3.6,5.2,0.6,0.3,2.2,0.3,d],[3.9,7.2,-0.9,1.2,0.3,0.3,d],[3.9,7.2,0.6,1.2,0.3,0.3,d],[4.3,2.4,-1.5,0.4,0.4,0.4,'#ff9ab0'],[4.3,2.4,1.1,0.4,0.4,0.4,'#ff9ab0']);
  return b; }
/* a canal roach for the snappers: silver-blue with red fins */
function w1mRoach(){ return mSnapper('#a8cce8','#e8604a'); }

/* the one-way ledges are fence rails, painted white */
SEMI_LOOKS.prairieRail=function(g,part){
  PX(g,'#f6f2e6',0,0,16,16); PX(g,'#ffffff',0,0,16,1);
  if(part===0){ PX(g,'#ddd6c4',0,7,16,1); PX(g,'#ddd6c4',0,15,16,1); for(let x=3;x<16;x+=8){ PX(g,'#b8ae98',x,3); PX(g,'#b8ae98',x,11); } return; }
  PX(g,'#ddd6c4',0,6,16,2); PX(g,'#b8ae98',0,7,16,1); PX(g,'#b8ae98',3,3); PX(g,'#b8ae98',12,3); PX(g,'#e8e0cc',6,2,4,1);
  if(part===2){ PX(g,INK,6,2,1,2); PX(g,INK,9,2,1,2); PX(g,'#ffb3c7',4,4,2,1); PX(g,'#ffb3c7',10,4,2,1); } };
SEMI_UNDER.prairieRail='#b8ae98';

/* ---------- Hopsy, the world's own creature ---------- */
/* A grasshopper. Hopsy springs along his patch of grass in little arcs, two tiles a hop, and turns round at walls
   and before the edge of anything. He means no particular harm, but he is not to be bumped into: stomp him between
   hops, or wait for him to go by underneath. */
defEnemy('prairieHopper',{w:0.85,h:0.75,stomp:true,
  init(e){ e.dir=-1; e.wait=0.5+Math.random()*0.6; },
  mesh:()=>G1('w1Hopper',w1mHopper),
  tick(e,dt){
    if(e.onGround){ e.vx=0; e.wait-=dt;
      if(e.wait<=0){ const ax=Math.floor(e.x+e.dir*1.8), ay=Math.floor(e.y-0.5), ax2=Math.floor(e.x+e.dir*0.9);
        if((!solidAt(ax,ay)&&!semiAt(ax,ay))||solidAt(ax2,Math.floor(e.y+0.3))) e.dir=-e.dir;
        e.vy=11; e.vx=e.dir*2.4; e.onGround=false; e.wait=0.75+Math.random()*0.45; } }
    const v=e.vx; if(walk(e,dt)&&v) e.dir=-e.dir; },
  anim(e,m,dt,time){ m.scale.x=e.dir; const k=e.onGround?1-Math.max(0,0.2-e.wait)*1.1+Math.sin(time*9+e.x)*0.02:1+clamp(e.vy,-6,8)*0.025; m.scale.y=k; m.scale.z=1/Math.sqrt(Math.max(0.5,k)); m.rotation.z=e.onGround?0:clamp(e.vy*0.03,-0.3,0.3)*e.dir; }});

/* ---------- the theme ---------- */
THEMES.prairie={ music:'prairie', air:'birds',
  sky:['#3d8fe8','#9fd2ff','#fff4dc'], skyMid:0.52, glowCol:0xfff1c8, sunGlow:0.85, cloud:0.55, cloudShade:'#d6e4f4', cloudY:0.7, spokes:0.35,
  fog:0xe6f0f2, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xd6e6b4, hemiI:0.64, sunI:0.72, sunCol:0xfff4e0, sunDir:[-0.45,0.76,0.5],
  top:'#8edc5a', topS:['#9fe46a','#7fd04e','#94e060','#b0ea7a'], dirt:'#b07a4c', dirtS:['#9e6c44','#c08a5c','#8f603c'], cap:'#8edc5a', capL:'#c4f590', capD:'#5aa83e',
  brick:['#d65a43','#9c3628','#f49b80'], hard:['#e9dcc0','#fff7e4','#a89878'], pipe:['#4fb6e8','#c6ecff','#2c78b0','#163e60'],
  semi:'prairieRail', plat:['#fff4dc','#d65a43'], dust:'#fff4dc', back:-6, fringe:['#9fe46a','#7fd04e','#ffe14d','#ffffff','#b0ea7a','#9fe46a'],
  liquid:{kind:'water',a:'#3fa6dc',b:'#e6fbff',op:0.82}, pool:{kind:'water',a:'#4cb4e4',b:'#eafcff',op:0.6},
  bounce:{kind:'hay',cols:['#f2cc58','#ffe99a','#c99a30']}, bounceCol:'#ffe99a', crack:['#ddd0b4','#f4ead6','#a8987a'],
  kiteCols:['#ff4f6b','#ffc62e','#36c9e8','#9a6cff','#ff8a2e'], heapCol:'#9a6a44',
  disc:['#ffe14d','#fff3a0','#e8a018'], bloom:0.9, hi:0.14, rays:0.3, sat:1.08, grade:{shadow:[0.97,0.97,1.05],high:[1.04,1.02,0.97]},
  skins:{snapper:w1mRoach},
  looks:[null,
    /* 1-2: late morning, the breeze getting up and the clouds with it */
    {sky:['#4a9cf0','#b6dcff','#f2f8ff'],fog:0xeef6fa,cloud:0.72,cloudY:0.66,sunDir:[-0.3,0.82,0.5],spokes:0.2},
    /* 1-3: afternoon, a deeper blue and a warmer haze */
    {sky:['#3a82dc','#a2cff8','#fff0c8'],fog:0xf2ecd8,cloud:0.45,sunCol:0xfff0d0,sunDir:[-0.6,0.62,0.5],grade:{shadow:[0.97,0.96,1.04],high:[1.05,1.02,0.95]}},
    /* 1-4: golden hour, long light over the kite field */
    {sky:['#5f86d0','#ffc68a','#ffe9a8'],fog:0xffdcb0,sunCol:0xffd08a,hemiSky:0xffe6c0,hemiGround:0xd8c890,glowCol:0xffb060,sunGlow:1,sunDir:[-0.72,0.42,0.5],disc:['#ffb03a','#ffe08a','#c8620f'],
      cloud:0.5,cloudCol:'#ffe6c4',cloudShade:'#f0a080',rays:0.5,liquid:{kind:'water',a:'#4a8ed0',b:'#ffe0b0',op:0.82},grade:{shadow:[1.0,0.94,1.02],high:[1.08,1.0,0.9]}},
    /* 1-5: dusk, the first stars, lanterns and fireflies */
    {sky:['#28306e','#7a5aa0','#ff9a7a'],fog:0xa888b0,sunCol:0xd6b8ff,hemiSky:0xe6d6ff,hemiGround:0x9a88b8,hemiI:0.52,sunI:0.5,glowCol:0xffc0a0,sunDir:[-0.6,0.5,0.5],stars:0.65,shoot:1,sunGlow:0.5,
      disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.35,cloudCol:'#c9a8e0',cloudShade:'#7a5aa0',rays:0.18,air:'crickets',lit:true,
      liquid:{kind:'water',a:'#3a4fa8',b:'#ffc2e6',op:0.84},grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,1.0]}}],

  /* The far view: the meadow running back from the lane to a towpath and the canal, narrowboats on it, a patchwork
     of fields, hedges and sheep on the far bank, then fields on rolling hills with hedges, trees and hay ricks, windmills turning on the rises, kites up on the
     wind, clouds going over, and dandelion seed blowing past. A windmill stands behind each set of sails the hero
     rides. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, lit=!!TH.lit, Lv=S.L;
    /* meadow, towpath, canal and the far bank, in long strips */
    for(let x=-80;x<W+80;x+=16){ far.push([x,-8,-12.2,16.05,9.75,6.4,x%32?'#88d656':'#82d052'],[x,-8,-13.6,16.05,9.7,1.4,'#e2cc94'],[x,-8,-19.6,16.05,9.3,6,'#4aa8dc'],[x,-8,-60,16.05,9.8,40.4,x%32?'#7cc850':'#78c24c']);
      for(let k=0;k<3;k++) soft.push([x+R()*14,1.31,-19.4+R()*5.4,1+R()*2,0.02,0.12,lit?'#ffd0f0':'#e6fbff']); }
    /* the towpath's fence, and on the far bank a patchwork of flat fields with hedges, trees, ricks and sheep */
    for(let x=-60;x<W+60;x+=3.2) far.push([x,1.7,-12.6,0.25,0.9,0.25,'#f4efe2']);
    for(let x=-60;x<W+60;x+=4) far.push([x-2,2.35,-12.6,4.05,0.14,0.14,'#f4efe2']);
    for(let x=-70;x<W+70;){ const w=10+R()*14, z=-22-R()*3, d=8+R()*8, kind=R();
      if(kind<0.3) for(let k=0;k<d;k+=1.4) far.push([x+0.6,1.8,z-k-0.8,w-1.2,0.06,0.7,k%2.8<1.4?'#e8c860':'#d8b450']);
      else if(kind<0.45) for(let k=0;k<d;k+=1.2) far.push([x+0.6,1.8,z-k-0.7,w-1.2,0.08,0.6,k%2.4<1.2?'#a8784a':'#8f6440']);
      else if(kind<0.6) far.push([x+0.6,1.8,z-d,w-1.2,0.05,d,'#96dc66']);
      else for(let i=0;i<3+R()*5;i++){ const sx=x+1+R()*(w-2), sz=z-1-R()*(d-2); far.push([sx-0.4,1.85,sz-0.25,0.8,0.5,0.5,'#fbf8f0'],[sx+0.3,2.05,sz-0.18,0.3,0.32,0.36,'#3a3040'],[sx-0.3,1.8,sz-0.15,0.12,0.12,0.1,'#3a3040'],[sx+0.15,1.8,sz-0.15,0.12,0.12,0.1,'#3a3040']); }
      far.push([x,1.8,z-d-0.5,w,0.7,0.6,'#4f9a3c'],[x-0.3,1.8,z-d-0.5,0.6,0.7,d+0.5,'#4f9a3c']);
      if(R()<0.5) put(far,R()<0.4?w1fPoplar():w1fTree(R),x+R()*w,1.8,z-d-0.2);
      if(kind<0.3&&R()<0.7) put(far,scaled(w1dRick(),0.14),x+2+R()*(w-4),1.8,z-2-R()*(d-4));
      x+=w; }
    /* rolling hills of fields, the near ones green and gold, the far ones blue with distance */
    for(let x=-90;x<W+90;x+=26+R()*22){ const z=-72-R()*30; hill(far,x,7+R()*7,z,30+R()*24,pick(R,['#9cc8a0','#a6d0a4','#94c09a']),R,false); }
    for(let x=-70;x<W+70;x+=18+R()*16){ const z=-30-R()*20, w=18+R()*16, top=3+R()*5, gold=R()<0.12;
      hill(far,x,top,z,w,gold?pick(R,['#cfd46a','#d8d070']):pick(R,['#7fd05a','#72c44e','#8ad864']),R,false);
      /* a hedge along the brow, a tree or two, a rick in the stubble */
      far.push([x-w*0.22,top-0.6,z+1.2,w*0.44,0.8,0.7,'#4f9a3c']);
      for(let k=0;k<2;k++) if(R()<0.7) put(far,R()<0.3?w1fPoplar():w1fTree(R),x+(R()-0.5)*w*0.5,top-0.8,z-R()*1.5);
      if(gold&&R()<0.8) put(far,scaled(w1dRick(),0.22),x+(R()-0.5)*w*0.3,top-0.6,z+0.5); }
    /* windmills on the rises: one always in sight of the start, for the title screen */
    const mills=[20+R()*4]; for(let x=mills[0]+60+R()*30;x<W+20;x+=65+R()*50) mills.push(x);
    for(const x of mills){ const z=-44-R()*8, k=0.36, y=2.6+R()*1.2, ph=R()*6;
      hill(far,x,y,z,26,'#7fd05a',R,false); put(far,scaled(w1Mill(),k),x,y-0.3,z);
      if(lit) put(S.glowFar,scaled(w1MillGlow(),k),x,y-0.3,z);
      const m=new T.Mesh(geo('w1SailsFar',()=>scaled(w1Sails(),k),1),MAT.vox); m.position.set(x,y-0.3+23*k,z+7.6*k); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=-(time*0.5+ph); }}); }
    /* narrowboats chugging along the canal */
    for(let i=0;i<Math.max(1,Math.round(W/120));i++){ const c=pick(R,['#d8503a','#2e6a9a','#ffc62e']), m=new T.Mesh(geo('w1Boat'+c,()=>w1fBoat(c),1),MAT.vox), x0=R()*W, sp=(R()<0.5?-1:1)*(0.5+R()*0.4), span=W+80, z=-17.5+R()*1.5;
      world.add(m); if(sp<0) m.rotation.y=Math.PI;
      critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%span+span)%span-40,1.25+Math.sin(time*1.3+x0)*0.03,z); }}); }
    /* kites on long strings, high on the wind */
    for(let i=0;i<Math.ceil(W/45);i++){ const c=pick(R,TH.kiteCols), m=new T.Mesh(geo('w1KiteFar'+c,()=>w1fKite(c),1),MAT.vox), x0=R()*W, y0=11+R()*5, z=-22-R()*22, ph=R()*9;
      world.add(m); critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.4+ph)*1.6,y0+Math.sin(time*0.9+ph)*0.8,z); m.rotation.z=Math.sin(time*1.3+ph)*0.35; }}); }
    /* the windmills behind the sails in the lane: a tower behind the hub, and spokes that turn with the ledges */
    for(const q of (Lv.mills||[])){ const cx=q[0], cy=q[1], r=q[2], base=q[3], k=(cy-base)*8/23, zt=-(1.7*8+8*k);
      put(S.near,scaled(w1Mill(),k),cx*8,base*8,zt);
      if(lit) put(S.glow,scaled(w1MillGlow(),k),cx*8,base*8,zt);
      const g=new T.Group(); for(let a=0;a<4;a++){ const sp=new T.Mesh(geo('w1Spoke'+r,()=>[[0,-0.12,-0.12,r,0.24,0.24,'#7a5232'],[r*0.3,-0.06,-0.2,r*0.62,0.12,0.12,'#a8784a']],1),MAT.vox); sp.rotation.z=a*Math.PI/2; g.add(sp); }
      g.add(new T.Mesh(geo('w1Hub',()=>[[-0.4,-0.4,-0.1,0.8,0.8,0.5,'#5a3a22'],[-0.15,-0.15,0.4,0.3,0.3,0.15,'#ffc62e']],1),MAT.vox));
      g.position.set(cx,cy,-1.3); world.add(g);
      critters.push({tick(){ if(typeof plats==='undefined') return; for(const pl of plats) if(pl.ax==='c'&&Math.abs(pl.ox+pl.w/2-cx)<0.01&&Math.abs(pl.oy-cy)<0.01){ g.rotation.z=pl.t*pl.sp+pl.ph; g.position.y=cy-0.2; return; } }}); }
    for(let x=-50;x<W+50;x+=10+R()*12) S.addCloud(x,10+R()*8,-36-R()*44,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.5+R()*0.4);
    skyDisc(TH.disc,null,14.5);
    /* dandelion seed on the wind, near and far; fireflies at dusk */
    S.addWeather('dust',{n:70,size:[0.11,0.11],vel:[-1.5,0.18,0],sway:[0.8,0.5,0.9],spin:0.6,cols:['#ffffff','#fffbe8','#f4f4ea'],op:0.92});
    S.addWeather('dust',{n:10,z:6,size:[0.22,0.22],vel:[-1.9,0.2,0],sway:[0.9,0.5,0.8],cols:['#ffffff'],op:0.9,box:[46,18,4]});
    if(lit) S.addWeather('firefly',{n:60});
    for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,lit?'#d6b8ff':'#fff4d0',-0.4);
  },
  /* On the grass: oaks, wind pumps and scarecrows now and then, hay ricks and round bales, white fences, pinwheels
     spinning in the breeze, dandelion clocks and clumps of buttercups and daisies; lanterns on crooks at dusk. */
  decor(S,D,R){
    /* nothing under water, and nothing in a tunnel under a hill, where it would show through the cut */
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(r<0.055&&D.free(7)&&D.open) put(S.flora,w1dOak(R),D.jx(),y,D.zb(3.4,5.4),0.25);
    else if(r<0.07&&D.free(7)&&D.open){ const x=D.jx(), z=D.zb(4.2,5.2), ph=R()*6; put(S.near,w1dPump(),x,y,z);
      const wh=new T.Mesh(geo('w1PumpWheel',w1dPumpWheel),MAT.vox); wh.position.set(x/8,(y+34.4)/8,(z+0.8)/8); wh.castShadow=true; world.add(wh);
      critters.push({tick(dt,time){ wh.rotation.z=-(time*(2.4+Math.sin(time*0.3+ph)*1.2)+ph); }}); }
    else if(r<0.09&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.2,3.4); put(S.near,w1dScarecrow(),x,y,z);
      const h=new T.Mesh(geo('w1ScareHead',w1dScareHead),MAT.vox); h.position.set(x/8,(y+10.6)/8,z/8); h.castShadow=true; world.add(h);
      critters.push({tick(dt,time){ const px=(typeof player!=='undefined'&&player)?player.x:x/8; const want=clamp((px-x/8)*0.18,-1.1,1.1); h.rotation.y+=(want-h.rotation.y)*Math.min(1,dt*3); h.rotation.z=Math.sin(time*1.1+x)*0.04; }}); }
    else if(lit&&r<0.12&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.5,2.6); put(S.near,w1dLantern(),x,y,z); S.glow.push([x+2.1,y+7.9,z-0.7,1.4,2.2,1.4,'#ffd27a']); lamps.push({x:(x+2.8)/8,y:D.ty+1.1,z:z/8,col:0xffc870,power:1.3,reach:6.5}); }
    else if(r<0.15&&D.free(2)) put(S.near,R()<0.6?w1dRick():w1dBale(),D.jx(),y,D.zb(1.9,4.6));
    else if(r<0.22&&D.free(1)) put(S.near,w1dFence(),D.x*8,y,D.zb(1.5,2.2));
    else if(r<0.33&&D.free(1)){ const x=D.jx(), z=D.zb(1.3,3.6), c=pick(R,w1PinCols), ph=R()*6, sp=3+R()*3; put(S.near,w1dPinStick(),x,y,z);
      const m=new T.Mesh(geo('w1Pin'+c[0],()=>w1dPinHead(c[0],c[1])),MAT.vox); m.position.set(x/8,(y+7.2)/8,(z+0.5)/8); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=-(time*sp+Math.sin(time*0.7+ph)*2+ph); }}); }
    else if(r<0.45) put(S.flora,w1dDandelion(R()<0.65),D.jx(),y,D.zb(1.2,4.8),1.1);
    else if(r<0.58) put(S.flora,w1dClump(pick(R,['#ffd21e','#ffffff','#ffd21e','#ff4f6b'])),D.jx(),y,D.zb(1.2,5),1);
    else if(r<0.64) put(S.flora,dTuft(pick(R,['#7fd04e','#9fe46a'])),D.jx(),y,D.zb(1.2,4),1.3);
    const f=R();
    if(f<0.12) put(S.flora,w1dDandelion(f<0.07),D.jx(),y,D.zf(),1);
    else if(f<0.2) put(S.flora,dFlower(pick(R,['#ffd21e','#ffffff','#ff4f6b'])),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* the windmill sails a level rides: four ledges circling one hub, and a note for the scenery to draw the mill */
function w1Mill4(B,cx,cy,r,base,sp){ for(let i=0;i<4;i++) B.plat(cx-1.5,cy,3,'c',r,sp||0.5,i*Math.PI/2); const L=B.L; (L.mills=L.mills||[]).push([cx,cy,r,base]); return B; }

/* 1-1: Morning Meadow. The first walk: running and jumping, then a stretch with something for each of the four heroes
   (a lone post, a high rail, a stone shed with a cracked door, coins far out over the canal), hay bales to bounce on,
   two posts to kick up between, the first checkpoint, a spring, and a pipe down to a hidden hayloft. */
function w1l1(){
  const B=LevelBuilder(256,'prairie');
  B.room(0,221).room(226,255,0,15,true);
  B.ground(0,57).ground(62,63,3).ground(68,93).ground(97,221);
  B.sign(6,'Hold {run} to run. Hold {jump} longer to jump higher.');
  B.coins(10,3,3).row(14,5,'?B?').enemy('blob',19);
  /* one thing for each hero, close together */
  B.sign(23,'Every hero has a move of their own. Pause to see yours.');
  B.row(27,5,'?H?').fill(28,6,28,13,HARD).coinCol(28,14,2);
  B.row(38,8,'===').coins(38,9,3);
  B.fill(46,2,50,4,HARD).clear(47,2,49,3).cracked(46,2,46,3).coinBox(47,2,49,3);
  /* the canal, with a post to hop from; a row of coins far out over it */
  B.coins(56,8,13).enemy('prairieHopper',72);
  B.row(76,5,'B?B');
  /* the first hay bales: a hop gets nowhere, a held jump gets the rail and the twinkle */
  B.sign(81,'A hay bale! Land on it to bounce. Hold {jump} as you land to bounce high.');
  B.row(84,2,'JJ').coinCol(84,5,3).coinCol(85,5,3).row(87,10,'====').coins(87,11,2).twinkle(90,11);
  B.arc(93,4,5).twinkle(95,6).enemy('puff',101,6,{rx:3});
  /* two posts to kick up between */
  B.sign(105,'In the air, push against a wall and press {jump} to kick off it.');
  B.fill(108,4,108,12,HARD).fill(112,4,112,12,HARD).coinCol(110,4,8).row(109,13,'===').coins(109,14,3);
  B.enemy('blob',117).enemy('shellby',121);
  B.checkpoint(125);
  B.row(129,5,'?M?').enemy('prairieHopper',134);
  B.spring(139).row(141,9,'====').coins(141,10,4).coinCol(139,5,3);
  B.row(147,5,'B?B').enemy('ribbit',153);
  /* the first pipe that goes somewhere */
  B.sign(158,'A pipe with arrows goes somewhere. Stand on it and press {down}.');
  B.warp(161,2,'in').enemy('prairieHopper',167).warp(171,3,'out',true);
  B.row(177,5,'B?B?B').row(179,9,'?').enemy('blob',181).enemy('puff',185,6,{rx:3});
  B.stairs(190,6).fill(196,2,196,7,HARD);
  B.goal(204);
  /* the hayloft: a pile of coins, bales, and the third twinkle up on the rail */
  B.fill(222,2,225,15,GROUND).ground(226,255).fill(226,2,226,15,HARD).fill(255,2,255,15,HARD);
  B.warp(228,2,'in',true).coinBox(232,3,236,5).row(239,2,'J').coinCol(239,5,4).row(241,8,'=====').coins(241,9,3).twinkle(245,9).row(247,5,'?L?').warp(251,2,'out');
  return B.L;
}

/* 1-2: Towpath Trot. Along the canal in the late morning: a Copycat to outwit, a swim through the canal, boost pads
   to fly the water, a hill to pound into and walk under, a hay bale pounded sky-high, and roach leaping from the
   water. */
function w1l2(){
  const B=LevelBuilder(276,'prairie');
  B.room(0,243).room(248,275,0,15,true);
  B.ground(0,87).ground(97,167).ground(172,179).ground(184,187).ground(198,243);
  B.coins(7,3,3).row(11,5,'?M?').enemy('blob',16);
  B.sign(20,'A Copycat jumps when you jump. Make it hop, then pounce as it lands.');
  B.enemy('copycat',27).row(31,5,'B?B');
  /* the canal, to swim across; the first twinkle is down among the weed */
  B.stairs(36,4).ground(40,64,6).clear(43,2,61,5).water(43,2,61,5).stairs(65,4,-1);
  B.sign(41,'Under water, tap {jump} to swim up. At the top, {jump} leaps out.',6);
  B.coins(45,4,4).coins(56,3,4).fill(51,4,53,4,HARD).twinkle(52,2).coins(51,5,3);
  /* for Pogo: a rail too high to jump to */
  B.row(72,8,'==').coins(72,9,2).enemy('shellby',77);
  /* boost pads, and the canal again, too wide to jump without them */
  B.sign(80,'Boost pads send you off at a run. Jump at the end to fly over the canal!');
  B.boost(83,87,1).arc(89,5,7);
  /* for Tumble: a stone shed with a cracked door */
  B.fill(101,2,105,4,HARD).clear(102,2,104,3).cracked(101,2,101,3).coinBox(102,2,104,3).enemy('prairieHopper',99);
  /* the ground pound: in through the cracked lid, along the tunnel, out by the far shaft */
  B.sign(109,'In the air, press {down} to pound. Cracked stone gives way!');
  B.stairs(111,4).ground(115,146,6).clear(122,2,133,4).cracked(123,5).fill(128,6,128,15,HARD).clear(132,5,133,5).fill(133,2,133,3,HARD);
  B.coins(124,2,7).row(118,9,'?B?').stairs(147,4,-1);
  B.checkpoint(154);
  /* a hay bale pounded from on high: the second twinkle is at the top of the bounce */
  B.sign(157,'Pound a hay bale, and up you go, higher than any jump!');
  B.row(160,2,'J').coinCol(160,6,6).twinkle(160,14).row(163,9,'====').coins(163,10,4);
  /* the canal in pools, roach leaping */
  B.enemy('snapper',169.5,2,{rise:4}).enemy('copycat',176).enemy('snapper',181.5,2,{rise:4,phase:0.8});
    B.boost(184,187,1).coins(189,7,8).enemy('puff',203,6,{rx:3});
  B.warp(207,2,'in').enemy('prairieHopper',212).warp(216,3,'out',true);
  B.row(220,5,'B?B');
  B.stairs(223,5).fill(228,2,228,6,HARD);
  B.goal(232);
  /* under the towpath: a flooded cellar, the third twinkle at the bottom */
  B.fill(244,2,247,15,GROUND).ground(248,275).fill(248,2,248,15,HARD).fill(275,2,275,15,HARD);
  B.warp(250,2,'in',true).stairs(254,3).ground(257,266,5).clear(258,2,265,4).water(258,2,265,4).coins(259,4,6).twinkle(262,2).stairs(267,3,-1).warp(271,2,'out');
  return B.L;
}

/* 1-3: Windmill Hill. Up the hill in the afternoon: a Whirl to ride up the bank, windmill sails to ride round, the
   first frostberry and a Batty to freeze for a step, a lone post on the brow, down the far side to a bigger mill,
   and a pipe on the hilltop that leads inside it. */
function w1l3(){
  const B=LevelBuilder(266,'prairie',20);
  B.room(0,229).room(234,265,0,19,true);
  B.ground(0,29).ground(30,48,8).ground(49,62).ground(63,92,8).ground(93,117).ground(122,157).ground(158,175,12).ground(176,229);
  B.coins(7,3,3).row(11,5,'?B?').enemy('prairieHopper',16);
  B.sign(21,'A Whirl means no harm. Step in, and up you go!');
  B.enemy('whirl',26,2,{rx:1.5}).coinCol(26,5,4);
  B.coins(33,9,3).row(36,11,'?M?').enemy('blob',43,8);
  /* the first sails: board on the way down, ride round, step off on the far side. The first twinkle rides at the top. */
  B.sign(46,'Windmill sails go round and round. Hop on and ride!',8);
  w1Mill4(B,55.5,11,3.2,2,0.5).twinkle(55,15);
  B.enemy('whirl',52,2,{rx:1});
  /* for Tumble: a cracked door into the bank */
  B.clear(64,2,67,3).cracked(63,2,63,3).coinBox(64,2,67,3);
  /* the first frostberry, and a Batty to make into a step */
  B.sign(66,'A frostberry! Press {run} to throw snowballs. A frozen monster is ice you can stand on.',8);
  B.row(69,11,'N').enemy('batty',75,11,{rx:1.5,ry:0.2}).twinkle(75,16,'frost');
  /* for Blorp: a lone post on the brow */
  B.row(81,11,'?').fill(81,12,81,17,HARD).coinCol(81,18,2).enemy('shellby',86,8);
  B.stairs(93,6,-1);
  B.checkpoint(104);
  B.row(108,5,'B?B').enemy('prairieHopper',113).enemy('snapper',119.5,2,{rise:4});
  B.enemy('ribbit',127).row(131,5,'?O?');
  /* the big mill: its sails lift you to the top of the hill */
  w1Mill4(B,150.5,9,4,2,0.45).coins(141,3,3);
  B.coins(160,13,3).row(163,16,'?B?');
  B.warp(167,2,'in',false,12).enemy('blob',172,12);
  B.row(178,2,'JJ').coinCol(178,5,3);
  B.warp(184,3,'out',true).enemy('copycat',190).enemy('puff',196,6,{rx:3});
  B.stairs(200,6).fill(206,2,206,7,HARD);
  B.goal(212);
  /* inside the mill: a Whirl to throw you up to the loft */
  B.fill(230,2,233,19,GROUND).ground(234,265).fill(234,2,234,19,HARD).fill(265,2,265,19,HARD);
  B.warp(236,2,'in',true).enemy('whirl',244,2,{rx:1.5}).row(247,7,'=====').coins(247,8,3).twinkle(250,8).coinBox(253,3,256,5).warp(261,2,'out');
  return B.L;
}

/* 1-4: Kite Field. Golden hour, and the kites are up: a flock over open grass to practise on, then flocks over the
   canal, a boost-pad leap, two flocks at two heights to climb to a high rail, Copycats and Whirls about the field, and
   a pipe down to the kite shed. */
function w1l4(){
  const B=LevelBuilder(280,'prairie');
  B.room(0,245).room(250,279,0,15,true);
  B.ground(0,61).ground(76,100).ground(111,165).ground(180,206).ground(211,245);
  B.coins(7,3,3).row(10,5,'?M?').enemy('prairieHopper',16).enemy('copycat',22);
  /* kites over the grass first, where a miss costs nothing */
  B.sign(26,'Kites! Bounce on one to ride the breeze. Each is good for one bounce.');
  B.flock(30,54,4,2,-1,0.5).coins(34,9,3).row(38,8,'====').coins(38,9,4).twinkle(45,7);
  /* the canal, and kites to cross it on */
  B.flock(58,80,4,1.6,-1,0.5).coins(64,9,8);
  /* for Pogo: a rail high over the bank */
  B.row(81,8,'==').coins(81,9,2).enemy('puff',87,6,{rx:3}).enemy('prairieHopper',92);
  B.boost(96,100,1).arc(102,5,8);
  B.checkpoint(118);
  B.row(122,5,'?B?').enemy('copycat',127);
  /* two flocks at two heights: bounce from the low kites to the high ones, and on up to the rail */
  B.flock(132,156,4,2,-1,0.4).flock(134,158,8,2,-1,0.4,1).row(140,12,'====').twinkle(142,13).coins(140,13,2);
  B.enemy('whirl',160,2,{rx:1.5});
  /* the widest water, with a Pip's line of coins far out over it */
  B.flock(163,182,4,1.6,-1,0.5).coins(167,10,9);
  B.row(184,5,'B?B').enemy('prairieHopper',189);
  B.warp(193,2,'in').enemy('puff',198,6,{rx:2}).warp(202,3,'out',true);
  B.boost(204,206,1).enemy('blob',216);
  B.stairs(222,5).fill(227,2,227,6,HARD);
  B.goal(232);
  /* the kite shed: a spring to the rafters */
  B.fill(246,2,249,15,GROUND).ground(250,279).fill(250,2,250,15,HARD).fill(279,2,279,15,HARD);
  B.warp(252,2,'in',true).coinBox(256,3,259,4).spring(262).coinCol(262,5,3).row(264,9,'====').twinkle(266,10).coins(264,10,2).row(269,5,'?L?').warp(275,2,'out');
  return B.L;
}

/* 1-5: Sundown Steeplechase. Dusk, and everything the prairie has taught, one after another: boost pads over the
   canal, a Whirl up a bank, sails to ride, hay bales and Copycats, kites over the widest water, a Batty to freeze, a
   hill to pound into, a swim, and the last pipe, down to the miller's cellar. */
function w1l5(){
  const B=LevelBuilder(300,'prairie');
  B.room(0,265).room(270,299,0,15,true);
  B.ground(0,24).ground(34,43).ground(44,60,7).ground(76,99).ground(116,155).ground(156,185,6).ground(186,265);
  B.sign(4,'The sun is going down. One last field before home!');
  B.coins(7,3,3).row(10,5,'?M?').enemy('copycat',16);
  B.boost(20,24,1).arc(26,5,7);
  B.enemy('whirl',39,2,{rx:1.5}).coinCol(39,5,3);
  B.row(49,10,'?F?').enemy('prairieHopper',55,7);
  /* the sails over the canal; the first twinkle rides at the top */
  w1Mill4(B,68.5,9,3,2,0.5).twinkle(68,13);
  B.row(82,2,'J').row(85,10,'===').coins(85,11,3).enemy('copycat',88);
  /* for Blorp: a lone post */
  B.row(91,5,'?H?').fill(92,6,92,13,HARD).coinCol(92,14,2).enemy('copycat',96);
  /* kites over the widest water; for Pip, coins far out */
  B.flock(98,118,4,1.6,-1,0.5).coins(102,11,10);
  B.checkpoint(122);
  /* a Batty to freeze, and the second twinkle above it */
  B.row(127,5,'?N?').enemy('batty',134,5,{rx:1.5,ry:0.2}).twinkle(134,10,'frost').enemy('ribbit',141).enemy('prairieHopper',148);
  /* a hill to pound into */
  B.stairs(152,4).clear(162,2,174,4).cracked(163,5).fill(168,6,168,15,HARD).clear(173,5,174,5).fill(174,2,174,3,HARD).coins(164,2,8);
  /* for Tumble: a cracked door in the hill's far end */
  B.clear(181,2,184,3).cracked(185,2,185,3).coinBox(181,2,184,3);
  /* a last swim */
  B.stairs(190,4).ground(194,214,6).clear(197,2,211,5).water(197,2,211,5).coins(199,3,4).coins(206,4,4).stairs(215,4,-1);
  B.warp(222,2,'in').enemy('prairieHopper',227).warp(232,3,'out',true).enemy('puff',236,6,{rx:3});
  B.stairs(238,6).fill(244,2,244,7,HARD);
  B.goal(250);
  /* the miller's cellar: pound the bale for the third twinkle */
  B.fill(266,2,269,15,GROUND).ground(270,299).fill(270,2,270,15,HARD).fill(299,2,299,15,HARD);
  B.warp(272,2,'in',true).coinBox(276,3,279,5).row(283,2,'J').coinCol(283,6,6).twinkle(283,14).row(286,9,'===').coins(286,10,3).warp(295,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({name:'Pinwheel Prairie',theme:'prairie',levels:[w1l1,w1l2,w1l3,w1l4,w1l5],
  map:{
    /* meadow grass, with patches of ripe wheat on the higher ground */
    ground:(h,p)=>[h>=3&&p>0.72?['#f0d468','#e8c858']:p<0.3?['#9fe46a','#94dc60']:['#8edc5a','#84d250'],['#b07a4c','#9e6c44']],
    pond:['#7fd0f0','#3fa6dc','#2a78b8'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.6)){ const k=0.7, col=w1PinCols[(c.r2*5)|0]; M.put(M.land,w1dPinStick(),c.x,c.y,c.z,k); M.spin(M.part(w1dPinHead(col[0],col[1]),c.x,c.y+7.2*k*S8,c.z+0.06,k),'z',3+c.r2*3); }
      else if(r<0.14&&c.clear(2.2)) M.put(M.flora,w1dOak(c.R),c.x,c.y,c.z,0.42,0.2);
      else if(r<0.2) M.put(M.land,w1dRick(),c.x,c.y,c.z,0.5);
      else if(r<0.25) M.put(M.land,w1dFence(),c.x-0.5,c.y,c.z,0.55);
      else if(r<0.28&&c.clear(2)){ M.put(M.land,w1dPump(),c.x,c.y,c.z,0.32); M.spin(M.part(w1dPumpWheel(),c.x,c.y+34.4*0.32*S8,c.z+0.03,0.32),'z',2.6); }
      else if(r<0.44) M.put(M.flora,w1dDandelion(c.r2<0.6),c.x,c.y,c.z,0.9,1);
      else if(r<0.56) M.put(M.flora,w1dClump(c.r2<0.5?'#ffd21e':'#ffffff'),c.x,c.y,c.z,0.8,1);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.05,span:0.9,rate:0.25+c.r2*0.2}); },
    /* the great windmill, its sails turning, with a ring of pinwheels round its foot */
    landmark(M,x,y,z){ const k=1.15;
      M.put(M.land,w1Mill(),x,y,z,k); M.put(M.glow,w1MillGlow(),x,y,z,k);
      M.spin(M.part(w1Sails(),x,y+23*k*S8,z+7.6*k*S8,k),'z',-0.7);
      for(let i=0;i<8;i++){ const a=i/8*6.283+0.3, px=x+Math.cos(a)*1.45, pz=z+Math.sin(a)*1.3, col=w1PinCols[i%5];
        if(pz<z-0.6) continue;
        M.put(M.land,w1dPinStick(),px,y,pz,0.8); M.spin(M.part(w1dPinHead(col[0],col[1]),px,y+7.2*0.8*S8,pz+0.06,0.8),'z',3+i*0.4); }
      M.lamp(x,y+1.6,z+1.4,0xffd27a,1.2,6); }
  }});
