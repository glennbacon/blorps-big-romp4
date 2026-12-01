/* ================= World 10: Midnight Museum ================= */
/* The great museum after closing time. Marble halls with columns and gilt-framed paintings, statues in their niches,
   suits of armour, vases on pedestals, display cases behind velvet ropes, and moonlight falling through tall windows
   onto a chequered floor. The magpie has been here too: the planetarium dome is empty, and there is not a star in the
   sky outside. Every level is dark, lit by brass lamps, lanterns on chains, the moon and whatever glows, and the
   exhibits do not stay put once the doors are locked.
   It is the first world to show dark levels, ghosts, Mimics, Rattles, Wisps and Smudge the shadow, and it has three
   creatures of its own: Sir Clank, a suit of armour who creeps up while the hero's back is turned and freezes with his
   visor up when caught; the Spitting Image, a grumpy portrait who spits paint; and the Urnie, a vase that is not.
   Alarm beams on timers and switches guard the armoury, keys open locked galleries, secret rooms hide behind
   paintings, and the old floorboards give way. In the great hall waits Rex Rattle, the tyrannosaur skeleton. */

/* ---------- the tune ---------- */
/* @song */
/* "Tiptoe Through the Exhibits". A minor, with the raised seventh (G sharp) for a creak of suspense: a plucked
   harpsichord carries the tune in short staccato steps, a music-box celesta answers on the off-beats, a soft museum
   organ holds the chords far back in the room, a pizzicato bass sneaks along underneath, and the drums are a clock's
   tick and tock with a rim click, a little swung. The middle eight climbs out of the shadows on long notes. */
SONGS.museum=(()=>{
  const h='A4 . C5 . E5 . D5 C5  B4 . . A4 G#4 - A4 .  D5 . F5 . A5 . G5 F5  E5 - - . G#4 . B4 . ';
  const a=h+'C5 . B4 . A4 . E5 .  F5 . E5 . D5 . C5 .  B4 . D5 . F5 - E5 D5  E5 - - - . . . . ';
  const a2=h+'C5 . E5 . A5 . G#5 .  A5 . F5 . C5 . A4 .  B4 . G#4 . E4 . B4 .  A4 - - - . . . . ';
  const b='C6 - - A5 F5 - A5 .  C6 - A5 - G5 - F5 .  E5 - - G5 C6 - G5 .  E5 - D5 - C5 - - .  D5 - F5 - A5 - D6 -  C6 - A5 - F5 - D5 .  E5 - G#5 - B5 - D6 -  B5 - G#5 - E5 - . . ';
  const ch='Am Am Dm E Am F Dm E  Am Am Dm E Am F E Am  F F C C Dm Dm E7 E7  Am Am Dm E Am F E Am';
  const d='kT . t . nT . t . ', d2='kT . t . nT . t r ';
  const drums=(d+d2).repeat(8)+'xkT . t . nT . t . '+d2+(d+d2).repeat(3)+(d+d2).repeat(3)+d+'k . m m l . l . ';
  return song({key:'A minor',bpm:116,sw:0.12,ec:0.75,fb:0.36},
    [{w:'square',v:0.055,lp:[5,1.1],g:0.55,e:1,r:0.35,pan:-0.12},a+a2+b+a2],
    [{w:'triangle',v:0.04,h:4,g:0.4,e:1,r:0.5,pan:0.35},musArp(ch,8,'. 5 . 8 . 3^ . 5','A3')],
    [{w:'sine',v:0.032,a:0.12,s:0.9,g:1,h:2,vib:5,r:0.75,pan:0.2},musChord(ch,8,'x - - - - - - -','A3')],
    [{w:'triangle',v:0.22,g:0.32,lp:[3,0.8]},musArp(ch,8,'1 . 5 . 8 . 5 .','E2')],
    [{dr:1,v:0.7},drums]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w10G='#d4a640', w10GD='#9a7224', w10GL='#f6d98a', w10M='#e8e1d1', w10MD='#bdb39e', w10ML='#f8f4ea', w10Iron='#1e1c2a';
const w10Bone='#efe6cf', w10Bone2='#d9cdb0', w10Bone3='#b3a684', w10Sock='#2a2238';

/* ---------- models: decor (in eighths of a tile) ---------- */
/* a brass standard lamp; its shade is a light of its own */
function w10dLampStand(){ return [[-1.8,0,-1.8,3.6,0.6,3.6,w10GD],[-1.2,0.6,-1.2,2.4,0.4,2.4,w10G],[-0.35,1,-0.35,0.7,10,0.7,w10G],[-0.6,5,-0.6,1.2,0.5,1.2,w10GD],[-0.8,11,-0.8,1.6,0.6,1.6,w10GD]]; }
function w10dLampShade(c){ return [[-2.4,11.6,-2.4,4.8,2.4,4.8,c],[-1.8,14,-1.8,3.6,0.6,3.6,mixc(c,'#ffffff',0.4)]]; }
/* a marble bust on a plinth: a hero in a laurel wreath, a lady with her hair up, or a gentleman with whiskers */
function w10dBust(R){ const m=w10M,d=w10MD,l=w10ML, k=(R()*3)|0, b=[[-2.4,0,-2.4,4.8,0.8,4.8,d],[-1.8,0.8,-1.8,3.6,5.6,3.6,m],[-2.3,6.4,-2.3,4.6,0.6,4.6,d],[-0.6,2.4,1.85,1.2,2,0.1,w10G],
    [-2.6,7,-1.3,5.2,1.6,2.6,m],[-1.6,8.6,-1.1,3.2,1,2.2,l],[-0.6,9.4,-0.5,1.2,1,1,m],[-1.4,10.2,-1.3,2.8,3,2.6,m],[-0.3,10.9,1.3,0.6,0.9,0.5,l],[-0.9,11.9,1.3,0.5,0.3,0.1,d],[0.4,11.9,1.3,0.5,0.3,0.1,d]];
  if(k===0) b.push([-1.6,12.4,-1.5,3.2,0.6,3,'#8fb86a'],[-1.8,12,-0.6,0.4,0.8,1.2,'#8fb86a'],[1.4,12,-0.6,0.4,0.8,1.2,'#8fb86a']);
  else if(k===1) b.push([-1.3,13.2,-1.2,2.6,0.8,2.4,l],[-0.8,14,-0.8,1.6,1.2,1.6,m]);
  else b.push([-1.6,10.2,1.1,3.2,0.6,0.4,l],[-1.7,10.8,-1.2,0.4,1.6,2.2,l],[1.3,10.8,-1.2,0.4,1.6,2.2,l],[-1.4,13.2,-1.3,2.8,0.4,2.6,l]);
  return b; }
/* an amphora on a pedestal, with a painted band and two handles */
function w10dVase(c){ const d=shade(c,0.7), l=mixc(c,'#ffffff',0.3), k='#2a1c14'; return [[-1.6,0,-1.6,3.2,3.4,3.2,w10MD],[-1.9,3.4,-1.9,3.8,0.4,3.8,w10M],
  [-0.9,3.8,-0.9,1.8,0.6,1.8,d],[-1.6,4.4,-1.6,3.2,1.2,3.2,c],[-2,5.6,-2,4,2,4,c],[-2.05,6.1,-2.05,4.1,0.7,4.1,k],[-1.5,6.25,2.06,0.6,0.4,0.05,l],[0.2,6.25,2.06,0.6,0.4,0.05,l],
  [-1.6,7.6,-1.6,3.2,0.8,3.2,c],[-0.8,8.4,-0.8,1.6,1.6,1.6,d],[-1.2,10,-1.2,2.4,0.5,2.4,c],[-2.6,7.2,-0.3,0.5,2.6,0.6,d],[2.1,7.2,-0.3,0.5,2.6,0.6,d],[-2.6,9.4,-0.3,1.2,0.4,0.6,d],[1.4,9.4,-0.3,1.2,0.4,0.6,d]]; }
/* a display case on a wooden stand; what is inside it glows */
function w10dCase(){ const w='#5a3520',g='#9fc4d8',gl='#cfe6f2'; return [[-4,0,-2.6,8,3.6,5.2,w],[-4.2,3.6,-2.8,8.4,0.4,5.6,'#3e2414'],[-3.8,4,-2.4,0.3,4,0.3,gl],[3.5,4,-2.4,0.3,4,0.3,gl],[-3.8,4,2.1,0.3,4,0.3,gl],[3.5,4,2.1,0.3,4,0.3,gl],
  [-3.8,8,-2.4,7.6,0.3,4.8,gl],[-3.6,4.4,2.3,7.2,3.5,0.05,g],[-3.4,4,-0.6,2,0.5,1.6,'#c9b48a'],[1.2,4,-0.8,2.2,0.5,1.8,'#c9b48a'],[-0.5,0.8,2.65,1,0.6,0.1,w10G]]; }
function w10dCaseGem(c){ return [[-2.8,4.5,-0.4,0.8,0.8,0.8,c],[1.8,4.5,-0.4,1,1.2,1,mixc(c,'#ffffff',0.4)],[-2.6,5.3,-0.2,0.4,0.4,0.4,mixc(c,'#ffffff',0.6)]]; }
/* velvet ropes on brass posts */
function w10dRopes(){ const p=[], r='#b0203a', rd='#7a1028';
  for(const x of [-7,0,7]) p.push([x-0.5,0,-0.5,1,0.4,1,w10GD],[x-0.3,0.4,-0.3,0.6,3.4,0.6,w10G],[x-0.5,3.8,-0.5,1,0.7,1,w10GL]);
  for(const s of [-1,1]){ const a=s<0?-6.7:0.3; p.push([a,3,-0.25,1.6,0.5,0.5,r],[a+1.5,2.4,-0.25,3.4,0.5,0.5,rd],[a+4.8,3,-0.25,1.6,0.5,0.5,r]); }
  return p; }
function w10dBench(){ const w='#5a3520',l='#7a4c2e',v='#8a1830'; return [[-5,2.2,-1.6,10,0.6,3.2,l],[-4.8,2.8,-1.4,9.6,0.5,2.8,v],[-4.6,0,-1.4,0.8,2.2,0.8,w],[3.8,0,-1.4,0.8,2.2,0.8,w],[-4.6,0,0.6,0.8,2.2,0.8,w],[3.8,0,0.6,0.8,2.2,0.8,w]]; }
/* a potted palm, for the flora list */
function w10dPalm(R){ const g='#3f8a4a',gl='#5aa85e',p='#b0603a', b=[[-1.8,0,-1.8,3.6,3,3.6,p],[-2,3,-2,4,0.6,4,shade(p,1.2)],[-0.3,3.6,-0.3,0.6,5,0.6,'#6e4a2e']];
  for(let i=0;i<6;i++){ const a=i/6*6.283+R(), dx=Math.cos(a), dz=Math.sin(a); b.push([dx*1.8-1,8.2,dz*1.8-1,2,0.5,2,gl],[dx*3.4-0.9,7.4,dz*3.4-0.9,1.8,0.5,1.8,g],[dx*4.6-0.7,6.2,dz*4.6-0.7,1.4,0.5,1.4,g]); }
  return b; }
/* a little raptor's skeleton on a base */
function w10dRaptor(){ const b=w10Bone,d=w10Bone2, k=[[-6,0,-2,12,1,4,'#4a3424'],[-5.6,1,-1.6,11.2,0.3,3.2,'#6e4c34'],[-0.2,1.3,-0.8,0.6,4,0.6,w10GD]];
  k.push([-2,5,-0.5,4,1,1,b],[2,5.6,-0.5,1,1.4,1,b],[2.6,7,-0.6,2.6,1.4,1.2,b],[5.2,7.2,-0.5,1.2,0.8,1,d],[3.4,7.8,-0.65,0.5,0.4,1.3,w10Sock]);
  for(let i=0;i<4;i++) k.push([-2-1.2*(i+1),5.2-0.3*i,-0.4,1,0.8,0.8,i%2?b:d]);
  for(let i=0;i<3;i++) k.push([-1.4+i*1.1,3.4,-0.8,0.35,1.6,0.35,b],[-1.4+i*1.1,3.4,0.45,0.35,1.6,0.35,b]);
  k.push([-1.2,1.3,-0.9,0.6,3.8,0.5,d],[0.4,1.3,0.4,0.6,3.8,0.5,d],[-1.6,1.3,-0.9,1.6,0.4,0.5,b],[0,1.3,0.4,1.6,0.4,0.5,b],[3,5.2,-0.8,1.4,0.4,0.4,d]);
  return k; }
/* a suit of armour on a stand: Sir Clank's cousins, who keep still */
function w10dArmour(){ const dull={'#d8304a':'#5a5a6e','#ffe14d':'#141220','#aab4c4':'#8a92a2','#dce4ef':'#b0b8c6'}; return [[-3,0,-2.2,6,0.8,4.4,'#4a3424']].concat(w10mKnight().map(q=>[q[0],q[1]+0.8,q[2],q[3],q[4],q[5],dull[q[6]]||q[6]]),w10mVisor().map(q=>[q[0],q[1]+12.2,q[2]+1.7,q[3],q[4],q[5],q[6]])); }
/* a globe on a stand, and a brass telescope on three legs, for the planetarium */
function w10dGlobe(){ const o='#2e5a9a',g='#5aa86a'; return [[-1.6,0,-1.6,3.2,0.6,3.2,'#5a3520'],[-0.3,0.6,-0.3,0.6,4,0.6,w10G],[-2.6,4.6,-2.6,5.2,5.2,5.2,o],[-1.6,6.4,2.62,2.4,2,0.1,g],[0.4,5.4,2.62,1.6,1.4,0.1,g],[-2.6,8,-1.2,1.2,1,0.1,g],[-3,4.4,-0.2,0.4,5.6,0.4,w10G],[2.6,4.4,-0.2,0.4,5.6,0.4,w10G],[-3,9.8,-0.2,6,0.4,0.4,w10G]]; }
function w10dScope(){ const b=w10G,d=w10GD; return [[-2.6,0,-0.3,0.5,6,0.5,'#5a3520'],[2.1,0,-0.3,0.5,6,0.5,'#5a3520'],[-0.25,0,-2.4,0.5,6,0.5,'#5a3520'],[-1,6,-1,2,0.8,2,d],[-3,6.8,-0.7,7,1.4,1.4,b],[3.6,7.6,-0.9,1.4,1.8,1.8,d],[-3.8,6.6,-0.5,1,1,1,d]]; }
/* a mummy's case standing up, in gold and lapis */
function w10dMummy(){ const g='#d4a640',b='#2e4a9a',f='#f0c890'; return [[-2.2,0,-1.4,4.4,1,2.8,'#4a3424'],[-2,1,-1.2,4,9,2.4,g],[-1.8,10,-1.1,3.6,2.4,2.2,b],[-1.2,9,1.2,2.4,2.6,0.3,f],[-0.8,10,1.5,0.5,0.4,0.1,INK],[0.3,10,1.5,0.5,0.4,0.1,INK],[-2.1,7,1.2,4.2,0.6,0.2,b],[-2.1,5,1.2,4.2,0.6,0.2,b],[-2.1,3,1.2,4.2,0.6,0.2,b],[-0.3,8,1.3,0.6,2,0.2,'#8a1830']]; }
/* a little brass label on a post, small enough for the lip in front of the lane */
function w10dLabel(){ return [[-0.2,0,-0.2,0.4,1.4,0.4,w10GD],[-0.9,1.4,-0.3,1.8,0.9,0.4,w10G],[-0.7,1.6,0.1,1.4,0.5,0.05,'#2a1c14']]; }
/* a brass lantern on a chain, hung `len` eighths below where it is put; its panes are lights */
function w10Chain(len){ const b=[]; for(let y=0,i=0;y<len;y+=3,i++) b.push([i%2?-0.3:-0.4,-Math.min(len,y+3),-0.3,i%2?0.6:0.8,Math.min(3,len-y),0.6,i%2?w10GD:w10G]); return b; }
function w10LanternBody(){ return [[-1.8,-0.8,-1.8,3.6,0.8,3.6,w10GD],[-1.4,0,-1.4,2.8,0.6,2.8,w10G],[-0.4,0.6,-0.4,0.8,0.8,0.8,w10GD],[-1.8,-5.6,-1.8,3.6,0.6,3.6,w10GD],[-1.7,-5,-1.7,0.4,4.2,0.4,w10G],[1.3,-5,-1.7,0.4,4.2,0.4,w10G],[-1.7,-5,1.3,0.4,4.2,0.4,w10G],[1.3,-5,1.3,0.4,4.2,0.4,w10G],[-0.6,-6.4,-0.6,1.2,0.8,1.2,w10G]]; }
function w10LanternGlow(){ return [[-1.3,-5,-1.3,2.6,4.2,2.6,'#ffd88a'],[-0.6,-4.2,-0.6,1.2,2.4,1.2,'#fff4d0']]; }
/* a painting that is a door: a gilt frame standing behind a pipe, and a moonlit archway painted in it */
function w10DoorFrame(h){ const g=w10G,d=w10GD, b=[[-15,0,-1,30,2,1.6,d],[-15,h-2,-1,30,2,1.6,d],[-15,0,-1,2,h,1.6,g],[13,0,-1,2,h,1.6,g],[-16,h-2.6,-1.2,32,1.2,2,g],[-2,h-1.6,0,4,2.4,0.8,w10GL],[-13,2,-1,26,h-4,0.3,'#1a1430']];
  return b; }
function w10DoorPaint(h){ return [[-11,2,-0.6,22,h-6,0.1,'#141430'],[-8,2,-0.5,16,h-9,0.1,'#1e2650'],[-6,h-7,-0.5,12,2,0.1,'#1e2650'],[-4,h-5,-0.5,8,1,0.1,'#1e2650'],[-5,2,-0.4,10,h-10,0.1,'#2e3a72'],[-3,h-8,-0.4,6,1,0.1,'#2e3a72'],[-2,4,-0.3,4,0.6,0.1,'#6a78b8'],[-1.6,6,-0.3,3.2,0.6,0.1,'#6a78b8'],[-0.5,h-12,-0.3,1,1,0.1,'#e8e0b0']]; }

/* ---------- models: creatures (in eighths) ---------- */
/* Sir Clank: a suit of armour with a red plume, and his visor, hinged at its top edge */
function w10mKnight(){ const s='#aab4c4',l='#dce4ef',d='#6c7690',p='#d8304a',g='#e0b040'; return [[-2.5,0,-1.3,1.9,0.8,2.9,d],[0.6,0,-1.3,1.9,0.8,2.9,d],[-2.2,0.8,-0.9,1.4,3.5,1.8,s],[0.8,0.8,-0.9,1.4,3.5,1.8,s],[-2.35,2.3,0.9,1.7,0.9,0.3,l],[0.65,2.3,0.9,1.7,0.9,0.3,l],
  [-2.8,4.2,-1.6,5.6,1.4,3.2,d],[-2.9,5.4,-1.7,5.8,0.4,3.4,g],[-2.8,5.8,-1.6,5.6,3.2,3.2,s],[-1.4,6.4,1.6,2.8,2.2,0.3,l],[-0.2,6.2,1.9,0.4,2.8,0.1,g],
  [-4.2,7.8,-1.5,1.8,1.3,3,l],[2.4,7.8,-1.5,1.8,1.3,3,l],[-4,4.8,-0.8,1.3,3,1.6,s],[2.7,4.8,-0.8,1.3,3,1.6,s],[-4.1,3.9,-0.8,1.5,0.9,1.6,d],[2.6,3.9,-0.8,1.5,0.9,1.6,d],
  [-1.9,9,-1.7,3.8,3.2,3.4,s],[-1.9,9,-1.7,3.8,0.5,3.4,d],[-1.4,9.6,1.6,2.8,2.2,0.1,'#141220'],[-1.1,10.5,1.7,0.8,0.6,0.1,'#ffe14d'],[0.3,10.5,1.7,0.8,0.6,0.1,'#ffe14d'],
  [-0.3,12.2,-1.5,0.6,0.6,3,g],[-0.6,12.6,-2,1.2,1.4,2.6,p],[-0.5,13.4,-2.8,1,1,1.6,shade(p,0.8)],
  [3.6,0,0.1,0.5,14,0.5,'#6e4a2e'],[3.2,11.8,-0.1,1.4,2.4,0.9,l],[3.4,14,0,0.6,1.2,0.6,l]]; }
function w10mVisor(){ const s='#b8c2d2',d='#6c7690'; return [[-2,-2.6,0,4,2.6,0.6,s],[-1.5,-1.4,0.6,3,0.35,0.1,'#141220'],[-1.5,-0.8,0.6,3,0.35,0.1,'#141220'],[-0.3,-2.6,0.5,0.6,2.6,0.2,d],[-2,-0.2,-0.1,4,0.3,0.8,d]]; }
/* the Spitting Image: an old gentleman in a gilt frame, very cross, on a cord from the ceiling */
function w10mPortrait(c){ const g=w10G,d=w10GD,f='#f0c8a0',fd='#d49a78'; return [[-6,0,-0.8,12,1.4,1.6,d],[-6,10.6,-0.8,12,1.4,1.6,d],[-6,0,-0.8,1.4,12,1.6,g],[4.6,0,-0.8,1.4,12,1.6,g],[-1.4,11.4,-0.6,2.8,1.6,1.2,w10GL],
  [-4.6,1.4,-0.6,9.2,9.2,0.4,c],[-3.6,1.4,-0.2,7.2,2.8,0.3,'#2a2030'],[-1.2,3.6,0,2.4,0.9,0.3,'#f4f0e6'],[-2.2,4.2,-0.1,4.4,4.8,0.4,f],[-2.4,8.6,0,4.8,1.2,0.4,'#e8e8e8'],[-2.6,7,0,0.8,1.8,0.4,'#e8e8e8'],[1.8,7,0,0.8,1.8,0.4,'#e8e8e8'],
  [-1.7,7.2,0.3,1.3,0.4,0.1,INK],[0.4,7.4,0.3,1.3,0.4,0.1,INK],[-1.5,6.4,0.3,0.7,0.7,0.1,WHITE],[0.6,6.4,0.3,0.7,0.7,0.1,WHITE],[-1.3,6.5,0.4,0.35,0.4,0.05,INK],[0.8,6.5,0.4,0.35,0.4,0.05,INK],[0.5,6.2,0.35,1,1,0.05,w10G],
  [-0.4,5.4,0.3,0.8,1.2,0.4,fd],[-1.6,4.9,0.3,3.2,0.5,0.2,'#5a4030'],[-0.5,4.4,0.35,1,0.5,0.1,'#5a1020'],
  [-0.15,13,-0.15,0.3,22,0.3,'#7a1028']]; }
function w10mPaint(c){ return ()=>[[-1.6,-1.6,-1.6,3.2,3.2,3.2,c],[-1,1.6,-1,2,0.8,2,mixc(c,'#ffffff',0.4)],[-2,-0.8,-0.8,0.6,1.6,1.6,shade(c,0.8)]]; }
/* the Urnie: a vase that is not, shut and open */
function w10mUrnShut(){ const c='#3a6aa8',d='#24487a',l='#9fc4ee',k='#f2e8d4'; return [[-2.6,0,-2.6,5.2,0.8,5.2,d],[-3.4,0.8,-3.4,6.8,3.6,6.8,c],[-3.45,2,-3.45,6.9,1.2,6.9,k],[-2.4,4.4,-2.4,4.8,1.2,4.8,c],[-1.6,5.6,-1.6,3.2,1.4,3.2,d],[-2.2,7,-2.2,4.4,0.8,4.4,c],[-4.2,3.6,-0.4,1,2.6,0.8,d],[3.2,3.6,-0.4,1,2.6,0.8,d],[-2.4,2.3,3.5,0.8,0.6,0.05,l],[-0.4,2.3,3.5,0.8,0.6,0.05,l],[1.6,2.3,3.5,0.8,0.6,0.05,l]]; }
function w10mUrn(){ const b=w10mUrnShut().filter(q=>q[1]<4.4); const c='#3a6aa8'; b.push([-3,4.8,-2.6,6,1.2,5.2,c],[-2.4,6,-2.4,4.8,1.4,4.8,c],[-2.8,7.4,-2.8,5.6,0.8,5.6,'#24487a'],[-2.4,4.1,3.4,4.8,0.9,0.1,'#5a1020'],
  [-2.2,4.4,3.5,0.7,0.6,0.1,WHITE],[-0.9,4.4,3.5,0.7,0.6,0.1,WHITE],[0.4,4.4,3.5,0.7,0.6,0.1,WHITE],[1.6,4.4,3.5,0.7,0.6,0.1,WHITE],...eye(-2.4,5.8,3.4,1.8,1.6,0.9,1,0.5,0.3),...eye(0.6,5.8,3.4,1.8,1.6,0.9,1,0.4,0.3),
  [-3.6,0,-1.5,2.4,0.8,3.4,'#ff8f3c'],[1.2,0,-1.5,2.4,0.8,3.4,'#ff8f3c']); return b; }
/* a Volt in the museum is a desk lamp with a bad wire: brass legs, a body with eyes, and a cream shade */
function w10mVoltLamp(){ const b='#d4a640',d='#8a6a26',s='#f2e2b0',k='#2c2447'; return [[-2.2,0,-0.8,1.4,1,2.6,d],[0.8,0,-0.8,1.4,1,2.6,d],[-1.4,1,-0.6,0.6,1.2,0.6,b],[0.8,1,-0.6,0.6,1.2,0.6,b],[-2.4,2.2,-2.2,4.8,3.4,4.4,b],[-2.45,3.8,-2.25,4.9,0.4,4.5,d],
  ...eye(-2.1,2.7,2.2,1.8,1.8,0.9,1,0.6,0.3),...eye(0.3,2.7,2.2,1.8,1.8,0.9,1,0.3,0.3),[-0.4,5.6,-0.4,0.8,1.2,0.8,d],[-3.2,6.8,-2.8,6.4,0.8,5.6,s],[-2.6,7.6,-2.2,5.2,0.8,4.4,s],[-1.8,8.4,-1.6,3.6,0.6,3.2,mixc(s,'#ffffff',0.4)],[-0.3,6.4,-0.3,0.6,0.6,0.6,'#fff3a0']]; }

/* ---------- Rex Rattle (in eighths, shown at twice the size) ---------- */
function w10rBody(){ const b=w10Bone,d=w10Bone2,e=w10Bone3, k=[[-6,6,-1.4,4,2,2.8,d],[-6.6,7.4,-0.6,1.2,1,1.2,b]];
  for(let i=0;i<7;i++){ const x=-4.8+i*1.3, y=8.3+i*0.22; k.push([x,y,-0.7,1.1,1.1,1.4,i%2?b:d],[x+0.3,y+1.1,-0.3,0.5,0.6+(i===3?0.3:0),0.6,d]); }
  k.push([4.4,9.9,-0.6,1,1,1.2,b],[5.2,10.4,-0.6,1,1,1.2,d]);
  for(let i=0;i<8;i++){ const s=1.1-0.08*i, x=-7.4-1.1*i, y=7.7-0.4*i; k.push([x-s/2,y,-s/2,s,s,s,i%2?d:b]); }
  for(let i=0;i<5;i++){ const x=-3.2+i*1.15, ln=3.6-Math.abs(i-1.6)*0.3; k.push([x,8.4-ln,-1.5,0.45,ln,0.45,b],[x,8.4-ln,1.05,0.45,ln,0.45,b],[x,8.2-ln,-1.5,0.45,0.45,3,d]); }
  for(const z of [-1.3,0.8]) k.push([3.2,6.6,z,0.5,1.8,0.5,b],[3.4,6.2,z,1.4,0.5,0.5,d],[4.7,5.8,z,0.35,0.6,0.35,e],[4.7,6.6,z,0.35,0.4,0.35,e]);
  return k; }
function w10rLeg(){ const b=w10Bone,d=w10Bone2,e=w10Bone3; return [[-1.2,-3.6,-0.5,2.2,3.8,1,b],[-0.8,-4.4,-0.55,1.4,1,1.1,d],[-0.4,-6.4,-0.45,1,2.2,0.9,b],[-1.1,-7,-0.6,3.4,0.7,1.2,d],[2.2,-7,-0.6,0.9,0.5,0.35,e],[2.2,-7,0.25,0.9,0.5,0.35,e],[-1.6,-7,-0.3,0.6,0.5,0.6,e]]; }
function w10rSkull(){ const b=w10Bone,d=w10Bone2,t='#fffaf0', k=[[0,0,-1.4,3.2,2.6,2.8,b],[1.6,2.4,-1.5,1.8,0.5,3,d],[0.4,2.6,-1,1.4,0.5,2,d],[3.2,0.3,-1.1,3,1.8,2.2,b],[3.2,2.1,-0.9,2.4,0.3,1.8,d],[6.1,0.4,-1,0.5,1.4,2,d],
  [1.8,1.2,-1.45,1.1,1,2.9,w10Sock],[5.6,1.4,-1.15,0.5,0.4,2.3,w10Sock],[0.4,0.3,-1.45,1,0.9,2.9,w10Sock]];
  for(let i=0;i<6;i++) k.push([3.4+i*0.48,-0.3,-1,0.28,0.4,0.28,t],[3.4+i*0.48,-0.3,0.72,0.28,0.4,0.28,t]);
  return k; }
function w10rEyes(){ return [[2.05,1.4,-1.55,0.6,0.6,3.1,'#ff4a30']]; }
function w10rJaw(){ const b=w10Bone,d=w10Bone2,t='#fffaf0', k=[[0.3,-1,-1,5.6,0.8,2,d],[0.3,-0.6,-1.1,1.4,0.6,2.2,b]];
  for(let i=0;i<5;i++) k.push([2+i*0.7,-0.2,-0.9,0.3,0.4,0.3,t],[2+i*0.7,-0.2,0.6,0.3,0.4,0.3,t]);
  return k; }
function w10rHeap(){ const b=w10Bone,d=w10Bone2,e=w10Bone3; return [[-5,0,-2,9,1.2,4,d],[-4,1.2,-1.5,6.5,1,3,b],[-2.5,2.2,-1,3,0.8,2,d],
  [-3.4,0.8,-1.8,0.45,2.8,0.45,b],[-2.2,0.8,1.3,0.45,3.2,0.45,b],[-1,0.8,-1.8,0.45,2.6,0.45,b],[0.4,0.8,1.3,0.45,2.2,0.45,b],[1.4,1.6,-1.6,0.45,2,0.45,b],
  [-7,0,1.6,5,0.8,0.8,b],[-6.6,0,1.4,1.2,1.1,1.2,d],[2,0,-2.6,4.4,0.8,0.8,b],[5.6,0,-2.8,1.2,1.1,1.2,d],[3,0,1.8,1,1,1,b],[4.4,0,0.6,0.9,0.9,0.9,d],[-6,0,-2.6,0.9,0.9,0.9,e],[1.4,2.4,0,1,0.8,1,e]]; }

/* ---------- monsters of the museum's own ---------- */
/* Sir Clank: walks toward the hero, visor down and not to be stomped, only while the hero's back is turned. Caught
   in the hero's eye he freezes on the spot with his visor up to peek, and then he can be stomped. He minds his step at
   ledges. */
defEnemy('museumKnight',{w:0.8,h:1.45,stomp:true,
  init(e){ e.vx=0; e.caught=true; e.dir=-1; e.legs=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w10knight',w10mKnight); u.visor=vmesh('w10visor',w10mVisor); u.visor.position.set(0,12.2*S8,1.7*S8); u.body.add(u.visor); g.add(u.body); return g; },
  spiky:e=>!e.caught,
  tick(e,dt){ const p=player, dx=p.x-e.x, was=e.caught;
    e.caught=p.dead||p.face*dx<0||Math.abs(dx)>12||Math.abs(p.y-e.y)>6;
    if(e.caught) e.vx=0;
    else { e.dir=dx<0?-1:1; e.vx=e.dir*1.7; if(ledgeAhead(e)||Math.abs(dx)<0.3) e.vx=0; e.legs+=dt*7; }
    if(was&&!e.caught&&onScreen(e)){ soundAt(e.x); sfx.clonk(); }
    walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; u.visor.rotation.x+=((e.caught?-1.35:0)-u.visor.rotation.x)*Math.min(1,dt*14);
    u.body.rotation.y=e.dir*0.55; u.body.rotation.z=e.caught?0:Math.sin(e.legs)*0.07; u.body.position.y=e.caught?0:Math.abs(Math.sin(e.legs))*0.05; }});
/* The Spitting Image: a portrait hung on a cord. When the hero comes within nine tiles it puffs out its cheeks, and
   half a second later spits a blob of paint in an arc that lands where he stood. A stomp knocks it off its cord. */
const w10PaintCols=['#ff6a3d','#3fb8ff','#ffd23e'];
defEnemy('museumPortrait',{w:1.5,h:1.5,stomp:true,fly:true,
  init(e){ e.cd=0.8+Math.random()*1.2; e.puff=0; e.c=Math.floor(e.x)%3; e.face=-1; },
  mesh(e){ const bg=['#2e4a3a','#4a2e3a','#2e3a5a'][Math.floor(e.x)%3]; return G1('w10portrait'+bg,()=>w10mPortrait(bg)); },
  tick(e,dt){ const p=player, dx=p.x-e.x, dy=p.y+0.4-(e.y+0.5); e.face=dx<0?-1:1; e.cd-=dt;
    if(e.puff>0){ e.puff-=dt; if(e.puff<=0){ e.puff=0; e.cd=2.3+Math.random()*0.6;
        const T_=clamp(Math.abs(dx)/5,0.6,1.3), g=20; throwAt(e.x,e.y+0.5,dx/T_,(dy+0.5*g*T_*T_)/T_,w10mPaint(w10PaintCols[e.c]),'w10paint'+e.c,{g,r:0.3,col:w10PaintCols[e.c]});
        if(onScreen(e)){ soundAt(e.x); sfx.spit(); } } }
    else if(e.cd<=0&&!p.dead&&Math.abs(dx)<9&&Math.abs(dy)<7){ e.puff=0.55; if(onScreen(e)){ soundAt(e.x); sfx.puff(); } } },
  anim(e,m,dt,time){ const k=e.puff>0?1+(0.55-e.puff)*0.25:1; m.scale.set(k,k,1); m.rotation.y=e.face*0.25; m.rotation.z=Math.sin(time*1.3+e.x)*0.04+(e.puff>0?Math.sin(time*40)*0.03:0); }});
/* the Urnie: a Mimic in the shape of a vase. Sits still until the hero is close, then hops after him. */
defEnemy('museumUrn',{w:0.9,h:0.95,stomp:true,solo:true, init(e){ e.st=0; e.stT=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.shut=vmesh('w10urnShut',w10mUrnShut); u.open=vmesh('w10urn',w10mUrn); u.open.visible=false; g.add(u.shut,u.open); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ walk(e,dt); if(!p.dead&&Math.abs(p.x-e.x)<2.6&&Math.abs(p.y-e.y)<2.5){ e.st=1; e.stT=0.4; if(onScreen(e)){ soundAt(e.x); sfx.chomp(); } } return; }
    e.stT-=dt;
    if(e.onGround){ e.vx=0; if(e.stT<=0){ e.vy=11; e.vx=(p.x<e.x?-1:1)*4.4; e.onGround=false; e.stT=0.75; } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&e.vx===-vx&&vx) e.vx=0; },
  anim(e,m,dt,time){ const u=m.userData; u.shut.visible=e.st===0; u.open.visible=e.st!==0; if(e.st){ const k=e.onGround?1-Math.max(0,0.3-e.stT)*0.8:1+clamp(e.vy,-6,8)*0.02; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.rotation.y=(player.x>e.x?1:-1)*0.5; } }});

/* ---------- the boss ---------- */
/* Rex Rattle, the tyrannosaur from the great hall. He stamps after the hero (once he is angry, every step he takes,
   or every other one, sends a shockwave along the floor to be jumped), stops and roars with his head up, then puts
   his head down and charges for the wall on the hero's side, to be jumped. He hits the wall and falls to pieces: a
   heap of bones against the wall, and his skull lying on the floor nearer the middle. Only the skull can be hurt, and
   only from above; it is harmless to touch. Stomp it and he pulls himself together at once; leave it, and he does so
   anyway, a little quicker every time. */
defBoss('rex','Rex Rattle','Rex Rattle goes back on his plinth in a hundred pieces, and a jar of twinkles rolls out of his ribs.',{
  init(e,d){ bossInit(e,d); e.w=3.4; e.h=2.9; e.st='wait'; e.stT=1.4; e.spiky=true; e.dir=-1; e.legs=0; e.step=0.4; e.n=0; e.bx=e.x; e.jaw=0; },
  mesh(){ const g=new T.Group(), rig=new T.Group(), u=g.userData, k=S8;
    u.body=vmesh('w10rexBody',w10rBody); u.legA=vmesh('w10rexLeg',w10rLeg); u.legB=vmesh('w10rexLeg',w10rLeg); u.heap=vmesh('w10rexHeap',w10rHeap);
    u.neck=new T.Group(); u.skull=vmesh('w10rexSkull',w10rSkull); u.jaw=vmesh('w10rexJaw',w10rJaw); u.eyes=vmesh('w10rexEyes',w10rEyes,MAT.glow); u.eyes.castShadow=false;
    u.legA.position.set(-4*k,7*k,-1.7*k); u.legB.position.set(-4*k,7*k,1.4*k); u.neck.position.set(5.6*k,9.4*k,0); u.jaw.position.set(0.2*k,0.2*k,0);
    u.neck.add(u.skull,u.jaw,u.eyes); rig.add(u.body,u.legA,u.legB,u.neck,u.heap); u.heap.visible=false; rig.scale.setScalar(2.2); g.add(rig); u.rig=rig; return g; },
  touch(e){ const p=player, b=hitBox(e), above=p.vy<0&&p.y>b[0]+b[1]*0.4&&!p.swim;
    if(e.st==='heap'){ if(above||p.star>0||p.dash>0||p.roll){ if(above) stompBounce(b[0]+b[1]); else { p.vx=sgn(p.x-e.x)*5; p.vy=6; p.onGround=false; p.dash=0; } if(e.inv<=0) damageBoss(e,3); } return; }
    if(p.star>0||p.dash>0){ if(p.dash>0){ p.dash=0; p.vx=-p.dashDir*6; p.vy=7; p.inv=Math.max(p.inv,0.5); } damageBoss(e,3); return; }
    if(e.inv<0.6) hurtPlayer(); },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='wait';
    e.spiky=e.st!=='heap'; e.h=e.st==='heap'?0.95:e.st==='charge'?2.2:2.9;
    if(e.st==='wait'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0){ e.st='stamp'; e.stT=2.4-rage*0.6; e.step=0.35; } }
    else if(e.st==='stamp'){ e.dir=p.x<e.x?-1:1; e.vx=Math.abs(p.x-e.x)<2.7?0:e.dir*(1.4+rage*1.4); e.legs+=dt*(5+rage*3);
      e.step-=dt; if(e.step<=0){ e.step=0.8-rage*0.2; e.n++;
        if(e.onGround){ dust(e.x+e.dir*0.6,e.y,2,e.dir); if(rage>0.2&&(rage>0.45||e.n%2===0)){ shockwave(e.x,e.y); shake(0.15); if(onScreen(e)){ soundAt(e.x); sfx.thud(); } } else if(onScreen(e)){ soundAt(e.x); sfx.clonk(); } } }
      if(e.stT<=0){ e.st='roar'; e.stT=1-rage*0.25; e.vx=0; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.bossRoar(); shake(0.15); } }
    else if(e.st==='roar'){ e.vx=0; if(e.stT<=0){ e.st='charge'; e.vx=e.dir*(7.5+rage*3); } }
    else if(e.st==='charge'){ e.vx=e.dir*(7.5+rage*3); e.legs+=dt*15; if(Math.random()<dt*14) dust(e.x-e.dir*1.2,e.y,1,-e.dir); }
    else if(e.st==='heap'){ e.vx=0; if(e.stT<=0){ e.st='rise'; e.stT=0.6; soundAt(e.x); sfx.rattle(); } }
    else if(e.st==='rise'){ e.vx=0; e.x+=(e.bx-e.x)*Math.min(1,dt*9); if(e.stT<=0){ e.x=e.bx; e.st='stamp'; e.stT=1.7-rage*0.5; e.step=0.45; } }
    bossMove(e,dt);
    if(e.st==='charge'&&e.wall){ e.st='heap'; e.stT=3.3-rage*1.5; e.bx=e.x; e.x=clamp(e.x-e.dir*2.2,e.x0,e.x1); e.vx=0; e.h=0.95;
      shake(0.45); jolt(0.02); sfx.thud(); soundAt(e.x); sfx.rattle(); burst(e.bx,e.y+1.5,w10Bone,14,6,0.2,0.7); ripple(e.bx,e.y+1,0.02,0.5,0.5); } },
  hurt(e){ if(e.st==='heap'){ e.st='rise'; e.stT=0.6; } },
  down(e){ sfx.rattle(); burst(e.x,e.y+1.5,w10Bone,20,8,0.22,1); },
  anim(e,m,dt,time){ const u=m.userData, heap=e.st==='heap', rise=e.st==='rise', k=S8;
    u.rig.scale.set(2.2*e.dir,2.2,2.2);
    u.body.visible=u.legA.visible=u.legB.visible=!heap; u.heap.visible=heap;
    if(heap){ u.heap.position.set(1,0,0); u.neck.position.set(-3*k,1.25*k,0); u.neck.rotation.z=0.22; u.jaw.rotation.z=-0.3; u.rig.position.y=0; bossStars(e,time); }
    else { const s=Math.sin(e.legs), q=rise?Math.max(0,e.stT/0.6):0;
      u.legA.rotation.z=s*(e.st==='charge'?0.55:0.35); u.legB.rotation.z=-s*(e.st==='charge'?0.55:0.35);
      u.body.rotation.z=e.st==='charge'?-0.1:0; u.rig.position.y=e.st==='stamp'||e.st==='charge'?Math.abs(s)*0.07:0;
      u.neck.position.set(5.6*k,9.4*k-q*6*k,0); u.body.position.y=-q*0.4;
      const want=e.st==='roar'?0.42+Math.sin(time*30)*0.04:e.st==='charge'?-0.5:Math.sin(time*2)*0.05;
      u.neck.rotation.z+=(want-u.neck.rotation.z)*Math.min(1,dt*10); u.jaw.rotation.z+=((e.st==='roar'?-0.7:e.st==='charge'?-0.25:-0.05-Math.max(0,Math.sin(time*3))*0.1)-u.jaw.rotation.z)*Math.min(1,dt*12);
      if(rise) m.position.x=e.x+Math.sin(time*50)*0.05; }
    glowAt(e.x+e.dir*(heap?0:1.9),e.y+(heap?0.5:2.8),0.6,0xff5030,0.5,3.5); bossBlink(e,m,time); }});

/* ---------- the far view: a painting on the wall, in tiles ---------- */
function w10Canvas(far,gf,kind,x,y,w,h,z){ const d=0.05, a=(c,px,py,pw,ph,l)=>far.push([x+px*w,y+py*h,z+d*(l||1),pw*w,ph*h,d,c]);
  if(kind===0){ a('#7ab0e0',0,0.45,1,0.55); a('#ffe08a',0,0.45,1,0.12,1); a('#ffd860',0.68,0.66,0.14,0.16,2); a('#5a9a4a',0,0,1,0.45); a('#4a8a3e',0.1,0.3,0.45,0.22,2); a('#3e7a34',0.55,0.25,0.4,0.18,2); a('#5a3a20',0.25,0.3,0.04,0.26,3); a('#2e6a2e',0.18,0.5,0.18,0.2,3); }
  else if(kind===1){ a('#e8a070',0,0.55,1,0.45); a('#f6d090',0,0.48,1,0.12,1); a('#2e6aa0',0,0,1,0.5); a('#4a8ac0',0,0.2,1,0.06,1); a('#4a8ac0',0,0.36,1,0.05,1); a('#6a3a20',0.35,0.36,0.3,0.08,2); a('#f6f0e0',0.46,0.44,0.03,0.36,2); a('#f6f0e0',0.5,0.5,0.16,0.26,2); }
  else if(kind===2){ a('#2e3a2a',0,0,1,1); a('#2a2030',0.18,0,0.64,0.32,1); a('#f4f0e6',0.42,0.24,0.16,0.1,2); a('#f0c8a0',0.36,0.32,0.28,0.36,1); a('#4a3020',0.33,0.62,0.34,0.14,2); a('#4a3020',0.33,0.4,0.05,0.24,2); a('#4a3020',0.62,0.4,0.05,0.24,2); a(INK,0.42,0.5,0.05,0.05,2); a(INK,0.54,0.5,0.05,0.05,2); a('#b04a4a',0.46,0.38,0.08,0.03,2); }
  else if(kind===3){ a('#3a6a6a',0,0,1,1); a('#5a8a7a',0,0,1,0.18,1); a('#1a1a22',0.28,0.3,0.36,0.3,1); a('#f6f6f0',0.36,0.3,0.2,0.16,2); a('#1a1a22',0.58,0.5,0.16,0.18,1); a('#1a1a22',0.06,0.36,0.24,0.08,1); a('#2a3a8a',0.3,0.46,0.12,0.06,2); a('#e8b030',0.74,0.55,0.08,0.04,2); a('#5a4030',0.2,0.26,0.6,0.04,1);
    gf.push([x+0.8*w,y+0.5*h,z+0.12,0.1*w,0.12*h,0.05,'#ffe14d']); }
  else if(kind===4){ a('#f2eee4',0,0,1,1); a('#d83030',0,0.55,0.4,0.45,1); a('#2a50b0',0.62,0,0.38,0.3,1); a('#f0c820',0.7,0.7,0.3,0.3,1); a('#141414',0.4,0,0.04,1,2); a('#141414',0,0.52,1,0.04,2); a('#141414',0.6,0,0.03,0.52,2); a('#141414',0.6,0.3,0.4,0.03,2); a('#141414',0.66,0.55,0.03,0.45,2); }
  else if(kind===5){ a('#1a2450',0,0,1,1); a('#2e4a8a',0.05,0.55,0.7,0.12,1); a('#2e4a8a',0.25,0.72,0.6,0.1,1); a('#4a6ab0',0.15,0.6,0.4,0.05,2); a('#3a5a9a',0.4,0.82,0.5,0.06,2); a('#ffe9a0',0.78,0.74,0.13,0.15,2);
    a('#0e1430',0.1,0.85,0.05,0.06,2); a('#0e1430',0.5,0.6,0.05,0.06,3); a('#0e1430',0.3,0.45,0.05,0.06,2); a('#0e1430',0.65,0.88,0.05,0.06,3); a('#0a1020',0,0,1,0.3,1); a('#141a30',0.6,0.3,0.06,0.5,2); a('#141a30',0.57,0.62,0.12,0.12,2); }
  else { a('#4a3020',0,0,1,1); a('#6a4428',0,0,1,0.3,1); a('#c8c0b0',0.2,0.28,0.5,0.16,2); a('#d83a2a',0.26,0.42,0.14,0.16,3); a('#7ab040',0.4,0.42,0.12,0.14,3); a('#f09a20',0.52,0.42,0.13,0.15,3); a('#8a3a8a',0.34,0.54,0.12,0.1,3); a('#e8e0c8',0.72,0.28,0.1,0.34,2); }
}

/* ---------- the theme ---------- */
THEMES.museum={ music:'museum', air:'hum',
  sky:['#070b1e','#141c3e','#2a3462'], skyMid:0.5, stars:0, sunGlow:0.55, glowCol:0x9fb4ff, disc:['#e8ecff','#f6f8ff','#7a82a8'], discX:0.55,
  fog:0x1a1830, fogNear:14, fogFar:110,
  hemiSky:0xc8d4ff, hemiGround:0x5a4a60, hemiI:0.66, sunI:0.5, sunCol:0xc4d2ff, sunDir:[-0.4,0.8,0.45],
  top:'#e9e3d6', topS:['#f2ede2','#ddd5c6','#e6dfd0','#d6cebe'], dirt:'#8c8274', dirtS:['#7d7366','#998e80','#71675b'], cap:'#d8d0c0', capL:'#f6f1e7', capD:'#9c927f', stone:true,
  brick:['#c9a66b','#8a6a3c','#e8cc94'], hard:['#8f97ae','#c4cbdc','#5a6178'], pipe:['#c9a24a','#f2d98a','#8a6a26','#3a2a10'],
  semi:'slab', semiCols:['#6e4a2e','#9c7048','#4a2e1a'], plat:['#c9a24a','#7a5a20'], dust:'#e8e2d6', back:-5.5,
  liquid:{kind:'void'}, crack:['#d8d2c4','#f2eee4','#a49c8c'], laser:'#ff3b4b',
  bounce:{kind:'jelly',cols:['#b0203a','#e8607a','#6a1022']}, bounceCol:'#e8607a',
  dark:0.5, darkAmb:0x2e2e56, bloom:0.95, hi:0.12, rays:0.25, vig:0.5, sat:1.05, ao:0.85, grade:{shadow:[0.94,0.95,1.1],high:[1.06,1.01,0.94]},
  skins:{volt:w10mVoltLamp}, wispCol:0xa8e0ff,
  /* what the scenery reads: the walls, the floor, what fills each bay, and whether there are chandeliers */
  wall:['#34565a','#2d4c50'], dado:'#4e3626', drape:'#7a1830', floorC:['#ece6d8','#8c8496'], bays:['win','paint','win','niche'], kit:'hall', chand:1, moon:'#9fb4ff',
  looks:[null,
    /* the long gallery: crimson damask, warm picture lights, a pinker moon */
    {wall:['#6e2230','#5e1a28'], dado:'#3a2418', drape:'#2e3a6a', floorC:['#e8dcc8','#5a3a2a'], bays:['paint','win','paint','paint'], kit:'gallery', chand:0,
      sky:['#0e0a26','#221a46','#3e2c62'], fog:0x221828, hemiSky:0xffe0d0, hemiGround:0x6a4038, darkAmb:0x3a2a48, disc:['#ffe6ee','#fff4f8','#a8788a'], glowCol:0xffb0c8, discX:-0.5,
      grade:{shadow:[1.0,0.93,1.04],high:[1.07,1.0,0.92]}},
    /* the planetarium: a dome of night with every star gone, and the orrery still turning */
    {dome:1, wall:['#222a5a','#1a2048'], dado:'#2a2440', drape:'#3a2a6a', floorC:['#3a3a5a','#24243e'], kit:'dome', chand:0, moon:'#b8a8ff',
      sky:['#04040c','#0a0a1c','#161632'], fog:0x0c0c22, fogFar:90, hemiSky:0xb0b8ff, hemiGround:0x3a3460, hemiI:0.6, sunCol:0xb8b0ff, darkAmb:0x1e1e48, neb:['#2a1a5a','#1a3a6a'], nebI:0.25,
      grade:{shadow:[0.92,0.92,1.14],high:[1.02,1.0,1.04]}},
    /* the armoury: slate walls, banners, and the alarm keeping watch */
    {wall:['#3c4250','#343a48'], dado:'#2e2a28', drape:'#6a1a1a', floorC:['#c8c4bc','#5a5450'], bays:['banner','win','banner','niche'], kit:'armoury', chand:0,
      sky:['#081022','#121c38','#1e2a4a'], fog:0x141820, hemiSky:0xd8dcff, hemiGround:0x4a4248, darkAmb:0x302a44, glowCol:0xb0c0ff, discX:-0.7,
      grade:{shadow:[0.98,0.94,1.06],high:[1.08,1.0,0.94]}},
    /* the great hall: sandstone and marble, chandeliers, and the brightest moon of all */
    {wall:['#6e6454','#62584a'], dado:'#4a3424', drape:'#1e3a5a', floorC:['#f2ecdc','#6a6070'], bays:['win','niche','win','paint'], kit:'hall', chand:1, moon:'#c8d4ff',
      sky:['#0c1436','#1e2c5e','#40508a'], fog:0x202238, hemiSky:0xdce4ff, hemiI:0.72, sunI:0.55, darkAmb:0x34365e, sunGlow:0.8, discX:0.2,
      grade:{shadow:[0.95,0.96,1.08],high:[1.06,1.02,0.95]}}],

  /* The far view. Close behind the lane, a wall of the museum the length of the level, in bays between marble
     columns: tall windows with the moon and a garden beyond (moonlight falls through them onto the floor), paintings
     under brass picture lights, niches with statues, banners and shields in the armoury, and a grandfather clock now
     and then with its pendulum going. The planetarium has a dome instead, its stars gone, with an orrery turning in
     it. Lanterns on chains hang where a level asks; a painting stands behind every pipe; the great hall keeps Rex
     Rattle's empty plinth. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, far=S.far, gf=S.glowFar, WALL=TH.wall, top=H+16, cy=H>18?H-2.6:13.4, zW=-10.6, zF=-8.6, base=L.dark===undefined?(TH.dark||0):L.dark;
    const sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[L.tiles[y*W+x]]===1;
    /* the floor between the lane and the wall: big squares of two marbles */
    for(let x=-40,i=0;x<W+40;x+=1.5,i++) far.push([x,1,-8.6,1.5,1,1.56,TH.floorC[i%2]],[x,1,-7.05,1.5,1,1.56,TH.floorC[(i+1)%2]]);
    /* the garden outside, seen through the windows: a hedge, dark trees, a far line of hills */
    if(!TH.dome){ far.push([-60,-4,-26,W+120,6.2,1,'#0c1428']);
      for(let x=-50;x<W+50;x+=4+R()*5){ const h=4+R()*5, w=2+R()*2; far.push([x,1,-30-R()*6,w,h,w,pick(R,['#0e1a30','#101c36','#0c162a'])],[x+w*0.4,1-2,-29,0.4,3,0.4,'#0a0f1c']); }
      for(let x=-60;x<W+60;x+=24+R()*20) hill(far,x,6+R()*4,-60-R()*20,28+R()*18,'#0e1530',R,false); }
    const clocks=[];
    if(!TH.dome){
      let i=(R()*4)|0;
      for(let bx=-36;bx<W+36;bx+=12,i++){ const kind=TH.bays[i%TH.bays.length], cx=bx+6;
        /* the column at the left of the bay */
        far.push([bx-1,2,-9.6,2,0.6,2,w10MD],[bx-0.78,2.6,-9.38,1.56,0.3,1.56,w10M],[bx-0.6,2.9,-9.2,1.2,cy-3.7,1.2,w10M],[bx-0.36,2.9,-8.02,0.14,cy-3.7,0.06,w10MD],[bx+0.22,2.9,-8.02,0.14,cy-3.7,0.06,w10MD],[bx-0.05,2.9,-8.02,0.1,cy-3.7,0.06,w10ML],
          [bx-0.85,cy-0.8,-9.45,1.7,0.35,1.7,w10MD],[bx-1,cy-0.45,-9.6,2,0.45,2,w10M]);
        /* dado, its rail and skirting, cornice and frieze */
        far.push([bx,2,-8.78,12,2.2,0.2,TH.dado],[bx,4.2,-8.86,12,0.25,0.34,w10GD],[bx,2,-8.92,12,0.35,0.4,shade(TH.dado,0.7)],[bx,cy,-9,12,0.4,0.5,w10M],[bx,cy+0.4,-9.2,12,0.5,0.7,w10MD],[bx,cy+0.9,-8.9,12,1.2,0.3,shade(WALL[0],0.85)]);
        for(let k=0;k<6;k++) far.push([bx+0.6+k*2,cy+1.2,-8.62,0.7,0.6,0.05,w10GD]);
        if(kind==='win'){ const hw=1.6, wy0=5.2, wy1=Math.min(cy-1.6,12.4);
          far.push([bx,-14,zW,cx-hw-bx,top+14,2,WALL[0]],[cx+hw,-14,zW,bx+12-cx-hw,top+14,2,WALL[0]],[cx-hw,-14,zW,2*hw,wy0+14,2,WALL[0]],[cx-hw,wy1,zW,2*hw,top-wy1,2,WALL[0]],
            [cx-hw,wy1-0.7,zW,0.6,0.7,2,WALL[0]],[cx+hw-0.6,wy1-0.7,zW,0.6,0.7,2,WALL[0]],[cx-hw,wy1-1.2,zW,0.25,0.5,2,WALL[0]],[cx+hw-0.25,wy1-1.2,zW,0.25,0.5,2,WALL[0]],
            [cx-hw-0.4,wy0-0.3,-9,2*hw+0.8,0.3,0.7,w10M],[cx-hw-0.25,wy0,-8.75,0.25,wy1-wy0,0.15,w10MD],[cx+hw,wy0,-8.75,0.25,wy1-wy0,0.15,w10MD],
            [cx-0.08,wy0,-9.9,0.16,wy1-wy0,0.15,w10Iron],[cx-hw,wy0+(wy1-wy0)*0.62,-9.9,2*hw,0.14,0.15,w10Iron],[cx-hw,wy0+(wy1-wy0)*0.31,-9.9,2*hw,0.1,0.15,w10Iron],
            [cx-hw-1.15,wy0-0.8,-8.5,0.95,wy1-wy0+1.8,0.4,TH.drape],[cx+hw+0.2,wy0-0.8,-8.5,0.95,wy1-wy0+1.8,0.4,TH.drape],[cx-hw-1.3,wy1+0.6,-8.45,2*hw+2.6,0.8,0.5,shade(TH.drape,0.8)],[cx-hw-1.3,wy1+1.4,-8.4,2*hw+2.6,0.2,0.5,w10G]);
          /* moonlight on the floor, and a shaft of it in the air */
          gf.push([cx-1.3,2.01,-8.55,2.8,0.02,1.4,'#2e3c74'],[cx-0.6,2.01,-7.15,2.8,0.02,1.4,'#26326a']);
          S.addShaft(cx+0.7,2,-7.8,2.4,wy1-2.6,TH.moon,0.32);
          lamps.push({x:cx,y:3.5,z:-7,col:0x9fb4ff,power:0.55,reach:7}); }
        else {
          far.push([bx,-14,zW,12,top+14,2,WALL[0]],[bx+1.2,4.9,-8.62,9.6,cy-5.7,0.04,WALL[1]]);
          if(kind==='paint'){ const pw=4.6+R()*1.6, ph=3.6+R()*1.2, x0=cx-pw/2, y0=6.2, f=0.38;
            far.push([x0-f,y0-f,-8.6,pw+2*f,f,0.32,w10GD],[x0-f,y0+ph,-8.6,pw+2*f,f,0.32,w10GD],[x0-f,y0,-8.6,f,ph,0.32,w10G],[x0+pw,y0,-8.6,f,ph,0.32,w10G],[x0,y0,-8.6,pw,ph,0.12,'#201810'],
              [cx-1.1,y0+ph+0.5,-8.55,2.2,0.2,0.45,w10GD],[cx-0.1,y0+ph+0.4,-8.6,0.2,0.4,0.3,w10GD]);
            gf.push([cx-0.9,y0+ph+0.42,-8.12,1.8,0.1,0.1,'#ffe6a0']);
            w10Canvas(far,gf,(R()*7)|0,x0,y0,pw,ph,-8.48);
            lamps.push({x:cx,y:y0+ph*0.5,z:-7.6,col:0xffd890,power:0.75,reach:6});
            if(R()<0.3) clocks.push(bx+(R()<0.5?2.2:9.8)); }
          else if(kind==='niche'){ const k=R();
            far.push([cx-1.9,2,-8.64,3.8,7.4,0.04,shade(WALL[0],0.62)],[cx-1.5,9.4,-8.64,3,0.5,0.04,shade(WALL[0],0.62)],[cx-0.9,9.9,-8.64,1.8,0.4,0.04,shade(WALL[0],0.62)],[cx-2.3,2,-8.66,0.5,7.6,0.24,w10MD],[cx+1.8,2,-8.66,0.5,7.6,0.24,w10MD],[cx-2.4,9.6,-8.7,4.8,0.5,0.3,w10M],[cx-0.35,9.5,-8.5,0.7,0.8,0.15,w10G],
              [cx-1.1,2,-9.3,2.2,1.6,1.6,w10MD],[cx-1.25,3.6,-9.4,2.5,0.25,1.8,w10M]);
            if(TH.kit==='armoury'||k<0.25) put(S.near,scaled(w10dArmour(),1.6),cx*8,3.85*8,-8.6*8);
            else if(k<0.5) put(S.near,scaled(w10dVase(pick(R,['#b0603a','#3a6aa8','#2a2a2a'])),2),cx*8,3.85*8,-8.6*8);
            else if(k<0.7&&TH.kit!=='gallery') put(S.near,scaled(w10dMummy(),1.9),cx*8,3.85*8,-8.6*8);
            else { const m=w10M, d=w10ML; far.push([cx-0.35,3.85,-8.85,0.3,1.4,0.4,m],[cx+0.05,3.85,-8.85,0.3,1.4,0.4,m],[cx-0.5,5.25,-8.95,1,1.6,0.6,d],[cx-0.25,6.85,-8.85,0.5,0.3,0.4,m],[cx-0.35,7.15,-8.9,0.7,0.75,0.5,d],
              [cx-0.85,5.6,-8.85,0.35,1.1,0.35,m],[cx+0.5,6.4,-8.85,0.35,1.5,0.35,m],[cx+0.45,7.9,-8.9,0.6,0.35,0.6,'#8fb86a']); }
            lamps.push({x:cx,y:6,z:-7.6,col:0xffe0b0,power:0.6,reach:5.5}); gf.push([cx-0.6,9.4,-8.5,1.2,0.12,0.1,'#ffe0a0']); }
          else if(kind==='banner'){ const cols=[['#8a1a24','#e0b040'],['#1e3a6a','#e8e8f0'],['#2e5a2e','#e0b040']], c=pick(R,cols);
            for(const s of [-1,1]){ const x=cx+s*2.6-0.9; far.push([x,6.2,-8.55,1.8,cy-6.8,0.08,c[0]],[x+0.25,6.2,-8.5,1.3,0.3,0.06,c[1]],[x+0.6,cy-3.2,-8.5,0.6,0.9,0.06,c[1]],[x-0.1,cy-0.7,-8.6,2,0.2,0.3,w10GD],[x,5.7,-8.55,0.6,0.5,0.08,c[0]],[x+1.2,5.7,-8.55,0.6,0.5,0.08,c[0]]); }
            far.push([cx-0.9,6.4,-8.5,1.8,2.2,0.2,'#8f97ae'],[cx-0.7,6.6,-8.35,1.4,1.8,0.06,pick(R,['#8a1a24','#1e3a6a'])],[cx-0.1,6.8,-8.3,0.2,1.4,0.04,'#e0b040'],[cx-2.2,8.9,-8.45,4.4,0.14,0.08,'#c4cbdc'],[cx-2.2,7,-8.4,4.4,0.14,0.08,'#c4cbdc']);
            lamps.push({x:cx,y:7,z:-7.6,col:0xffd0a0,power:0.6,reach:6}); gf.push([cx-0.8,cy-1.2,-8.4,1.6,0.12,0.1,'#ffe0a0']); }
        }
        /* a chandelier now and then, hung in front of the wall */
        if(TH.chand&&R()<0.5){ const yy=cy-1.6; far.push([cx-0.05,yy+0.6,-5.3,0.1,top-yy,0.1,w10GD],[cx-1.3,yy,-5.9,2.6,0.3,1.2,w10G],[cx-0.5,yy-0.5,-5.6,1,0.5,0.6,w10GD],[cx-0.2,yy+0.3,-5.5,0.4,0.4,0.4,w10G]);
          for(let k=0;k<5;k++) gf.push([cx-1.2+k*0.55,yy+0.3,-5.35,0.15,0.35,0.15,'#ffe6a0']);
          lamps.push({x:cx,y:yy-0.5,z:-5.3,col:0xffd080,power:1,reach:9}); }
      }
    } else {
      /* the planetarium: a great dome of panels with brass ribs; constellations drawn out on it, but nothing at the stars */
      far.push([-60,-14,-26,W+120,top+20,2,WALL[1]]);
      for(let x=-60,i=0;x<W+60;x+=1.6,i++) far.push([x,-14,-12.6,1.62,18.2+Math.sin(i*0.7)*0.02,2,i%2?WALL[0]:WALL[1]]);
      for(let cx=20+R()*10;cx<W+40;cx+=56+R()*16){ const r=26;
        for(let k=0;k<14;k++){ const y=4+k*1.6, half=Math.sqrt(Math.max(0,r*r-(y-2)*(y-2)*1.7)); if(half<1) break; far.push([cx-half,y,-24,half*2,1.62,1,k%2?WALL[0]:shade(WALL[0],1.12)]); }
        for(let k=1;k<14;k+=3){ const y=4+k*1.6, half=Math.sqrt(Math.max(0,r*r-(y-2)*(y-2)*1.7)); if(half<1) break; far.push([cx-half,y-0.08,-22.9,half*2,0.16,0.1,w10GD]); }
        /* constellations: dim lines between dots that should be stars, but are only dark sockets */
        for(let c=0;c<7;c++){ let px=cx+(R()-0.5)*40, py=7+R()*14; for(let s=0;s<4;s++){ const nx=px+(R()-0.5)*6, ny=py+(R()-0.5)*4;
          for(let t=0;t<6;t++){ const u=t/6; gf.push([px+(nx-px)*u-0.05,py+(ny-py)*u-0.05,-22.8,0.1,0.1,0.05,'#3a44a0']); }
          far.push([nx-0.25,ny-0.25,-22.85,0.5,0.5,0.1,'#05060e']); gf.push([nx-0.38,ny-0.38,-22.9,0.76,0.76,0.04,'#30306a']); px=nx; py=ny; } }
        /* the star projector in the middle of the floor, with nothing to project */
        far.push([cx-1.2,2,-14,2.4,4,2.4,'#3a3a4a'],[cx-0.4,6,-13.6,0.8,1.6,0.8,'#2a2a38'],[cx-2.4,7.2,-14.4,1.8,1.8,1.8,'#2e2e40'],[cx+0.6,7.2,-14.4,1.8,1.8,1.8,'#2e2e40'],[cx-0.6,7.6,-14,3.2,1,1,'#4a4a5a']);
        gf.push([cx-2,8,-12.55,0.3,0.3,0.1,'#6a5ab0'],[cx+1.4,8,-12.55,0.3,0.3,0.1,'#6a5ab0']);
        /* the orrery, which still turns: a brass sun and planets on arms */
        const g=new T.Group(); g.position.set(cx+(R()<0.5?-14:14),9,-11); world.add(g);
        const sun=new T.Mesh(geo('w10orrSun',()=>[[-4,-4,-4,8,8,8,'#ffd860'],[-3,-5,-3,6,10,6,'#ffe9a0'],[-5,-3,-3,10,6,6,'#ffe9a0']]),MAT.glow); g.add(sun);
        far.push([g.position.x-0.2,2,-11.2,0.4,6.5,0.4,w10GD],[g.position.x-1.2,2,-12.2,2.4,0.4,2.4,w10G]);
        lamps.push({x:g.position.x,y:9,z:-10,col:0xffd060,power:0.9,reach:9});
        const arms=[];
        for(let k=0;k<4;k++){ const a=new T.Group(), rr=2.2+k*1.5, pc=['#c06a3a','#3a8ad0','#d0a060','#8a5ad0'][k];
          a.add(new T.Mesh(geo('w10orrArm'+k,()=>[[0,-0.3,-0.3,rr*8,0.6,0.6,w10G]]),MAT.vox)); const pl=new T.Mesh(geo('w10orrPl'+k,()=>[[-1.6-k*0.3,-1.6-k*0.3,-1.6-k*0.3,3.2+k*0.6,3.2+k*0.6,3.2+k*0.6,pc]]),MAT.vox); pl.position.x=rr; a.add(pl);
          if(k===2){ const ring=new T.Mesh(geo('w10orrRing',()=>[[-4,-0.2,-4,8,0.4,8,'#e8d8a0']]),MAT.vox); ring.position.x=rr; ring.rotation.z=0.4; a.add(ring); }
          a.rotation.x=0.25; g.add(a); arms.push([a,0.5/(k+1)+0.1,R()*6]); }
        critters.push({tick(dt,time){ for(const q of arms) q[0].rotation.y=time*q[1]+q[2]; sun.rotation.y=time*0.3; }});
      }
      /* seats for the audience, in rows */
      for(let r=0;r<4;r++){ const z=-9.4-r*1.2, b=2+r*0.55; far.push([-40,1,z-1.2,W+80,b-1,1.2,'#1c1830']);
        for(let x=-30+r*0.65;x<W+30;x+=1.3) far.push([x,b,z-0.8,1,0.45,0.8,'#4a1830'],[x,b+0.45,z-1.05,1,0.75,0.25,'#5e2040']); }
    }
    /* grandfather clocks against the wall, pendulums swinging */
    for(const x of clocks){ far.push([x-0.65,2,-8.4,1.3,4.6,0.8,'#5a3420'],[x-0.8,6.6,-8.5,1.6,1,1,'#6e4428'],[x-0.5,7.6,-8.4,1,0.4,0.6,'#6e4428'],[x-0.45,3,-7.62,0.9,2.4,0.05,'#2a1810']);
      gf.push([x-0.45,6.75,-7.48,0.9,0.75,0.04,'#f4ecd0']); far.push([x-0.03,7.05,-7.42,0.06,0.3,0.03,INK],[x-0.03,7.08,-7.42,0.25,0.06,0.03,INK]);
      const m=new T.Mesh(geo('w10pend',()=>[[-0.3,-16,-0.2,0.6,16,0.4,w10GD],[-1.5,-18.5,-0.4,3,3,0.8,w10G]]),MAT.vox); m.position.set(x,5.6,-7.58); world.add(m); const ph=R()*6;
      critters.push({tick(dt,time){ m.rotation.z=Math.sin(time*2.9+ph)*0.22; }}); }
    /* a painting stands behind every pipe: the secret doors of the museum */
    for(const w of L.warps){ const h=Math.max(30,(w.y-2.2)*8+16); put(S.near,w10DoorFrame(h),w.x*8,(w.y-L.pipes.find(p=>p.x+1===w.x&&p.y+p.h===w.y).h)*8+1,-1.5*8); put(S.glow,w10DoorPaint(h),w.x*8,(w.y-L.pipes.find(p=>p.x+1===w.x&&p.y+p.h===w.y).h)*8+1,-1.5*8); }
    /* lanterns on chains, where the level asks for light */
    for(const q of L.w10lamps||[]){ const x=q[0]+0.5, y=q[1], tx=Math.floor(x); let tp=Math.floor(y)+1; while(tp<H&&!sol(tx,tp)) tp++; const ty=tp>=H?top:tp;
      put(S.near,w10Chain(Math.max(2,(ty-y-0.8)*8)),x*8,ty*8,-13); put(S.near,w10LanternBody(),x*8,(y+0.8)*8,-13); put(S.glow,w10LanternGlow(),x*8,(y+0.8)*8,-13);
      lamps.push({x,y,z:-1.6,col:0xffd27a,power:1.2,reach:9}); }
    /* the great hall: Rex Rattle's plinth, empty, with its brass plate; and the room is lit for the fight */
    if(L.boss){ const cx=(L.boss.x0+L.boss.x1)/2; far.push([cx-6,2,-8.4,12,1.4,2.6,w10MD],[cx-6.3,3.4,-8.5,12.6,0.3,2.8,w10M],[cx-1.2,2.5,-5.85,2.4,0.6,0.05,w10GD],[cx-5.2,3.7,-7.6,1.4,0.6,1,w10Bone2],[cx+3.4,3.7,-7.8,1.6,0.4,0.8,w10Bone2]);
      for(let k=0;k<3;k++){ const x=L.boss.x0+4+k*((L.boss.x1-L.boss.x0-8)/2); lamps.push({x,y:11,z:-4,col:0xffe0b0,power:1.1,reach:11}); gf.push([x-1,12.5,-5.3,2,0.3,0.3,'#ffe6a0']); far.push([x-0.05,12.8,-5.2,0.1,top,0.1,w10GD],[x-1.3,12.2,-5.9,2.6,0.3,1.2,w10G]); }
      critters.push({tick(){ L.dark=camX>L.boss.x0-10?Math.min(base,0.3):base; }}); }
    /* dust turning in the moonlight, near and far */
    S.addWeather('dust',{n:60,cols:['#c8d4ff','#e8ecff','#ffe9c8'],op:0.7});
    S.addWeather('dust',{n:10,z:6,size:[0.12,0.12],box:[46,18,4],cols:['#e8ecff']});
  },
  /* on the marble floor: brass lamps, busts, vases, display cases, velvet ropes, benches, palms and small skeletons;
     globes and telescopes in the planetarium, suits of armour in the armoury; labels on the lip in front */
  decor(S,D,R){
    const r=R(), y=D.ty*8, kit=TH.kit, bs=S.L.boss;
    if(D.wet||(bs&&D.x>bs.x0-4&&D.x<bs.x1+4&&r>=0.065&&(r<0.21||r>=0.31))) return;
    if(r<0.065&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(1.8,3.6); put(S.near,w10dLampStand(),x,y,z); put(S.glow,w10dLampShade(pick(R,['#ffd88a','#ffe6a8','#ffc070'])),x,y,z); lamps.push({x:x/8,y:D.ty+1.6,z:z/8,col:0xffd080,power:1.1,reach:8}); }
    else if(r<0.12&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(2.6,4.8);
      if(kit==='dome') put(S.near,R()<0.5?w10dGlobe():w10dScope(),x,y,z);
      else if(kit==='armoury') put(S.near,w10dArmour(),x,y,z);
      else put(S.near,w10dBust(R),x,y,z); }
    else if(r<0.17&&D.free(3)) put(S.near,w10dVase(pick(R,['#b0603a','#3a6aa8','#2a2a2a','#c8a040','#5a8a6a'])),D.jx(),y,D.zb(2.2,5));
    else if(r<0.21&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(2.4,4.6); put(S.near,w10dCase(),x,y,z); put(S.glow,w10dCaseGem(pick(R,['#ff5fa8','#3fd8ee','#ffd23e','#8fff8a'])),x,y,z); }
    else if(r<0.31) put(S.near,w10dRopes(),D.jx(),y,D.zb(1.3,1.7));
    else if(r<0.35&&D.free(2)) put(S.near,w10dBench(),D.jx(),y,D.zb(2.6,4.6));
    else if(r<0.39&&D.free(4)&&D.open&&kit!=='armoury') put(S.flora,w10dPalm(R),D.jx(),y,D.zb(2.6,4.8),0.3);
    else if(r<0.41&&D.free(3)&&D.open&&kit!=='dome') put(S.near,w10dRaptor(),D.jx(),y,D.zb(3,4.8));
    if(R()<0.07) put(S.near,w10dLabel(),D.jx(),y,D.zf());
  }
};
/* a brass lantern on a chain, hung over a tile: the scenery reads the list */
function w10Lamp(B,x,y){ (B.L.w10lamps=B.L.w10lamps||[]).push([x,y]); return B; }

/* 10-1: Closing Time. The lights go out: lamps to steer by and a sunbloom at once, Rattles, the first Mimics (a block
   that is not, then a vase that is not), Sir Clank, and old floorboards that give way over the cellar. Crumbling
   steps climb to the second twinkle; a painting by the door to the shop hides a pipe to the storeroom and the third. */
function w10l1(){
  const B=LevelBuilder(252,'museum');
  B.room(0,223).room(228,251,0,15,true).set('dark',0.42).set('lightR',5.2);
  B.ground(0,41).ground(47,83).ground(93,223);
  B.coins(5,3,3).sign(8,'Lights out! Stay near the lamps. A sunbloom makes you shine further: try the blocks.').row(12,5,'?O?');
  B.sign(17,'Rattles the skeleton. A stomp only knocks him down for a moment, so keep going.').enemy('bones',23);
  B.row(27,5,'B?B').coins(27,8,3);
  B.sign(30,'Not every block is a block, and not every vase is a vase. A Mimic waits until you come close.').row(33,2,'?').enemy('mimic',35).row(37,2,'?');
  B.arc(41,3,7);
  B.row(50,5,'?M?').enemy('bones',54);
  B.sign(57,'Sir Clank creeps up while your back is turned. Face him and he freezes, visor up. Then stomp!').enemy('museumKnight',63);
  /* for Tumble: a cracked wall with coins in a cell behind it */
  B.cracked(68,2,68,3).fill(68,4,72,4,HARD).fill(72,2,72,3,HARD).coinBox(69,2,71,3).row(70,8,'?');
  B.enemy('museumUrn',78).coins(75,3,2);
  /* the old floor: two runs of boards that give way, a pillar between them, and the first twinkle on the way over */
  B.sign(80,'The old floorboards give way underfoot. Keep moving!');
  B.row(84,1,'KKKK').fill(88,0,88,1,GROUND).row(89,1,'KKKK').twinkle(88,3).coins(85,3,2).coins(90,3,2);
  B.checkpoint(100);
  B.row(104,5,'B?B?B').enemy('bones',108).enemy('mimic',113);
  /* for Blorp: a column hanging from the ceiling, too high to jump to, with coins on its head */
  B.fill(118,4,118,12,HARD).coinCol(118,13,3);
  /* a stair of crumbling steps; the second twinkle hangs off the end of the top one */
  B.row(125,4,'KK').row(128,6,'KK').row(131,8,'KK').row(134,10,'KK').twinkle(137,12).coins(125,5,2).coins(128,7,2).coins(131,9,2);
  B.row(144,5,'?M?').enemy('museumKnight',150).enemy('bones',157);
  B.sign(162,'Some paintings are doors. Stand on the pipe in front and press {down}.').warp(165,2,'in');
  B.enemy('museumUrn',171).warp(174,3,'out',true);
  B.row(178,2,'?').enemy('museumUrn',180).row(182,2,'?').row(186,5,'B?B');
  B.stairs(192,6).fill(198,2,198,7,HARD);
  B.goal(204);
  /* the storeroom: shelves up to the third twinkle */
  B.fill(224,2,227,15,GROUND).ground(228,251).fill(228,2,228,15,HARD).fill(251,2,251,15,HARD);
  B.warp(230,2,'in',true).coinBox(233,2,236,3).row(235,5,'===').row(239,8,'===').row(243,11,'===').coins(239,9,3).twinkle(244,12).row(240,13,'?L?').warp(247,2,'out');
  w10Lamp(B,44,8); w10Lamp(B,86,7); w10Lamp(B,91,7); w10Lamp(B,132,13); w10Lamp(B,166,8); w10Lamp(B,232,9); w10Lamp(B,246,9);
  return B.L;
}

/* 10-2: The Long Gallery. Crimson walls hung with portraits, and the grumpy ones spit paint. The first ghost, a locked
   gallery and its key, the first Wisp over a sliding ledge, a second run of rotten boards with a Wisp above, and a
   portrait to stomp for the bounce that reaches the second twinkle. Behind a painting, the restorer's studio keeps
   the third under lock and key. */
function w10l2(){
  const B=LevelBuilder(272,'museum');
  B.room(0,239).room(244,271,0,15,true).set('dark',0.5).set('lightR',5);
  B.ground(0,30).ground(36,74).ground(86,150).ground(158,239);
  B.coins(4,3,3).row(8,5,'?M?');
  B.sign(13,'The portraits are awake, and the grumpy ones spit paint. Keep moving!').enemy('museumPortrait',20,5.6);
  B.arc(30,3,7);
  B.row(40,5,'B?B').enemy('bones',44);
  B.sign(47,'A ghost drifts after you while your back is turned. Face it, and it stops and hides its eyes.').enemy('ghost',55,4.5);
  /* the locked gallery: the key is on the shelf */
  B.row(58,5,'===').key(59,6).sign(62,'A locked gallery! Take the key, then walk into the lock.').locks(68,2,68,5).fill(68,6,68,15,HARD);
  /* the first Wisp, over a sliding ledge */
  B.sign(70,'A Wisp lights the dark, but it burns. Only a dash or a star puts one out.');
  B.plat(76,3,3,'x',6,1.2).enemy('wisp',80.5,8.2,{rx:2.2,ry:1.4}).coins(77,6,7);
  B.row(89,5,'?O?').enemy('museumPortrait',96,6).enemy('bones',100);
  /* for Pogo: a shelf seven tiles up, with nothing to climb to it */
  B.row(105,8,'===').coins(105,9,3);
  B.checkpoint(113);
  B.row(119,5,'B?B').twinkle(120,8);
  B.enemy('ghost',130,6).enemy('museumKnight',138).row(142,5,'?M?');
  /* rotten boards with a Wisp turning over them */
  B.row(151,1,'KKKKKKK').enemy('wisp',154,6.6,{rx:2,ry:2}).coins(152,3,5);
  /* the second twinkle: stomp the portrait, and its bounce goes higher than any jump */
  B.enemy('museumPortrait',168,4.4).coinCol(168,7,2).twinkle(168,10);
  B.enemy('bones',176).row(180,5,'B?B?B');
  B.warp(186,2,'in').enemy('museumUrn',191).warp(194,3,'out',true);
  B.row(198,2,'?').enemy('museumUrn',200);
  B.stairs(204,6).fill(210,2,210,7,HARD);
  B.goal(216);
  /* the restorer's studio: a key on a shelf, and a locked cabinet with the third twinkle in it */
  B.fill(240,2,243,15,GROUND).ground(244,271).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD);
  B.warp(246,2,'in',true).row(250,5,'===').key(251,6).coins(250,8,3);
  B.fill(256,2,263,6,HARD).clear(257,2,262,5).locks(256,2,256,5).twinkle(261,2).coinBox(257,2,259,3).row(258,9,'?L?').warp(266,2,'out');
  w10Lamp(B,33,8); w10Lamp(B,64,10); w10Lamp(B,84,10); w10Lamp(B,121,11); w10Lamp(B,168,13); w10Lamp(B,248,9); w10Lamp(B,265,9);
  return B.L;
}

/* 10-3: The Empty Planetarium. The dome is dark and every star has gone from it. An orrery of ledges going round a
   brass sun over the first pit, Volts that are desk lamps with bad wiring, then Smudge, the hero's own shadow, close
   behind all the way to the far side of the dome. A ledge circling high up reaches the balcony and the second
   twinkle; Pip can fly on from there. A crack in the floor of the raised stage drops into the projector room. */
function w10l3(){
  const B=LevelBuilder(232,'museum',20);
  B.set('dark',0.62).set('lightR',5);
  B.ground(0,40).ground(59,159).ground(160,185,6).ground(186,231).stairs(156,4);
  B.coins(5,3,3).row(8,5,'?O?').sign(12,'Not a star left in the dome. Mind the planets as they go round.');
  B.enemy('volt',19).row(23,5,'B?B').enemy('bones',30).row(34,5,'?');
  /* the orrery: a brass sun on a post, two ledges going round it, and the first twinkle over the sun */
  B.fill(49,0,50,4,HARD).plat(43,4,2,'c',1.5,1.1).plat(54,4,2,'c',1.5,1.1,Math.PI).twinkle(49,9).coins(44,8,2).coins(55,8,2);
  /* Smudge: the shadow follows every step, a little late, as far as the far side of the dome */
  B.sign(61,'Smudge! Your own shadow, following every step you take, a little late. Do not stop!').enemy('shade',62,2,{until:118});
  B.row(67,5,'B?B').enemy('volt',74).fill(80,2,82,4,HARD).coins(80,5,3).enemy('museumUrn',89);
  B.clear(94,0,97,1).row(94,1,'KKKK').enemy('wisp',104,6.5,{rx:2});
  /* for Blorp: a column from the roof, too high to jump to */
  B.fill(110,5,110,15,HARD).coinCol(110,16,3);
  B.checkpoint(122);
  /* a ledge going round, high: from the top of its circle, the balcony and the second twinkle */
  B.plat(129,7,3,'c',3,0.8).row(137,11,'=====').twinkle(140,12).coins(137,12,3);
  /* for Pip: a ledge across the air from the balcony */
  B.row(151,11,'===').coins(151,12,3);
  B.enemy('volt',146).enemy('ghost',150,5);
  /* the raised stage: the cracked plug in its floor drops into the projector room, and the third twinkle; out by the step and the ledges at the far end */
  B.clear(164,2,174,4).cracked(166,5).clear(173,5,174,5).row(173,5,'==').fill(174,2,174,3,HARD).twinkle(168,2).coins(169,2,3);
  B.enemy('bones',179,6).enemy('volt',163,6).stairs(186,4,-1);
  B.row(193,5,'?M?').enemy('museumKnight',197);
  B.stairs(200,6).fill(206,2,206,7,HARD);
  B.goal(212);
  w10Lamp(B,45,10); w10Lamp(B,54,10); w10Lamp(B,86,9); w10Lamp(B,128,15); w10Lamp(B,141,16); w10Lamp(B,168,10); w10Lamp(B,195,9);
  return B.L;
}

/* 10-4: Alarm in the Armoury. Beams on timers, with the first twinkle between two of them; a key for the first
   gallery; two switches that turn beams off and on in turn, where blue blocks climb to the second twinkle; a row of
   beams in step guarding the second key; and a vault whose key is kept in the gunsmith's back room behind a painting,
   with the third twinkle in the vault. */
function w10l4(){
  const B=LevelBuilder(282,'museum');
  B.room(0,249).room(254,281,0,15,true).set('dark',0.55).set('lightR',5);
  B.ground(0,77).ground(85,249);
  B.coins(4,3,3).row(8,5,'?M?');
  B.sign(12,'Alarm beams! Each one flickers before it comes on. Wait for it to go, then go.');
  B.laser(18,12,'d',10,3,0).twinkle(21,2).laser(24,12,'d',10,3,1.5);
  B.enemy('museumKnight',32).row(36,5,'B?B');
  B.sign(39,'A locked gallery. Find the key, then walk into the lock.').row(42,5,'===').key(43,6).locks(50,2,50,5).fill(50,6,50,15,HARD);
  /* two switches: the first puts out the red beam and lights the blue one (and the blue blocks, which climb to the
     second twinkle); the second, past the red beam, turns them round again */
  B.sign(53,'A switch turns some beams off, and others on. Bump it from below.').row(56,5,'X').row(59,8,'UU').twinkle(60,12);
  B.laser(62,12,'d',10,0,0,{sw:'red'}).row(66,5,'X').laser(70,12,'d',10,0,0,{sw:'blue'}).coins(63,2,2).coins(67,2,2);
  B.row(78,1,'KKKKKKK').coins(79,3,5);
  B.checkpoint(90);
  /* for Tumble: a cracked wall with coins and a life in the cell behind it */
  B.cracked(96,2,96,4).fill(96,5,102,5,HARD).fill(102,2,102,4,HARD).coins(97,2,5).row(99,4,'L');
  B.enemy('mimic',106);
  /* a row of beams in step, and the second key at the end of it */
  B.laser(110,12,'d',10,2.4,0,{duty:0.45}).laser(114,12,'d',10,2.4,0.8,{duty:0.45}).laser(118,12,'d',10,2.4,1.6,{duty:0.45}).coins(111,2,2).coins(115,2,2);
  B.fill(122,2,122,3,HARD).key(122,4).locks(128,2,128,5).fill(128,6,128,15,HARD);
  /* for Pogo: a shelf seven up */
  B.row(134,8,'===').coins(134,9,2);
  B.enemy('ghost',140,5).enemy('museumKnight',146);
  B.warp(150,2,'in').warp(156,3,'out',true);
  /* the vault: locked, and the way on is over its roof */
  B.fill(161,2,162,3,HARD).fill(165,2,175,6,HARD).clear(166,2,174,5).locks(165,2,165,5).twinkle(172,2).coins(167,2,4);
  B.row(181,5,'?O?').laser(189,12,'d',10,3,0).laser(195,12,'d',10,3,1.5).enemy('museumUrn',201).row(199,2,'?');
  B.stairs(208,6).fill(214,2,214,7,HARD);
  B.goal(220);
  /* the gunsmith's back room: the vault's key on a rack */
  B.fill(250,2,253,15,GROUND).ground(254,281).fill(254,2,254,15,HARD).fill(281,2,281,15,HARD);
  B.warp(256,2,'in',true).row(261,5,'===').key(262,6).coinBox(266,2,270,3).row(267,6,'?L?').warp(277,2,'out');
  w10Lamp(B,21,9); w10Lamp(B,44,10); w10Lamp(B,60,14); w10Lamp(B,81,8); w10Lamp(B,116,9); w10Lamp(B,170,10); w10Lamp(B,258,9);
  return B.L;
}

/* 10-5: Rex Rattle's Great Hall. A last walk through the galleries: Rattles and a portrait, a jump over the cellar
   with the first twinkle in it, a ghost and alarm beams, rotten boards, two hanging pillars to kick up between for the second, a
   column for Blorp, a cell for Tumble, and a painting with the third twinkle behind it. Then through the arch into the
   great hall, where the tyrannosaur has climbed down off his plinth. */
function w10l5(){
  const B=LevelBuilder(228,'museum');
  B.room(0,195).room(200,227,0,15,true).set('dark',0.5).set('lightR',5.2);
  B.ground(0,30).ground(35,72).ground(78,195);
  B.coins(4,3,3).row(8,5,'?M?').enemy('bones',15).enemy('museumPortrait',22,6);
  B.arc(30,3,6).twinkle(32,6);
  B.enemy('ghost',44,5).row(48,5,'B?B').laser(56,12,'d',10,2.8,0).laser(60,12,'d',10,2.8,1.4).enemy('museumKnight',67);
  B.row(73,1,'KKKKK').coins(73,3,5);
  /* two pillars hung from the roof: kick up between them to the second twinkle */
  B.fill(83,5,83,14,HARD).fill(87,5,87,14,HARD).coinCol(85,5,5).twinkle(85,12);
  B.checkpoint(95);
  B.enemy('bones',101).row(105,5,'?O?');
  /* for Blorp: a column from the roof */
  B.fill(113,5,113,14,HARD).coins(113,15,1);
  /* for Tumble: a cracked wall and a cell with a life */
  B.cracked(120,2,120,4).fill(120,5,125,5,HARD).fill(125,2,125,4,HARD).coins(121,2,4).row(123,4,'L');
  B.row(130,2,'?').enemy('museumUrn',132).row(134,2,'?');
  B.warp(139,2,'in').warp(145,3,'out',true);
  B.sign(149,'Rex Rattle! Jump his charge. When he hits the wall he falls to bits: stomp his skull!').row(152,5,'?M?');
  /* the great hall: in through the arch, a wall at the far end, and nothing overhead */
  B.fill(158,6,159,15,HARD).fill(190,2,195,15,HARD);
  B.boss(182,161.8,188.2,12,'rex');
  /* the fossil store behind the painting: shelves of bones up to the third twinkle */
  B.ground(200,227).fill(200,2,200,15,HARD).fill(227,2,227,15,HARD);
  B.warp(202,2,'in',true).coinBox(206,2,209,3).row(208,5,'===').row(212,8,'===').row(216,11,'===').twinkle(217,12).coins(212,9,3).row(213,13,'?L?').warp(223,2,'out');
  w10Lamp(B,32,9); w10Lamp(B,58,8); w10Lamp(B,75,8); w10Lamp(B,86,14); w10Lamp(B,123,9); w10Lamp(B,155,10); w10Lamp(B,205,9); w10Lamp(B,221,9);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the museum on its great stone step: a portico of columns, a pediment, a green copper dome, and every window lit */
function w10mpMuseum(){ const m='#efe8da',d='#d6cebc',s='#c4bca8',r='#8f97ae', b=[[-15,0,-12,30,1.4,24,s],[-13.5,1.4,-10.5,27,1.2,21,d],[-8,0,12,16,0.5,2.5,s],[-7,0.5,11,14,0.5,2,d],[-6,1,10.5,12,0.6,1.6,m],
    [-12,2.6,-9,24,9,15,m],[-12.4,11.6,-9.4,24.8,0.8,15.8,d],[-12,12.4,-9,24,0.6,15,r]];
  for(let i=0;i<6;i++) b.push([-10.4+i*4,2.6,7.2,1.6,8.6,1.6,'#f8f4ea'],[-10.8+i*4,2.6,6.8,2.4,0.6,2.4,d],[-10.8+i*4,10.6,6.8,2.4,0.6,2.4,d]);
  b.push([-12,11.2,6.4,24,1.2,3,d],[-11,12.4,6.6,22,1,2.6,m],[-8,13.4,6.6,16,1,2.4,m],[-5,14.4,6.6,10,0.9,2.2,m],[-2.5,15.3,6.6,5,0.7,2,m],[-1.2,12.6,8.9,2.4,1.6,0.4,'#d4a640']);
  b.push([-6,13,-6,12,2.6,10,m],[-6.4,15.6,-6.4,12.8,0.5,10.8,d],[-5.4,16.1,-5,10.8,1.6,9,'#6fa89a'],[-4.4,17.7,-4,8.8,1.4,7,'#7ab8a8'],[-3.2,19.1,-3,6.4,1.2,5,'#6fa89a'],[-1.8,20.3,-1.8,3.6,0.9,3,'#7ab8a8'],[-0.8,21.2,-0.8,1.6,1.4,1.6,m],[-0.2,22.6,-0.2,0.4,1.8,0.4,'#d4a640']);
  b.push([-1.4,2.6,5.95,2.8,6,0.3,'#5a3420'],[-11.5,4,5.9,1.2,6,0.3,'#8a1830'],[10.3,4,5.9,1.2,6,0.3,'#8a1830']);
  return b; }
function w10mpMuseumGlow(){ const b=[]; for(let i=0;i<5;i++){ const x=-8.6+i*4; if(i===2) continue; b.push([x,4.4,5.95,1.4,2.6,0.1,'#ffe0a0'],[x,8,5.95,1.4,1.4,0.1,'#ffd27a']); }
  for(let i=0;i<4;i++) b.push([-12.05,4,-7+i*3.4,0.1,3,1.6,'#ffe0a0'],[11.95,4,-7+i*3.4,0.1,3,1.6,'#ffe0a0']);
  for(let i=0;i<4;i++) b.push([-4.6+i*2.6,13.6,4.05,1.2,1.4,0.1,'#ffd27a']);
  b.push([-1,3,6.3,2,4.4,0.1,'#ffe9b0']); return b; }
/* a topiary, a lamp post, and a hedge clipped into a tyrannosaur */
function w10mpTopiary(R){ const g='#3f8a4a', l='#5aa85e', k=(R()*3)|0;
  if(k===0) return [[-1.4,0,-1.4,2.8,1.6,2.8,'#8a5a3a'],[-2.6,1.6,-2.6,5.2,3,5.2,g],[-1.8,4.6,-1.8,3.6,2.4,3.6,l],[-1,7,-1,2,1.6,2,g]];
  if(k===1) return [[-1.4,0,-1.4,2.8,1.6,2.8,'#8a5a3a'],[-0.3,1.6,-0.3,0.6,2,0.6,'#6e4a2e'],[-2.4,3.6,-2.4,4.8,4.4,4.8,g],[-1.8,4.2,2.4,3.6,3,0.3,l]];
  return [[-3,0,-2,6,2,4,g],[-2.4,2,-1.6,4.8,1.6,3.2,l]]; }
function w10mpLampPost(){ return [[-0.4,0,-0.4,0.8,10,0.8,'#2a2838'],[-1.2,0,-1.2,2.4,0.8,2.4,'#2a2838'],[-1.4,10,-1.4,2.8,0.5,2.8,'#2a2838']]; }
function w10mpRexHedge(){ const g='#3f8a4a', l='#5aa85e'; return [[-3,0,-1,1.4,4,1.4,g],[0,0,-1,1.4,4,1.4,g],[-4,4,-1.6,6.4,3.4,3,l],[2,6,-1.2,2.4,2,2.2,g],[3.4,7.4,-1.2,3.6,2.2,2.2,l],[-7,5,-0.8,3.2,1.4,1.4,g],[-9.6,4.6,-0.6,2.8,1,1,g],[2.2,5.4,-0.4,1,1,0.6,g]]; }
defWorld({name:'Midnight Museum',theme:'museum',levels:[w10l1,w10l2,w10l3,w10l4,w10l5],
  map:{
    /* clipped lawns, gravel walks, and the pale stone of the great step on the high ground */
    ground:(h,p)=>[h>=4&&p<0.55?['#d2cab8','#c8c0ad']:p<0.18?['#d8cdb0','#cec2a4']:p<0.4?['#6cbd62','#62b35a']:['#5aaa56','#52a04e'],['#a89c88','#9a8e7a']],
    pond:['#7ad0e8','#3a9ad0','#2068a8'],
    scatter(M,c){ const r=c.r;
      if(r<0.12&&c.clear(1.6)) M.put(M.flora,w10mpTopiary(c.R),c.x,c.y,c.z,0.6+c.r2*0.2,0.15);
      else if(r<0.17&&c.clear(1.6)){ M.put(M.land,w10mpLampPost(),c.x,c.y,c.z,0.7); M.glow.push([c.x-0.1,c.y+0.72,c.z-0.1,0.2,0.18,0.2,'#ffe0a0']); if(c.r2<0.5) M.lamp(c.x,c.y+0.8,c.z+0.2,0xffd27a,1,5); }
      else if(r<0.21&&c.clear(1.8)) M.put(M.land,w10dBust(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.24) M.put(M.land,w10dBench(),c.x,c.y,c.z,0.6);
      else if(r<0.26&&c.clear(1.8)) M.put(M.flora,w10mpRexHedge(),c.x,c.y,c.z,0.6,0.1);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff','#b58cff','#ff6a5a'])),c.x,c.y,c.z,0.7,1);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#fff3c8',size:0.04,span:0.6,rate:0.3+c.r2*0.3}); },
    landmark(M,x,y,z){ M.put(M.land,w10mpMuseum(),x,y,z,1.2); M.put(M.glow,w10mpMuseumGlow(),x,y,z,1.2); M.lamp(x,y+1.2,z+1.8,0xffd27a,1.6,8); M.lamp(x,y+2.4,z,0xffe0a0,1.1,6); }
  }});
