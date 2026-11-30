/* ================= World 4: Papercraft Peaks ================= */
/* A world cut and folded out of paper: pop-up mountains on hinges, origami trees and animals, paper lanterns, pencils
   standing in for pillars and rulers laid across for bridges, and ink in every pit (deep, blue-black and final). The
   ground is coloured card on a stack of paper; the sun is drawn on. It is the first world to show the letter balance
   (scales), desk fans whose draught carries everyone a little and a glider a long way, sticky tape, scissors (saws),
   paper spiders (Skitters) and swinging ledges; it brings back crumbling bridges, flocks of paper planes, cranes that
   swoop, rubber stamps that drop, and lanterns to bounce on. Its own monsters are the Hopper, an origami frog that
   crouches before it leaps, and Crumple, the paper dragon, who waits at the top of the fifth level. */

/* ---------- the tune ---------- */
/* @song */
/* D lydian, in three: a waltz on a desk. A plucked paper string carries a tune that keeps landing on the sharp fourth
   (G#, the note that makes lydian sound like a pop-up book opening), a music box picks out the chords above it, a
   breathy reed fills the off-beats of the waltz, and the drums are a wood block, a rim and a shaker of paper clips. */
SONGS.paper=(()=>{
  const a='A4 - D5 - F#5 E5  G#5 - - - E5 .  F#5 - A5 - F#5 D5  E5 - - - B4 .  D5 - F#5 - B5 A5  F#5 - D5 - B4 .  G#4 - B4 - E5 G#5  A5 - - - . . ';
  const a2='A4 - D5 - F#5 E5  G#5 - - - E5 .  F#5 - A5 - F#5 D5  E5 - - - B4 .  D5 - F#5 - B5 A5  F#5 - D5 - B4 .  B5 - G#5 - E5 C#5  E5 - - - A4 . ';
  const b='C#6 - - B5 A5 -  F#5 - - - C#5 .  D6 - - C#6 B5 -  F#5 - - - D5 .  E5 F#5 G#5 - B5 -  E6 - D6 - B5 G#5  A5 - C#6 - E6 -  D6 - B5 - G#5 E5 ';
  const chA='D E D E Bm Bm E A ', chB='F#m F#m Bm Bm E E A E7 ';
  const ch=chA+chA+chB+chA;
  const d='kr . n w nr r ', d2='kr . n w nr r kr r n w n n ';
  return song({key:'D lydian',bpm:144,bpb:3,ec:0.5,fb:0.32},
    [{w:'triangle',v:0.15,h:2,g:0.75,lp:[8,1.3],e:1,r:0.3,pan:-0.12},a+a2+b+a2],
    [{w:'square',v:0.02,g:0.3,lp:[7,2.2],e:1,r:0.35,pan:0.38},musArp(ch,6,'1 5 8 3^ 8 5','D4')],
    [{w:'sawtooth',v:0.014,a:0.04,s:0.6,g:0.55,lp:[3,1.6],r:0.45,pan:0.22},musChord(ch,6,'. . x . x .','F#3')],
    [{w:'triangle',v:0.25,g:0.75},musArp(ch,6,'1 - . . 5 .','D2')],
    [{dr:1,v:0.8},(d.repeat(6)+d2).repeat(4)]);
})();
/* @endsong */

/* ---------- models: the lane ---------- */
const w4Card=['#e8574a','#f59a3c','#f6cf4a','#6cc47a','#3fb8b0','#5a8fe0','#9a7ae0','#f58fb3'];
/* an origami tree: pleated tiers, each folded down the middle so one half catches the light */
function w4dTree(R,c){ const d=shade(c,0.76), b=[[-1,0,-1,2,4,2,'#a8784e']]; const n=3+((R()*2)|0);
  for(let k=0;k<n;k++){ const w=12-k*(9/n), y=3.4+k*3.6; b.push([-w/2,y,-w*0.35,w/2,3.6,w*0.7,c],[0,y,-w*0.35,w/2,3.6,w*0.7,d],[-w/2-0.4,y,-w*0.35-0.2,w+0.8,0.5,w*0.7+0.4,shade(c,0.62)]); }
  const t=3.4+n*3.6; b.push([-0.8,t,-0.8,0.8,1.8,1.6,c],[0,t,-0.8,0.8,1.8,1.6,d]); return b; }
/* a pencil stood on its end, sharpened to the sky */
function w4dPencil(c,R){ const h=22+((R?R():0.5)*14|0), l=shade(c,1.2), dk=shade(c,0.75);
  return [[-1.6,0,-1.6,3.2,2,3.2,'#f58fb3'],[-1.7,2,-1.7,3.4,1.6,3.4,'#c9ccd6'],[-1.7,2.6,-1.7,3.4,0.3,3.4,'#9aa0b0'],[-1.5,3.6,-1.5,3,h,3,c],[-1.5,3.6,1.45,1,h,0.15,l],[0.5,3.6,1.45,1,h,0.15,dk],
    [-1.2,3.6+h,-1.2,2.4,1.6,2.4,'#f2d2a0'],[-0.7,5.2+h,-0.7,1.4,1.4,1.4,'#f2d2a0'],[-0.35,6.6+h,-0.35,0.7,1.1,0.7,'#3a3a4a']]; }
/* a crayon lying down */
function w4dCrayon(c){ const d=shade(c,0.7); return [[-4,0,-0.9,7,1.8,1.8,c],[-3,0,-0.95,1,1.85,1.9,d],[1.4,0,-0.95,1,1.85,1.9,d],[3,0.3,-0.6,1.2,1.2,1.2,c],[4.2,0.6,-0.3,0.8,0.6,0.6,d]]; }
/* a pop-up house: white walls, a roof of coloured card folded over the ridge, windows drawn on */
function w4dHouse(c){ const w='#fbf8f1', d=shade(c,0.78), k='#2c2447'; return [[-6,0,-4,12,8,8,w],[-6,0,4,12,0.5,0.15,'#d8cdb5'],
  [-7,8,-4.6,7,1.3,9.2,c],[0,8,-4.6,7,1.3,9.2,d],[-6,9.3,-4.4,6,1.3,8.8,c],[0,9.3,-4.4,6,1.3,8.8,d],[-4.6,10.6,-4.2,4.6,1.3,8.4,c],[0,10.6,-4.2,4.6,1.3,8.4,d],
  [-3.2,11.9,-4,3.2,1.3,8,c],[0,11.9,-4,3.2,1.3,8,d],[-1.6,13.2,-3.8,1.6,1,7.6,c],[0,13.2,-3.8,1.6,1,7.6,d],
  [-1.4,0,4,2.8,5,0.2,shade(c,0.85)],[-1.6,5,4.05,3.2,0.3,0.15,k],[0.7,2.4,4.25,0.5,0.5,0.1,k],
  [-5,3.2,4,2.6,2.6,0.2,'#bcd8ff'],[-5,3.2,4.2,2.6,0.25,0.1,k],[-3.85,3.2,4.2,0.25,2.6,0.1,k],[2.4,3.2,4,2.6,2.6,0.2,'#bcd8ff'],[2.4,3.2,4.2,2.6,0.25,0.1,k],[3.55,3.2,4.2,0.25,2.6,0.1,k],
  [3,10,-1,1.6,4.6,1.6,'#e8e2d2']]; }
/* a paper lantern on a bent wire post */
function w4dLantern(c){ const k='#2c2447', d=shade(c,0.8); return [[-1.2,0,-1.2,2.4,0.8,2.4,'#7a6a5a'],[-0.4,0.8,-0.4,0.8,9.6,0.8,'#7a6a5a'],[-0.4,10.4,-0.4,3.8,0.6,0.8,'#7a6a5a'],[2.6,9,-0.15,0.3,1.4,0.3,k],
  [1.4,8.4,-1.1,2.8,0.5,2.2,k],[1,5.2,-1.5,3.6,3.2,3,c],[0.8,6.2,-1.6,4,0.35,3.2,d],[0.8,7.4,-1.6,4,0.35,3.2,d],[1.4,4.7,-1.1,2.8,0.5,2.2,k],[2.6,3.2,-0.2,0.4,1.5,0.4,'#e8574a']]; }
/* a pinwheel flower on a straw */
function w4dFlower(c){ const l=shade(c,1.18), d=shade(c,0.8); return [[-0.3,0,-0.3,0.6,5.4,0.6,'#6cc47a'],[0.3,1.6,-0.3,1.4,0.5,0.6,'#6cc47a'],
  [0.4,6.2,-0.2,2.4,1,0.3,c],[-0.6,7.2,-0.2,1,2.4,0.3,l],[-2.8,5.8,-0.2,2.4,1,0.3,d],[-0.4,3.6,-0.2,1,2.4,0.3,l],[-0.5,5.9,0.1,1,1,0.4,'#fff3a0']]; }
/* strips of paper grass, cut and curled */
function w4dGrass(R,c){ const b=[]; for(let i=0;i<4;i++){ const x=-2+i*1.2+R()*0.4, h=1.6+R()*1.8; b.push([x,0,-0.2+R()*0.6,0.5,h,0.2,i%2?c:shade(c,1.15)],[x+0.3,h-0.2,-0.2,0.6,0.4,0.2,shade(c,0.85)]); } return b; }
/* an origami fox, sitting very straight */
function w4dFox(){ const o='#f59a3c',d='#c96e1c',w='#fbf8f1',k='#2c2447'; return [[-2,0,-1.6,4,4,3.2,o],[0,0,-1.6,2,4,3.2,d],[-1,0,1.6,2,3,0.3,w],[-1.8,4,-1.2,3.6,2.4,2.4,o],[0,4,-1.2,1.8,2.4,2.4,d],
  [-1.8,6.4,-0.4,1.1,1.8,0.8,o],[0.7,6.4,-0.4,1.1,1.8,0.8,d],[-0.6,4.2,1.2,1.2,1,1.4,w],[-0.25,4.9,2.6,0.5,0.4,0.15,k],[-1.3,5.4,1.25,0.4,0.5,0.1,k],[0.9,5.4,1.25,0.4,0.5,0.1,k],
  [2,0.4,-1.2,3,1.6,2,o],[4.4,1.4,-0.8,1.4,1.4,1.4,w]]; }
/* an origami rabbit */
function w4dRabbit(){ const c='#fbf8f1',d='#e2dccf',p='#f58fb3',k='#2c2447'; return [[-1.8,0,-1.4,3.6,3,2.8,c],[0,0,-1.4,1.8,3,2.8,d],[-1.4,3,-1,2.8,2,2,c],[-1.2,5,-0.3,0.8,3,0.6,c],[0.5,5,-0.3,0.8,3,0.6,d],
  [-1,5.6,0.3,0.4,1.8,0.1,p],[0.7,5.6,0.3,0.4,1.8,0.1,p],[-0.9,3.8,1,0.4,0.4,0.1,k],[0.5,3.8,1,0.4,0.4,0.1,k],[-0.3,3.3,1,0.5,0.4,0.15,p],[1.8,0.6,-0.6,1.2,1.2,1.2,c]]; }
/* a stack of books */
function w4dBooks(R){ const b=[]; let y=0; const n=2+((R()*3)|0); for(let i=0;i<n;i++){ const w=7-R()*2, h=1.2+R()*0.8, x=-w/2+(R()-0.5)*1.2, c=pick(R,w4Card);
    b.push([x,y,-2.4,w,h,4.8,c],[x+0.4,y+0.15,2.4,w-0.6,h-0.3,0.12,'#fbf8f1'],[x,y+h*0.4,2.45,0.5,h*0.2,0.1,shade(c,0.7)]); y+=h; } return b; }
function w4dTack(c){ return [[-0.15,0,-0.15,0.3,1.3,0.3,'#c9ccd6'],[-1.2,1.3,-1.2,2.4,0.8,2.4,c],[-0.6,2.1,-0.6,1.2,0.8,1.2,shade(c,1.25)]]; }
function w4dEraser(){ return [[-2,0,-1.2,4,1.6,2.4,'#ff9fb4'],[-0.6,0,-1.3,2.6,1.7,2.6,'#3a6ad0'],[-0.6,0.7,-1.35,2.6,0.25,2.7,'#fbf8f1']]; }
function w4dClip(){ const c='#c9ccd6'; return [[-2,0,-0.6,4,0.3,0.3,c],[-2,0,0.6,4,0.3,0.3,c],[-2,0,-0.6,0.3,0.3,1.5,c],[1.7,0,-0.6,0.3,0.3,1.5,c],[-1.2,0.05,-0.2,2.6,0.3,0.3,c]]; }
function w4dWad(){ return [[-1.4,0,-1.2,2.8,2.2,2.4,'#f4f1ea'],[-1,1.6,-0.8,2,1,1.8,'#e2dccf'],[-1.7,0.4,-0.5,0.6,1.2,1.2,'#dcd6c8'],[-1.2,1,1.2,2,0.15,0.15,'#9ab4e8']]; }
/* a stand-up card cut-out of a cloud, on its little easel */
function w4dCutCloud(){ const w='#fbf8f1',d='#dfe6f0'; return [[-4,2,0,8,2.4,0.4,w],[-2.6,4.4,0,3,1.8,0.4,w],[0.2,4.4,0,2.6,1.2,0.4,w],[-4,2,0.05,8,0.3,0.4,d],[-0.3,0,-2,0.6,3,2,'#c9b88a']]; }

/* ---------- models: creatures ---------- */
/* a crane for the Swoops (it perches, folded, and comes down on long paper wings) */
function w4mCrane(){ const c='#ff9ab8',d='#d96a90',l='#ffd0de',k='#2c2447'; return [[-1.6,1,-3,3.2,2.4,5,c],[0,1,-3,1.6,2.4,5,d],[-1,3.4,-2.4,2,0.8,3.8,l],
  [-0.5,2.6,1.6,1,1.4,1.2,c],[-0.45,3.8,2.4,0.9,1.6,1,c],[-0.45,5.2,3,0.9,1,1.6,c],[-0.6,5.6,4.2,1.2,1.2,1.8,c],[-0.25,5.8,5.8,0.5,0.5,1.6,'#ffc928'],
  [0.6,6.1,4.7,0.12,0.5,0.5,k],[-0.72,6.1,4.7,0.12,0.5,0.5,k],[-0.5,2.6,-4.6,1,1.4,1.8,c],[-0.4,3.8,-5.6,0.8,1.6,1.2,d],[-0.3,5.2,-6.2,0.6,1.2,0.8,d],[-0.8,0,-0.6,0.4,1,0.4,'#c9a24a'],[0.4,0,-0.6,0.4,1,0.4,'#c9a24a']]; }
function w4mCraneWing(sx){ const c='#ff9ab8',l='#ffd0de',d='#d96a90'; const r=[[0,-0.3,-2.4,3.6,0.35,4.4,c],[3.6,-0.1,-1.6,2.6,0.3,3,l],[6.2,0.1,-0.8,1.6,0.3,1.6,c],[0.4,0.05,-0.2,5.4,0.1,0.4,d]];
  return sx>0?r:mirrored(r); }
/* a paper plane, for the flocks: nose to the left, wings in a shallow V, eyes on the nose */
function w4mPlane(c){ const l=shade(c,1.2), d=shade(c,0.74), k='#2c2447', b=[[-5.6,0,-0.4,11.6,1.4,0.8,d]];
  [[-5.6,2.8,0.8],[-2.8,2.8,1.9],[0,2.8,3],[2.8,3.2,4.1]].forEach((q,i)=>b.push([q[0],1.4,-q[2],q[1],0.4,q[2],l],[q[0],1.4,0,q[1],0.4,q[2],i%2?c:shade(c,1.06)]));
  b.push([-4.6,0.5,0.45,0.9,0.6,0.12,k],[-4.6,0.5,-0.57,0.9,0.6,0.12,k],[5,1.8,-0.2,1,1.6,0.4,d]); return b; }
/* a pair of scissors, for the saws: they spin about their screw */
function w4mScissors(){ const s='#d9dee8',sd='#9aa3b8',r='#e8453c',b=[];
  for(let i=0.6;i<4.6;i+=0.8){ b.push([i-0.6,i-0.6,-0.45,1.3,1.3,0.9,i>3.5?sd:s],[-i-0.7,i-0.6,-0.5,1.3,1.3,0.9,i>3.5?sd:s]); }
  for(const sx of [-1,1]){ b.push([sx*1.2-0.5,-1.7,-0.4,1,1,0.8,r]); const cx=sx*3, cy=-3.4; b.push([cx-1.6,cy-1.6,-0.5,3.2,0.8,1,r],[cx-1.6,cy+0.8,-0.5,3.2,0.8,1,r],[cx-1.6,cy-0.8,-0.5,0.8,1.6,1,r],[cx+0.8,cy-0.8,-0.5,0.8,1.6,1,r]); }
  b.push([-0.7,-0.7,-0.75,1.4,1.4,1.5,'#8a94ab'],[-0.3,-0.3,-0.85,0.6,0.6,1.7,'#fbf8f1']); return b; }
/* a paper spider, for the Skitters: folded black card, every fold on its back a point */
function w4mSpider(){ const c='#3a3550',d='#24203a',w='#fbf8f1',r='#e8453c',k='#2c2447', b=[[-3,0.8,-2.6,6,2.6,5.2,c],[0,0.8,-2.6,3,2.6,5.2,d],[-2.4,3.4,-2,4.8,0.6,4,c],
    [1.5,1.1,2.6,1.3,1.4,0.4,w],[2,1.3,3,0.6,0.8,0.12,k],[-2.8,1.1,2.6,1.3,1.4,0.4,w],[-2.3,1.3,3,0.6,0.8,0.12,k],[-0.9,0.9,2.6,1.8,0.35,0.3,r]];
  for(const x of [-2.6,-0.6,1.4]) for(const z of [-1.6,0.4]) b.push([x,4,z,1.2,1,1.2,w],[x+0.3,5,z+0.3,0.6,0.9,0.6,r]);
  for(const s of [-1,1]) for(const z of [-2.2,-0.8,0.6,2]) b.push([s<0?-4.2:3,1.6,z,1.2,0.5,0.5,d],[s<0?-4.6:3.8,0,z,0.6,1.8,0.5,d]); return b; }
/* a screwed-up ball of writing paper, for the Gloops */
function w4mWad(){ const w='#f4f1ea',g='#e2dccf',s='#cfc8b8',l='#9ab4e8',k='#2c2447'; return [[-3.4,0,-3,6.8,4.6,6,w],[-2.6,4.4,-2.4,5,1.8,4.8,g],[-1.4,6.2,-1.4,2.6,0.8,2.4,w],[-3.9,1.2,-1.6,1,2.6,3.4,s],[2.9,0.8,-2,1,3,3.6,g],
  [-3.4,0.9,3,6.8,0.2,0.1,l],[-3.4,4,3,6.8,0.2,0.1,l],[-2.6,5.4,2.4,5,0.2,0.1,l],[-1,0.2,3.05,0.3,4.2,0.1,'#f58fb3'],[1.8,1.4,2.95,1.2,2.4,0.2,g],
  [-2.4,2.2,3.05,1.6,1.6,0.2,WHITE],[-1.8,2.4,3.2,0.8,1,0.15,k],[0.4,2.2,3.05,1.6,1.6,0.2,WHITE],[0.8,2.4,3.2,0.8,1,0.15,k],[-1,1.2,3.1,2,0.3,0.15,k]]; }
/* a cloud cut out of card, for the Puffs */
function w4mCloudPuff(){ const w='#fbf8f1',d='#dfe6f0',k='#2c2447'; return [[-3.6,1.2,-1,7.2,3,2,w],[-2.6,4.2,-1,3,1.8,2,w],[0.2,4.2,-1,2.6,1.2,2,w],[-3.4,1,-0.9,6.8,0.3,1.8,d],[-3.7,1.4,1.02,7.4,0.15,0.1,d],
  [-1.6,2.6,1.05,0.6,0.9,0.1,k],[0.9,2.6,1.05,0.6,0.9,0.1,k],[-0.6,1.9,1.05,1.2,0.3,0.1,k],[-2.8,2,1.05,0.8,0.4,0.1,'#f58fb3'],[2,2,1.05,0.8,0.4,0.1,'#f58fb3']]; }
/* the Hopper: an origami frog, and a fold-up rubber stamp; a paper lantern for the balloons */
function w4mHopper(){ const g='#6cc47a',d='#3f9a58',l='#a6e6a8',k='#2c2447'; return [[-3,0,-2.6,6,2.4,5.2,g],[0,0,-2.6,3,2.4,5.2,d],[-2.4,2.4,-2,4.8,1.4,4,l],[-1.6,3.8,-1.2,3.2,0.8,2.4,g],
  [-2.6,3.4,1.2,1.6,1.6,1.4,WHITE],[1,3.4,1.2,1.6,1.6,1.4,WHITE],[-2.1,3.8,2.55,0.8,0.9,0.15,k],[1.5,3.8,2.55,0.8,0.9,0.15,k],[-1.4,1.2,2.6,2.8,0.3,0.15,k],
  [-4,0,-2.4,1.2,1.8,3,d],[2.8,0,-2.4,1.2,1.8,3,d],[-4.4,0,-0.2,1,0.8,1.8,d],[3.4,0,-0.2,1,0.8,1.8,d],[-2.2,0,2.2,1,0.8,1,d],[1.2,0,2.2,1,0.8,1,d]]; }
function w4mStamp(){ const w='#c98a52',wl='#e0a870',wd='#9a6232',r='#e8453c',k='#2c2447'; return [[-8,0,-5,16,2.2,10,r],[-7.4,-0.4,-4.4,14.8,0.4,8.8,'#7a1f2a'],[-8,2.2,-5,16,7,10,w],[-8,9.2,-5,16,0.8,10,wl],[-8,2.2,5,16,0.4,0.2,wd],
  [-2.2,10,-2.2,4.4,3,4.4,wd],[-3.4,13,-3.4,6.8,3,6.8,w],[-2.4,15.8,-2.4,4.8,0.6,4.8,wl],
  [-5.5,4.8,5,3.6,2.8,0.3,WHITE],[1.9,4.8,5,3.6,2.8,0.3,WHITE],[-4.4,5.2,5.3,1.6,1.6,0.15,k],[2.8,5.2,5.3,1.6,1.6,0.15,k],[-6,7.8,5,4.4,0.9,0.5,wd],[1.6,7.8,5,4.4,0.9,0.5,wd],[-2,3,5.1,4,0.6,0.2,k],
  [-1.2,0.5,5,2.4,1.2,0.2,'#7a1f2a'],[-4.6,0.7,5,1.4,0.8,0.2,'#7a1f2a'],[3.2,0.7,5,1.4,0.8,0.2,'#7a1f2a']]; }
function w4mLantern(c){ const d=shade(c,0.8), k='#2c2447'; return [[-3,1.8,-3,6,5.8,6,c],[-2.4,1.2,-2.4,4.8,7,4.8,c],[-3.2,2.8,-3.2,6.4,0.4,6.4,d],[-3.2,4.6,-3.2,6.4,0.4,6.4,d],[-3.2,6.4,-3.2,6.4,0.4,6.4,d],
  [-2,0.6,-2,4,0.8,4,k],[-2,8.2,-2,4,0.8,4,k],[-0.3,9,-0.3,0.6,1,0.6,k],[-0.25,-2.2,-0.25,0.5,2.8,0.5,'#e8453c'],[-0.7,-3,-0.7,1.4,1,1.4,'#e8453c'],
  [-1.5,4,3.05,0.8,1,0.15,k],[0.7,4,3.05,0.8,1,0.15,k],[-0.6,3.2,3.05,1.2,0.3,0.15,k]]; }

/* ---------- monsters of the world's own ---------- */
/* Hopper: an origami frog. It sits; when the hero is near and on its level it crouches (the tell), then leaps at him in
   a long low hop. It will not hop where there is no ground to land on. A stomp flattens it. */
defEnemy('paperHopper',{w:0.9,h:0.8,stomp:true, init(e){ e.vx=0; e.wait=0.6+Math.random()*0.6; e.crouch=0; e.face=-1; },
  mesh:()=>G1('w4hop',w4mHopper),
  tick(e,dt){ const p=player;
    if(e.onGround){ e.vx=0;
      if(e.crouch>0){ e.crouch-=dt; if(e.crouch<=0){ e.vy=10.5; e.vx=e.face*3.6; e.onGround=false; if(onScreen(e)){ soundAt(e.x); sfx.boing(1,e.x|0,'hay'); } } }
      else { e.wait-=dt; if(e.wait<=0){ e.wait=1.1+Math.random()*0.5; const s=p.x<e.x?-1:1;
        if(!p.dead&&Math.abs(p.x-e.x)<8&&Math.abs(p.y-e.y)<3){ e.face=s; const ax=Math.floor(e.x+s*2.4), ay=Math.floor(e.y-0.5); if(solidAt(ax,ay)||semiAt(ax,ay)) e.crouch=0.45; } } } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&vx&&e.vx===-vx) e.vx=0; },
  anim(e,m,dt,time){ const c=e.crouch>0?0.72:e.onGround?1:1.15+clamp(e.vy,-8,8)*0.01; m.scale.set(1/Math.sqrt(c),c,1/Math.sqrt(c)); m.rotation.y=e.face*0.6; m.rotation.z=e.onGround?0:-e.face*clamp(e.vy*0.04,-0.4,0.4); }});
/* a rubber stamp: a Clonk in another body (it drops when the hero walks under, and climbs back; its top is safe) */
defEnemy('paperStamp',Object.assign({},ETYPES.clonk,{mesh:()=>G1('w4stamp',w4mStamp)}));
/* a paper lantern: a balloon in another body (one bounce, it folds away, and is back three seconds later) */
const w4LanternCols=['#e8574a','#f6cf4a','#f58fb3','#5a8fe0','#f59a3c'];
defEnemy('paperLantern',Object.assign({},ETYPES.balloon,{init(e,d){ e.ox=d.x; e.oy=d.y; e.pop=0; e.col=d.col||w4LanternCols[Math.floor(d.x)%5]; },
  mesh:e=>G1('w4lan'+e.col,()=>w4mLantern(e.col))}));

/* ---------- Crumple, the paper dragon ---------- */
function w4mDragon(){ const c='#e8453c',l='#ff7a62',d='#a82a2e',y='#ffc928',k='#2c2447',cr='#ffe3b0',w=WHITE; return [
  [-4.2,0.8,-1.8,7.4,2.6,3.6,c],[-4.2,2.1,-1.8,7.4,1.3,3.6,l],[-3.6,3.4,-1.2,6.2,0.8,2.4,c],[-4.2,0.8,1.8,7.4,0.9,0.1,cr],[-4.2,0.8,-1.9,7.4,0.9,0.1,cr],
  [2.6,2.6,-0.9,1.6,2,1.8,c],[3.6,4,-0.8,1.4,1.8,1.6,l],[4.4,5,-1.3,3.2,2,2.6,c],[4.6,7,-1.1,2.6,0.6,2.2,l],[7.6,5.1,-1,1.8,1.3,2,l],[7.6,4.5,-0.9,1.8,0.6,1.8,d],[9.2,5.8,-0.5,0.4,0.4,1,k],
  [8.6,4.4,0.5,0.4,0.5,0.3,w],[8.6,4.4,-0.8,0.4,0.5,0.3,w],[5,7.6,-1,0.7,1.6,0.6,y],[5,7.6,0.4,0.7,1.6,0.6,y],[4.6,8.8,-1.1,0.6,0.6,0.6,y],[4.6,8.8,0.5,0.6,0.6,0.6,y],
  [5.6,5.9,1.3,1.2,1,0.15,w],[6.2,6,1.42,0.6,0.8,0.12,k],[5.6,5.9,-1.45,1.2,1,0.15,w],[6.2,6,-1.57,0.6,0.8,0.12,k],[5.4,7,1.2,1.7,0.35,0.15,k],[5.4,7,-1.35,1.7,0.35,0.15,k],
  [-6.2,1.6,-0.7,2.2,1.4,1.4,c],[-8.2,2.4,-0.6,2.2,1.2,1.2,l],[-9.9,3.2,-0.5,1.9,1,1,d],[-10.8,3.4,-0.15,1.2,2,0.3,y],
  [-3.4,0,-1.6,1.3,1,1,d],[1.2,0,-1.6,1.3,1,1,d],[-3.4,0,0.6,1.3,1,1,d],[1.2,0,0.6,1.3,1,1,d],
  [-2.8,4.2,-0.3,0.9,0.9,0.6,y],[-0.8,4.2,-0.3,0.9,0.9,0.6,y],[1.2,4,-0.3,0.9,0.9,0.6,y]]; }
function w4mDragonWing(){ const c='#e8453c',l='#ff7a62',y='#ffc928'; return [[-2,0,-0.15,5,1.2,0.3,c],[-3,1.2,-0.15,5,1.2,0.3,l],[-4,2.4,-0.15,4.6,1.2,0.3,c],[-5,3.6,-0.15,3.8,1.2,0.3,l],[-6,4.8,-0.15,2.6,1.2,0.3,c],[-6.8,6,-0.15,1.4,1,0.3,y]]; }
/* unfolded: a creased red sheet lying on the floor with his head on top, sighing */
function w4mDragonFlat(){ const c='#e8453c',l='#ff7a62',d='#a82a2e',y='#ffc928',k='#2c2447', b=[[-9,0,-5,18,0.6,10,c],[-9,0.6,-5,2.4,0.9,2.4,l],[6.6,0.6,2.6,2.4,0.9,2.4,l]];
  for(let i=0;i<7;i++) b.push([-8+i*2.4,0.6,-4.6+i*1.3,1.4,0.12,1.2,d],[-8+i*2.4,0.6,3.4-i*1.3,1.4,0.12,1.2,l]);
  b.push([-3,0.6,1.6,6,2.4,3,c],[-3,3,1.8,6,0.5,2.6,l],[-2.6,0.6,4.6,5.2,1.4,0.3,l],[-2.2,1.9,4.65,1.4,0.3,0.12,k],[0.8,1.9,4.65,1.4,0.3,0.12,k],[-0.4,1,4.65,0.8,0.5,0.12,k],
    [-3.6,0.6,1.8,1.4,0.6,2.4,y],[2.2,0.6,1.8,1.4,0.6,2.4,y],[-9,0.6,-0.4,3,0.6,0.8,d],[-11.2,0.6,-0.2,2.2,0.4,0.6,y]); return b; }
function w4mBall(){ return [[-2,-2,-2,4,4,4,'#f4f1ea'],[-1.4,-2.5,-1.4,2.8,5,2.8,'#e2dccf'],[-2.5,-1.3,-1.2,5,2.6,2.4,'#ece7dc'],[-1.8,0.4,2,2.6,0.25,0.15,'#9ab4e8'],[-1.8,-0.8,2,2.6,0.25,0.15,'#9ab4e8']]; }
/* Crumple hovers high and spits screwed-up paper in arcs. Then a rustle and a rear (the tell) and he swoops the length
   of the arena: low swoops (the first of each round) are jumped, high ones are stood under. After the last swoop of a
   round he drops to the floor and comes unfolded, flat and sighing, with stars round his head: that is the moment to
   stomp him. Stomped, or left too long, he folds himself up again, crosser, and a round has one swoop more. */
defBoss('crumple','Crumple','Crumple has been folded back into a neat square and filed in the bottom drawer. The peaks stand up straight again.',{fly:true,
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=1.5; e.st='hover'; e.stT=2.2; e.y=8.9; e.spit=1.4; e.left=2; e.low=0; e.sx=0; e.ex=0; e.sy=0; e.u=0; e.dur=1; e.face=-1; e.vy=0; e.spiky=true; },
  mesh(){ const g=new T.Group(), fly=new T.Group(), k=2.2, body=vmesh('w4drag',w4mDragon), wl=vmesh('w4dwing',w4mDragonWing), wr=vmesh('w4dwing',w4mDragonWing), flat=vmesh('w4dflat',w4mDragonFlat);
    for(const q of [body,wl,wr,flat]) q.scale.setScalar(k);
    wl.position.set(0,3.9*S8*k,1.2*S8*k); wr.position.set(0,3.9*S8*k,-1.2*S8*k); fly.add(body,wl,wr); flat.visible=false; g.add(fly,flat);
    Object.assign(g.userData,{fly,wl,wr,flat}); return g; },
  box:e=>e.st==='flat'?[e.y,0.9]:[e.y+0.15,1.4],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, top=8.9, lo=e.x0+1.2, hi=e.x1-1.2;
    e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.spiky=e.st!=='flat'; e.w=e.st==='flat'?3.2:2.4;
    if(e.st==='walk'){ e.st='hover'; e.stT=1.6; }
    if(e.st==='hover'){ const tx=clamp(p.x+(p.x>(e.x0+e.x1)/2?-4:4),lo,hi); e.x+=clamp(tx-e.x,-1,1)*(2.2+rage*1.4)*dt; e.y+=(top-e.y)*Math.min(1,dt*3); e.face=p.x<e.x?-1:1;
      e.spit-=dt;
      if(e.spit<=0&&!p.dead){ e.spit=1.8-rage*0.5; const T=1.15, sy=e.y+0.5, vx=clamp((p.x-e.x)/T,-8,8), vy=(p.y+0.4-sy+0.5*15*T*T)/T;
        throwAt(e.x+e.face*1.3,sy,vx,vy,w4mBall,'w4ball',{g:15,r:0.38,col:'#f4f1ea',scale:1.5}); soundAt(e.x); sfx.spit(); }
      if(e.stT<=0){ if(e.left>0){ e.st='tell'; e.stT=0.8; e.low=(e.n++)%2===0?1:0; soundAt(e.x); sfx.caw(); } else { e.st='drop'; e.vy=0; soundAt(e.x); sfx.slide(); } } }
    else if(e.st==='tell'){ e.y+=(top+0.7-e.y)*Math.min(1,dt*5);
      if(e.stT<=0){ e.st='swoop'; e.u=0; e.sx=e.x; e.sy=e.y; e.ex=e.x-e.x0>e.x1-e.x?lo:hi; e.dur=Math.abs(e.ex-e.sx)/(10+rage*3)+0.5; e.face=e.ex>e.sx?1:-1; soundAt(e.x); sfx.glide(); } }
    else if(e.st==='swoop'){ e.u=Math.min(1,e.u+dt/e.dur); const u=e.u, hy=e.low?2.05:4.2, a=0.2;
      e.x=lerp(e.sx,e.ex,u); e.y=u<a?lerp(e.sy,hy,Math.sin(u/a*1.5708)):u>1-a?lerp(hy,top,1-Math.cos((u-1+a)/a*1.5708)):hy;
      if(u>=1){ e.left--; e.st='hover'; e.stT=e.left>0?1.1:0.6; e.spit=0.7; } }
    else if(e.st==='drop'){ e.vy-=34*dt; e.y+=e.vy*dt;
      if(e.y<=2){ e.y=2; e.vy=0; e.st='flat'; e.stT=Math.max(2.1,2.9-rage*0.9); shake(0.25); soundAt(e.x); sfx.thud(); puff(e.x,e.y+0.3,WHITE,8,0.2,0.7); burst(e.x,e.y+0.4,'#ff7a62',8,4,0.14,0.5); } }
    else if(e.st==='flat'){ if(e.stT<=0){ e.st='fold'; e.stT=0.9; soundAt(e.x); sfx.crumble(); } }
    else if(e.st==='fold'){ if(e.stT<0.6) e.y+=(top-e.y)*Math.min(1,dt*3); if(e.stT<=0){ e.st='hover'; e.stT=1.2; e.left=rage>0.3?3:2; e.spit=0.9; } } },
  hurt(e){ if(e.st==='flat'){ e.st='fold'; e.stT=1.0; soundAt(e.x); sfx.crumble(); } },
  anim(e,m,dt,time){ const u=m.userData, flat=e.st==='flat'||(e.st==='fold'&&e.stT>0.6);
    u.fly.visible=!flat; u.flat.visible=flat; m.position.y=e.y;
    if(flat){ u.flat.scale.y=2.2*(1+Math.sin(time*2.2)*0.14); if(e.st==='flat') bossStars(e,time); }
    else { const want=e.face>0?0:Math.PI; let a=want-u.fly.rotation.y; a-=Math.round(a/6.2832)*6.2832; u.fly.rotation.y+=a*Math.min(1,dt*8);
      const fs=e.st==='swoop'?16:e.st==='tell'?22:6, f=0.35+Math.sin(time*fs)*0.55; u.wl.rotation.x=f; u.wr.rotation.x=-f;
      u.fly.rotation.z=e.st==='swoop'?(e.u<0.2?-0.3:e.u>0.8?0.25:0):e.st==='tell'?0.25:0;
      if(e.st==='hover') m.position.y=e.y+Math.sin(time*2.4)*0.15;
      if(e.st==='tell') m.position.x=e.x+Math.sin(time*50)*0.06;
      if(e.st==='swoop'&&Math.random()<dt*20) spawnPart(e.x-e.face*1.4,e.y+0.6,0.2,pick(Math.random,['#fbf8f1','#ff7a62','#ffe3b0']),-e.face*2,0.5,0,0.5,0.1,6); }
    bossBlink(e,m,time); }});

/* ---------- looks: ruler ledges and eraser bounce blocks ---------- */
SEMI_LOOKS.paperRuler=function(g,part){ const c='#f2c94c',l='#fbe38a',d='#b98a1e',k='#4a3a1a';
  PX(g,c,0,0,16,16); PX(g,l,0,0,16,1);
  if(part===0){ for(let x=0;x<16;x+=2) PX(g,k,x,0,1,x%8===0?4:2); PX(g,d,0,15,16,1); return; }
  PX(g,d,0,7,16,1); for(let x=1;x<16;x+=2) PX(g,k,x,1,1,x%4===1?3:2);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.paperRuler='#b98a1e';
BOUNCE_LOOKS.paperEraser=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[1],0,0,2,16); PX(g,c[2],0,14,16,2); PX(g,c[2],14,0,2,16); PX(g,'#ffffff',4,4,3,1); return; }
  PX(g,c[0],0,0,16,7); PX(g,c[1],0,0,16,1); PX(g,'#3a6ad0',0,7,16,9); PX(g,'#6a94ee',0,7,16,1); PX(g,'#fbf8f1',0,10,16,2); PX(g,'#22489a',0,15,16,1);
  PX(g,INK,5,3,1,2); PX(g,INK,10,3,1,2); };

/* ---------- the far view ---------- */
/* a pop-up mountain: a flat card cut-out folded down its middle, standing on a hinge-tab */
function w4Peak(list,cx,base,z,w,h,col,snow,R){ const n=7+((R()*3)|0), d=shade(col,0.8);
  for(let k=0;k<n;k++){ const ww=w*(1-k/n)+0.5, y=base+k*h/n, hh=h/n+0.02, top=snow&&k>=n-2-(k===n-3&&R()<0.5?1:0);
    list.push([cx-ww/2,y,z,ww/2,hh,0.7,top?snow:col],[cx,y,z,ww/2,hh,0.7,top?shade(snow,0.88):d]); }
  list.push([cx-w*0.5,base-24,z,w*0.5,24,0.7,col],[cx,base-24,z,w*0.5,24,0.7,d],[cx-0.3,base,z-4,0.6,h*0.55,4,shade(col,0.6)]); }
/* a pencil the size of a tower, far off */
function w4FarPencil(list,x,base,z,h,col){ const l=shade(col,1.18), d=shade(col,0.75);
  list.push([x-1.2,base,z,0.8,h,2.4,l],[x-0.4,base,z,0.8,h,2.4,col],[x+0.4,base,z,0.8,h,2.4,d],[x-1.2,base-1,z,2.4,1.2,2.4,'#c9ccd6'],
    [x-1,base+h,z+0.2,2,1.2,2,'#f2d2a0'],[x-0.6,base+h+1.2,z+0.6,1.2,1.2,1.2,'#f2d2a0'],[x-0.3,base+h+2.4,z+0.9,0.6,0.9,0.6,'#3a3a4a']); }
/* a cut-out star on a thread, for the night */
function w4StarCut(list,glow,x,y,z,s,col){ list.push([x-0.03,y+s,z,0.06,40,0.06,'#8a8aa8']); glow.push([x-s,y-s*0.3,z,s*2,s*0.6,0.2,col],[x-s*0.3,y-s,z,s*0.6,s*2,0.2,col],[x-s*0.6,y-s*0.6,z+0.05,s*1.2,s*1.2,0.2,shade(col,1.1)]); }

THEMES.paper={ music:'paper', air:'birds',
  sky:['#8fc4f0','#d8ecfb','#fdf6e6'], skyMid:0.52, glowCol:0xfff1c8, sunGlow:0.6, cloud:0.18, cloudCol:'#ffffff', cloudShade:'#dfe6f0', cloudY:0.74, spokes:0.25,
  fog:0xf4efe2, fogNear:20, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xe8dcc6, hemiI:0.66, sunI:0.72, sunCol:0xfff4e0, sunDir:[-0.45,0.76,0.5],
  top:'#7ccf86', topS:['#86d790','#72c47c','#8edb96','#f6f0e2'], dirt:'#f1e6cf', dirtS:['#e6d8bc','#f8f0de','#dccca8'], cap:'#7ccf86', capL:'#b0eab4', capD:'#4f9e62',
  brick:['#f08a5d','#b8553a','#ffc2a0'], hard:['#ece5d4','#fffaf0','#b8ad96'], pipe:['#5a8fe0','#b0ccff','#3a62b0','#1f3570'],
  semi:'paperRuler', plat:['#f6cf4a','#b98a1e'], dust:'#fbf8f1', back:-6, fringe:['#7ccf86','#a6e6a8','#fbf8f1','#5fbf72'],
  liquid:{kind:'ink',a:'#232c66',b:'#5a6ac8',op:0.95,far:70,glint:'#9aaaf0',flow:0.35},
  bounce:{kind:'paperEraser',cols:['#ff9fb4','#ffd0da','#d0607a']}, bounceCol:'#ffd0da',
  sticky:['#efe3b4','#fff8da','#c9b878'], stickyCol:'#fff6d6', crack:['#ece6d8','#fffaf0','#b8ad96'], scale:['#e8c25a','#9a7a2a'],
  stackCols:['#f58fb3','#f6cf4a','#6cc4a0'], kiteCols:['#fbf8f1','#f6cf4a','#9ad0ff','#f58fb3','#a6e6a8'], rollerCol:'#f4f1ea',
  disc:['#ffd84a','#ffb02e','#2c2447'], bloom:0.8, hi:0.12, rays:0.25, grade:{shadow:[0.97,0.96,1.04],high:[1.04,1.02,0.97]},
  skins:{swoop:w4mCrane,swoopWL:()=>w4mCraneWing(-1),swoopWR:()=>w4mCraneWing(1),kite:w4mPlane,saw:w4mScissors,skitter:w4mSpider,gloop:w4mWad,puff:w4mCloudPuff},
  peaks:['#6cc47a','#4fae9a','#8ac06a','#3fb8b0'], peaksFar:['#9ab8e8','#a8c4ee','#b8d0f2'], snow:'#fbf8f1', scraps:['#fbf8f1','#f6cf4a','#f58fb3','#9ad0ff','#a6e6a8'],
  looks:[null,
    /* coloured card, in the warm of the afternoon */
    {sky:['#f2866a','#ffc48a','#fff0c8'],fog:0xffe2c0,sunCol:0xffd9b0,hemiSky:0xfff0e0,hemiGround:0xf0d0b0,glowCol:0xffb070,sunDir:[-0.6,0.55,0.5],disc:['#ffb02e','#ff7a3c','#2c2447'],cloudCol:'#fff0dc',cloudShade:'#f6b08a',
      top:'#f58fb3', topS:['#f79cbc','#ea80a6','#fbb0c8','#fff0c8'], cap:'#f58fb3', capL:'#ffc8dc', capD:'#c25a84', fringe:['#f58fb3','#ffc8dc','#fbf8f1','#e8708f'],
      peaks:['#e8574a','#f59a3c','#9a7ae0','#f6cf4a'], peaksFar:['#f2a6a0','#f6b890','#d0b0f0'], grade:{shadow:[1.0,0.95,1.02],high:[1.06,1.01,0.94]}},
    /* newsprint: grey sky, sepia paper, the ground printed with dots */
    {sky:['#8e949c','#c8c8c0','#ebe4d2'],fog:0xdcd6c6,sunCol:0xf4ecd8,hemiSky:0xf2eee2,hemiGround:0xcfc8b6,hemiI:0.7,sunI:0.62,glowCol:0xf0e6cc,sunGlow:0.4,disc:['#ece4d0','#cfc6b0','#3a3a3a'],cloud:0.28,cloudCol:'#f2eee4',cloudShade:'#bcb6aa',
      top:'#d8d4c6', topS:['#c8c4b6','#e6e2d4','#a8a498','#ece8da'], cap:'#d8d4c6', capL:'#f2efe4', capD:'#8a867a', dirt:'#ece6d4', dirtS:['#dcd6c4','#f4eee0','#c8c2b0'], fringe:['#d8d4c6','#f2efe4','#a8a498','#ece8da'],
      peaks:['#b8b4a8','#9a968c','#cfcabe','#a8a296'], peaksFar:['#c4c0b6','#d0ccc2'], snow:'#f4f0e4', scraps:['#f4f0e4','#d8d4c6','#a8a498','#ece6d4','#3a3a3a'], air:'wind', news:1,
      sat:0.62, grade:{shadow:[1.0,0.97,0.92],high:[1.06,1.02,0.94]}},
    /* blueprint: everything drawn in white on blue paper */
    {sky:['#1d3f80','#2f5fae','#5a86d0'],fog:0x3a68b4,fogNear:16,fogFar:130,sunCol:0xe6f0ff,hemiSky:0xd6e6ff,hemiGround:0x6a8ac0,hemiI:0.7,sunI:0.62,glowCol:0xbcd4ff,sunGlow:0.5,disc:['#dfe9ff','#bcd4ff','#1d3f80'],cloud:0,
      top:'#3a6cc0', topS:['#4678ca','#2f5fae','#5a8ad6','#3266b8'], cap:'#3a6cc0', capL:'#dfe9ff', capD:'#1d3f80', dirt:'#2a54a0', dirtS:['#3060ac','#24498c','#5a86d0'], fringe:['#dfe9ff','#bcd4ff','#3a6cc0','#ffffff'],
      hard:['#dfe9ff','#ffffff','#8aa8e0'], peaks:['#2f5fae','#3a6cc0','#2a54a0'], peaksFar:['#4a78c4','#5a86d0'], snow:'#ffffff', scraps:['#ffffff','#dfe9ff','#bcd4ff'], air:'hum', blue:1,
      kiteCols:['#ffffff','#dfe9ff','#f6cf4a','#ffffff','#bcd4ff'], grade:{shadow:[0.94,0.97,1.1],high:[1.02,1.03,1.04]}},
    /* night, with stars cut out of gold paper and hung on threads, and the lanterns lit */
    {sky:['#1b1840','#3a2f72','#7a5aa0'],fog:0x3a3470,sunCol:0xc8b8ff,hemiSky:0xd8ccff,hemiGround:0x6a5a98,hemiI:0.5,sunI:0.48,glowCol:0xffe0a0,sunGlow:0.4,disc:['#fff2c2','#ffe9a0','#8a6a3a'],cloud:0,stars:0,
      top:'#6a5ab8', topS:['#7464c2','#5e50aa','#8a7ad0','#fff2c2'], cap:'#6a5ab8', capL:'#a898e8', capD:'#3e3480', dirt:'#d8ccea', dirtS:['#c8bce0','#e4dcf2','#b8acd4'], fringe:['#6a5ab8','#a898e8','#fff2c2','#8a7ad0'],
      peaks:['#3e3480','#4a3f8a','#2c2a66'], peaksFar:['#2c2a66','#38327a'], snow:'#fff2c2', scraps:['#ffe9a0','#fff2c2','#f6cf4a'], air:'crickets', lit:true,
      liquid:{kind:'ink',a:'#0f1230',b:'#3a3a80',op:0.96,far:70,glint:'#ffe9a0',flow:0.35}, grade:{shadow:[0.92,0.94,1.12],high:[1.08,1.02,0.96]}}],
  /* the far view: three ranks of pop-up mountains on hinges, giant pencils, rulers laid from peak to peak, card clouds
     hung on threads, cranes and paper planes on the move, scraps of paper on the wind; at night, cut-out stars */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, pk=TH.peaks, pf=TH.peaksFar, sn=TH.snow;
    /* the farthest range, pale */
    for(let x=-80;x<W+80;x+=26+R()*22) w4Peak(far,x,-3,-92-R()*10,26+R()*18,16+R()*12,pick(R,pf),sn,R);
    /* the middle range, with rulers bridging some of the gaps */
    let last=null;
    for(let x=-60;x<W+60;x+=22+R()*20){ const z=-56-R()*10, w=18+R()*14, h=12+R()*9; w4Peak(far,x,-2,z,w,h,pick(R,pk),sn,R);
      if(last&&R()<0.4){ const y=Math.min(h,last.h)*0.55-2, x0=last.x, x1=x; far.push([x0,y,z+1,x1-x0,0.7,1.6,'#f2c94c'],[x0,y+0.7,z+1,x1-x0,0.12,1.6,'#fbe38a']); for(let t=x0+1;t<x1;t+=1) far.push([t,y+0.2,z+2.62,0.1,(t|0)%5?0.25:0.45,0.05,'#4a3a1a']); }
      last={x,h}; }
    /* near range and big pencils */
    for(let x=-40;x<W+40;x+=30+R()*30){ const z=-30-R()*8; w4Peak(far,x,-2,z,14+R()*10,9+R()*6,pick(R,pk),sn,R); }
    for(let x=10+R()*30;x<W;x+=60+R()*50) w4FarPencil(far,x,-2,-44-R()*12,9+R()*6,pick(R,w4Card));
    /* newsprint: lines of print on the far ranges; blueprint: a grid drawn over the sky */
    if(TH.news) for(let x=-40;x<W+40;x+=18+R()*16){ const z=-48-R()*30, y=1+R()*5; for(let i=0;i<4;i++) far.push([x,y+i*0.9,z+1,6+R()*4,0.35,0.1,'#5a5a5a']); far.push([x,y+4,z+1,8,0.9,0.1,'#2a2a2a']); }
    if(TH.blue){ for(let y=-2;y<34;y+=4) S.glowFar.push([-60,y,-104,W+120,0.12,0.1,'#4a7acc']); for(let x=-60;x<W+60;x+=4) S.glowFar.push([x,-2,-104,0.12,36,0.1,'#4a7acc']); }
    /* card clouds hung on threads */
    if(!TH.blue) for(let x=-30;x<W+30;x+=16+R()*18){ const z=-26-R()*40, y=10+R()*7, w=5+R()*5, h=1.4+R()*1, c=TH.news?'#f2eee4':lit?'#5a4f9a':'#ffffff';
      far.push([x,y,z,w,h,0.4,c],[x+w*0.15,y+h,z,w*0.4,h*0.8,0.4,c],[x+w*0.5,y+h,z,w*0.3,h*0.45,0.4,c],[x+0.3,y-0.25,z-0.1,w-0.6,0.3,0.4,shade(c,0.86)]);
      far.push([x+w*0.35,y+h*1.8,z,0.06,40,0.06,'#9a9aa8']); }
    skyDisc(TH.disc,null,14.5);
    if(lit){ for(let x=-20;x<W+20;x+=5+R()*7){ const z=-20-R()*60, y=8+R()*10; w4StarCut(far,S.glowFar,x,y,z,0.5+R()*0.8,pick(R,['#ffe9a0','#fff2c2','#f6cf4a'])); }
      for(let x=4;x<W;x+=9+R()*9) w4StarCut(S.far,S.glow,x,9+R()*4,-3.5-R()*3,0.22+R()*0.15,'#ffe9a0'); }
    /* scraps of paper on the wind, near and far */
    S.addWeather('confetti',{n:70,cols:TH.scraps,size:[0.2,0.14],vel:[-0.5,-0.7,0]}); S.addWeather('confetti',{n:10,z:6,cols:TH.scraps,size:[0.3,0.2],box:[46,18,4],vel:[-0.6,-0.6,0]});
    if(!lit&&!TH.blue) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,'#fff4dc',-0.42);
    /* cranes flapping across the sky, and paper planes looping in the middle distance */
    for(let i=0;i<Math.ceil(W/70)+1;i++){ const g=new T.Group(), b=new T.Mesh(geo('w4craneB',w4mCrane),MAT.vox), wl=new T.Mesh(geo('w4craneL',()=>w4mCraneWing(-1)),MAT.vox), wr=new T.Mesh(geo('w4craneR',()=>w4mCraneWing(1)),MAT.vox);
      wl.position.set(-2*S8,3.4*S8,-0.4*S8); wr.position.set(2*S8,3.4*S8,-0.4*S8); g.add(b,wl,wr); g.rotation.y=Math.PI/2; g.scale.setScalar(2.4);
      const z=-16-R()*22, y0=10+R()*5, sp=1.4+R()*1.2, x0=R()*(W+80), ph=R()*9; world.add(g);
      critters.push({tick(dt,time){ const x=((x0+time*sp)%(W+80))-40; g.position.set(x,y0+Math.sin(time*0.8+ph)*0.8,z); const f=Math.sin(time*4.5+ph)*0.75; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    for(let i=0;i<Math.ceil(W/50);i++){ const c=pick(R,TH.kiteCols), m=new T.Mesh(geo('w4plane'+c,()=>w4mPlane(c)),MAT.vox), x0=R()*W, y0=7+R()*5, z=-6-R()*8, ph=R()*9, sp=0.35+R()*0.25, r=4+R()*3;
      m.scale.setScalar(1.4); world.add(m);
      critters.push({tick(dt,time){ const a=time*sp+ph; m.position.set(x0+Math.cos(a)*r,y0+Math.sin(a*2)*1.2,z); m.rotation.y=Math.sin(a)>0?0:Math.PI; m.rotation.z=Math.cos(a*2)*0.25; }}); }
  },
  /* on the card: origami trees and animals, pencils, pop-up houses, lanterns that light up at night, pinwheels, paper
     grass, and the clutter of a desk (books, tacks, erasers, clips, screwed-up paper) */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.08&&D.free(6)&&D.open) put(S.flora,w4dTree(R,pick(R,TH.blue?['#dfe9ff','#bcd4ff']:TH.news?['#c8c4b6','#a8a498']:['#6cc47a','#4fae9a','#8ac06a','#3fb8b0'])),D.jx(),y,D.zb(2.6,5),0.25);
    else if(r<0.12&&D.free(6)&&D.open) put(S.near,w4dPencil(pick(R,w4Card),R),D.jx(),y,D.zb(3.4,5.2));
    else if(r<0.16&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,4.4), c=pick(R,w4LanternCols); put(S.near,w4dLantern(c),x,y,z); if(lit){ S.glow.push([x+1.1,y+5.4,z+1.55,3.2,2.8,0.12,'#ffe9a0']); lamps.push({x:x/8+0.35,y:D.ty+0.8,z:z/8+0.3,col:0xffd27a,power:1.3,reach:7}); } }
    else if(r<0.18&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(4,4.8); put(S.near,w4dHouse(pick(R,w4Card)),x,y,z); if(lit){ S.glow.push([-5+x,3.2+y,z+4.25,2.6,2.6,0.1,'#ffd27a'],[2.4+x,3.2+y,z+4.25,2.6,2.6,0.1,'#ffd27a']); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.8,col:0xffc060,power:1.3,reach:7}); } }
    else if(r<0.22&&D.free(2)) put(S.near,R()<0.5?w4dFox():w4dRabbit(),D.jx(),y,D.zb(1.4,4.6));
    else if(r<0.25&&D.free(3)&&D.open) put(S.near,w4dCutCloud(),D.jx(),y,D.zb(2,4.6));
    else if(r<0.36) put(S.flora,w4dFlower(pick(R,w4Card)),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.42) put(S.near,w4dBooks(R),D.jx(),y,D.zb(1.3,5));
    else if(r<0.46) put(S.near,w4dCrayon(pick(R,w4Card)),D.jx(),y,D.zb(1.2,5));
    else if(r<0.5) put(S.near,w4dWad(),D.jx(),y,D.zb(1.2,5.2));
    else if(r<0.62) put(S.flora,w4dGrass(R,TH.cap),D.jx(),y,D.zb(1.2,5.4),1);
    const f=R(), zf=D.zf();
    if(f<0.1) put(S.near,w4dTack(pick(R,w4Card)),D.jx(),y,zf);
    else if(f<0.16) put(S.near,w4dEraser(),D.jx(),y,zf);
    else if(f<0.21) put(S.near,w4dClip(),D.jx(),y,zf);
    else if(f<0.36) put(S.flora,w4dGrass(R,TH.cap),D.jx(),y,zf,1);
  }
};

/* ---------- the levels ---------- */
/* 4-1: Pop-Up Foothills, on a white page in the morning. The letter balance, sticky tape, paper lanterns and the first
   swing over the ink; a crumbling paper bridge after the flag post; a pipe down to a filing room. */
function w4l1(){
  const B=LevelBuilder(250,'paper');
  B.room(0,219).room(224,249,0,15,true).start(6,2);
  B.ground(0,70).ground(80,95).ground(110,150).ground(163,219);
  /* for Blorp: a pencil of a pillar behind the start, with nothing to kick off */
  B.fill(0,2,1,12,HARD).coins(0,13,2).coinCol(0,14,1);
  B.coins(9,3,3).row(13,5,'?M?').enemy('gloop',18);
  /* the letter balance: one pan down, the other up, and up again to the shelf; the first twinkle hangs between them */
  B.sign(21,'A letter balance! Stand on one pan and it sinks as the other rises. Jump across to climb.');
  B.scales(24,4,29,4,3,2).ground(33,52,8).twinkle(27,9).coins(24,7,3).coins(29,9,3);
  B.row(38,12,'?B?').enemy('paperHopper',44,8).enemy('swoop',49,13,{span:8});
  /* sticky tape: two strips to kick up between, a ruler at the top, and the second twinkle above it */
  B.sign(55,'Sticky tape! Slow to walk on, but slide down it and you hardly slip. Kick up between the strips.');
  B.sticky(57,5,57,12).sticky(61,5,61,12).row(58,12,'===').twinkle(59,14).coinCol(59,5,5);
  B.enemy('gloop',66);
  /* lanterns over the ink */
  B.sign(68,'Paper lanterns fold away when you bounce on them. Use them to cross.');
  B.enemy('paperLantern',73,2.8).enemy('paperLantern',76.5,3).arc(72,6,7);
  B.enemy('paperHopper',86);
  /* the first swing */
  B.sign(91,'A paper swing! Hop on as it comes near, ride it across, and jump off at the far end.');
  B.plat(100,3,3,'s',6,1.2).coins(100,6,3);
  B.checkpoint(113);
  B.row(118,5,'B?B?B').enemy('gloop',122).enemy('stack',128);
  /* for Tumble: a card box with a cracked door, and coins inside */
  B.fill(134,2,140,5,HARD).clear(135,2,139,3).cracked(134,2,134,3).coinBox(135,2,139,3);
  B.row(144,6,'?').enemy('paperHopper',147);
  /* a bridge of thin paper: it gives way behind you */
  B.row(151,1,'KKKKKKKKKKKK').coins(152,3,10).enemy('puff',157,6,{rx:3});
  /* a pipe down to the filing room, and out again */
  B.warp(168,2,'w1a').enemy('gloop',173).warp(178,3,'w1b',true);
  B.row(182,5,'BFB').enemy('paperHopper',186);
  B.stairs(190,6).fill(196,2,196,7,HARD);
  B.goal(202);
  /* the filing room: a letter balance up to a shelf, and the third twinkle on it */
  B.fill(220,2,223,15,GROUND).ground(224,249).fill(224,2,224,15,HARD).fill(249,2,249,15,HARD);
  B.warp(226,2,'w1a',true).warp(245,2,'w1b').coinBox(229,2,233,3);
  B.scales(234,4,238,4,3,2).row(241,8,'===').twinkle(242,10).coins(241,9,3).coinCol(236,7,3);
  return B.L;
}

/* 4-2: The Cutting Room, on coloured card in the afternoon. Scissors on their tracks, paper spiders round their blocks,
   rubber stamps over sticky tape, and a cracked floor with a cellar under it. */
function w4l2(){
  const B=LevelBuilder(232,'paper');
  B.ground(0,48).ground(53,100).ground(106,160).ground(175,231);
  B.coins(5,3,3).row(9,5,'?N?').enemy('gloop',14);
  /* scissors: one along the floor, one up and down */
  B.sign(17,'Scissors! They snip to and fro along their track. Keep clear of the blades.');
  B.enemy('saw',22,2.1,{rx:6,sp:1.1}).coins(22,5,6);
  B.enemy('saw',33,6,{ry:-3.8,sp:1.3});
  B.row(37,5,'B?B').twinkle(38,9);
  /* the first paper spider */
  B.sign(41,'A paper spider creeps right round its block. Its back is all points: never land on it.');
  B.row(44,5,'HHH').enemy('skitter',45,6);
  /* stamps */
  B.enemy('paperStamp',58,7).enemy('paperStamp',63,7).coins(57,11,2).coins(62,11,2);
  /* for Pogo: a ruler seven up, and a life above it */
  B.row(70,8,'===').coins(70,9,3).row(71,12,'L');
  B.enemy('paperHopper',76).row(80,5,'?B?B?');
  /* up onto a desk with sticky tape across it, and a stamp over the tape */
  B.fill(86,2,87,4,HARD).ground(88,100,7).sticky(92,6,96,6).enemy('paperStamp',94,11).coins(91,8,7);
  B.checkpoint(110);
  /* a cracked floor: pound through to the cellar, where the third twinkle is; out by the shaft at the far end */
  B.sign(113,'Cracked paper! Pound it from above with {down} to break through.');
  B.stairs(116,4).ground(120,140,6).clear(124,2,136,4).cracked(126,5,127,5).clear(135,5,136,5).fill(136,2,136,3,HARD).twinkle(130,2).coins(128,2,5).enemy('gloop',132,6);
  B.stairs(141,4,-1);
  /* for Pip (and Pogo): a ruler far out from the end of the desk */
  B.row(153,8,'===').coins(153,9,3);
  B.enemy('paperHopper',148).row(150,5,'?');
  /* a ruler bridge over the ink, with scissors snipping across it; the second twinkle is in their path */
  B.row(161,3,'==============').coins(162,4,3).coins(170,4,3);
  B.enemy('saw',164,7,{rx:8,sp:0.9}).twinkle(168,7);
  B.enemy('swoop',186,10,{span:9}).row(180,5,'?M?');
  B.row(190,6,'HH').enemy('skitter',190,7).enemy('gloop',196);
  B.stairs(198,6).fill(204,2,204,7,HARD);
  B.goal(210);
  return B.L;
}

/* 4-3: Desk-Fan Drafts, on newsprint. A tall level: fans to ride up the cliffs, a flock of paper planes, the candyfloss
   and a draught too gentle for anyone but a glider, then fans set in the ink to cross it by. */
function w4l3(){
  const B=LevelBuilder(252,'paper',22);
  B.room(0,221).room(226,251,0,21,true);
  B.ground(0,40).ground(34,48,9).ground(65,78,9).ground(75,95,15).ground(96,150).ground(169,221);
  B.coins(5,3,3).row(9,5,'?F?').enemy('gloop',14);
  /* for Pogo: a ruler seven up */
  B.row(22,8,'===').coins(22,9,3);
  /* the first fan */
  B.sign(27,'A desk fan! Its draught lifts anyone a little, and a glider a long way. With candyfloss, hold {jump} to glide.');
  B.wind(31,2,32,10,0,125).coinCol(31,4,6);
  B.enemy('gloop',40,9).row(38,13,'?B?');
  /* paper planes across the gap */
  B.sign(45,'Paper planes! Land on one for a bounce, and on the next, and the next.',9);
  B.flock(47,66,11,1.6,-1,0.5);
  /* a second fan, up the cliff to the top of the page */
  B.wind(72,9,73,15,0,125).coinCol(72,11,4);
  B.twinkle(84,19).row(79,19,'?M?').enemy('swoop',91,19,{span:8}).enemy('paperHopper',88,15);
  /* for gliders only: a ruler far out from the cliff, with coins and a life */
  B.row(108,14,'===').coins(108,15,3).row(109,18,'L');
  B.enemy('gloop',100).enemy('paperHopper',104);
  /* a draught too gentle to lift anyone but a glider: the second twinkle floats at the top of it */
  B.sign(112,'Some fans only stir the air. Glide into them.');
  B.wind(116,2,118,15,0,60).twinkle(117,15,'fluff').coinCol(117,6,4);
  B.checkpoint(124);
  /* for Blorp: a pencil standing on nothing, coins on top */
  B.fill(130,5,130,17,HARD).coinCol(130,18,3);
  /* a wall, and a fan beside it */
  B.wind(137,2,138,12,0,125).coinCol(137,4,6).fill(140,2,141,10,HARD).enemy('paperHopper',146);
  /* fans set in the ink, to hop across by */
  B.fill(156,0,157,1,HARD).wind(156,2,157,8,0,125).fill(162,0,163,1,HARD).wind(162,2,163,8,0,125).coins(156,9,2).coins(162,9,2);
  B.warp(176,2,'w3a').enemy('paperStamp',181,8).warp(186,3,'w3b',true);
  B.row(189,5,'?B?');
  B.stairs(192,6).fill(198,2,198,7,HARD);
  B.goal(204);
  /* the fan room: a fan up to a high ruler, and the third twinkle on it */
  B.fill(222,2,225,21,GROUND).ground(226,251).fill(226,2,226,21,HARD).fill(251,2,251,21,HARD);
  B.warp(228,2,'w3a',true).warp(247,2,'w3b').coinBox(238,2,243,3);
  B.wind(233,2,234,13,0,125).coinCol(233,4,8).row(236,12,'===').twinkle(237,14).coins(236,13,3);
  return B.L;
}

/* 4-4: Blueprint Bridges. Over the ink almost all the way: ruler bridges with scissors on them, letter balances hung
   over the pit, two swings one after the other, and a crumbling bridge under a paper cloud. */
function w4l4(){
  const B=LevelBuilder(248,'paper');
  B.room(0,217).room(222,247,0,15,true);
  B.ground(0,30).ground(45,60).ground(74,94).ground(118,150).ground(167,217);
  B.coins(4,3,3).row(8,5,'?M?').enemy('paperHopper',14).enemy('puff',22,6,{rx:3});
  /* a ruler bridge, scissors running along it, and the first twinkle in plain sight above */
  B.row(31,1,'==============').enemy('saw',33,2.1,{rx:9,sp:0.8}).twinkle(38,5).coins(33,4,3);
  B.row(49,5,'B?B').enemy('gloop',54);
  /* a letter balance hung over the ink */
  B.scales(62,3,68,3,3,1.5).ground(74,94,5).coins(62,5,3).coins(68,7,3);
  B.enemy('paperStamp',82,10).enemy('paperHopper',89,5);
  /* two swings: Pip's coins far out between them, and the second twinkle above */
  B.plat(99,3,3,'s',6,1.2).plat(109,3,3,'s',6,1.2,1.6).coins(102,4,3).twinkle(106,9);
  B.checkpoint(122);
  B.row(126,5,'B?B').enemy('gloop',129);
  B.row(133,6,'HH').enemy('skitter',133,7);
  /* for Tumble: a card box with a cracked door on its far side */
  B.fill(140,2,146,5,HARD).clear(141,2,145,3).cracked(146,2,146,3).coinBox(141,2,145,3).row(142,9,'?');
  /* a long crumbling bridge, a paper cloud to bounce off above it */
  B.row(151,1,'KKKKKKKKKKKKKKKK').coins(152,3,14).enemy('puff',159,6,{rx:4});
  B.warp(172,2,'w4a').enemy('paperHopper',177).warp(182,3,'w4b',true);
  B.row(185,5,'?O?');
  B.stairs(188,6).fill(194,2,194,7,HARD);
  B.goal(200);
  /* the drawing office: kick up between two strips of tape for the third twinkle */
  B.fill(218,2,221,15,GROUND).ground(222,247).fill(222,2,222,15,HARD).fill(247,2,247,15,HARD);
  B.warp(224,2,'w4a',true).warp(243,2,'w4b').coinBox(237,2,240,3);
  B.sticky(229,5,229,12).sticky(233,5,233,12).row(230,12,'===').twinkle(231,14).coinCol(231,5,5);
  return B.L;
}

/* 4-5: Crumple's Crease, at night under cut-out stars. A last walk over everything the peaks have shown, then a pipe
   down into the paper dragon's den. */
function w4l5(){
  const B=LevelBuilder(194,'paper');
  B.ground(0,30).ground(41,60).ground(75,193);
  B.coins(5,3,3).row(9,5,'?M?').enemy('paperHopper',15).enemy('gloop',22);
  B.enemy('paperLantern',33,2.8).enemy('paperLantern',37,3).arc(32,6,6);
  /* the first twinkle, in plain sight over a ruler */
  B.row(46,5,'===').twinkle(47,8).enemy('paperHopper',53).enemy('saw',57,5,{ry:-2.9,sp:1.2});
  /* for Pogo: a ruler seven up */
  B.row(42,8,'==').coins(42,9,2);
  B.plat(65,3,3,'s',6,1.2).coins(65,6,3);
  B.checkpoint(80);
  /* a letter balance to the shelf; the second twinkle hangs over the risen pan */
  B.scales(86,4,91,4,3,2).ground(95,110,8).twinkle(92,10).enemy('swoop',106,12,{span:8});
  B.enemy('paperStamp',118,7).enemy('saw',124,2.1,{rx:4,sp:1});
  /* a cracked floor, and the third twinkle in the cellar */
  B.stairs(127,3).ground(130,142,5).clear(131,2,140,3).cracked(133,4,134,4).clear(139,4,140,4).fill(140,2,140,2,HARD).twinkle(136,2).coins(132,2,4);
  B.stairs(143,3,-1);
  /* for Tumble: a cracked wall with coins behind */
  B.cracked(147,2,147,3).fill(147,4,152,4,HARD).fill(152,2,152,3,HARD).coinBox(148,2,151,3);
  B.sign(154,'Crumple\'s den. Jump his low swoops, stay under his high ones, and stomp him when he lies flat.');
  B.warp(155,2,'w5in');
  /* the den: walls to the top, the pipe out at the left, the dragon in the middle */
  B.fill(158,2,159,15,HARD).fill(191,2,192,15,HARD).warp(160,2,'w5in',true);
  B.boss(178,163,189,9,'crumple');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* a giant origami crane on a stack of books, and its wings */
function w4mpBooks(){ const b=[]; const cs=['#e8574a','#5a8fe0','#f6cf4a','#6cc47a']; for(let i=0;i<4;i++){ const w=20-i*2.4, d=16-i*1.6, y=i*2.2; b.push([-w/2,y,-d/2,w,2.2,d,cs[i]],[-w/2+0.5,y+0.3,d/2,w-1,1.6,0.15,'#fbf8f1']); } return b; }
function w4mpCrane(){ const c='#fbf8f1',d='#e2dccf',p='#f58fb3',k='#2c2447', b=[];
  /* body: a diamond of folded paper */
  for(let i=0;i<5;i++){ const w=12-Math.abs(i-2)*3.2, h=1.6; b.push([-w/2,i*h,-3,w/2,h,6,c],[0,i*h,-3,w/2,h,6,d]); }
  /* the neck rising to the right, the head bent over; the tail rising to the left */
  for(let i=0;i<8;i++) b.push([4+i*0.9,4+i*1.8,-0.8,1.6,1.9,1.6,i%2?c:d],[-5.6-i*0.9,4+i*1.8,-0.8,1.6,1.9,1.6,i%2?d:c]);
  b.push([10.4,18.4,-0.9,3.6,1.6,1.8,c],[13.6,17.8,-0.5,2.2,1,1,p],[11.4,19,0.92,0.6,0.6,0.1,k],[-13.6,18.4,-0.6,2,3,1.2,d]);
  /* the wings: folded plates stepping up and out to either side, in a V */
  for(let i=0;i<7;i++){ const w=11-i*1.3, y=5+i*1.7, o=2.4+i*1.5; b.push([-w/2,y,o,w,1.2,1.6,i%2?d:c],[-w/2,y,-o-1.6,w,1.2,1.6,i%2?c:d]); }
  b.push([-1,17,12.4,2,1,1.4,p],[-1,17,-13.8,2,1,1.4,p]);
  return b; }
defWorld({name:'Papercraft Peaks',theme:'paper',levels:[w4l1,w4l2,w4l3,w4l4,w4l5],
  map:{
    /* flat sheets of cream paper, green card on the low ground, folded coloured card on the heights */
    ground:(h,p)=>[h>=4?(p<0.5?['#f6cf4a','#f2c23a']:['#f58fb3','#ef80a8']):p<0.25?['#fbf8f1','#f1ead8']:['#7ccf86','#72c47c'],['#f1e6cf','#e2d4b8']],
    pond:['#4a5aa8','#2c3566','#1d2452'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2.2)) M.put(M.flora,w4dTree(c.R,pick(c.R,['#6cc47a','#4fae9a','#3fb8b0','#8ac06a'])),c.x,c.y,c.z,0.6,0.2);
      else if(r<0.15&&c.clear(2.6)) M.put(M.land,w4dPencil(pick(c.R,w4Card),c.R),c.x,c.y,c.z,0.55);
      else if(r<0.19&&c.clear(1.6)){ M.put(M.land,w4dHouse(pick(c.R,w4Card)),c.x,c.y,c.z,0.45); if(c.r2<0.3) M.lamp(c.x,c.y+0.5,c.z+0.4,0xffd27a,0.9,4); }
      else if(r<0.23){ M.put(M.land,w4dLantern(pick(c.R,w4LanternCols)),c.x,c.y,c.z,0.6); M.glow.push([c.x+0.1,c.y+0.42,c.z-0.05,0.2,0.18,0.18,'#ffe9a0']); }
      else if(r<0.36) M.put(M.flora,w4dFlower(pick(c.R,w4Card)),c.x,c.y,c.z,0.75,1);
      else if(r<0.42) M.put(M.land,w4dBooks(c.R),c.x,c.y,c.z,0.5);
      else if(r<0.46) M.put(M.land,r<0.44?w4dFox():w4dRabbit(),c.x,c.y,c.z,0.7);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#fbf8f1','#f6cf4a','#f58fb3']),size:0.05,span:0.8,rate:0.2+c.r2*0.2}); },
    /* the crane, bobbing a little on its books */
    landmark(M,x,y,z){ M.put(M.land,w4mpBooks(),x,y,z,1); const cr=M.part(w4mpCrane(),x,y+8.8*S8+0.15,z,1.5);
      M.bob(cr,0.1,0.7,0.04); M.lamp(x,y+1.4,z+1.6,0xfff1c8,1.1,6); }
  }});
