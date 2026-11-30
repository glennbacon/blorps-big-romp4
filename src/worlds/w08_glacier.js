/* ================= World 8: Glacier Glide ================= */
/* The far north under the northern lights: frozen lakes, ice cliffs, igloos, snowmen, pines bowed with snow, a frozen
   waterfall, and icebergs in black water. The world of ice underfoot and of the frost form: the ground slides, the
   frostberry is everywhere, and a frozen monster is a step to stand on. Also blizzards that push, bouncy snowdrifts,
   ice floes that sink when stood on, hot springs, a tide that comes in, and a yeti at the end of it.
   Its own creatures: the Belly Flopper (a penguin that belly-slides at the hero), the Snowbowler (a snowball that rolls
   and grows), the Flurry (a squall that drops hail and cannot be stomped, only frozen), the Thunk (a block of ice
   that drops on whoever walks under), and in new bodies the snowy owl, the snow puff, the snow hare and the snow
   geese. The boss is Big Brrr. */

/* ---------- the tune ---------- */
/* @song */
/* E dorian, a skater's waltz in three: a celesta tune that glides up and turns, a music box twinkling arpeggios over
   it, a soft pad of frosted strings, oom-pah-pah from the bass and the stabs, and sleigh bells for a drum kit. The
   middle section borrows C and G from the major and leans on B7 to come home. */
SONGS.glacier=(()=>{
  const h='E5 - - F#5 G5 -  B5 - - A5 G5 -  C#5 - - E5 A5 -  G5 - F#5 - E5 - ';
  const a=h+'F#5 - - A5 D6 -  C#6 - B5 - A5 -  G5 - F#5 - E5 -  F#5 - - - D#5 - ';
  const a2=h+'F#5 - - A5 D6 -  B5 - A5 - G5 -  E5 - C#5 - E5 -  E5 - - - . . ';
  const b='E6 - - D6 C6 -  B5 - - G5 D5 -  F#5 - A5 - D6 -  C#6 - - B5 A5 -  G5 - - E5 C5 -  D5 - G5 - B5 -  D#6 - - C#6 B5 -  A5 - F#5 - D#5 - ';
  const ch='Em Em A A D D Em B  Em Em A A D G A Em  C G D A C G B B7  Em Em A A D G A Em';
  const d='k r t r t r ';
  return song({key:'E dorian',bpm:152,bpb:3,ec:0.5,fb:0.36},
    [{w:'sine',v:0.15,h:4,g:0.95,e:1,r:0.45,pan:-0.1},a+a2+b+a2],
    [{w:'triangle',v:0.05,h:3,g:0.45,pan:0.4,e:1},musArp(ch,6,'1 5 8 3^ 8 5','E4')],
    [{w:'sawtooth',v:0.011,a:0.3,s:0.8,g:1,lp:[1.4,4],r:0.7,pan:-0.35},musChord(ch,6,'x - - - - -','E3')],
    [{w:'triangle',v:0.06,g:0.35,lp:[6,2],pan:0.2},musChord(ch,6,'. . x . x .','E4')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,6,'1 - - 5 - -','E2')],
    [{dr:1,v:0.75},('kx r t r t r '+d.repeat(6)+'k r t r s s ').repeat(3)+'kx r t r t r '+d.repeat(5)+'k . l . m . k l m s s s ']);
})();
/* @endsong */

/* ---------- models: the lane ---------- */
/* a pine bowed under its snow: tiers of dark needles, each with a white load on top and a drip of it at the edge */
function w8dPine(R){ const g='#2c5f55',g2='#367064',s='#ffffff',s2='#e2eefa',t='#5e4436', b=[], n=4+((R()*2)|0), lean=(R()<0.5?-1:1)*(0.3+R()*0.4);
  b.push([-0.9,0,-0.9,1.8,4,1.8,t]);
  for(let i=0;i<n;i++){ const w=12-i*2.3, y=3+i*3, x=lean*i*0.6;
    b.push([x-w/2,y,-w/2,w,2.2,w,i%2?g:g2],[x-w/2+0.3,y+2.2,-w/2+0.3,w-0.6,0.9,w-0.6,i%2?s:s2],[x-w/2-0.5,y+0.4,-w/2+1.2,1,1.6,w-2.4,s2],[x+w/2-0.5,y+0.4,-w/2+1.2,1,1.6,w-2.4,s]); }
  const top=3+n*3, x=lean*n*0.6; b.push([x-1,top,-1,2,1.6,2,g],[x-0.6+lean*1.5,top+1.4,-0.8,1.6,1.2,1.6,s],[x-0.3+lean*2.6,top+0.8,-0.6,1.2,0.9,1.2,s2]);
  return b; }
/* a snowman with a carrot, a scarf and a hat that has seen better winters */
function w8dSnowman(R){ const w='#ffffff',l='#e6f0fa',sc=pick(R,['#e8384f','#3f8fe6','#ffb020','#7c4ad8']), k='#2a2238', st='#6a4a3a';
  return [[-3.6,0,-3.2,7.2,6,6.4,w],[-3.2,0.4,-3.6,6.4,5.2,7.2,l],[-2.6,6,-2.3,5.2,4.4,4.6,w],[-1.9,10.4,-1.7,3.8,3.4,3.4,w],
    [-1.2,12,1.7,0.6,0.6,0.3,k],[0.6,12,1.7,0.6,0.6,0.3,k],[-0.3,11.2,1.7,0.6,0.6,2.4,'#ff8a2a'],[-0.9,10.9,1.7,0.4,0.4,0.2,k],[-0.2,10.7,1.7,0.4,0.4,0.2,k],[0.5,10.9,1.7,0.4,0.4,0.2,k],
    [-0.3,8.6,2.3,0.6,0.6,0.3,k],[-0.3,7,2.3,0.6,0.6,0.3,k],[-0.3,4,3.2,0.7,0.7,0.3,k],
    [-2.3,9.8,-2,4.6,1,4,sc],[0.8,7.4,1.6,1.2,2.6,0.6,sc],[-2,13.8,-1.8,4,0.6,3.6,k],[-1.4,14.4,-1.3,2.8,2.6,2.6,k],[-1.4,14.6,-1.35,2.8,0.6,2.7,sc],
    [-7,8.2,-0.3,4.4,0.6,0.6,st],[-7.6,8.8,-0.3,0.6,1.4,0.6,st],[2.6,8.4,-0.3,4.2,0.6,0.6,st],[6.2,9,-0.3,0.6,1.2,0.6,st]]; }
/* an igloo: courses of snow blocks, a tunnel for a door, and a dark doorway (lit inside at dusk) */
function w8dIgloo(){ const w='#f6faff',l='#e1ecf8',d='#b5cbe4', b=[], rows=[[24,0],[23,2.2],[21,4.4],[18,6.6],[14,8.6],[9,10.4],[4,11.8]];
  rows.forEach(([s,y],i)=>{ b.push([-s/2,y,-s/2,s,2.2,s,i%2?w:l],[-s/2,y+2.05,s/2-0.1,s,0.15,0.2,d]); for(let x=-s/2+(i%2?1.6:3.6);x<s/2-1;x+=4.4) b.push([x,y,s/2-0.05,0.25,2.2,0.15,d]); });
  b.push([-4.4,0,8,8.8,6.4,8,w],[-3.6,6.4,8.6,7.2,1,6.8,l],[-2.4,0,16,4.8,4.8,0.2,'#22304a'],[-4.4,6.2,15.9,8.8,0.3,0.2,d]);
  return b; }
/* clear ice standing up out of the snow in crystals */
function w8dIceSpire(R){ const a='#bfeaff',l='#eafaff',d='#7cc0ea', b=[]; const n=2+((R()*3)|0);
  for(let i=0;i<n;i++){ const x=(i-n/2)*2.2+R(), h=5+R()*9, w=1.4+R()*1.2, z=R()*2-1; b.push([x,0,z,w,h,w,i%2?a:l],[x+0.2,h,z+0.2,w-0.4,1.2,w-0.4,l],[x+w-0.3,0.6,z+w,0.3,h-1.2,0.1,d]); }
  return b; }
/* a drift of snow, and a stone in a snow cap */
function w8dDrift(){ return [[-4,0,-2.5,8,1.2,5,'#ffffff'],[-2.5,1.2,-1.6,5,1,3.4,'#f1f7ff'],[-1,2.2,-0.8,2.2,0.6,1.8,'#ffffff']]; }
function w8dStone(c){ return [[-2.4,0,-1.8,4.8,2.4,3.6,c],[-1.6,2.4,-1.2,3.4,1,2.6,shade(c,1.12)],[-2.6,3.1,-1.9,5,0.8,3.8,'#ffffff'],[-1.4,3.9,-1,2.8,0.5,2,'#f2f8ff']]; }
/* a sled left by the path */
function w8dSled(){ const r='#d8384a',d='#8a2030',m='#c9d3e0'; return [[-4,1.2,-2,8,0.8,4,r],[-4,2,-2,8,0.3,0.4,d],[-4,2,1.6,8,0.3,0.4,d],[-4.6,0,-2.2,9.6,0.5,0.5,m],[-4.6,0,1.7,9.6,0.5,0.5,m],[4.6,0.4,-2.2,0.5,1.4,4.4,m],[-3,0.5,-2,0.6,0.8,0.5,m],[2.4,0.5,-2,0.6,0.8,0.5,m],[-3,0.5,1.5,0.6,0.8,0.5,m],[2.4,0.5,1.5,0.6,0.8,0.5,m]]; }
/* an ice-fishing hut: a box on runners with a stovepipe and a little window */
function w8dFishHut(){ const r='#3b6fb0',d='#24497a',w='#f4f9ff',k='#4a3a30'; return [[-6,0,-5,12,0.8,10,'#9aa8b8'],[-5.5,0.8,-4.5,11,8,9,r],[-6,8.8,-5.2,12,1,10.4,w],[-5,9.8,-4.4,10,0.8,8.8,'#ffffff'],
  [-1.6,0.8,4.6,3.2,5.6,0.2,d],[2.2,4,4.6,2.6,2.4,0.2,k],[3.4,10,-1,1.2,5,1.2,'#5a5a66'],[3.2,15,-1.2,1.6,0.6,1.6,'#3a3a44']]; }
function w8dFishHutGlow(){ return [[2.4,4.2,4.75,2.2,2,0.1,'#ffd27a']]; }
/* small things on the lip: snow tufts and ice shards */
function w8dTuft(){ return [[-1.5,0,-1,3,0.7,2,'#ffffff'],[-0.6,0.7,-0.6,1.4,0.4,1.2,'#f4f9ff']]; }
function w8dShard(){ return [[-0.5,0,-0.5,1,2.2,1,'#bfeaff'],[0.5,0,-0.3,0.8,1.3,0.8,'#eafaff']]; }

/* ---------- models: the far view ---------- */
function w8fGoose(){ const w='#ffffff',g='#b9c6d6',k='#2a2238',o='#ff9a2a'; return [[-3,0,-1,6,2,2,w],[3,1,-0.6,2.4,1,1.2,w],[5,1.2,-0.4,1.2,0.6,0.8,o],[-4.4,0.6,-0.6,1.6,1,1.2,g],[-2,1.6,-4.6,3.2,0.4,3.8,g],[-2,1.6,0.8,3.2,0.4,3.8,g],[3.6,1.7,-0.7,0.4,0.4,0.2,k]]; }
function w8fFloe(R){ const w='#f4f9ff',a='#bfe0f6', s=6+R()*10; return [[-s/2,0,-s*0.35,s,1.2,s*0.7,w],[-s/2+1,1.2,-s*0.3+0.6,s-2,0.6,s*0.6-1.2,'#ffffff'],[-s/2,-0.6,-s*0.35,s,0.6,s*0.7,a]]; }

/* ---------- models: the creatures ---------- */
/* the Belly Flopper: a penguin with somewhere to be */
function w8mPenguin(){ const k='#232a44',w='#ffffff',o='#ff9a2a'; return [[-3,0.8,-2.8,6,6,5.6,k],[-2.4,6.8,-2.2,4.8,1.2,4.4,k],[-2.2,1,2.5,4.4,4.8,0.6,w],[-1.6,5.2,2.6,3.2,1.2,0.5,w],
  ...eye(-2.1,5,2.9,1.7,1.7,0.8,0.9,0.7,0.3),...eye(0.4,5,2.9,1.7,1.7,0.8,0.9,0.2,0.3),[-0.8,4.1,3,1.6,0.9,1.8,o],[-2.6,0,-0.4,2,0.8,2.8,o],[0.6,0,-0.4,2,0.8,2.8,o],
  [-3.8,2.4,-1.4,0.9,3.4,2.4,k],[2.9,2.4,-1.4,0.9,3.4,2.4,k],[-2.4,7.6,2.2,1.4,0.5,0.4,'#ffc928'],[1,7.6,2.2,1.4,0.5,0.4,'#ffc928']]; }
/* the Snowbowler: a snowball with a face, drawn round its middle so that it can roll */
function w8mSnowbowler(){ const w='#ffffff',l='#e8f3ff',d='#cfe2f6'; return [[-3,-3,-3,6,6,6,w],[-2.2,-3.6,-2.2,4.4,7.2,4.4,l],[-3.6,-2.2,-2.2,7.2,4.4,4.4,l],[-2.2,-2.2,-3.6,4.4,4.4,7.2,d],
  ...eye(-2.2,0,3.4,1.8,1.8,0.9,1,0.7,0.3),...eye(0.4,0,3.4,1.8,1.8,0.9,1,0.2,0.3),[-1.4,-1.8,3.5,2.8,0.6,0.3,'#2a2238'],[-0.4,-1.2,3.6,0.8,0.8,1.2,'#ff8a2a'],[-3,1.9,3.3,2,0.5,0.4,'#7a8aa8'],[1,1.9,3.3,2,0.5,0.4,'#7a8aa8']]; }
/* the Thunk: a block of ice with a frown, the size of a wardrobe */
function w8mThunk(){ const c='#bfe4f8',l='#eef9ff',d='#86bde0'; const b=[[-8,0,-5,16,16,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,5,16,1,0.2,d],[-8,0,5,1,16,0.2,l],[7,0,5,1,16,0.2,d],
  [-5,4,5,1,8,0.15,l],[3.5,2,5,0.8,6,0.15,l],[-5.5,8.5,5,3.6,3,0.3,WHITE],[1.9,8.5,5,3.6,3,0.3,WHITE],[-4.4,9,5.3,1.6,1.6,0.15,INK],[2.8,9,5.3,1.6,1.6,0.15,INK],[-6,11.8,5,4.4,1,0.5,d],[1.6,11.8,5,4.4,1,0.5,d],
  [-3.6,4.2,5,7.2,1.2,0.3,'#2a3550'],[-4.2,5.4,5,1,0.8,0.3,'#2a3550'],[3.2,5.4,5,1,0.8,0.3,'#2a3550']];
  for(let x=-7;x<7;x+=3.6) b.push([x,-1.6,-3,2.2,1.6,6,'#ffffff']); for(let x=-6;x<7;x+=4) b.push([x,16,-3,1.6,1,4,'#ffffff']); return b; }
/* the Flurry: a squall with a scowl, bristling with icicles so that nobody stands on it until it is frozen */
function w8mFlurry(){ const c='#9fb0cc',l='#c4d0e2',d='#6f7f9e',i='#bfeaff'; return [[-4,1,-2.5,8,3.4,5,c],[-2.8,4.4,-2,5.6,1.6,4,l],[-1.4,6,-1.4,3,1,2.8,l],[-5,1.6,-1.6,1.2,2,3.2,c],[3.8,1.6,-1.6,1.2,2,3.2,c],[-3.4,0.4,-2,6.8,0.7,4,d],
  ...eye(-2.6,2.2,2.5,2,1.8,1,1,0.8,0.2),...eye(0.6,2.2,2.5,2,1.8,1,1,0.2,0.2),[-2.9,4,2.5,2.4,0.6,0.5,'#5a6a88'],[0.5,4,2.5,2.4,0.6,0.5,'#5a6a88'],[-0.9,1.4,2.5,1.8,0.5,0.2,INK],
  [-2.2,6.4,-0.4,0.8,1.6,0.8,i],[-0.3,7,-0.4,0.8,2,0.8,i],[1.6,6.4,-0.4,0.8,1.6,0.8,i],[-3,-0.8,-0.4,0.8,1.2,0.8,i],[0,-1.2,-0.4,0.8,1.6,0.8,i],[2.4,-0.8,-0.4,0.8,1.2,0.8,i]]; }
function w8mHail(){ return [[-1,-1,-1,2,2,2,'#f2fbff'],[-0.6,-1.3,-0.6,1.2,2.6,1.2,'#cfeaff']]; }
/* the snow puff: a puff of a cloud with frost on its cheeks */
function w8mSnowPuff(){ const w=WHITE,l='#e4f2ff'; return [[-2.5,1,-2.5,5,5,5,w],[-1.8,0.4,-1.8,3.6,6.2,3.6,w],[-3.1,1.8,-1.8,6.2,3.4,3.6,l],[-1.8,1.8,-3.1,3.6,3.4,6.2,w],
  ...eye(-1.9,3,2.5,1.5,1.6,0.8,0.9,0.5,0.3),...eye(0.4,3,2.5,1.5,1.6,0.8,0.9,0.2,0.3),[-2.6,2.4,2.5,1,0.6,0.3,'#9fd8ff'],[1.6,2.4,2.5,1,0.6,0.3,'#9fd8ff'],[-0.5,1.9,2.6,1,0.4,0.2,INK]]; }
/* the snowy owl, for the swooper, and its wings */
function w8mOwl(){ const w='#ffffff',f='#2a2238',y='#ffd23e',g='#dfe6ee'; return [[-2.4,0.6,-2.6,4.8,4.4,5.2,w],[-2.2,5,-2.2,4.4,1,4.4,w],[-2.6,1.6,2.4,5.2,3.2,0.4,g],
  [-1.9,3,2.7,1.6,1.6,0.3,y],[0.3,3,2.7,1.6,1.6,0.3,y],[-1.5,3.4,2.95,0.8,0.8,0.2,f],[0.7,3.4,2.95,0.8,0.8,0.2,f],[-0.4,2.2,2.8,0.8,0.9,0.8,'#5a4a3a'],
  [-1.6,1.2,2.6,0.6,0.4,0.2,f],[0.8,1.6,2.6,0.6,0.4,0.2,f],[-0.4,0.9,2.6,0.6,0.4,0.2,f],[-1.6,0,-0.6,1.2,0.8,1.6,'#5a4a3a'],[0.4,0,-0.6,1.2,0.8,1.6,'#5a4a3a']]; }
function w8mOwlWing(sx){ const w='#ffffff',f='#2a2238'; const b=[[0,-0.5,-2,4.2,1,4,w],[4.2,-0.3,-1.4,2.4,0.7,3,w],[1.4,0.5,-1,0.6,0.12,0.6,f],[3.4,0.4,0,0.6,0.12,0.6,f],[5.4,0.4,-0.6,0.6,0.12,0.6,f]]; return sx>0?b:mirrored(b); }
/* the snow hare, for the copycat: it jumps when you do */
function w8mHare(){ const w='#ffffff',l='#e6eef8',p='#ffb3c7'; return [[-3,0.6,-2.8,6,4.6,5.6,w],[-2.4,5.2,-2,4.8,2.6,4,w],[-2,7.8,-0.6,1.4,3.6,1,l],[0.6,7.8,-0.6,1.4,3.6,1,l],[-1.7,8.4,0.42,0.8,2.6,0.1,p],[0.9,8.4,0.42,0.8,2.6,0.1,p],
  ...eye(-1.9,5.8,2,1.4,1.4,0.7,0.9,0.5,0.2),...eye(0.5,5.8,2,1.4,1.4,0.7,0.9,0.2,0.2),[-0.4,5.4,2.1,0.8,0.5,0.3,p],[-2.6,0,1.2,1.8,0.8,1.8,l],[0.8,0,1.2,1.8,0.8,1.8,l],[-1,1.4,-3.6,2,2,1,w]]; }
/* the snow goose, for a flock: the colour is the band round its neck */
function w8mGoose(c){ const w='#ffffff',g='#d7e0ea',o='#ff9a2a',k=INK; return [[-3.6,1,-2,6.4,2.6,4,w],[2.4,2.4,-1,1.6,3.4,2,w],[3.2,5.4,-1,2.6,1.6,2,w],[5.6,5.6,-0.6,1.6,0.8,1.2,o],[4.4,6.2,1,0.6,0.6,0.2,k],
  [2.4,3.6,-1.1,1.7,0.8,2.2,c],[-4.6,1.8,-1.4,1.4,1.4,2.8,g],[-2.6,3.2,-4.6,4.4,0.6,2.8,g],[-2.6,3.2,1.8,4.4,0.6,2.8,g],[-0.6,0,-0.6,0.6,1,0.6,o],[0.6,0,-0.6,0.6,1,0.6,o]]; }
/* Big Brrr: shaggy, horned, blue in the face; his arms are separate so that he can beat the ground with them */
function w8mBrrr(){ const f='#f4f8ff',s='#d4e2f2',d='#a6bcd8',k='#6f9ad0',m='#2a1f45',t='#ffffff',h='#e8d8b0'; return [
  [-5,1.4,-4,10,8.4,8,f],[-4.4,9.6,-3.4,8.8,3.2,6.8,f],[-3.4,12.6,-2.6,6.8,0.8,5.2,s],[-5.6,2.6,-3,1,5.6,6,s],[4.6,2.6,-3,1,5.6,6,s],
  [-3.4,5.2,3.95,6.8,5,0.4,k],...eye(-2.9,8,4.35,2.1,2,1.1,1.1,0.6,0.4),...eye(0.8,8,4.35,2.1,2,1.1,1.1,0.4,0.4),[-3.3,10.1,4.35,2.7,0.7,0.5,d],[0.6,10.1,4.35,2.7,0.7,0.5,d],
  [-2.2,5.7,4.35,4.4,1.7,0.3,m],[-1.8,6.8,4.6,0.9,0.6,0.2,t],[0.9,6.8,4.6,0.9,0.6,0.2,t],[-1.9,5.7,4.6,0.8,0.7,0.2,t],[1.1,5.7,4.6,0.8,0.7,0.2,t],[-0.6,7.6,4.4,1.2,0.6,0.5,'#4a6ea8'],
  [-4.6,12.4,-0.8,1.6,1.4,1.6,h],[-5.4,13.6,-0.6,1.2,1.6,1.2,h],[-5.8,15,-0.4,0.8,1,0.8,h],[3,12.4,-0.8,1.6,1.4,1.6,h],[4.2,13.6,-0.6,1.2,1.6,1.2,h],[5,15,-0.4,0.8,1,0.8,h],
  [-3.4,1.8,4,6.8,3.2,0.3,s],[-4.8,0,-2.2,3.8,1.6,6.4,s],[1,0,-2.2,3.8,1.6,6.4,s],[-4.6,0.2,4.2,0.8,0.8,0.3,d],[-3.4,0.2,4.2,0.8,0.8,0.3,d],[1.2,0.2,4.2,0.8,0.8,0.3,d],[2.4,0.2,4.2,0.8,0.8,0.3,d],
  [-5,1,3.6,1.6,1.2,0.6,f],[-2,1,3.8,1.6,1,0.5,f],[1.2,1,3.8,1.6,1,0.5,f],[3.6,1,3.6,1.4,1.2,0.6,f]]; }
function w8mBrrrArm(sx){ const f='#f4f8ff',s='#d4e2f2',k='#6f9ad0'; const b=[[0,-6,-1.6,2.8,6.8,3.2,f],[-0.3,-4,-1.8,3.4,2,3.6,s],[-0.2,-8,-1.8,3.2,2.2,3.6,k],[0,-8.6,-1.4,0.8,0.8,0.8,'#ffffff'],[1.6,-8.6,-1.4,0.8,0.8,0.8,'#ffffff']]; return sx>0?b:mirrored(b); }
function w8mBigSnow(){ return scaled(mSnowball(),2.1); }
function w8mBigIcicle(){ const c='#bfeaff',d='#7cc4ee',l='#f2fbff'; return [[-2,0,-2,4,3,4,c],[-1.5,-2.4,-1.5,3,2.4,3,c],[-1,-4.4,-1,2,2,2,d],[-0.5,-5.8,-0.5,1,1.4,1,d],[-1.6,1.2,1.9,0.8,1.6,0.2,l]]; }

/* ---------- bouncy snowdrifts and ice shelves ---------- */
BOUNCE_LOOKS.glacierDrift=function(g,part,c){
  PX(g,c[0],0,0,16,16); for(const q of [[2,3,4],[9,6,3],[5,11,5],[12,1,3]]) PX(g,c[1],q[0],q[1],q[2],1);
  if(part===1){ PX(g,c[2],0,10,16,6); for(let x=0;x<16;x++){ const d=(Math.sin(x*1.7)+1)*1.5|0; PX(g,c[0],x,10,1,d); } PX(g,'#ffffff',0,0,16,2); PX(g,'#ffffff',0,2,3,1); PX(g,'#ffffff',8,2,4,1); }
  else { PX(g,'#ffffff',0,0,16,1); PX(g,c[2],7,7,2,2); } };
SEMI_LOOKS.glacierShelf=function(g,part,R){
  PX(g,'#a8e0ff',0,0,16,16); PX(g,'#ffffff',0,0,16,2); PX(g,'#e4f6ff',0,2,16,1);
  if(part===0){ for(let i=0;i<6;i++) PX(g,'#dff4ff',(R()*14)|0,3+((R()*12)|0),3,1); return; }
  PX(g,'#6fb4e2',0,7,16,1); for(const x of [2,6,11,14]) PX(g,'#d6f0ff',x,3,1,3);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.glacierShelf='#6fb4e2';

/* ---------- the creatures' rules ---------- */
/* The Belly Flopper waddles about its patch, turning at ledges. When it sees the hero ahead on its own level it drops
   to its tummy (a short tell) and toboggans at him until it meets a wall or runs out of slide, then gets up and shakes
   itself off. It can be stomped either way up. */
defEnemy('glacierFlopper',{h:0.95,stomp:true, init(e){ e.vx=-1.2; e.st=0; e.stT=0; e.dir=-1; },
  mesh:()=>G1('w8penguin',w8mPenguin),
  box:e=>[e.y,e.st===2?0.6:0.95],
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; e.dir=e.vx<0?-1:1; walk(e,dt);
      if(e.onGround&&e.stT<=0&&!p.dead&&(p.x-e.x)*e.dir>0.4&&Math.abs(p.x-e.x)<7&&Math.abs(p.y-e.y)<1.2){ e.st=1; e.stT=0.4; } }
    else if(e.st===1){ const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; if(e.stT<=0){ e.st=2; e.stT=2.2; e.vx=e.dir*7.2; if(onScreen(e)){ soundAt(e.x); sfx.glide(); } } }
    else if(e.st===2){ const hit=walk(e,dt); e.vx=sgn(e.vx||e.dir)*Math.max(0,Math.abs(e.vx)-2.2*dt); if(Math.random()<dt*12) dust(e.x-sgn(e.vx)*0.4,e.y,1,-sgn(e.vx),'#ffffff');
      if(hit||e.stT<=0||Math.abs(e.vx)<0.6){ e.st=3; e.stT=0.7; e.vx=0; } }
    else { const v=e.vx; e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=1.2; e.vx=e.dir*1.2; } else e.vx=v; } },
  anim(e,m,dt,time){ const q=m.children[0]; q.rotation.order='ZYX';
    if(e.st===2){ q.rotation.set(0,e.dir*Math.PI/2,-e.dir*Math.PI/2); q.position.set(-e.dir*0.35,0.34,0); }
    else { q.position.set(0,e.st===1?-0.05:0,0); q.rotation.set(0,e.dir*0.6,e.st===1?-e.dir*0.5:Math.sin(time*9+e.x)*0.12); } }});
/* The Snowbowler sits until the hero is on its level and near, then rolls at him, picking up snow as it goes until
   it is half as big again. A wall bursts it. Stomped, it is a puff of powder. */
defEnemy('glacierBowler',{w:0.75,h:0.75,stomp:true, init(e){ e.st=0; e.sz=0.75; e.rot=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), m=vmesh('w8bowler',w8mSnowbowler); m.position.y=3*S8; g.add(m); return g; },
  onKill(e){ puff(e.x,e.y+e.sz*0.5,'#ffffff',8,0.2,0.7); },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.vx=0; walk(e,dt); e.dir=p.x<e.x?-1:1; if(!p.dead&&e.onGround&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-e.y)<1.5&&onScreen(e)){ e.st=1; e.vx=e.dir*1.5; } }
    else { const want=e.dir*4.4; e.vx+=(want-e.vx)*Math.min(1,dt*1.6); const hit=walk(e,dt); e.rot-=e.vx*dt/(e.sz*0.5);
      if(e.onGround&&e.sz<1.15){ e.sz=Math.min(1.15,e.sz+dt*0.16); e.w=e.sz; e.h=e.sz; }
      if(hit){ e.gone=true; burst(e.x,e.y+e.sz*0.5,'#ffffff',12,5,0.16,0.5); if(onScreen(e)){ soundAt(e.x); sfx.shatter(); } } } },
  anim(e,m,dt,time){ const q=m.children[0], k=e.sz/0.75; q.scale.setScalar(k); q.position.y=3*S8*k; q.rotation.z=e.rot; q.rotation.y=e.st===0?e.dir*0.5:0; }});
/* the Thunk: a Clonk in ice. It drops on whoever walks under it and climbs back; its top is safe */
defEnemy('glacierThunk',Object.assign({},ETYPES.clonk,{mesh:()=>G1('w8thunk',w8mThunk)}));
/* the Flurry: hangs over the hero like a Zappy and drops hail; it bristles with icicles, so it cannot be stomped, but
   frozen it is a cloud to stand on */
defEnemy('glacierFlurry',{h:0.75,fly:true, init(e,d){ e.oy=d.y; e.ox=d.x; e.rx=d.rx===undefined?5:d.rx; e.zap=1.5+Math.random(); },
  mesh:()=>G1('w8flurry',w8mFlurry),
  tick(e,dt){ const p=player, tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.x+=clamp(tx-e.x,-1,1)*1.6*dt; e.y=e.oy+Math.sin(e.t*2)*0.15;
    e.zap-=dt; if(e.zap<=0){ e.zap=3; if(onScreen(e)&&!p.dead){ throwAt(e.x,e.y-0.2,0,-3,w8mHail,'w8hail',{g:22,r:0.3,col:'#e6f6ff'}); soundAt(e.x); sfx.snow(); } } },
  anim(e,m,dt,time){ const k=e.zap<0.5?1+Math.sin(time*50)*0.07:1; m.scale.set(k,k,k); m.rotation.y=Math.sin(time*1.5+e.ox)*0.3; if(Math.random()<dt*5) spawnPart(e.x+(Math.random()-0.5)*0.8,e.y,0.2,'#ffffff',0,-1.2,0,0.6,0.06,-1); }});

/* ---------- Big Brrr ---------- */
/* A yeti the size of a shed. He lobs huge snowballs in high arcs (watch where they come down); crouches, and belly-slides
   the length of his den to the far wall (jump him); then beats the ice with both fists, and icicles fall from the roof
   where the sparkles rise. That leaves him out of breath, and he sits down hard: that is when to stomp him. He cannot
   be stomped at any other time, but snowballs sting him at any time. */
defBoss('brrr','Big Brrr','Big Brrr has had a lovely sit down. The stars he hoarded fall like snow.',{
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=2.9; e.st='stand'; e.stT=1.6; e.spiky=true; e.n=0; e.arm=0; e.beat=0; e.ic0=0; e.icS=3; e.icN=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), b=vmesh('w8brrr',w8mBrrr), al=vmesh('w8brrrArmL',()=>w8mBrrrArm(-1)), ar=vmesh('w8brrrArmR',()=>w8mBrrrArm(1)), k=1.9;
    b.scale.setScalar(k); al.scale.setScalar(k); ar.scale.setScalar(k); const body=new T.Group(); body.add(b,al,ar); al.position.set(-5.2*S8*k,9*S8*k,0); ar.position.set(5.2*S8*k,9*S8*k,0);
    g.add(body); Object.assign(g.userData,{body,al,ar}); return g; },
  box:e=>[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='stand';
    e.spiky=e.st!=='sit'; e.h=e.st==='slide'?1.3:e.st==='sit'?1.9:2.9;
    if(e.st==='stand'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0&&e.onGround){ e.st='lob'; e.stT=1.5+(rage>0.5?0.45:0); e.n=0; sfx.bossRoar(); } }
    else if(e.st==='lob'){ e.vx=0; const want=2+(rage>0.5?1:0), due=Math.floor((1.5+(rage>0.5?0.45:0)-e.stT-0.35)/0.45)+1;
      if(due>e.n&&e.n<want&&!p.dead){ e.n++; e.dir=p.x<e.x?-1:1; const x0=e.x+e.dir*0.6, y0=e.y+3.4, aim=p.x+(e.n-1.5)*1.4, t=1.45;
        throwAt(x0,y0,clamp((aim-x0)/t,-9,9),15,w8mBigSnow,'w8bigsnow',{g:24,r:0.6,col:'#ffffff'}); soundAt(e.x); sfx.snow(); }
      if(e.stT<=0){ e.st='crouch'; e.stT=0.75-rage*0.15; e.dir=p.x<e.x?-1:1; if(Math.abs(p.x-e.x)<1.5) e.dir=e.x-e.x0>e.x1-e.x?-1:1; } }
    else if(e.st==='crouch'){ e.vx=0; if(e.stT<=0){ e.st='slide'; e.vx=e.dir*(9.5+rage*2); soundAt(e.x); sfx.glide(); } }
    else if(e.st==='slide'){ e.vx=e.dir*(9.5+rage*2); if(Math.random()<dt*30) dust(e.x-e.dir*1,e.y,1,-e.dir,'#ffffff'); }
    else if(e.st==='pound'){ e.vx=0; const due=Math.floor((1.3-e.stT)/0.32);
      if(due>e.beat&&e.beat<4){ e.beat++; shake(0.25); sfx.thud(); dust(e.x-1.2,e.y,2,-1,'#ffffff'); dust(e.x+1.2,e.y,2,1,'#ffffff'); }
      for(let i=0;i<e.icN;i++){ const c=e.ic0+i*e.icS; if(Math.random()<dt*14) spawnPart(c+(Math.random()-0.5)*0.9,2.1,0.2,'#bfeaff',0,1.5+Math.random()*2.5,0,0.4,0.1,0,true); }
      if(e.stT<=0){ for(let i=0;i<e.icN;i++) throwAt(e.ic0+i*e.icS,13.6+(i%2)*0.8,0,-3,w8mBigIcicle,'w8bigice',{g:30,r:0.45,col:'#dcf6ff'}); sfx.shatter(); e.st='wait'; e.stT=1.1; } }
    else if(e.st==='wait'){ e.vx=0; if(e.stT<=0){ e.st='sit'; e.stT=2.9-rage*0.8; e.vy=4; e.onGround=false; } }
    else if(e.st==='sit'){ e.vx=0; if(e.stT<=0){ e.st='stand'; e.stT=0.9-rage*0.3; } }
    else if(e.st==='rise'){ e.vx=0; if(e.stT<=0){ const mid=(e.x0+e.x1)/2; e.st='leap'; e.vy=13; e.vx=clamp((mid-e.x)/1.3,-8,8); e.onGround=false; sfx.bossRoar(); } }
    const thud=bossMove(e,dt);
    if(e.st==='slide'&&e.wall){ e.vx=0; shake(0.35); sfx.thud(); e.st='pound'; e.stT=1.3; e.beat=0;
      /* the icicles: one over the hero, the rest spread over the den three tiles apart */
      const span=e.x1-e.x0+2, n=Math.max(4,Math.floor(span/3.4)), off=((p.x-(e.x0-1))%3.4+3.4)%3.4; e.icS=3.4; e.icN=n; e.ic0=e.x0-1+off; if(e.ic0<e.x0-0.8) e.ic0+=3.4; if(e.ic0+(n-1)*3.4>e.x1+0.8) e.icN=n-1; }
    if(e.st==='leap'&&e.onGround&&e.vy<=0&&!thud&&e.stT<-0.2){ e.st='stand'; e.stT=0.8; }
    if(e.st==='leap'&&thud){ e.st='stand'; e.stT=0.8-rage*0.2; } },
  hurt(e){ if(e.st==='sit'&&e.inv>1){ e.st='rise'; e.stT=0.45; } },
  anim(e,m,dt,time){ const u=m.userData, b=u.body, sq=e.st==='slide'?0.46:e.st==='sit'?0.66:e.st==='crouch'?0.84:1;
    b.scale.set(1/Math.sqrt(sq),sq,1); b.rotation.y=e.dir*0.45;
    let la=0, ra=0;
    if(e.st==='lob'){ const k=Math.sin(time*9); la=-2.4+k*0.4; ra=-2.4-k*0.4; }
    else if(e.st==='pound'){ const k=Math.abs(Math.sin(time*Math.PI/0.32)); la=-2.6*k; ra=-2.6*k; }
    else if(e.st==='slide'){ la=e.dir>0?-1.6:1.6; ra=la; b.rotation.z=-e.dir*0.25; }
    else if(e.st==='sit'){ la=0.5+Math.sin(time*5)*0.15; ra=-la; bossStars(e,time); if(Math.random()<dt*4) puff(e.x+e.dir*0.8,e.y+1.6,'#ffffff',1,0.2,1.4); }
    else if(e.st==='crouch'){ la=-0.9; ra=0.9; b.rotation.z=Math.sin(time*40)*0.03; }
    else { la=Math.sin(time*3)*0.15; ra=-la; }
    if(e.st!=='slide'&&e.st!=='crouch') b.rotation.z=0;
    u.al.rotation.z=-la; u.ar.rotation.z=ra; bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.glacier={ music:'glacier', air:'wind',
  sky:['#3a8ae4','#a6d6ff','#eef9ff'], skyMid:0.52, glowCol:0xfff6dc, sunGlow:0.8, cloud:0.32, cloudCol:'#ffffff', cloudShade:'#c9def4', cloudY:0.7,
  fog:0xe4f0fc, fogNear:20, fogFar:160,
  hemiSky:0xeef6ff, hemiGround:0xa9c2e0, hemiI:0.6, sunI:0.66, sunCol:0xfff6e6, sunDir:[-0.4,0.74,0.52],
  top:'#f6faff', topS:['#e8f1fb','#ffffff','#dde9f6','#eef5fd'], dirt:'#7fa3c6', dirtS:['#6d92b8','#8fb2d4','#5f84ab'], cap:'#ffffff', capL:'#ffffff', capD:'#b7cfe8',
  brick:['#86b8e4','#4f7fb4','#c4e2fb'], hard:['#c4d9ee','#f2f8ff','#8aa5c4'], pipe:['#d8434e','#ffb3ae','#9a2a36','#4a1420'],
  semi:'glacierShelf', plat:['#e4f5ff','#a8d4f0'], dust:'#ffffff', back:-6, fringe:['#ffffff','#eef6ff','#e2eefa','#ffffff'],
  liquid:{kind:'water',a:'#18324f',b:'#cdeeff',op:0.88,far:70,mirror:0.55,glint:'#e8f8ff',flow:0.4}, pool:{kind:'water',a:'#2a5a86',b:'#dff6ff',op:0.7},
  bounce:{kind:'glacierDrift',cols:['#f4f9ff','#ffffff','#b8d2ec']}, bounceCol:'#ffffff', geyser:['#bfe8ff','#ffffff'], crack:['#a9c6e0','#d8eaf8','#6f8fb0'],
  cart:['#d8384a','#ffd23e','#3a3a44'], rail:['#8a96a8','#5e4436'], heapCol:'#f4f9ff', kiteCols:['#e8384f','#3f8fe6','#ffb020','#2fc28a','#9b5de5'],
  disc:['#fff3b0','#ffffff','#e0a830'], bloom:0.6, hi:0.05, rays:0.28, sat:1.08, con:1.06, grade:{shadow:[0.94,0.98,1.1],high:[1.03,1.01,0.98]},
  skins:{puff:w8mSnowPuff, swoop:w8mOwl, swoopWL:()=>w8mOwlWing(-1), swoopWR:()=>w8mOwlWing(1), copycat:w8mHare, kite:w8mGoose},
  looks:[null,
    /* 2: snowing hard under a white sky */
    {sky:['#8a9fbe','#c6d3e4','#eef2f7'],fog:0xdde5ee,fogNear:12,fogFar:110,cloud:0.9,cloudCol:'#eef2f8',cloudShade:'#a9b7ca',cloudY:0.6,sunI:0.42,hemiI:0.86,sunGlow:0.25,rays:0.1,disc:null,grade:{shadow:[0.96,0.98,1.06],high:[1.02,1.02,1.0]}},
    /* 3: a low gold sun on the falls */
    {sky:['#4a7fd0','#f4c79e','#ffe6b8'],skyMid:0.46,fog:0xf2dcc8,sunCol:0xffd8a8,sunDir:[-0.72,0.36,0.5],glowCol:0xffb070,sunGlow:1,hemiSky:0xfff0e0,hemiGround:0xd8c2c8,disc:['#ffb84d','#ffe08a','#c0601a'],cloud:0.4,cloudCol:'#fff0dc',cloudShade:'#e8a88a',rays:0.55,
      liquid:{kind:'water',a:'#24406a',b:'#ffe0c0',op:0.86,far:70,mirror:0.6,glint:'#fff0d8',flow:0.4},grade:{shadow:[0.96,0.95,1.08],high:[1.08,1.01,0.92]}},
    /* 4: blue dusk; the lamps come on */
    {sky:['#1b2a66','#4a68ae','#b4a2d6'],fog:0x6a78ac,fogNear:16,fogFar:130,hemiSky:0xbcd0ff,hemiGround:0x55649a,hemiI:0.56,sunI:0.36,sunCol:0xb4c6ff,sunDir:[-0.5,0.55,0.5],glowCol:0xc8b0ff,sunGlow:0.5,
      disc:['#f4f6ff','#ffffff','#b8bfe0'],cloud:0.3,cloudCol:'#a99ad0',cloudShade:'#5a5a98',rays:0.15,lit:true,
      liquid:{kind:'water',a:'#121f45',b:'#c8c8ff',op:0.9,far:70,mirror:0.6,glint:'#e0e0ff',flow:0.4},grade:{shadow:[0.9,0.94,1.14],high:[1.02,1.0,1.04]}},
    /* 5: night, and the aurora over the yeti's den */
    {sky:['#050d26','#0f2a50','#235068'],skyMid:0.5,band:'#5affb8',stars:0,fog:0x16294a,fogNear:16,fogFar:120,hemiSky:0x9cb8ff,hemiGround:0x2a3a66,hemiI:0.55,sunI:0.32,sunCol:0xa8e0ff,sunDir:[-0.4,0.6,0.5],
      glowCol:0x7affc8,sunGlow:0.4,disc:['#eef8ff','#ffffff','#a8c0d8'],cloud:0,rays:0.1,lit:true,night:true,bloom:1,
      liquid:{kind:'water',a:'#0a1630',b:'#8affd0',op:0.9,far:70,mirror:0.65,glint:'#aaffe0',flow:0.4},grade:{shadow:[0.88,0.98,1.14],high:[1.0,1.04,1.04]}}],
  /* the far view: a range of white mountains, cliffs of blue glacier with frozen falls down them, icebergs and floes in
     the black water, pines on the far shore, geese going over, and snow in the air (a blizzard where a level says so) */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, night=!!TH.night, ly=L.liquidY;
    /* the mountains, a long way back */
    for(let x=-90;x<W+90;x+=36+R()*34){ const z=-100-R()*30, w=44+R()*40, h=24+R()*18, n=10;
      for(let k=0;k<n;k++){ const ww=w*Math.pow(1-k/n,1.15), y=k*h/n-4, snow=k>=n-5;
        far.push([x-ww/2,y,z-3,ww,h/n,6,snow?(k%2?'#ffffff':'#eef5ff'):(k%2?'#8ea8cc':'#819dc4')],[x,y,z+3,ww/2,h/n,0.3,snow?'#d4e2f4':'#6f8ab2']); } }
    /* glacier cliffs in the middle distance, some with a frozen fall down the face */
    for(let x=-50;x<W+50;x+=26+R()*30){ const z=-46-R()*16, w=12+R()*16, h=10+R()*12;
      far.push([x-w/2,-4,z-4,w,h+4,8,'#a9cbe8'],[x-w/2-1,h-1,z-4.6,w+2,1.6,9.2,'#ffffff'],[x-w/2+w*0.6,-4,z+4,w*0.4,h+4,0.3,'#8bb3d8']);
      for(let k=0;k<3;k++) far.push([x-w/2+R()*w,0,z+4.05,0.5+R()*0.8,h*(0.4+R()*0.5),0.2,'#d4ecff']);
      if(R()<0.45){ const fx=x-w/4+R()*w*0.3; far.push([fx-1.6,-2,z+4.2,3.2,h+1,0.8,'#dff6ff'],[fx-1,-2,z+5,2,h+0.4,0.4,'#ffffff'],[fx-2.6,-2,z+4.6,5.2,1.6,2,'#eaf8ff']);
        if(lit) S.glowFar.push([fx-0.6,0,z+5.5,1.2,h,0.1,night?'#7affd0':'#c8d8ff']); } }
    /* icebergs on the black water */
    for(let x=-30;x<W+30;x+=22+R()*30){ const z=-30-R()*18, w=3+R()*5, h=2+R()*4;
      pyramid(far,x,ly-1,z,w,3,'#cfe6f8'); far.push([x-w*0.35,ly-1,z-w*0.25,w*0.7,h,w*0.5,'#e2f0fb'],[x-w*0.2,ly-1+h,z-w*0.15,w*0.4,h*0.4,w*0.3,'#f4f9ff'],[x-w*0.36,ly-1.2,z+w*0.25,w*0.72,h*0.8,0.2,'#8fc0e6']); }
    /* the near far shore: snow banks and bowed pines, where the water can show them twice */
    for(let x=-20;x<W+20;x+=10+R()*12){ const z=-9-R()*7;
      if(R()<0.75) put(S.flora,scaled(w8dPine(R),1.5),x*8,(ly+0.2)*8,z*8,0.2);
      else if(lit&&R()<0.6){ put(S.near,scaled(w8dFishHut(),1.2),x*8,(ly+0.2)*8,z*8); put(S.glow,scaled(w8dFishHutGlow(),1.2),x*8,(ly+0.2)*8,z*8); lamps.push({x,y:ly+0.9,z:z+0.8,col:0xffc070,power:1.2,reach:6}); }
      else put(S.near,scaled(w8dIceSpire(R),1.4),x*8,(ly+0.2)*8,z*8);
      far.push([x-5,ly-1.5,z-3,10,1.8,6,'#f4f9ff'],[x-4,ly+0.3,z-2,8,0.5,4,'#ffffff']); }
    if(TH.cloud) for(let x=-50;x<W+50;x+=14+R()*14) S.addCloud(x,10+R()*8,-38-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    if(TH.disc) skyDisc(TH.disc,null,night?15:14.5);
    /* floes drifting past, out on the water */
    for(let i=0;i<Math.ceil(W/40);i++){ const m=new T.Mesh(geo('w8floe'+i%4,()=>w8fFloe(rng(70+i%4))),MAT.vox), x0=R()*W, z=-5.5-R()*4, sp=(R()<0.5?-1:1)*(0.15+R()*0.25);
      m.scale.setScalar(S8); m.position.set(x0,ly+0.05,z); world.add(m);
      critters.push({tick(dt,time){ let x=x0+time*sp; x=((x+30)%(W+60)+(W+60))%(W+60)-30; m.position.x=x; m.position.y=ly+0.05+Math.sin(time*1.3+x0)*0.05; m.rotation.y=Math.sin(time*0.2+x0)*0.2; }}); }
    /* snow geese in a V, going over now and then */
    if(!night) for(let f=0;f<Math.max(1,Math.round(W/120));f++){ const g=new T.Group(), y0=9+R()*4, z=-20-R()*14, sp=2.4+R()*1.2, ph=R()*60, wings=[];
      for(let i=0;i<5;i++){ const m=new T.Mesh(geo('w8goose',w8fGoose),MAT.vox); m.scale.setScalar(S8*1.2); const k=i===0?0:Math.ceil(i/2); m.position.set(-k*1.2,(i%2?-1:1)*0*0+k*0.15,(i%2?-1:1)*k*0.9); g.add(m); wings.push(m); }
      g.position.set(0,y0,z); world.add(g);
      critters.push({tick(dt,time){ const span=W+80; g.position.x=((time*sp+ph*sp)%span)-40; g.position.y=y0+Math.sin(time*0.8+ph)*0.6; for(let i=0;i<wings.length;i++) wings[i].position.y=Math.ceil(i/2)*0.15+Math.sin(time*7+i)*0.08; }}); }
    /* the air: snow, falling slowly or driven by a blizzard; diamond dust that glints */
    if(L.blizzard){ S.addWeather('snow',{n:420,vel:[-7,-2.2,0],sway:[0.4,0.2,1.4],size:[0.12,0.1]}); S.addWeather('snow',{n:40,z:6,vel:[-9,-2,0],size:[0.3,0.22],box:[46,18,4]}); }
    else { S.addWeather('snow',{n:night?160:200}); S.addWeather('snow',{n:14,z:6,size:[0.26,0.22],box:[46,18,4]}); }
    S.addMotes(night?'#aaffe0':'#ffffff',night?50:30,0.07,0.15,true);
    if(!night&&!L.blizzard) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,lit?'#c8d0ff':'#fff6dc',-0.38);
  },
  /* on the snow: bowed pines, snowmen, ice spires, igloos and fishing huts at a distance, drifts and stones; tufts and
     shards along the lip */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.11&&D.free(7)&&D.open) put(S.flora,w8dPine(R),D.jx(),y,D.zb(2.8,5.2),0.2);
    else if(r<0.13&&D.free(4)&&D.open) put(S.near,w8dSnowman(R),D.jx(),y,D.zb(1.6,4));
    else if(r<0.19&&D.free(3)&&D.open) put(S.near,w8dIceSpire(R),D.jx(),y,D.zb(1.5,4.6));
    else if(r<0.205&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(4.2,5); put(S.near,w8dIgloo(),x,y,z); if(lit){ S.glow.push([x-2.2,y+0.2,z+16.1,4.4,4.4,0.12,'#ffc870']); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+2.2,col:0xffb060,power:1.4,reach:6}); } }
    else if(r<0.215&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(3.6,4.8); put(S.near,w8dFishHut(),x,y,z); if(lit){ put(S.glow,w8dFishHutGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.8,col:0xffc070,power:1.2,reach:6}); } }
    else if(r<0.23&&D.free(2)) put(S.near,w8dSled(),D.jx(),y,D.zb(1.4,3.4));
    else if(r<0.36) put(S.near,w8dDrift(),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.44) put(S.near,w8dStone(pick(R,['#8a9ab0','#a4b2c6','#76869e'])),D.jx(),y,D.zb(1.3,5));
    const f=R();
    if(f<0.16) put(S.near,w8dTuft(),D.jx(),y,D.zf());
    else if(f<0.22) put(S.near,w8dShard(),D.jx(),y,D.zf());
  }
};

/* 8-1: Snowshoe Shore. A first walk on the ice by the frozen sea: slippery ground, the Belly Flopper, the frostberry and
   what a frozen monster is good for, a snowdrift, icicles under a shelf, and a pipe down to an ice cellar. */
function w8l1(){
  const B=LevelBuilder(262,'glacier');
  B.room(0,227).room(232,261,0,15,true);
  B.ground(0,44).ground(49,96).ground(101,150).ground(156,227);
  /* an ice pillar at the very start, with coins on top for whoever can climb a lone wall */
  B.fill(0,2,1,12,HARD).coins(0,13,2);
  B.sign(6,'Ice is slippery! Let go early, and leave room to stop.');
  B.coins(9,3,3).ice(13,31).row(16,5,'?B?').coins(20,3,5).enemy('glacierFlopper',28);
  B.sign(33,'A Belly Flopper slides at you on its tummy. Jump it, or stomp it!');
  B.row(36,5,'B?B').enemy('glacierFlopper',41);
  /* the first pool, with a twinkle over the middle of it */
  B.arc(42,3,8).twinkle(46,7);
  /* the frostberry, and something to try it on */
  B.sign(51,'A frostberry! Press {run} to throw a snowball. It makes a monster a block of ice.');
  B.row(54,5,'?N?').enemy('glacierFlopper',60);
  /* a Flurry cannot be stomped; frozen, it is a cloud to stand on, and the twinkle above it is in reach */
  B.sign(63,'A Flurry cannot be stomped. Freeze it, then stand on it!');
  B.enemy('glacierFlurry',68,5,{rx:0}).twinkle(68,11,'frost');
  /* a snowdrift, and a shelf only a big bounce reaches */
  B.sign(72,'A snowdrift! Land on it holding {jump} for a big bounce.');
  B.row(75,2,'JJ').coinCol(75,5,3).coinCol(76,5,3).row(78,9,'====').coins(78,10,4);
  B.row(85,5,'?B?').enemy('glacierBowler',93);
  B.enemy('puff',98,6,{rx:2});
  /* icicles under a shelf of ice */
  B.enemy('glacierFlopper',104).row(107,6,'HHHHHHH').coins(107,7,7).enemy('icicle',108,5).enemy('icicle',110,5).enemy('icicle',112,5);
  B.checkpoint(118);
  /* a snow hut with a cracked door: a roll gets in */
  B.fill(124,2,129,4,HARD).clear(125,2,128,3).cracked(124,2,124,3).coinBox(125,2,128,3);
  B.ice(132,149).row(136,5,'B?B?B').enemy('glacierFlopper',141).enemy('glacierFlopper',147);
  B.enemy('puff',153,6,{rx:2});
  B.row(159,5,'?M?');
  B.warp(163,2,'in').enemy('glacierBowler',168).warp(172,3,'out',true);
  B.stairs(177,3).ground(180,188,5).stairs(189,3,-1).enemy('glacierBowler',185,5).row(183,9,'?');
  B.row(194,5,'B?B');
  B.stairs(198,6).fill(204,2,204,7,HARD);
  B.goal(210);
  /* the ice cellar: a drift and a shelf with the third twinkle */
  B.fill(228,2,231,15,GROUND).ground(232,261).fill(232,2,232,15,HARD).fill(261,2,261,15,HARD);
  B.warp(234,2,'in',true).warp(256,2,'out');
  B.coinBox(238,3,243,4).row(245,2,'JJ').coinCol(245,5,4).coinCol(246,5,4).row(248,8,'===').twinkle(249,9).coins(250,3,4);
  return B.L;
}

/* 8-2: Pinebough Pass. A blizzard over the pines: wind in the face, then wind at the back over a gap with a sinking floe,
   a snowdrift in the gale, Thunks under a glacier's overhang, and a hollow under a crust of snow. */
function w8l2(){
  const B=LevelBuilder(230,'glacier');
  B.set('blizzard',1);
  B.ground(0,40).ground(45,80).ground(92,128).ground(134,170).ground(175,229);
  B.coins(6,3,3).row(10,5,'?N?');
  B.sign(14,'A blizzard! The wind pushes you, and hardest in the air.');
  B.wind(17,2,40,15,-8,0);
  B.enemy('glacierFlopper',24).row(27,5,'B?B?B').enemy('swoop',35,9,{span:8});
  B.coins(41,6,4);
  B.row(49,5,'?B?').enemy('glacierBowler',55);
  /* a snowdrift: a held bounce reaches the twinkle */
  B.row(60,2,'JJ').coinCol(60,6,4).twinkle(61,12);
  B.row(66,5,'B?B').enemy('glacierFlopper',70);
  /* a ledge seven up with no way to it, for a second jump */
  B.row(76,8,'HH').coins(76,9,2);
  /* the gap: the wind at your back, and a floe that sinks under you */
  B.sign(78,'An ice floe sinks when you land on it. Keep going!');
  B.wind(79,2,92,15,9,0);
  B.fall(84,3,3).twinkle(85,7);
  /* the overhang, and the Thunks under it */
  B.sign(95,'A Thunk drops when you pass under. Its top is safe.');
  B.fill(100,8,122,15,ICE).enemy('glacierThunk',104,5).enemy('glacierThunk',112,5).enemy('glacierThunk',119.5,5).enemy('icicle',108,7).enemy('icicle',116,7);
  B.coins(106,2,4).coins(114,2,4);
  B.enemy('puff',131,6,{rx:2});
  B.checkpoint(136);
  /* the snow bank: a crust with a crack in it, a hollow underneath, and the way out at the far end */
  B.stairs(140,4).ground(144,163,6).stairs(164,4,-1);
  B.clear(147,2,159,4).cracked(150,5).clear(158,5,159,5).fill(159,2,159,3,HARD).coinCol(150,7,3).twinkle(148,2).coins(152,2,4);
  B.enemy('glacierFlopper',146,6).enemy('swoop',156,10,{span:8});
  /* Tumble's tunnel: a roof one tile up, and coins along it */
  B.fill(176,3,186,4,HARD).coins(176,2,11);
  B.wind(166,2,178,15,-6,0);
  B.row(190,5,'?N?').enemy('glacierFlopper',196).enemy('glacierBowler',201);
  B.stairs(203,4).fill(207,2,207,5,HARD);
  B.goal(211);
  return B.L;
}

/* 8-3: Frozen Falls. A low gold sun on a frozen waterfall: hot springs to ride, a cliff to climb, Flurries over the top,
   a cave inside the falls, a lone ice pillar and a ledge out over the gap, then floes and hares on the way down. */
function w8l3(){
  const B=LevelBuilder(222,'glacier',26);
  B.ground(0,52).ground(56,110,12).ground(111,140).ground(152,180).ground(186,221);
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',15);
  B.sign(19,'A hot spring! It will not hurt. Ride it up, then jump off.');
  B.geyser(22,2,7,4.5).row(25,9,'=====').coins(25,10,3).twinkle(28,10).row(31,5,'?M?').enemy('copycat',33,2);
  B.enemy('glacierBowler',40).row(43,5,'B?B');
  /* the foot of the falls: a spring and ice shelves up the face */
  B.geyser(52,2,9,4.4,0.5).row(47,7,'==').coinCol(52,4,5).enemy('glacierFlurry',45,13,{rx:3});
  /* the top of the falls */
  B.enemy('glacierFlopper',64,12).row(66,16,'B?B');
  B.warp(72,2,'cave',false,12);
  /* the Flurry over the top: frozen, it is the only way up to the twinkle */
  B.row(77,15,'N').enemy('glacierFlurry',84,16,{rx:0}).twinkle(84,22,'frost');
  B.enemy('copycat',95,12).enemy('glacierFlopper',106,12);
  /* the cave in the falls */
  B.clear(80,3,96,8).warp(82,2,'cave',false,3).coinBox(88,3,94,4).twinkle(94,6).row(90,7,'?');
  B.fill(96,3,96,8,GROUND);
  /* a ledge out over the gap, far from anywhere */
  B.row(122,11,'HHH').coins(122,12,3).enemy('icicle',123,10);
  B.checkpoint(114);
  B.row(117,5,'?B?').enemy('glacierFlopper',128);
  B.enemy('copycat',136);
  /* a column of ice hung from nothing, with coins on top for whoever can scramble up a lone wall */
  B.fill(132,6,132,19,HARD).coins(132,20,1);
  /* floes over the water */
  B.fall(144,3,2).fall(148,4,2);
  B.ice(152,170).enemy('glacierFlopper',160).enemy('glacierFlopper',166).row(156,5,'B?B');
  B.enemy('glacierFlurry',172,7,{rx:4});
  B.ground(182,183).geyser(182,2,6,4,1).coinCol(183,5,4);
  B.row(190,5,'?F?').enemy('glacierBowler',194);
  B.stairs(196,4).fill(200,2,200,5,HARD);
  B.goal(203);
  return B.L;
}

/* 8-4: Iceberg Inlet, at dusk. Bergs in black water with the tide coming in: floes that sink, a goose flock to cross the
   widest channel on, a hole in the ice to dive down, and a berg with a shelf only a long glide reaches. */
function w8l4(){
  const B=LevelBuilder(250,'glacier',18);
  B.room(0,221).room(226,249,0,17,true);
  B.rise(0.02,1.9,15);
  B.ground(0,26).ground(31,48,4).ground(53,70).ground(78,96,5).ground(112,140,3).ground(146,170,6).ground(176,221);
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',18);
  B.sign(21,'The tide is coming in. Do not hang about!');
  B.ice(31,48,3).enemy('glacierFlopper',40,4).row(36,8,'B?B').coins(44,5,3);
  /* floes over the first channel, the plain twinkle over the middle one */
  B.fall(49,3,2).twinkle(50,7);
  B.row(57,5,'?B?').enemy('glacierBowler',63).enemy('swoop',68,9,{span:8});
  B.fall(71,3,2).fall(74,4,2).enemy('snapper',29,2,{rise:3});
  B.ice(78,96,4).enemy('glacierFlopper',86,5).enemy('glacierFlopper',93,5).row(88,9,'?N?');
  /* the widest channel: the geese fly over it */
  B.sign(95,'Snow geese! Bounce from goose to goose.',5);
  B.flock(97,111,6,1.5,-1,0.5).coins(100,9,3).coins(106,9,3);
  B.coins(102,11,4).enemy('snapper',104,2,{rise:3.5});
  B.checkpoint(116,3);
  B.row(120,6,'B?B').enemy('copycat',124,3).enemy('glacierBowler',132,3);
  /* a ledge seven up from the berg, with coins on it */
  B.row(136,10,'HH').coins(136,11,2);
  B.fall(141,4,2);
  /* the hole in the ice: dive in, and swim down to the twinkle */
    B.clear(152,2,163,4).water(152,2,163,4).clear(154,5,155,5).coinCol(154,7,3).twinkle(159,2).coins(156,3,2).enemy('puffer',161,3,{rx:1});
  B.enemy('glacierFlopper',166,6).row(166,10,'?');
  B.fall(171,5,2);
  B.enemy('glacierFlurry',184,7,{rx:4}).row(184,5,'?B?').enemy('glacierBowler',188);
  B.warp(191,2,'deep').enemy('glacierFlopper',194).warp(197,3,'up',true);
  B.stairs(202,4).fill(206,2,206,5,HARD);
  B.goal(210);
  /* under the berg: an ice grotto with the third twinkle at the top of a drift */
  B.fill(222,2,225,17,GROUND).ground(226,249).fill(226,2,226,17,HARD).fill(249,2,249,17,HARD);
  B.warp(228,2,'deep',true).warp(245,2,'up');
  B.coinBox(232,3,236,4).row(238,2,'J').coinCol(238,5,5).row(240,10,'===').twinkle(241,11).coins(242,3,2);
  return B.L;
}

/* 8-5: Brrr's Den, under the aurora. A last run over the ice with a little of everything, then the yeti's den, with a
   floor of ice. */
function w8l5(){
  const B=LevelBuilder(206,'glacier');
  B.room(0,176).room(180,205,0,15,true);
  B.ground(0,34).ground(39,70).ground(76,112).ground(117,176);
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',16).enemy('icicle',22,6).row(21,7,'HHH');
  B.enemy('glacierFlurry',28,6,{rx:3}).row(30,5,'B?B');
  B.fall(35,3,2).twinkle(36,7);
  B.ice(40,60).enemy('glacierFlopper',50).enemy('glacierFlopper',57).row(43,5,'BNB?B');
  /* a Flurry hangs over the snow: frozen, it is a step up to the twinkle */
  B.enemy('glacierFlurry',66,5,{rx:0}).twinkle(66,11,'frost');
  B.fill(78,2,80,4,HARD).enemy('glacierThunk',84,5).row(83,8,'HHH').enemy('glacierBowler',92);
  B.warp(96,2,'den').enemy('swoop',102,9,{span:8});
  B.checkpoint(106);
  B.warp(110,3,'back',true).fall(113,3,2);
  B.row(121,5,'?M?').enemy('glacierFlopper',126).enemy('icicle',129,7).row(128,8,'HHH');
  /* a roof one tile up: a roll gets the coins under it */
  B.fill(132,3,136,3,HARD).coins(132,2,5);
  B.sign(138,'Big Brrr! Jump him when he slides. When he sits down puffed, stomp him!');
  B.row(141,5,'N');
  /* the den: a gate in, a floor of ice, and a wall at the back */
  B.fill(147,5,148,15,HARD).ice(149,174).fill(175,2,176,15,HARD);
  B.boss(168,150.3,173.7,12,'brrr');
  /* a cave of coins down the pipe, with the third twinkle */
  B.fill(177,2,179,15,GROUND).ground(180,205).fill(180,2,180,15,HARD).fill(205,2,205,15,HARD);
  B.warp(182,2,'den',true).warp(201,2,'back');
  B.coinBox(186,3,191,4).row(193,2,'JJ').coinCol(193,5,4).row(196,9,'==').twinkle(196,10).coins(198,3,2);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the ice palace: towers of clear ice round a great hall, each topped with a crystal in one of the aurora's colours */
function w8mpPalace(){ const a='#d8f0ff',l='#f4fbff',d='#9ccbec',s='#ffffff', b=[[-12,0,-12,24,1.6,24,s],[-10,1.6,-10,20,1,20,d]];
  b.push([-7,2.6,-6,14,10,12,a],[-7.6,12.6,-6.6,15.2,1,13.2,l],[-5,13.6,-4,10,6,8,a],[-5.4,19.6,-4.4,10.8,0.8,8.8,l],[-2,20.4,-1.6,4,6,3.2,a],[-1.4,26.4,-1,2.8,3,2,l],[-0.6,29.4,-0.4,1.2,3,0.8,d]);
  b.push([-2,2.6,6,4,6,0.4,'#6aa8d8'],[-1.2,8.6,6,2.4,1.4,0.4,'#6aa8d8']);
  for(const [x,z,h] of [[-10,-9,17],[7,-9,17],[-10,6,13],[7,6,13]]){ b.push([x,2.6,z,3,h,3,l],[x-0.4,2.6+h,z-0.4,3.8,1,3.8,a],[x+0.4,3.6+h,z+0.4,2.2,3,2.2,l],[x+0.9,6.6+h,z+0.9,1.2,2,1.2,d]); }
  return b; }
function w8mpPalaceGlow(){ const b=[], cols=['#5affb8','#ff7ad8','#8a7aff','#5affb8']; [[-10,-9,17],[7,-9,17],[-10,6,13],[7,6,13]].forEach(([x,z,h],i)=>b.push([x+0.7,8.6+h,z+0.7,1.6,1.6,1.6,cols[i]]));
  b.push([-0.8,32.4,-0.6,1.6,2,1.2,'#5affb8'],[-1.6,4,6.05,3.2,3.6,0.2,'#bff0ff'],[-6,6,6.05,2,2.4,0.2,'#c8b0ff'],[4,6,6.05,2,2.4,0.2,'#c8b0ff']); return b; }
defWorld({name:'Glacier Glide',theme:'glacier',levels:[w8l1,w8l2,w8l3,w8l4,w8l5],
  map:{
    /* snowfields, bluer lower down, with ice showing through in patches */
    ground:(h,p)=>[h>=4?(p<0.3?['#ffffff','#f2f7fd']:['#f7fbff','#eaf2fb']):p<0.22?['#bfe2f8','#b0d8f2']:['#eef5fc','#e2ecf8'],['#7fa3c6','#6d92b8']],
    pond:['#9fdcff','#3f8fc8','#18406e'],
    under:['#a9c6e0','#7fa3c6','#4f6f94'],
    scatter(M,c){ const r=c.r;
      if(r<0.16&&c.clear(2.2)) M.put(M.flora,w8dPine(c.R),c.x,c.y,c.z,0.55+c.r2*0.2,0.15);
      else if(r<0.21) M.put(M.land,w8dSnowman(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.26) M.put(M.land,w8dIceSpire(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.29&&c.clear(1.4)){ M.put(M.land,w8dIgloo(),c.x,c.y,c.z,0.45); if(c.r2<0.5) M.lamp(c.x,c.y+0.3,c.z+0.6,0xffb060,0.9,4); }
      else if(r<0.4) M.put(M.land,w8dDrift(),c.x,c.y,c.z,0.9);
      else if(r<0.46) M.put(M.land,w8dStone('#8a9ab0'),c.x,c.y,c.z,0.7);
      if(r>0.88) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    landmark(M,x,y,z){ M.put(M.land,w8mpPalace(),x,y,z,1); M.put(M.glow,w8mpPalaceGlow(),x,y,z,1); M.lamp(x,y+2.4,z+1.6,0x7affc8,1.6,8); M.lamp(x,y+1,z+1.2,0xc8a0ff,1,5); }
  }});
