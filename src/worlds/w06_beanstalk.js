/* ================= World 6: Beanstalk Heights ================= */
/* A giant's kitchen garden, and the beanstalk that grows out of it. The first level is the garden at hero height:
   cabbages like cottages, flowerpots like towers, a watering can the size of a barn, bean canes, seed packets on
   sticks. Then the beanstalk itself: leaves for ledges, branches of stalk, sap that sticks, leaves that let go, all
   the way up through the clouds to a cabbage patch on the top, where Colonel Munch the caterpillar is eating it.
   The world is the first in the game to climb for most of a level (6-2 and 6-4), and the first with Dugg the mole,
   Buzzby the bumblebee and Gloop (here a blob of strawberry jam). Its own creatures are Trudge the snail, whose shell
   is a step once he is in it; the greenfly, a swarm that scatters when stomped and gathers again; and Podge the
   pea-pod, who spits peas along the ground. Also: mushroom caps to bounce on, pairs of hanging pots on one rope, sap
   walls to kick up between, a hose to ride, whirls, dandelion clocks, ladybirds walking round blocks. */

/* ---------- the tune ---------- */
/* @song */
/* D mixolydian, a jig in six-eight: a fiddle (a sawtooth through a closing filter) saws the tune, a banjo of plucked
   triangles rolls the chords, the bass goes oom-pah on the dotted beats and a bodhran of toms and a wood block drives
   it. The B part climbs a rung at a time, as a beanstalk tune should, and drops home with the flat seventh. */
SONGS.beanstalk=(()=>{
  const a1='D5 - A4 D5 E5 F#5  G5 F#5 E5 D5 - B4  C5 - A4 C5 D5 E5  D5 C5 A4 G4 - A4 ';
  const a='' +a1+'D5 - A4 D5 E5 F#5  G5 - A5 B5 A5 G5  F#5 E5 D5 C5 - A4  D5 - - D5 - - ';
  const a2=a1+'A5 - F#5 A5 B5 A5  G5 F#5 E5 C5 - E5  D5 E5 F#5 E5 C5 A4  D5 - - - . . ';
  const b='A5 - B5 C6 - A5  B5 - G5 A5 - F#5  G5 - E5 F#5 - D5  E5 C5 A4 C5 E5 G5  A5 - B5 C6 - D6  C6 A5 G5 A5 - F#5  G5 F#5 E5 D5 C5 A4  D5 - - D5 E5 F#5 ';
  /* a tin whistle that only joins in for the climb */
  const w0='. . . . . .  '.repeat(8), wb='E6 - - - - -  D6 - - - - -  B5 - - - - -  C6 - - - - -  E6 - - - - -  E6 - - D6 - -  B5 - - A5 - -  F#5 - - - . . ';
  const ch='D G C C D G C D  D G C C D C Am D  Am G Em C Am D C D  D G C C D C Am D';
  const d1='l . w m . w ', d2='l r w m r w ', df='l l m m l m ', dx='lk . w m . w ';
  const dA=dx+d1+d2+d1+d1+d2+d1+df;
  return song({key:'D mixolydian',bpm:116,spb:3,bpb:2,ec:0.5,fb:0.28},
    [{w:'sawtooth',v:0.05,lp:[5,1.6],q:1.5,vib:12,s:0.55,a:0.012,g:0.92,e:1,r:0.3,pan:-0.12},a+a2+b+a2],
    [{w:'sine',v:0.045,vib:16,s:0.85,a:0.06,g:1,e:1,r:0.5,pan:0.32},w0+w0+wb+w0],
    [{w:'triangle',v:0.06,h:3,g:0.35,lp:[8,2],pan:0.38},musArp(ch,6,'1 5 8 3^ 8 5','A3')],
    [{w:'triangle',v:0.25,g:0.7},musArp(ch,6,'1 . . 5 . .','D2')],
    [{dr:1,v:0.85},dA+dA+dA+dA]);
})();
/* @endsong */

/* ---------- models: the garden ---------- */
const w6Greens=['#5fbf3a','#4aa82e','#7fd655','#3f8f2a'];
/* a cabbage: a heart of pale leaves inside a ring of big floppy dark ones */
function w6dCabbage(R,bit){ const c=['#9ad86a','#86c858','#b4e88a','#6fb24a'], b=[[-4,0,-4,8,5.4,8,c[0]],[-3,5.4,-3,6,1.4,6,c[2]],[-0.3,5.6,-3.1,0.6,1.3,6.2,'#e6f6c8'],[-3.1,5.6,-0.3,6.2,1.3,0.6,'#e6f6c8']];
  for(let i=0;i<9;i++){ const a=i/9*6.283+R()*0.4, r=4.2, s=3.4+R()*1.4; b.push([Math.cos(a)*r-s/2,0.2+R()*0.8,Math.sin(a)*r*0.9-s/2,s,3.6+R()*1.8,s,i%2?c[3]:c[1]],[Math.cos(a)*(r+1.2)-s*0.35,3+R(),Math.sin(a)*(r+1.2)*0.9-s*0.35,s*0.7,0.8,s*0.7,c[3]]); }
  if(bit) b.push([1.4,4.2,2.4,2.4,2.6,2.4,'#3a2a1a'],[-3.8,2.6,2.8,2,1.8,2,'#3a2a1a'],[2.6,5.2,-2,1.6,1.6,1.6,'#3a2a1a']); /* munched */
  return b; }
function w6dPumpkin(){ const o='#ff9a2e',d='#e07a1a',l='#ffc06a'; return [[-5,0,-4,10,6,8,o],[-4,0,-5,8,6,10,d],[-4.5,0.5,-4.5,9,5.4,9,o],[-1,6,4.2,2,0.2,0.4,l],[-3.6,0.6,4.6,0.6,5,0.4,d],[3,0.6,4.6,0.6,5,0.4,d],
  [-0.6,6,-0.6,1.2,2.2,1.2,'#5a7a2a'],[0.6,7.4,-0.5,2.4,0.7,1,'#5a7a2a'],[-3.4,6,-1,3,0.4,2.2,'#6fb24a']]; }
/* a flowerpot of terracotta with a geranium in it */
function w6dPot(c){ const t='#d9774a',d='#a8502e',l='#f2a878'; return [[-3,0,-3,6,5,6,t],[-3.6,5,-3.6,7.2,1.6,7.2,l],[-3.6,4.8,3.4,7.2,0.4,0.4,d],[-2.6,6.6,-2.6,5.2,0.4,5.2,'#5a3a24'],
  [-0.4,6.6,-0.4,0.8,3,0.8,'#3f8f2a'],[-2.4,8,-2,4.8,1.6,4,'#4aa82e'],[-1.8,9.6,-1.4,3.6,2,2.8,c],[-1.2,11.6,-0.8,2.4,0.8,1.6,shade(c,1.2)],[-3,8.6,-0.6,1.4,1,1.2,c]]; }
/* the watering can: galvanised, with a long spout and its rose */
function w6dCan(){ const g='#9fb8c8',d='#7a92a6',l='#d4e4ee'; return [[-5,0,-3.5,10,8,7,g],[-5,7.6,-3.5,10,0.6,7,l],[-4,8.2,-2.5,8,0.4,5,d],[-2,8.6,-0.6,1,4,1.2,d],[1,8.6,-0.6,1,4,1.2,d],[-2,12.2,-0.6,4,1,1.2,d],
  [5,2,-1,2,2,2,g],[6.6,3.4,-0.9,2,2,1.8,g],[8.2,5,-0.8,2,2,1.6,g],[9.8,6.6,-0.8,2,2,1.6,g],[11.2,7.8,-1.6,1.2,3,3.2,l],[-6,2,-0.8,1,6,1.6,d],[-5.4,0,-3.6,10.8,0.6,7.2,d]]; }
/* a packet of seeds on a stick, with a picture of what it grows */
function w6dPacket(R){ const bg=pick(R,['#ffe14d','#7fd0ff','#ff9fc6','#b8f07a']), pic=pick(R,['#ff5a3a','#ff9a2e','#8a4ac9','#e8322a']); return [[-0.4,0,-0.4,0.8,5,0.8,'#c9a46a'],
  [-2.6,4,-0.4,5.2,6.4,0.6,bg],[-2.6,9.6,-0.5,5.2,0.8,0.8,shade(bg,0.8)],[-1.4,5.2,0.2,2.8,2.8,0.2,pic],[-0.3,8,0.2,0.6,1,0.2,'#3f8f2a'],[-2,4.6,0.2,4,0.4,0.2,'#5a3a24']]; }
/* runner beans up a wigwam of canes, with red flowers and hanging pods */
function w6dCanes(R){ const c='#d8c08a',g=w6Greens, b=[];
  for(const q of [[-4,-3,1],[4,-3,-1],[-3,3,1],[3,3,-1]]) for(let y=0;y<20;y+=2) b.push([q[0]+q[2]*y*0.17-0.4,y,q[1]-q[1]*y*0.03-0.4,0.8,2.2,0.8,c]);
  for(let i=0;i<16;i++){ const y=2+R()*16, a=R()*6.28, r=3.6-y*0.15; b.push([Math.cos(a)*r-1,y,Math.sin(a)*r-1,2.2,1.4,2,pick(R,g)]);
    if(R()<0.4) b.push([Math.cos(a)*r,y+1.2,Math.sin(a)*r,0.9,0.9,0.9,'#ff3a2a']); else if(R()<0.4) b.push([Math.cos(a)*r,y-2.2,Math.sin(a)*r,0.7,2.6,0.7,'#6fc44a']); }
  b.push([-1,20,-1,2,0.6,2,'#a8804a']); return b; }
function w6dSunflower(R){ const h=16+R()*8, b=[]; for(let y=0;y<h;y+=2) b.push([-0.5,y,-0.5,1,2.2,1,'#5a9a2e']);
  b.push([0.4,h*0.4,-1,3,0.5,2,'#5fbf3a'],[-3.4,h*0.6,-1,3,0.5,2,'#4aa82e'],[-3,h,-0.6,6,6,1,'#ffc928'],[-2.2,h-0.8,-0.6,4.4,7.6,1,'#ffc928'],[-3.8,h+0.8,-0.6,7.6,4.4,1,'#ffb02e'],[-1.6,h+1.4,0.4,3.2,3.2,0.6,'#6a3a1a'],[-1,h+2,0.9,1,1,0.3,'#8a5a2a']);
  return b; }
function w6dCarrot(R){ const b=[[-1.2,0,-1.2,2.4,1.4,2.4,'#ff8a2e'],[-0.9,1.4,-0.9,1.8,0.5,1.8,'#ffa64a']];
  for(let i=0;i<5;i++){ const a=i*1.26+R(), l=2.5+R()*2; b.push([Math.cos(a)*0.8-0.3,1.6,Math.sin(a)*0.8-0.3,0.6,l,0.6,'#5fbf3a'],[Math.cos(a)*1.4-0.7,1.4+l,Math.sin(a)*1.4-0.7,1.4,0.9,1.4,'#7fd655']); }
  return b; }
function w6dLettuce(R){ const c=['#b4e88a','#9ad86a','#c8f0a0'], b=[[-2.4,0,-2.4,4.8,2.4,4.8,c[1]]]; for(let i=0;i<6;i++){ const a=i*1.05+R()*0.3; b.push([Math.cos(a)*2-1.4,0.4,Math.sin(a)*2-1.4,2.8,2.8+R(),2.8,c[i%3]]); } b.push([-1,2.6,-1,2,1.4,2,'#e6f6c8']); return b; }
function w6dBarrow(){ const r='#e8443a',d='#a82a24',w='#c9a46a',k='#3a3a4a'; return [[-7,3,-3.5,12,1,7,d],[-7,4,-3.5,12,4,0.8,r],[-7,4,2.7,12,4,0.8,r],[-7,4,-3.5,0.8,4,7,r],[4.2,4,-3.5,0.8,4,7,r],[-6.2,4,-2.7,10.4,3,5.4,'#7a5232'],
  [5,0,-1,2.6,2.6,2,k],[5.6,0.6,-1.2,1.4,1.4,2.4,'#6a6a7a'],[-9,4.2,-3,6,0.6,0.6,w],[-9,4.2,2.4,6,0.6,0.6,w],[-4,0,-3,0.6,3,0.6,w],[-4,0,2.4,0.6,3,0.6,w]]; }
/* a garden gnome with a fishing rod, whose fish he has never caught */
function w6dGnome(){ const r='#e8322a',b='#3a6ad0',s='#ffd2b0',w='#ffffff'; return [[-1.6,0,-1.4,3.2,3.4,2.8,b],[-1.8,3.4,-1.6,3.6,0.6,3.2,'#3a2a1a'],[-1.6,4,-1.4,3.2,2.6,2.8,'#4aa82e'],[-1.2,6.6,-1,2.4,2,2.2,s],
  [-1.3,5.2,1,2.6,2,0.6,w],[-0.8,4,1.2,1.6,1.4,0.5,w],[-1.4,8.6,-1.2,2.8,1,2.6,r],[-1,9.6,-0.8,2,1.2,1.8,r],[-0.6,10.8,-0.5,1.2,1.2,1.2,r],[-0.3,12,-0.3,0.6,0.8,0.6,r],
  [-0.6,7.4,1.1,0.4,0.4,0.2,INK],[0.3,7.4,1.1,0.4,0.4,0.2,INK],[-0.2,6.9,1.2,0.5,0.5,0.3,'#ff9b8a'],[1.6,4.4,0,0.4,0.4,0.4,'#7a5232'],[1.9,4.6,0,0.3,5,0.3,'#7a5232'],[2.1,9.4,0,4,0.25,0.25,'#7a5232'],[5.8,4,0,0.15,5.4,0.15,'#e8e8f0']]; }
function w6dTendril(R){ const g='#6fc44a', b=[[-0.3,0,-0.3,0.6,2,0.6,g]]; let x=0,y=2; for(let i=0;i<5;i++){ const a=i*1.4; b.push([x+Math.cos(a)*0.8-0.3,y+Math.sin(a)*0.6,-0.3,0.6,0.6,0.6,g]); y+=0.6; x+=Math.cos(a)*0.4; }
  if(R()<0.5) b.push([0.4,1.2,-1,2.4,0.4,1.6,'#7fd655']); return b; }
function w6dBeanFlower(){ return [[-0.3,0,-0.3,0.6,2.4,0.6,'#4aa82e'],[-1,2.2,-0.8,2,1.2,1.6,'#ff3a2a'],[-0.6,3.2,-0.5,1.2,0.8,1,'#ff6a4a'],[0.8,1,-0.6,2,0.4,1.4,'#5fbf3a']]; }
function w6dDandelion(){ return [[-0.25,0,-0.25,0.5,4.5,0.5,'#7cc244'],[-1.6,4.4,-1.6,3.2,3.2,3.2,'#f6f6ee'],[-2,4.8,-1,4,2.4,2,WHITE],[-1,4.8,-2,2,2.4,4,WHITE],[-0.6,7.6,-0.6,1.2,0.6,1.2,'#ffffff'],[0.8,1,-0.4,2,0.4,1,'#5fbf3a']]; }
function w6dCloudTuft(R){ const b=[], n=3+((R()*3)|0); for(let i=0;i<n;i++){ const s=2.4+R()*2.4; b.push([(i-n/2)*2+R(),0,-s/2+R()-0.5,s,s*0.7,s,i%2?'#ffffff':'#f2f6ff']); } return b; }
function w6dLantern(){ return [[-0.3,0,-0.3,0.6,9,0.6,'#5a4a3a'],[-0.3,9,-0.3,3,0.6,0.6,'#5a4a3a'],[2,6.4,-0.2,0.3,2.6,0.3,'#5a4a3a'],[0.8,3.6,-1.2,2.6,0.4,2.4,'#a85a22'],[0.8,6.6,-1.2,2.6,0.4,2.4,'#a85a22']]; }
/* a giant leaf, for the far view and for the stalk behind the lane */
function w6dLeaf(R,s){ s=s||1; const c=pick(R,w6Greens), b=[]; for(let i=0;i<5;i++){ const w=(5-Math.abs(i-1.5)*1.5)*s; b.push([i*2.4*s,-0.3*i*s,-w/2,2.6*s,0.6*s,w,i%2?c:shade(c,1.08)]); }
  b.push([0,0.1*s,-0.25*s,11*s,0.8*s,0.5*s,'#a8e07a']); return b; }

/* ---------- models: the creatures ---------- */
/* Trudge the snail: his head is on his right, and he turns to face where he goes */
function w6mSnail(){ const s='#d9c49a',d='#b8a070',k='#8a7450'; return [[-4.4,0,-2,8.4,1.6,4,s],[-4.8,0,-1.6,0.8,0.8,3.2,d],[2.6,0.4,-1.6,2.6,3.4,3.2,s],[3,3.8,-1.2,1.6,0.6,2.4,d],
  [3.6,3.8,-1.1,0.5,2.2,0.5,k],[3.6,3.8,0.6,0.5,2.2,0.5,k],[3.1,5.8,-1.5,1.4,1.4,1.4,WHITE],[3.1,5.8,0.2,1.4,1.4,1.4,WHITE],[4.1,6.1,-1.2,0.5,0.8,0.8,INK],[4.1,6.1,0.5,0.5,0.8,0.8,INK],
  [5.2,1.4,-0.8,0.2,0.4,1.6,'#7a3a2a'],[4.2,2.2,1.6,0.8,0.6,0.2,'#ff9b8a']]; }
function w6mShell(){ const o='#e8903a',d='#a8582a',l='#ffc27a'; return [[-3.4,1.4,-2.2,6,5.4,4.4,o],[-4,2.2,-2.2,7.2,3.8,4.4,o],[-2.6,6.8,-2.2,4.4,0.8,4.4,o],[-3.4,1.6,-2.4,6,5,4.8,d],
  [-3,2.2,2.4,5.2,4.2,0.3,d],[-2.2,3,2.6,3.6,2.6,0.3,o],[-1.4,3.6,2.8,2,1.4,0.3,l],[-0.8,4,2.95,0.8,0.6,0.2,d],[-3.8,2.6,-1.6,0.5,3,3.2,l],[-2.2,7.2,-1.4,3,0.4,2.8,l]]; }
function w6mFly(){ return [[-0.8,-0.5,-0.6,1.6,1,1.2,'#8fe04a'],[0.6,-0.3,-0.4,0.6,0.7,0.8,'#5fbf3a'],[0.9,0,-0.45,0.25,0.3,0.2,INK],[0.9,0,0.25,0.25,0.3,0.2,INK],[-0.6,0.5,-0.8,1.1,0.15,0.6,'#e6fff6'],[-0.6,0.5,0.2,1.1,0.15,0.6,'#e6fff6']]; }
/* Podge the pea-pod: two halves on a stalk that part to show the peas, and a face across them */
function w6mPodStalk(){ return [[-0.5,0,-0.5,1,2.6,1,'#3f8f2a'],[-3,0,-1.2,2.6,0.6,2.4,'#4aa82e'],[0.6,0,-1,2.6,0.6,2.2,'#5fbf3a'],[-1.2,2.2,-1.2,2.4,0.8,2.4,'#4aa82e'],[-0.6,2.2,-0.6,1.2,5,1.2,'#c8f0a0'],
  [-0.4,3.2,0.6,0.8,0.8,0.6,'#9ae86a'],[-0.4,5,0.6,0.8,0.8,0.6,'#9ae86a'],[-0.4,6.8,0.6,0.8,0.8,0.6,'#9ae86a']]; }
function w6mPodHalf(sx){ const c=sx<0?'#7fd655':'#6fc44a', d='#4f9a32', b=[[0,0,-1.6,2.6,7.6,3.4,c],[0.4,7.6,-1.2,1.8,1.4,2.6,c],[0.8,9,-0.6,1,1,1.2,d],[0,-0.4,-1.2,2.2,0.6,2.6,d],[2.4,1,-1.4,0.3,6,3,shade(c,1.1)],
  [0.4,4.6,1.8,1.7,1.7,0.3,WHITE],[sx<0?0.6:1.2,4.8,2.05,0.7,1,0.2,INK],[0.3,6.6,1.8,2,0.5,0.3,d],[0.6,3,1.8,1.6,0.4,0.25,'#2a5a1a']];
  return sx<0?mirrored(b):b; }
function w6mPea(){ return [[-1.6,-1.6,-1.6,3.2,3.2,3.2,'#8fe05a'],[-1.9,-1.2,-1.2,3.8,2.4,2.4,'#7fd04a'],[-1,0.4,1.5,1.2,0.9,0.3,'#d4ffb0']]; }
/* shared monsters in this garden's colours: a bumblebee, a ladybird, a dandelion clock, a whirl of leaves, jam */
function w6mBumble(){ const y='#ffc928',k='#2a2018',f='#ffe680'; return [[-2.8,0.6,-2.8,5.6,4.8,5.6,y],[-3,1,-2.6,6,4,1.4,k],[-3,1,1.2,6,4,1,k],[-2.4,5.2,-2.2,4.8,0.8,4.4,f],[-2.4,0.6,2.4,4.8,4.4,1.6,y],
  ...eye(-2,2.6,3.9,1.6,1.6,0.8,0.9,0.7,0.3),...eye(0.4,2.6,3.9,1.6,1.6,0.8,0.9,0.1,0.3),[-0.8,1.4,4,1.6,0.5,0.3,k],[-0.4,1.6,-4.2,0.8,0.8,1.4,'#fff1d0'],
  [-1.4,5.6,2.4,0.4,1.6,0.4,k],[1,5.6,2.4,0.4,1.6,0.4,k],[-1.7,7.1,2.2,1,0.8,0.8,k],[0.7,7.1,2.2,1,0.8,0.8,k],[-3.2,2,-1,0.4,2,2,f],[2.8,2,-1,0.4,2,2,f]]; }
function w6mLadybird(){ const r='#e8322a',k='#1f1a1a',l='#ff6a5a'; const b=[[-3,0.8,-2.6,5.6,2.8,5.2,r],[-2.4,3.6,-2,4.4,0.9,4,r],[-0.2,0.8,-2.7,0.4,3.7,5.4,k],[2.6,0.8,-1.8,1.6,2.4,3.6,k],
  [3.4,1.6,1.8,0.9,1.1,0.2,WHITE],[3.7,1.8,1.95,0.4,0.6,0.15,INK],[2.8,1.6,1.8,0.6,1.1,0.2,WHITE],[-1.8,3.2,-1.4,1.3,1.3,1.3,l]];
  for(const q of [[-2.4,2.4,2.4],[-1.4,4.4,0.8],[1,4.4,-1],[1.4,2.4,2.4],[-2.4,2.4,-2.8],[1.2,2.6,-2.8]]) b.push([q[0],q[1],q[2],1.2,1.2,0.5,k]);
  for(const x of [-2.6,-0.6,1.4]) for(const z of [-2.4,1.8]) b.push([x,0,z,0.6,1.2,0.6,k]); return b; }
function w6mDandelionPuff(){ const w=WHITE,c='#f4f4e8', b=[[-2.6,1,-2.6,5.2,5.2,5.2,c],[-3.2,1.6,-1.8,6.4,4,3.6,w],[-1.8,1.6,-3.2,3.6,4,6.4,w],[-1.8,0.4,-1.8,3.6,6.4,3.6,w],
  [-1.5,3.4,2.6,1,1.2,0.15,INK],[0.5,3.4,2.6,1,1.2,0.15,INK],[-0.6,2.5,2.6,1.2,0.4,0.15,INK],[-2.4,2.6,2.6,0.8,0.5,0.1,'#ffb3c7'],[1.6,2.6,2.6,0.8,0.5,0.1,'#ffb3c7'],[-0.3,-2.4,-0.3,0.6,2.8,0.6,'#7cc244']];
  for(const q of [[-3.8,5,0],[3.2,5.2,0],[-0.4,7,0],[-3.6,1.2,0.4],[3,1.4,-0.4],[0,4,-3.8]]) b.push([q[0],q[1],q[2],0.7,0.7,0.7,'#fffaf0'],[q[0]+0.2,q[1]-0.6,q[2]+0.2,0.25,0.7,0.25,'#d8d0b0']);
  return b; }
function w6mLeafWhirl(){ return recolor(mWhirl(),{'#ffffff':'#eaf8e0','#d9f2ff':'#c8eab0','#a8dcff':'#9fd66a'}).concat([[-4.6,2,0,1.4,0.4,1,'#5fbf3a'],[3.6,4.6,-1,1.4,0.4,1,'#7fd655'],[-2,6.8,1,1.2,0.4,1,'#ffc928']]); }
function w6mJam(){ return mGloop('#d8324a','#9a1a30','#ff8a9a').concat([[-0.6,6.2,-0.6,1.2,0.5,1.2,'#5fbf3a'],[-0.2,6.6,-0.2,0.4,0.6,0.4,'#3f8f2a']]); }
/* Colonel Munch: a head in a tin helmet with a moustache to match, a chest with a medal on it, bristly green segments, a tail */
function w6mMunchHead(){ const g='#8fd64a',d='#6fb232',l='#b8ec7a',h='#7a8a62',hl='#97a77f',hd='#5a6a48',m='#efe6d6'; return [
  [-8,0,-7,16,11,14,g],[-9,1,-6,1.2,9,12,d],[-7,11,-6,14,1,12,l],[-6.8,0,6.8,13.6,2,0.5,d],
  [-9.6,10.6,-8.2,19.2,1.3,16.4,hd],[-7.4,11.9,-6.6,14.8,3.6,13.2,h],[-5.6,15.5,-5,11.2,1.2,10,hl],[-3,16.7,-3,6,0.6,6,hl],[-1.2,12.6,6.5,2.4,2.4,0.4,'#ffc928'],[-0.6,13.2,6.85,1.2,1.2,0.2,'#fff3a0'],[3.4,12.2,6.5,2,1.2,0.3,hd],
  ...eye(-7.2,5,7,3.6,3.8,1.7,2,0.2,0.6),...eye(-2.6,5,7,3.6,3.8,1.7,2,0.4,0.6),[-7.4,8.9,7.1,3.8,0.7,0.3,'#3a4a2a'],[-2.8,8.9,7.1,3.8,0.7,0.3,'#3a4a2a'],
  [-10.2,3.2,-4,3,1.6,8,m],[-11.6,2.4,-4.6,2,1.6,2.4,m],[-11.6,2.4,2.2,2,1.6,2.4,m],[-10.4,2,-2.6,1.6,1.2,5.2,'#d8ccb8'],[-9.8,4.6,-1,1.6,1.4,2,'#5a8a2a'],
  [-10.4,0,-4.2,2.4,1.8,1.6,'#4a6a22'],[-10.4,0,2.6,2.4,1.8,1.6,'#4a6a22'],[-6,3.2,7,2,1.2,0.3,'#ff9b8a'],[0.6,3.2,7,2,1.2,0.3,'#ff9b8a']]; }
function w6mMunchSeg(c){ const d=shade(c,0.82), k='#2a2a1a', y='#ffd23a', b=[[-5,0,-6,10,10,12,c],[-4,10,-5,8,1,10,shade(c,1.1)],[-5.2,4.2,-6.2,10.4,1.6,12.4,y],[-2,6.4,6.1,1.6,1.6,0.3,'#ff7a3a'],[-3,0,-6.6,2,1.6,13.2,d],[1,0,-6.6,2,1.6,13.2,d]];
  for(const z of [-4,-0.8,2.4]) b.push([-0.8,11,z,1.6,2.6,1.6,k],[-0.4,13.6,z+0.4,0.8,1.4,0.8,k]);
  for(const x of [-4,2.4]) b.push([x,7,6,1.4,1.4,1.6,k],[x+0.3,8.4,7,0.8,0.8,1.4,k]);
  return b; }
function w6mMunchChest(){ return w6mMunchSeg('#7fcf3a').concat([[-1.6,3,6.2,3.2,3,0.4,'#ffc928'],[-1,3.6,6.6,2,1.8,0.3,'#fff3a0'],[-1.2,6,6.2,1,2.2,0.4,'#e8322a'],[0.2,6,6.2,1,2.2,0.4,'#3a6ad0']]); }
function w6mMunchTail(){ return scaled(w6mMunchSeg('#8fd64a'),0.8).concat([[-3.6,2,-1,-1.6,2,2,'#6fb232']]); }
function w6mLeafBall(){ return [[-2.6,-2.6,-2.6,5.2,5.2,5.2,'#7fcf4a'],[-3,-1.6,-1.6,6,3.2,3.2,'#6fb232'],[-1.6,-3,-1.6,3.2,6,3.2,'#8fd65a'],[-1,1.4,2.4,2,1.2,0.6,'#b8ec7a'],[1.2,-1.6,2.4,1,1,0.5,'#4f9a32']]; }

/* ---------- the world's own monsters ---------- */
/* Trudge the snail: plods his beat and turns at ledges. Stomped, he goes into his shell, and for a while the shell is
   safe from every side and bounces whoever lands on it. A star, a dash, a roll or a fireball still sees him off. */
defEnemy('beanstalkSnail',{w:1,h:0.85, init(e){ e.vx=-0.75; e.hide=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w6snail',w6mSnail); u.shell=vmesh('w6shell',w6mShell); g.add(u.body,u.shell); return g; },
  touch(e){ const p=player, top=e.y+e.h;
    if(p.star>0||p.dash>0){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,top); return; }
    if(p.vy<0&&p.y>e.y+e.h*0.4&&!p.swim){ stompBounce(top); soundAt(e.x); if(e.hide<=0){ sfx.stomp(p.combo); comboScore(e.x,top); } else sfx.boing(0,2); e.hide=5; e.vx=e.vx||-0.75; return; }
    if(p.roll){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,top); return; }
    if(e.hide<=0) hurtPlayer(); },
  tick(e,dt){ if(e.hide>0){ e.hide-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; return; } if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData, h=e.hide>0; u.body.visible=!h; u.shell.position.y=h?-1.3*S8:0; m.rotation.y=e.vx>0?0:Math.PI;
    if(h){ m.rotation.z=e.hide<1?Math.sin(time*30)*0.06:0; m.scale.set(1,1,1); } else { m.rotation.z=0; const k=1+Math.sin(time*4+e.x)*0.05; m.scale.set(k,1/k,1); } }});
/* The greenfly: a knot of little green flies that drifts after the hero. Stomp it and it scatters; three seconds later
   it is back together where it began, and can be stomped again, which makes it a stepping stone in the air. */
const W6_FLIES=7;
defEnemy('beanstalkGreenfly',{w:1,h:0.9,stomp:true,fly:true, init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.ry=d.ry===undefined?1:d.ry; e.scat=0; },
  mesh(){ const g=new T.Group(); for(let i=0;i<W6_FLIES;i++) g.add(vmesh('w6fly',w6mFly)); return g; },
  box:e=>e.scat>0?null:[e.y,e.h],
  stomped(e){ e.scat=3; soundAt(e.x); sfx.buzz(); burst(e.x,e.y+0.5,'#8fe04a',8,4,0.08,0.4); },
  tick(e,dt){ if(e.scat>0){ e.scat-=dt; if(e.scat<=0){ e.scat=0; e.x=e.ox; e.y=e.oy; } return; }
    const p=player, tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx), ty=clamp(p.y+0.6,e.oy-e.ry,e.oy+e.ry); e.x+=clamp(tx-e.x,-1,1)*1.4*dt; e.y+=clamp(ty-e.y,-1,1)*1.1*dt; },
  anim(e,m,dt,time){ const s=e.scat, r=s>0?(s>2.4?(3-s)*6:s<0.5?s*5:9):0.42;
    m.position.set(s>0&&s<0.5?e.ox:e.x,s>0&&s<0.5?e.oy:e.y,0);
    m.children.forEach((f,i)=>{ const a=time*(5+i*0.7)+i*0.9; f.visible=r<8.5; f.position.set(Math.cos(a)*r,0.45+Math.sin(a*1.3+i)*r*0.7,Math.sin(a)*r*0.5); f.rotation.y=Math.cos(a)>0?Math.PI:0; f.rotation.z=Math.sin(time*40+i)*0.2; }); }});
/* Podge the pea-pod: stands on its stalk, and when the hero is near on its level it swells, opens and spits two peas
   straight along the ground, low enough to jump. Stomp it while it reloads. */
defEnemy('beanstalkPod',{w:0.9,h:1.15,stomp:true,solo:true, init(e){ e.st=0; e.stT=1+Math.random(); e.dir=-1; e.open=0; e.n=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.stalk=vmesh('w6podStalk',w6mPodStalk); u.l=vmesh('w6podL',()=>w6mPodHalf(-1)); u.r=vmesh('w6podR',()=>w6mPodHalf(1)); u.l.position.y=u.r.position.y=2*S8; g.add(u.stalk,u.l,u.r); return g; },
  tick(e,dt){ const p=player; walk(e,dt); e.stT-=dt;
    if(e.st===0){ e.open=Math.max(0,e.open-dt*3); e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&!p.dead&&!p.goal&&Math.abs(p.x-e.x)<9&&Math.abs(p.x-e.x)>1.4&&Math.abs(p.y-e.y)<2.2&&onScreen(e)){ e.st=1; e.stT=0.6; soundAt(e.x); sfx.fuse(); } }
    else if(e.st===1){ e.open=Math.min(1,e.open+dt*2.4); if(e.stT<=0){ e.st=2; e.stT=1; e.n=0; } }
    else { if(e.n<2&&e.stT<=1-e.n*0.55){ throwAt(e.x+e.dir*0.55,e.y+0.4,e.dir*6.4,0,w6mPea,'w6pea',{g:0,r:0.24,col:'#8fe05a',flat:true,life:2.3}); e.n++; if(onScreen(e,1)){ soundAt(e.x); sfx.spit(); } }
      if(e.stT<=0){ e.st=0; e.stT=2.2; } } },
  anim(e,m,dt,time){ const u=m.userData, o=e.open, k=e.st===1?1+(0.6-e.stT)*0.25:1;
    u.l.rotation.z=o*0.32; u.r.rotation.z=-o*0.32; u.l.position.x=-o*0.06; u.r.position.x=o*0.06; m.scale.set(k,1/Math.sqrt(k),k); m.rotation.y=e.dir*0.35; m.rotation.z=e.st===0?Math.sin(time*2+e.x)*0.05:0; }});

/* ---------- the boss ---------- */
/* Colonel Munch: a caterpillar as long as a bus, in a tin helmet. He humps along the floor toward the hero (his body
   bristles from end to end and is not to be touched), stops a few tiles off, puffs his cheeks and spits balls of
   chewed leaf, then rears up and crashes his head down a step further on: the crash sends a shockwave along the floor
   both ways, to be jumped. Then his head is on the floor and he sees stars: that is the moment to stomp it. Hit, he
   backs off down the arena and comes again. From halfway he spits three, and crashes twice before he is dizzy. */
const W6_SEGS=7;
function w6MunchSeg(e,i){ const k=i<3?[0.7,0.4,0.14][i]:0; return [e.x+1.55+i*1.15,e.y+e.lift*3.2*k]; }
function w6Spit(e){ const p=player, x=e.x-1.3, y=e.y+e.lift*3.2+1, T=0.8, tx=p.x+(Math.random()-0.5)*0.8, ty=p.y+0.4;
  throwAt(x,y,clamp((tx-x)/T,-11,1),(ty-y+13*T*T)/T,w6mLeafBall,'w6leafball',{r:0.42,col:'#8fd65a'}); soundAt(e.x); sfx.spit(); }
defBoss('munch','Colonel Munch','Colonel Munch has eaten his last leaf. The beanstalk is safe!',{
  init(e,d){ bossInit(e,d); e.w=2; e.h=1.5; e.st='hump'; e.stT=2.5; e.dir=-1; e.lift=0; e.ph=0; e.spits=0; e.slam=0; e.spiky=true; },
  box:e=>[e.y+e.lift*3.2,e.st==='dizzy'?1.15:1.5],
  mesh(){ const g=new T.Group(), u=g.userData; u.head=vmesh('w6munchHead',w6mMunchHead); g.add(u.head); u.seg=[];
    for(let i=0;i<W6_SEGS;i++){ const s=i===0?vmesh('w6munchChest',w6mMunchChest):i===W6_SEGS-1?vmesh('w6munchTail',w6mMunchTail):vmesh('w6munchSeg'+(i%2),()=>w6mMunchSeg(i%2?'#8fd64a':'#7fcf3a')); g.add(s); u.seg.push(s); }
    return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.vx=0;
    if(e.st==='walk') e.st='hump';
    if(e.st==='hump'){ e.ph+=dt*(6+rage*3); e.lift=0; e.vx=-(2.3+rage*1.5)*(0.3+0.9*Math.max(0,Math.sin(e.ph)));
      if(e.x-p.x<5.6||e.stT<=0||e.x<=e.x0+0.05){ e.st='aim'; e.stT=0.6; e.spits=rage>=0.5?3:2; soundAt(e.x); sfx.chomp(); } }
    else if(e.st==='aim'){ if(e.stT<=0){ w6Spit(e); e.spits--; if(e.spits>0) e.stT=0.5; else { e.st='rear'; e.stT=0.95-rage*0.2; e.slam=0; soundAt(e.x); sfx.croak(); } } }
    else if(e.st==='rear'){ e.lift=Math.min(1,e.lift+dt*2.6); if(e.stT<=0) e.st='crash'; }
    else if(e.st==='crash'){ e.vx=-9; e.lift=Math.max(0,e.lift-dt*7);
      if(e.lift<=0){ e.vx=0; e.slam++; shockwave(e.x-0.3,e.y); shake(0.35); jolt(0.012); soundAt(e.x); sfx.clonk(); dust(e.x-1,e.y,4,-1); dust(e.x+1,e.y,4,1); burst(e.x-1,e.y+0.4,'#7fcf4a',6,4,0.12,0.5);
        if(rage>=0.5&&e.slam<2){ e.st='rear'; e.stT=0.6; } else { e.st='dizzy'; e.stT=2.6-rage*0.7; } } }
    else if(e.st==='dizzy'){ if(e.stT<=0){ e.st='back'; e.stT=0.45; } }
    else if(e.st==='back'){ e.vx=5.5; e.lift=0; if(e.stT<=0||e.x>=e.x1-0.05){ e.st='hump'; e.stT=3; } }
    e.spiky=e.st!=='dizzy';
    bossMove(e,dt);
    /* the body: bristles from end to end */
    if(!p.dead&&e.inv<0.6) for(let i=0;i<W6_SEGS;i++){ const s=w6MunchSeg(e,i); if(Math.abs(p.x-s[0])<0.6+p.w/2-0.06&&p.y<s[1]+1.4&&p.y+p.h>s[1]+0.05){ hurtPlayer(); break; } } },
  hurt(e){ if(e.hp>0){ e.st='back'; e.stT=1.25; e.lift=0; } },
  anim(e,m,dt,time){ const u=m.userData, hump=e.st==='hump', sw=e.st==='aim'?1+Math.min(1,(0.6-e.stT)*2.5)*0.14:1;
    u.head.position.set(0,e.lift*3.2+(hump?Math.max(0,Math.sin(e.ph+0.9))*0.2:0),0);
    u.head.rotation.z=e.st==='dizzy'?Math.sin(time*5)*0.1:-e.lift*0.45; u.head.scale.set(sw,sw,sw);
    for(let i=0;i<W6_SEGS;i++){ const s=u.seg[i], q=w6MunchSeg(e,i), h=hump?Math.max(0,Math.sin(e.ph-(i+1)*0.9))*0.5:0;
      s.position.set(q[0]-e.x,q[1]-e.y+h,0); s.rotation.z=Math.sin(time*3+i)*0.04+(i<2?-e.lift*0.3:0); }
    if(e.st==='dizzy') bossStars(e,time); bossBlink(e,m,time); }});

/* one-way ledges are leaves: a midrib, veins, and a ragged edge */
SEMI_LOOKS.beanstalk=function(g,part){ const c='#5fbf3a',l='#8fdc5a',d='#3f8f2a',v='#a8e07a';
  PX(g,c,0,0,16,16);
  if(part===0){ PX(g,v,0,7,16,2); for(let x=1;x<16;x+=4){ PX(g,l,x,5,2,1); PX(g,l,x+1,4,2,1); PX(g,l,x,10,2,1); PX(g,l,x+1,11,2,1); } PX(g,d,0,0,16,1); PX(g,d,0,15,16,1); return; }
  PX(g,l,0,0,16,1); PX(g,d,0,5,16,3); for(let x=0;x<16;x+=4) PX(g,d,x+2,4,2,1); PX(g,v,0,2,16,1);
  if(part===2){ PX(g,INK,5,1,1,2); PX(g,INK,10,1,1,2); PX(g,INK,6,3,4,1); } };
SEMI_UNDER.beanstalk='#3f8f2a';

/* ---------- the far view ---------- */
/* the beanstalk, or one of its cousins: a twisting stalk of boxes from y0 to y1 with leaves off it, in tiles */
function w6Stalk(S,R,x,z,y0,y1,r,near){ const far=S.far, c=['#4f9a32','#5fae3a','#46902e'];
  let k=0; for(let y=y0;y<y1;y+=1.6,k++){ const dx=Math.sin(y*0.12+x)*r*0.7; far.push([x+dx-r/2,y,z-r/2,r,1.75,r,c[k%3]]); if(k%3===0) far.push([x+dx-r/2-0.25,y+0.6,z-r/2+0.3,0.3,0.5,r-0.6,'#7fcf4a']);
    if(k%4===2){ const s=r*(near?0.2+R()*0.08:0.4+R()*0.15), side=(k>>2)%2?1:-1, lx=x+dx+side*r/2+(side<0?-s*11:0), ly=y+0.6;
      for(const b of w6dLeaf(R,s)) far.push([side<0?lx+s*11-b[0]-b[3]:lx+b[0],ly+b[1],z+b[2]-(near?0.8:0),b[3],b[4],b[5],b[6]]); }
    if(k%5===1&&r>1.5) far.push([x+dx+r/2,y+0.3,z-0.2,1.4,0.35,0.35,'#7fcf4a'],[x+dx+r/2+1.2,y+0.3,z-0.2,0.35,1.2,0.35,'#7fcf4a']); } }
/* the giant's cottage, a long way back: brick, a window with a light in it, a roof, a chimney */
function w6Cottage(S,x,z,w,h,lit){ const far=S.far;
  far.push([x-w/2,-3,z-10,w,h,10,'#c9785a'],[x-w/2-1,h-3,z-11,w+2,1.2,12,'#8a4a3a']);
  for(let k=0;k<6;k++){ const s=w+2-k*(w/6); far.push([x-s/2,h-1.8+k*2.4,z-11+k*1.5,s,2.4,12-k*3,k%2?'#6a4a5a':'#5a3a4a']); }
  far.push([x+w*0.22,h+6,z-6,3.4,9,3.4,'#a8604a'],[x+w*0.22-0.4,h+15,z-6.4,4.2,1,4.2,'#8a4a3a']);
  for(const wx of [-w*0.3,w*0.12]){ far.push([wx+x-4.4,h*0.35-0.4,z+0.05,8.8,8.8,0.4,'#f4ece0']); (lit?S.glowFar:far).push([wx+x-4,h*0.35,z+0.3,8,8,0.2,lit?'#ffd27a':'#9fc8e0']); far.push([wx+x-0.3,h*0.35,z+0.5,0.6,8,0.3,'#f4ece0'],[wx+x-4,h*0.35+3.7,z+0.5,8,0.6,0.3,'#f4ece0']); }
  far.push([x-3,-3,z+0.05,6,h*0.55,0.4,'#4a7a3a'],[x+1.6,h*0.25-3,z+0.5,0.8,0.8,0.3,'#ffc928']);
  for(let k=0;k<4;k++) S.soft.push([x+w*0.22+k*1.6-1,h+16.5+k*2.4,z-5,2.4+k,2,2.4+k,'#e8e4ea']); }
/* the kitchen garden: hedges and hills, the cottage, a greenhouse, a beanstalk in the distance, the fence, and on the
   bed behind the lane the giant's own vegetables, canes and tools */
function w6GardenView(S,R,top){ const W=S.W, far=S.far, lit=!!TH.lit, base=0;
  for(let x=-80;x<W+80;x+=26+R()*30) hill(far,x,6+R()*10,-70-R()*30,22+R()*20,pick(R,['#5aa84a','#4f9a42','#62b052']),R,false);
  for(let i=0;i<Math.max(1,Math.round(W/170));i++) w6Cottage(S,W*(0.18+0.64*R())+i*40,-58-R()*8,26+R()*6,20+R()*4,lit);
  { const x=W*(0.65+R()*0.25); w6Stalk(S,R,x,-88,-3,(top||0)+70,3.2,false); for(let k=0;k<9;k++) S.soft.push([x-9+R()*14,(top||0)+64+R()*7,-90-R()*4,7+R()*5,3+R()*2,5,k%2?'#ffffff':'#eef4fb']); }
  /* hedge and greenhouse */
  for(let x=-40;x<W+40;x+=9+R()*5){ const h=5+R()*2.5; far.push([x,base-2,-52,9.4,h,5,'#3f8a3a'],[x+0.5,base-2+h,-51.6,8.4,1,4.2,'#4a9a42']); }
  for(let i=0;i<Math.max(1,Math.round(W/120));i++){ const x=W*(0.1+0.8*R()), z=-34, w=16, h=11;
    far.push([x-w/2,base-2,z-6,w,1.2,6,'#c9b49a']); for(let k=0;k<=4;k++) far.push([x-w/2+k*w/4-0.2,base-0.8,z-0.3,0.4,h,0.4,'#f4f4ee']);
    S.soft.push([x-w/2,base-0.8,z-6,w,h,6,'#7fb8a8']); far.push([x-w/2-0.3,base-0.8+h,z-6.3,w+0.6,0.4,6.6,'#f4f4ee'],[x-w/2,base-0.8+h,z-4,w,2.6,0.3,'#e4f4ec']); }
  /* the lawn, and stretches of fence as tall as a house to the hero */
  far.push([-60,-3,-60,W+120,4.7,52,'#5fae3a']);
  for(let x=-30;x<W+30;){ const run=18+R()*26;
    for(let q=x;q<x+run;q+=2.4){ const h=17+((q*7)|0)%2*0.9; far.push([q,base-2,-44,2.1,h,0.5,((q/2.4)|0)%2?'#c9a46a':'#bf9a5e'],[q+0.5,base-2+h,-44,1.1,0.7,0.5,'#d8b47a']); }
    far.push([x,base+3,-43.5,run,1,0.4,'#a8844e'],[x,base+10,-43.5,run,1,0.4,'#a8844e']); x+=run+16+R()*30; }
  for(let x=-20;x<W+20;x+=12+R()*14) put(S.flora,scaled(w6dSunflower(R),3.4),x*8,(base-1.4)*8,(-28-R()*8)*8,0.12);
  for(let x=-20;x<W+20;x+=18+R()*20) put(S.flora,scaled(w6dCanes(R),3.4),x*8,(base-1.4)*8,(-24-R()*6)*8,0.1);
  /* the raised bed behind the lane, and what grows in it, giant-sized */
  far.push([-40,-3,-17,W+80,5,10,'#5a3a24'],[-40,-3,-7.4,W+80,5.2,0.5,'#b8935a'],[-40,-3,-17.4,W+80,5.2,0.5,'#a8844e']);
  for(let x=-40;x<W+40;x+=1.6) far.push([x,2,-16.6+R()*0.4,0.8,0.15,9,'#4f3322']);
  const hutX=S.L.goal?S.L.goal.x+HUT_DX+2:-999;
  for(let x=-16;x<W+16;x+=6+R()*7){ const z=(-11-R()*4)*8, q=R(), y=2*8; if(Math.abs(x-hutX)<10) continue;
    if(q<0.32) put(S.near,scaled(w6dCabbage(R),3.8),x*8,y,z);
    else if(q<0.44) put(S.near,scaled(w6dPumpkin(),3.6),x*8,y,z);
    else if(q<0.56) put(S.near,scaled(w6dLettuce(R),4.4),x*8,y,z);
    else if(q<0.66) put(S.near,scaled(w6dCan(),3),x*8,y,z);
    else if(q<0.76) put(S.near,scaled(w6dPot(pick(R,['#ff3a5a','#ff7aa8','#ffffff'])),3.4),x*8,y,z);
    else if(q<0.9) put(S.flora,scaled(w6dCarrot(R),4.4),x*8,y,z,0.3);
    else put(S.near,scaled(w6dPacket(R),3.8),x*8,y,z); } }
/* the stalk behind the lane, for the levels that climb it */
function w6StalkLane(S,R){ const W=S.W, H=S.H; for(let x=10+R()*20;x<W;x+=40+R()*30) w6Stalk(S,R,x,-9-R()*3,-3,H+8,3.4+R()*0.8,true); }
/* the sky: a sea of cloud below, towers of cloud, beanstalk tops poking through it, and a balloon going over */
function w6CloudSea(S,R,y,cols){ const W=S.W;
  /* rows of puffs, each row a little higher and paler than the one in front, so the sea reads as a floor of cloud */
  [[-12,0],[-22,1],[-34,2],[-50,3],[-70,4],[-96,5]].forEach(([z,k])=>{ const c=cols[Math.min(cols.length-1,k)], c2=mixc(c,'#ffffff',0.12), yy=y+k*0.6;
    for(let x=-70;x<W+70;){ const w=5+R()*6, h=1+R()*2.2, zz=z-1-R()*3; S.soft.push([x,yy-3,zz-2,w,3+h*0.4,4,c],[x+w*0.15,yy-1,zz-1.6,w*0.7,1+h,3.2,c2],[x+w*0.3+R()*w*0.2,yy+h*0.6,zz-1.2,w*0.35,0.6+h*0.6,2.4,mixc(c2,'#ffffff',0.1)]); x+=w*(0.6+R()*0.3); } });
  for(let x=-60;x<W+60;x+=40+R()*40){ const z=-66-R()*30, n=3+((R()*4)|0); for(let k=0;k<n;k++){ const s=10-k*1.5+R()*2; S.soft.push([x-s/2+R()*3,y+k*2.8,z-s/2,s,3.2,s,mixc(cols[cols.length-1],'#ffffff',k*0.06)]); } } }
function w6Balloon(S,R,y){ const W=S.W, g=new T.Group(), c=pick(R,['#ff5a5a','#ffc928','#7a6ad0']);
  const m=new T.Mesh(geo('w6balloon'+c,()=>{ const b=[]; for(let k=0;k<8;k++){ const s=[6,9,11,12,12,11,9,6][k]; b.push([-s/2,10+k*2,-s/2,s,2,s,k%2?c:'#ffffff']); } b.push([-0.2,4,-0.2,0.4,6,0.4,'#7a5232'],[-3,0,-3,0.3,10.4,0.3,'#7a5232'],[2.7,0,2.7,0.3,10.4,0.3,'#7a5232'],[-2.4,0,-2.4,4.8,3.6,4.8,'#b8935a'],[-2.6,3.4,-2.6,5.2,0.5,5.2,'#8a6a3a']); return b; },1),MAT.vox);
  const x0=R()*W, z=-30-R()*20, sp=0.6+R()*0.4; m.scale.setScalar(0.35); world.add(m);
  critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%(W+80))-40,y+Math.sin(time*0.4)*1.5,z); m.rotation.y=Math.sin(time*0.2)*0.3; }}); }
/* butterflies, bees and birds, for the scenery to move about */
function w6Butterflies(S,R,y0,y1){ const W=S.W;
  for(let i=0;i<Math.ceil(W/30);i++){ const c=pick(R,['#ffe14d','#ffffff','#ff9a3d','#7fdcff','#ff8fc7']), g=new T.Group(), wl=new T.Mesh(geo('w6flutL'+c,()=>[[-3,-1.4,-0.1,3,2.8,0.2,c],[-2,-0.8,0.1,1.4,1.4,0.1,shade(c,0.75)]]),MAT.vox), wr=new T.Mesh(geo('w6flutR'+c,()=>[[0,-1.4,-0.1,3,2.8,0.2,c],[0.6,-0.8,0.1,1.4,1.4,0.1,shade(c,0.75)]]),MAT.vox);
    g.add(wl,wr); const x0=R()*W, yy=y0+R()*(y1-y0), z=-1.8-R()*3, ph=R()*9, sp=0.5+R()*0.5; g.position.set(x0,yy,z); g.scale.setScalar(0.5); world.add(g);
    critters.push({tick(dt,time){ g.position.x=x0+Math.sin(time*sp+ph)*3; g.position.y=yy+Math.sin(time*sp*2.3+ph)*0.6; g.rotation.y=Math.cos(time*sp+ph)>0?0.5:-0.5; const f=Math.sin(time*16+ph)*1.1; wl.rotation.y=f; wr.rotation.y=-f; }}); } }
function w6Birds(S,R,y0,y1){ const W=S.W;
  for(let i=0;i<Math.ceil(W/50)+1;i++){ const g=new T.Group(), body=new T.Mesh(geo('w6bird',()=>[[-2,-1,-1,4,2,2,'#5a4a6a'],[2,-0.4,-0.4,1.4,0.8,0.8,'#ffb02e']]),MAT.vox),
      wl=new T.Mesh(geo('w6birdL',()=>[[-4,0,-1,4,0.4,2,'#4a3a5a']]),MAT.vox), wr=new T.Mesh(geo('w6birdR',()=>[[0,0,-1,4,0.4,2,'#4a3a5a']]),MAT.vox);
    wl.position.x=-0.2; wr.position.x=0.2; g.add(body,wl,wr); const x0=R()*W, yy=y0+R()*(y1-y0), z=-14-R()*20, rad=4+R()*6, sp=0.3+R()*0.2, ph=R()*6.28; g.scale.setScalar(0.9); world.add(g);
    critters.push({tick(dt,time){ const a=time*sp+ph, f=Math.sin(time*6+ph)*0.7; g.position.set(x0+Math.cos(a)*rad,yy+Math.sin(a*0.7)*1.2,z+Math.sin(a)*rad*0.3); g.rotation.y=Math.atan2(-Math.sin(a),0.3*Math.cos(a)); wl.rotation.z=f; wr.rotation.z=-f; }}); } }

THEMES.beanstalk={ music:'beanstalk', air:'birds', w6v:'garden',
  sky:['#5aa8f0','#bfe4ff','#fff2d6'], skyMid:0.5, glowCol:0xfff1c8, sunGlow:0.85, cloud:0.45, cloudShade:'#dfe8f4', cloudY:0.7, spokes:0.3,
  fog:0xe6f0e0, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xc8d8b0, hemiI:0.62, sunI:0.72, sunCol:0xfff4dc, sunDir:[-0.45,0.76,0.5],
  top:'#6fcf4a', topS:['#7fd85a','#62c23f','#86dc62','#9ae878'], dirt:'#7a5232', dirtS:['#6a4428','#8a6040','#5f3c24'], cap:'#6fcf4a', capL:'#a8ec7a', capD:'#3f9a32',
  brick:['#d9774a','#a04a2a','#f2a878'], hard:['#c9a46a','#ecd29a','#8a6a3a'], pipe:['#5fbf4a','#b4ee8a','#2f8a2a','#173f14'],
  semi:'beanstalk', plat:['#7fcf4a','#3f8a2e'], dust:'#e8dcc0', back:-6, fringe:['#7fd85a','#5fbf3a','#ffe14d','#a8ec7a'],
  liquid:{kind:'water',a:'#3a9ab8',b:'#e6fbff',op:0.8,far:60,mirror:0.5}, pool:{kind:'water',a:'#48a8c8',b:'#eafcff',op:0.6},
  bounce:{kind:'cap',cols:['#e8443a','#ff8a7a','#a82a24']}, bounceCol:'#ffe0d8', sticky:['#c99a2e','#f2d27a','#8a5a12'], stickyCol:'#d8a840',
  geyser:['#a8e4ff','#f2fdff'], scale:['#d9774a','#9a4a2a'], heapCol:'#6a4428', crack:['#b9a68a','#e0d2b8','#857560'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.15, rays:0.3, grade:{shadow:[0.97,0.98,1.04],high:[1.04,1.02,0.96]},
  skins:{buzz:w6mBumble,skitter:w6mLadybird,puff:w6mDandelionPuff,whirl:w6mLeafWhirl,gloop:w6mJam},
  stackCols:['#ff8a2e','#ffc928','#7fd655'],
  looks:[null,
    /* 2: up the beanstalk, at noon: the ground is stalk, the pits are the long drop to the garden */
    {w6v:'stalk',back:-3,sky:['#2f86e8','#8fcaf8','#e6f6ff'],fog:0xdcecf6,fogNear:22,fogFar:170,sunDir:[-0.35,0.84,0.45],sunI:0.78,cloud:0.55,cloudY:0.5,
      top:'#8fdc5a',topS:['#9ae66a','#7fd04a','#a8ec7a','#86d856'],dirt:'#3f8a2a',dirtS:['#36802a','#4a9a32','#2f7a22'],cap:'#8fdc5a',capL:'#c8f4a0',capD:'#2f7a22',fringe:['#a8ec7a','#7fd655','#ff3a2a'],
      liquid:{kind:'void'},grade:{shadow:[0.96,0.98,1.06],high:[1.04,1.02,0.97]}},
    /* 3: the hosepipe beds, in the golden afternoon */
    {sky:['#3f78d0','#e8c898','#ffb878'],skyMid:0.46,fog:0xf0caa0,sunCol:0xffcf98,hemiSky:0xffe8cc,hemiGround:0xc8a880,sunDir:[-0.7,0.42,0.5],glowCol:0xffc070,sunGlow:1,disc:['#ffc23a','#ffe08a','#c8700a'],rays:0.5,
      cloudCol:'#fff0d8',cloudShade:'#f0b890',liquid:{kind:'water',a:'#4a90b0',b:'#ffe8c0',op:0.8,far:60,mirror:0.5},grade:{shadow:[1.0,0.95,1.02],high:[1.08,1.01,0.92]}},
    /* 4: above the clouds at sunset: the ground is cloud, and so are the ledges */
    {w6v:'cloud',sky:['#4a3d9a','#f0806a','#ffd89a'],skyMid:0.42,fog:0xf0b0a0,fogNear:24,fogFar:170,sunCol:0xffc49a,hemiSky:0xffe0d0,hemiGround:0xb89aa8,hemiI:0.6,sunI:0.62,glowCol:0xff9060,sunGlow:1,sunDir:[-0.66,0.42,0.5],
      disc:['#ff9a3d','#ffd27a','#b3520f'],cloud:0.5,cloudCol:'#ffe0c8',cloudShade:'#e08a90',cloudY:0.45,rays:0.5,stars:0.25,
      top:'#fbf6ff',topS:['#f4f0ff','#ffffff','#eee8fc','#f8f4ff'],dirt:'#d8d4f0',dirtS:['#cfc8ec','#e2def6','#c4bce4'],cap:'#ffffff',capL:'#ffffff',capD:'#c4cfe6',fringe:null,semi:'cloud',lip:false,
      liquid:{kind:'void'},grade:{shadow:[1.0,0.92,1.08],high:[1.08,0.99,0.92]}},
    /* 5: the cabbage patch at the top, by moonlight */
    {w6v:'night',lit:true,sky:['#141a46','#3a3a7a','#a87a9a'],skyMid:0.45,fog:0x6a6a9a,fogNear:20,fogFar:150,sunCol:0xc8d0ff,hemiSky:0xb8c4ff,hemiGround:0x6a6088,hemiI:0.62,sunI:0.55,glowCol:0xc0c8ff,sunGlow:0.6,sunDir:[-0.5,0.62,0.5],
      disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.3,cloudCol:'#8a8ac0',cloudShade:'#4a4a80',stars:0.85,shoot:1,rays:0.2,spokes:0,
      top:'#5fb23f',topS:['#6abe48','#58a83a','#72c652','#62b444'],dirt:'#5a3c2a',dirtS:['#4f3424','#664632','#4a3020'],cap:'#5fb23f',capL:'#8fd66a',capD:'#2f7a22',
      liquid:{kind:'void'},grade:{shadow:[0.92,0.95,1.12],high:[1.04,1.0,1.02]}}],
  /* the far view, as the level is: the garden, the stalk, the clouds, or the top at night */
  scenery(S,R){ const W=S.W, H=S.H, v=TH.w6v||'garden', tall=H>24;
    if(v==='garden'||v==='stalk'){ w6GardenView(S,R,tall?H:0); if(v==='stalk') w6StalkLane(S,R); }
    else { const night=v==='night';
      w6CloudSea(S,R,-2,night?['#262650','#2c2c5c','#343468','#3c3c72','#44447c','#4c4c86']:['#f8d8d8','#f4c8cc','#eebcc8','#e8b4c8','#e0acc8','#d8a8c8']);
      for(let x=-40;x<W+40;x+=20+R()*30) w6Stalk(S,R,x,-36-R()*50,-6,8+R()*(tall?H:14),2+R()*1.2,false);
      if(tall) w6StalkLane(S,R);
      if(night){ for(let x=-10;x<W+10;x+=9+R()*9) put(S.near,scaled(w6dCabbage(R,R()<0.5),2.2),x*8,-2*8,(-9-R()*6)*8);
        S.addWeather('firefly',{n:30,cols:['#fff3a0','#d4ff9a']}); }
      else { w6Balloon(S,R,tall?H*0.5:10); w6Balloon(S,R,tall?H*0.8:14); } }
    for(let x=-50;x<W+50;x+=12+R()*12) S.addCloud(x,(tall?R()*H:0)+9+R()*8,-34-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,tall?H*0.7:14.5);
    if(v==='garden'){ S.addWeather('petal',{n:36,size:[0.1,0.1],vel:[0.35,0.2,0],spin:0.3,cols:['#ffffff','#f6f6ea']}); w6Butterflies(S,R,3,8); }
    else if(v==='stalk'){ S.addWeather('leaf',{n:30,cols:['#7fd655','#5fbf3a','#a8ec7a']}); w6Butterflies(S,R,3,H-4); w6Birds(S,R,10,H+4); }
    else if(v==='cloud'){ S.addWeather('petal',{n:30,size:[0.1,0.1],vel:[0.3,0.25,0],spin:0.3,cols:['#ffffff','#ffe8e0']}); w6Birds(S,R,6,H); }
    for(let x=10;x<W;x+=14+R()*16) S.addShaft(x,(tall?R()*(H-8):0)+5+R()*3,-3.5-R()*2,2.2+R()*2,9,v==='night'?'#c8d0ff':v==='cloud'?'#ffc49a':'#fff1c8',-0.42); },
  /* on the ground: in the garden, vegetables and pots and canes; on the stalk, tendrils and bean flowers; on the cloud,
     tufts and dandelions; at the top, the Colonel's cabbages (some of them half eaten) and lanterns */
  decor(S,D,R){ const r=R(), y=D.ty*8, v=TH.w6v||'garden';
    if(D.wet) return;
    if(v==='stalk'){
      if(r<0.18) put(S.flora,w6dTendril(R),D.jx(),y,D.zb(1.3,4.4),1);
      else if(r<0.3) put(S.flora,w6dBeanFlower(),D.jx(),y,D.zb(1.3,4.4),1);
      else if(r<0.36&&D.free(3)) put(S.near,scaled(w6dPot('#ff3a5a'),0.8),D.jx(),y,D.zb(1.6,4));
      else if(r<0.44) put(S.flora,scaled(w6dLeaf(R,0.5),1),D.jx()-3,y+1,D.zb(1.6,3.6),0.8);
      if(R()<0.16) put(S.flora,scaled(w6dTendril(R),0.6),D.jx(),y,D.zf(),1);
      return; }
    if(v==='cloud'){
      if(r<0.3){ const x=D.jx()/8, z=D.zb(1.6,4.6)/8; for(const b of w6dCloudTuft(R)) S.soft.push([x+b[0]/8,D.ty-0.15+b[1]/8,z+b[2]/8,b[3]/8,b[4]/8,b[5]/8,'#fff4f6']); }
      else if(r<0.42) put(S.flora,w6dDandelion(),D.jx(),y,D.zb(1.3,4.6),1);
      else if(r<0.48) put(S.flora,w6dTendril(R),D.jx(),y,D.zb(1.3,4.4),1);
      if(R()<0.2){ const x=D.jx()/8, z=D.zf()/8; for(const b of w6dCloudTuft(R)) S.soft.push([x+b[0]/16,D.ty-0.15+b[1]/16,z+b[2]/16,b[3]/16,b[4]/16,b[5]/16,'#fff8fa']); }
      return; }
    if(v==='night'){
      if(r<0.1&&D.free(3)&&D.open) put(S.near,w6dCabbage(R,R()<0.6),D.jx(),y,D.zb(2.4,4.6));
      else if(r<0.17&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,3.4); put(S.near,w6dLantern(),x,y,z); S.glow.push([x+0.9,y+4,z-1.1,2.4,2.6,2.2,'#ffc860']); lamps.push({x:x/8+0.25,y:D.ty+0.6,z:z/8,col:0xffb060,power:1.3,reach:7}); }
      else if(r<0.3) put(S.near,w6dLettuce(R),D.jx(),y,D.zb(1.3,4.6));
      else if(r<0.42) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d','#b58cff'])),D.jx(),y,D.zb(1.2,5),1.2);
      else if(r<0.5) put(S.flora,w6dCarrot(R),D.jx(),y,D.zb(1.3,4.6),0.6);
      if(R()<0.14) put(S.flora,dFlower('#ffffff'),D.jx(),y,D.zf(),1);
      return; }
    if(r<0.05&&D.free(4)&&D.open) put(S.near,w6dCabbage(R),D.jx(),y,D.zb(2.6,4.8));
    else if(r<0.085&&D.free(5)&&D.open) put(S.flora,w6dSunflower(R),D.jx(),y,D.zb(2,4.8),0.25);
    else if(r<0.115&&D.free(5)&&D.open) put(S.flora,w6dCanes(R),D.jx(),y,D.zb(2.8,4.6),0.25);
    else if(r<0.15&&D.free(3)&&D.open) put(S.near,w6dPot(pick(R,['#ff3a5a','#ff7aa8','#ffffff','#b58cff'])),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.165&&D.free(3)&&D.open) put(S.near,w6dCan(),D.jx(),y,D.zb(2,4.4));
    else if(r<0.18&&D.free(3)&&D.open) put(S.near,w6dBarrow(),D.jx(),y,D.zb(2.4,4.4));
    else if(r<0.186&&D.free(3)&&D.open) put(S.near,w6dGnome(),D.jx(),y,D.zb(1.6,4));
    else if(r<0.23) put(S.near,w6dPacket(R),D.jx(),y,D.zb(1.3,4.6));
    else if(r<0.31) put(S.flora,w6dCarrot(R),D.jx(),y,D.zb(1.3,4.8),0.6);
    else if(r<0.38) put(S.near,w6dLettuce(R),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.5) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffe14d','#ffffff','#ff5a3a'])),D.jx(),y,D.zb(1.2,5.2),1.2);
    else if(r<0.56) put(S.near,dRock(pick(R,['#c4bfb0','#aaa596'])),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.12) put(S.flora,dFlower(pick(R,['#ffffff','#ffe14d'])),D.jx(),y,D.zf(),1);
    else if(f<0.2) put(S.near,scaled(dRock('#b8b0a0'),0.5),D.jx(),y,D.zf()); }
};

/* ---------- the levels ---------- */
/* 6-1: the kitchen garden. A first walk among the giant's vegetables, meeting the garden's creatures one at a time:
   Trudge the snail, mushroom caps, a pond, Dugg the mole, Buzzby the bumblebee, a pair of hanging pots, Gloop the jam.
   After the checkpoint, each again with a twist; a cap in the pond to pound for the second twinkle, and a pipe down
   to the root cellar for the third. */
function w6l1(){
  const B=LevelBuilder(258,'beanstalk',18);
  B.room(0,229).room(232,257,0,17,true);
  B.ground(0,48).ground(54,229);
  B.coins(6,3,3).row(10,5,'?M?');
  B.sign(15,'Trudge the snail hides in his shell when stomped. The shell is safe, and good to bounce on.').enemy('beanstalkSnail',22);
  B.row(25,5,'B?B');
  /* the first caps: a hop gets nowhere, a held bounce gets the leaf and its twinkle */
  B.sign(29,'Mushroom caps are bouncy. Hold {jump} as you land on one to bounce high.');
  B.row(33,2,'JJ').coinCol(33,5,3).coinCol(34,5,3).row(36,9,'=====').coins(36,10,3).twinkle(40,10);
  B.arc(44,4,5).arc(49,5,5);
  B.sign(57,'Dugg the mole! Up he pops to throw a clod. Stomp him while he is up.').enemy('dugg',65).coins(61,3,3);
  B.row(69,5,'?B?');
  B.sign(73,'Buzzby the bee shivers, then dives at where you were. Step aside!').enemy('buzz',80,7).coins(78,3,4);
  /* a cane far taller than a jump, with something on top for whoever can scramble up a single wall */
  B.fill(85,5,85,12,HARD).coins(85,13,1).row(85,16,'L');
  /* two pots on one rope, up to the bed of jam */
  B.sign(89,'Two pots on one rope. Stand on one to sink it, and the other one rises.');
  B.scales(92,4,96,4,3,2.5).ground(102,118,9);
  B.sign(104,'Gloop is a blob of jam. Stomp him and he splits into two quick little ones.',9).enemy('gloop',113,9).row(108,12,'?F?');
  B.checkpoint(124);
  /* a cap on its own: pound it for the second twinkle */
  B.sign(128,'Press {down} in the air to ground pound. Pound a cap and up you go!');
  B.row(135,2,'J').coinCol(135,6,4).twinkle(135,14);
  B.row(142,5,'B?B').enemy('dugg',147).enemy('beanstalkSnail',151).enemy('dugg',155).coins(150,7,3);
  /* a shed of crates with a door of cracked stone: only a roll or a dash goes in */
  B.fill(158,2,158,3,CRACK).fill(158,4,162,4,HARD).fill(162,2,162,3,HARD).coinBox(159,2,161,3).row(160,8,'?');
  B.enemy('buzz',168,8).enemy('beanstalkSnail',170);
  B.warp(175,2,'in').row(181,5,'?M?').enemy('gloop',184).enemy('buzz',186,8).warp(189,3,'out',true);
  B.stairs(195,5).fill(200,2,200,6,HARD);
  B.goal(207);
  /* the root cellar: a cap to bounce, a leaf to land on, the third twinkle */
  B.fill(230,2,231,17,GROUND).fill(232,2,232,17,HARD).fill(257,2,257,17,HARD).ground(230,257);
  B.warp(234,2,'in',true).coinBox(238,3,240,5).row(243,2,'JJ').coinCol(243,5,4).coinCol(244,5,4).row(246,9,'====').coins(246,10,4).twinkle(248,11).row(247,14,'L').warp(253,2,'out');
  return B.L;
}

/* 6-2: up the beanstalk. The first level in the game that climbs for most of its length: up leaves from the garden to
   the first branch, over falling leaves to the second, up a chimney of sap to the third, and off a cap to the top.
   A fall lands on the branch below. */
function w6l2(){
  const B=LevelBuilder(240,'beanstalk',40);
  B.room(0,213).room(216,239,0,15,true);
  B.ground(0,58);
  B.fill(34,8,84,9,GROUND).fill(86,15,127,16,GROUND).fill(128,23,176,24,GROUND).fill(172,30,213,31,GROUND);
  B.coins(5,3,3).row(9,5,'?M?').enemy('beanstalkSnail',15);
  B.sign(19,'This is the beanstalk, and it climbs all the way to the clouds! You can jump up through leaves.');
  B.row(24,4,'====').row(29,6,'====').coins(25,5,3).coins(30,7,3);
  /* under the first branch, a crate with a cracked door and a stash in it */
  B.fill(48,2,48,3,CRACK).fill(48,4,52,4,HARD).fill(52,2,52,3,HARD).coinBox(49,2,51,3).enemy('dugg',41);
  /* the first branch */
  B.enemy('dugg',42,10).row(47,13,'?B?').row(56,13,'===').twinkle(57,15).enemy('buzz',64,15).enemy('beanstalkSnail',68,10);
  B.sign(72,'Some leaves drop a moment after you land. Keep going!',10);
  B.fall(76,12,3).fall(81,14,3).coins(77,14,2).coins(82,16,2);
  /* the second branch */
  B.checkpoint(92,17).row(97,20,'?F?');
  B.sign(100,'Greenfly! The swarm drifts after you. Stomp it, and it scatters for a moment.',17).enemy('beanstalkGreenfly',106,20);
  B.enemy('gloop',110,17).warp(113,2,'in',false,17).warp(118,2,'out',true,17);
  /* the sap chimney */
  B.sign(121,'Sap is sticky. You slide down it slowly, so kicking up between two walls of it is easy.',17);
  B.fill(124,20,124,27,STICKY).fill(128,17,128,22,STICKY).coinCol(126,19,6);
  /* the third branch: two posts with the second twinkle at the top, a ledge high up, and a cap to the top branch */
  B.enemy('buzz',134,29).fill(140,28,140,35,STICKY).fill(144,28,144,35,HARD).coinCol(142,28,6).twinkle(142,35);
  B.enemy('beanstalkSnail',150,25).row(153,31,'===').coins(153,32,3).enemy('gloop',160,25).bounce(168,169,24).coinCol(169,28,5);
  B.coins(176,33,3).row(180,35,'?M?').enemy('beanstalkGreenfly',185,35);
  B.goal(192,32);
  /* the hollow bean pod at the end of the pipe */
  B.fill(214,0,215,39,GROUND).fill(216,2,216,39,HARD).fill(239,2,239,39,HARD).ground(216,239);
  B.warp(218,2,'in',true).coinBox(222,3,224,5).row(227,2,'JJ').coinCol(227,5,3).coinCol(228,5,3).row(230,9,'===').coins(230,10,3).twinkle(231,11).warp(235,2,'out');
  return B.L;
}

/* 6-3: the hosepipe beds, in the afternoon. A hose to ride, whirls of leaves, pea-pods spitting peas, ladybirds round
   their blocks; a sap chimney for the second twinkle; three hoses over the water butt that keep time; and down a pipe
   to the potting shed for the third. */
function w6l3(){
  const B=LevelBuilder(258,'beanstalk',20);
  B.room(0,229).room(232,257,0,19,true);
  B.ground(0,40).ground(36,52,8).ground(53,72).ground(80,128).ground(133,133).ground(138,138).ground(143,143).ground(148,229);
  B.coins(5,3,3).row(9,5,'?M?');
  B.sign(14,'Podge the pea-pod swells up, then spits peas along the ground. Jump them, or stomp him.').enemy('beanstalkPod',22);
  B.enemy('beanstalkSnail',27);
  B.sign(30,'The hose will not hurt you. Ride the spray up, then {jump}.').geyser(33,2,7,4.5).coinCol(33,4,5);
  B.enemy('beanstalkGreenfly',44,12).row(45,11,'?B?').enemy('dugg',50,8);
  /* a whirl of leaves throws whoever touches it up to the first twinkle */
  B.sign(56,'A whirl! It will not hurt you, but up you go.').enemy('whirl',63,2,{rx:1.5,power:24}).row(60,10,'=====').coins(60,11,2).twinkle(63,12).coins(64,11,1);
  B.arc(72,4,8).enemy('beanstalkPod',86).row(88,5,'B?B');
  /* a ladybird walks all the way round her block */
  B.row(92,5,'HHH').enemy('skitter',93,6).coins(92,3,3);
  /* a chimney of sap and a crate: the second twinkle at the top */
  B.fill(100,4,100,13,STICKY).fill(104,4,104,13,HARD).coinCol(102,4,8).twinkle(102,14);
  B.enemy('beanstalkGreenfly',110,6).checkpoint(115).row(119,5,'?O?').enemy('beanstalkSnail',124);
  /* the water butt: three hoses on posts, out of step; or a swim */
  B.geyser(133,2,5,4,0).geyser(138,2,6,4,1.3).geyser(143,2,5,4,2.6).coinCol(133,4,3).coinCol(138,4,4).coinCol(143,4,3).row(137,10,'===').coins(137,11,3);
  B.row(152,5,'?B?').enemy('beanstalkPod',157).row(161,5,'HHH').enemy('skitter',162,6,{ccw:true});
  /* a cane taller than a jump, with a life on top, for whoever can scramble up a single wall */
  B.fill(167,5,167,14,HARD).coins(167,15,1).row(167,18,'L');
  B.enemy('whirl',173,2,{rx:1}).enemy('beanstalkGreenfly',176,7).warp(179,2,'in').enemy('beanstalkPod',185).warp(189,3,'out',true);
  /* a leaf seven tiles up, with nothing to climb to it */
  B.row(193,8,'===').coins(193,9,3);
  B.stairs(198,5).fill(203,2,203,6,HARD);
  B.goal(210);
  /* the potting shed: hoses to ride up to a shelf, and the third twinkle on the shelf */
  B.fill(230,2,231,19,GROUND).fill(232,2,232,19,HARD).fill(257,2,257,19,HARD).ground(232,257);
  B.warp(234,2,'in',true).coinBox(237,3,239,5).geyser(242,2,7,4).coinCol(242,4,5).row(244,10,'=====').coins(244,11,4).twinkle(247,12).row(245,15,'?M?').warp(253,2,'out');
  return B.L;
}

/* 6-4: above the clouds, at sunset. The second climb, on banks of cloud: hanging pots to the first bank, a frostberry
   and a moth to freeze for the twinkle above it, a cap up to the second bank, falling leaves back over it to the
   third, and a whirl to the top. A ledge across a wide gap for Pip, one high up for Pogo. */
function w6l4(){
  const B=LevelBuilder(258,'beanstalk',42);
  B.room(0,229).room(232,257,0,15,true);
  B.ground(0,50);
  B.fill(44,7,86,8,GROUND).fill(84,14,118,15,GROUND).fill(84,23,100,24,GROUND).fill(92,30,229,31,GROUND).fill(130,14,133,15,GROUND);
  B.coins(5,3,3).row(9,5,'?M?').enemy('buzz',18,7).enemy('beanstalkSnail',24);
  B.sign(28,'Pots on a rope again. Ride one down, and jump from the other.');
  B.scales(34,4,38,4,3,2.5);
  /* the first bank: a frostberry, and a moth that a snowball makes into a step */
  B.enemy('beanstalkSnail',53,9).row(57,12,'N').row(45,15,'===').coins(45,16,3);
  B.sign(60,'Throw a snowball with {run}. A frozen moth makes a fine step.',9).enemy('batty',66,12,{rx:1.5,ry:0.2}).twinkle(66,17,'frost');
  B.bounce(80,81,8).coinCol(81,11,5);
  /* the second bank, and a ledge across a gap too wide to jump */
  B.checkpoint(90,16).enemy('beanstalkSnail',97,16).enemy('beanstalkPod',104,16).coins(130,16,4).row(131,19,'L');
  B.fall(108,19,3).fall(103,22,3).coins(109,21,2).coins(104,24,2);
  /* the third bank, and a whirl to the top */
  B.enemy('whirl',87,25,{rx:0.8,power:24}).coins(95,27,3);
  /* along the top of the clouds */
  B.row(110,35,'?B?').enemy('beanstalkGreenfly',116,36).row(120,35,'===').twinkle(121,37).enemy('puff',128,36,{rx:3});
  B.enemy('beanstalkPod',136,32).enemy('buzz',142,37).warp(148,2,'in',false,32).enemy('beanstalkSnail',156,32).warp(162,3,'out',true,32);
  B.row(167,35,'?O?').enemy('beanstalkGreenfly',173,36).enemy('gloop',178,32);
  B.goal(194,32);
  /* a puff of cloud at the end of the pipe, hollow inside */
  B.fill(230,0,231,41,GROUND).fill(232,2,232,41,HARD).fill(257,2,257,41,HARD).ground(232,257);
  B.warp(234,2,'in',true).coinBox(237,3,239,5).scales(242,4,246,4,3,3).row(249,9,'===').coins(249,10,3).twinkle(250,11).warp(253,2,'out');
  return B.L;
}

/* 6-5: Colonel Munch's cabbage patch, at the top of the beanstalk, by moonlight. A short walk through the patch with
   one more of everything, then down a hollow stalk into the Colonel's dining room. */
function w6l5(){
  const B=LevelBuilder(146,'beanstalk',20);
  B.room(0,97).room(98,145);
  B.ground(0,97).ground(98,145);
  B.coins(5,3,3).row(9,5,'?M?').enemy('beanstalkSnail',16);
  B.row(21,2,'J').coinCol(21,5,3).row(24,9,'===').twinkle(25,10);
  B.enemy('beanstalkPod',31).enemy('buzz',37,7).row(40,5,'B?B').enemy('beanstalkGreenfly',45,6);
  B.checkpoint(50);
  /* the pots: ride one down, and the second twinkle is over the other */
  B.scales(55,4,59,4,3,3).twinkle(60,11);
  B.enemy('dugg',65).enemy('gloop',69);
  /* a crate with a cracked door, and a cane to scramble up */
  B.fill(72,2,72,3,CRACK).fill(72,4,76,4,HARD).fill(76,2,76,3,HARD).coinBox(73,2,75,3).fill(80,5,80,13,HARD).coinCol(80,14,3);
  /* a mound with a hollow in it: pound the cracked plug in its top to drop in */
  B.ground(83,93,6).clear(84,2,91,4).cracked(86,5).clear(91,5,92,5).fill(92,2,92,3,HARD).twinkle(85,2).coins(87,2,3);
  B.row(88,9,'?M?');
  B.fill(96,2,97,19,HARD).warp(94,2,'arena');
  /* the dining room */
  B.fill(98,2,98,19,HARD).fill(145,2,145,19,HARD).warp(99,2,'arena',true);
  B.boss(126,103,135,12,'munch');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w6mpStalk(){ const b=[[-8,0,-8,16,1,16,'#6a4428'],[-7,1,-7,14,0.6,14,'#7a5232']], c=['#4f9a32','#5fae3a','#46902e'];
  for(let k=0;k<44;k++){ const y=1.6+k*1.6, dx=Math.sin(k*0.45)*2.4, r=4.2-k*0.05; b.push([dx-r/2,y,-r/2,r,1.7,r,c[k%3]]);
    if(k%4===1){ const s=k%8===1?1:-1, l=4.5-k*0.04; b.push([s>0?dx+r/2:dx-r/2-l*2,y+0.4,-l*0.6,l*2,0.6,l*1.2,'#5fbf3a'],[s>0?dx+r/2:dx-r/2-l*2,y+0.9,-0.2,l*2,0.4,0.4,'#a8e07a']); } }
  return b; }
function w6mpCloud(){ return [[-11,0,-7,22,5,14,'#ffffff'],[-7,4,-5,14,4,10,'#f4f8ff'],[-15,1,-4,6,3.6,8,'#eef4ff'],[9,1,-4,7,3.6,8,'#f4f8ff'],[-4,7.4,-3,8,3,6,'#ffffff']]; }
defWorld({name:'Beanstalk Heights',theme:'beanstalk',levels:[w6l1,w6l2,w6l3,w6l4,w6l5],
  map:{
    /* lawn, and dug beds of dark earth in stripes on the higher shelf */
    ground:(h,p,x,z)=>[h>=3&&((z|0)%3===0)?['#6a4428','#5f3c24']:p<0.3?['#86dc62','#7fd85a']:['#6fcf4a','#64c442'],['#7a5232','#6a4428']],
    pond:['#58c4ea','#2f95d6','#1f66b0'],
    scatter(M,c){ const r=c.r;
      if(r<0.08) M.put(M.land,w6dCabbage(c.R),c.x,c.y,c.z,0.55+c.r2*0.2);
      else if(r<0.13&&c.clear(2)) M.put(M.flora,w6dCanes(c.R),c.x,c.y,c.z,0.5,0.3);
      else if(r<0.17&&c.clear(2)) M.put(M.flora,w6dSunflower(c.R),c.x,c.y,c.z,0.45,0.3);
      else if(r<0.21) M.put(M.land,w6dPot(pick(c.R,['#ff3a5a','#ffffff','#ff7aa8'])),c.x,c.y,c.z,0.6);
      else if(r<0.23) M.put(M.land,w6dCan(),c.x,c.y,c.z,0.5);
      else if(r<0.3) M.put(M.flora,w6dCarrot(c.R),c.x,c.y,c.z,0.9,0.8);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff'])),c.x,c.y,c.z,0.75,1);
      else if(r<0.46) M.put(M.land,w6dLettuce(c.R),c.x,c.y,c.z,0.8);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.04,span:0.8,rate:0.2+c.r2*0.2}); },
    /* the beanstalk itself, going up into a cloud */
    landmark(M,x,y,z){ M.put(M.land,w6mpStalk(),x,y,z,1); M.put(M.soft,w6mpCloud(),x+0.3,y+8.8,z,1); M.put(M.soft,scaled(w6mpCloud(),0.5),x-1.6,y+7.6,z+0.8,1); }
  }});
