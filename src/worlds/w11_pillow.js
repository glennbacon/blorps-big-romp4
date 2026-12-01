/* ================= World 11: Pillow Fort Peaks ================= */
/* Bedtime, and what comes after. The first three levels are the bed at a giant's scale: mountains of pillows and quilts,
   bedposts like towers, a lamp and a ticking clock on the bedside table, a mobile of felt planets turning overhead and
   sheep hopping a fence far off for anyone still counting; dusk, then lamplight, then lights out with only the
   night-lights to see by. The last two are the dream itself: pastel skies, clouds of stuffing, staircases that go
   nowhere, and gravity gone soft (the first low-gravity levels of the game). Pillows are bouncy blocks, and there are a
   lot of them, often in long chains over nothing: the pits are plain darkness under the bed. Also here: counting sheep to
   hop across (flocks), dream bubbles (bubble lifts), ticking clocks (red and blue blocks on a beat), spilt cocoa (sticky
   blocks), scales, falling ledges, Wisps, Mimics and Smudge the bad dream. Its own creatures are the Inchsock, the Dust
   Bunny and the Rouser, an alarm clock that rings and then runs. No boss: 11-5 is the long climb to the edge of the sky. */

/* ---------- the tune ---------- */
/* @song */
/* A lullaby waltz in A flat, three in a bar and in no hurry to finish: a music box carries the tune, a harp rocks
   underneath, a soft choir holds the chords, the bass sways on one and three, and the drums are a bedside clock, tick
   and tock, with a shaker for the dreaming middle. */
SONGS.pillow=(()=>{
  const A='Eb5 - - C5 Eb5 Ab5  G5 - F5 - C5 .  Db5 - F5 Ab5 - F5  G5 - - Bb4 - .  Eb5 - - C5 Eb5 Ab5  C6 - Bb5 - Ab5 F5  Db6 - C6 Bb5 - F5  Eb5 - - - . . '+
          'F5 - Ab5 Db6 - C6  Bb5 - G5 Eb5 - .  G5 - Eb5 C5 - Eb5  Ab5 - - F5 - .  Db5 - F5 Bb5 - Ab5  G5 - Bb5 Eb6 - Db6  C6 - - Ab5 - Eb5  Ab5 - - - . . ';
  const B='F5 - - - Ab5 -  Db6 - - C6 - Ab5  C6 - - - Eb5 -  Ab5 - - G5 - Ab5  Bb5 - - Db6 - Bb5  G5 - - Eb5 - G5  Ab5 - Eb5 C5 - Eb5  F5 - - - . . '+
          'Ab4 - Db5 F5 - Ab5  G5 - Eb5 Bb4 - Eb5  Eb5 - G5 C6 - Bb5  Ab5 - F5 C5 - F5  Db6 - - Bb5 - F5  Db6 - - Bb5 - G5  Ab5 - Eb5 C5 Eb5 G5  Ab5 - - - . . ';
  const cA='Ab Fm Db Eb Ab Fm Bbm Eb Db Eb Cm Fm Bbm Eb Ab Ab', cB='Db Db Ab Ab Bbm Eb Ab Fm Db Eb Cm Fm Bbm Eb7 Ab Ab', ch=cA+' '+cB+' '+cA;
  const t='k . t . T . ', t2='k . t . T t ', fill='k . t T t T ', s='k r t r T r ', sf='k r t r b b ';
  const dA=(t+t+t+t2).repeat(3)+t+t+t+fill, dB=(s.repeat(7)+sf).repeat(2);
  return song({key:'Ab major',bpm:138,spb:2,bpb:3,sw:0.06,ec:1.5,fb:0.42},
    [{w:'triangle',v:0.12,h:4,g:0.62,lp:[8,2],e:1,r:0.35,pan:-0.15},A+B+A],
    [{w:'triangle',v:0.05,g:0.9,lp:[4,1],r:0.3,pan:0.35},musArp(ch,6,'1 5 8 3^ 8 5','Eb3')],
    [{w:'sine',v:0.034,a:0.35,s:0.9,g:1,vib:8,r:0.8,pan:-0.35},musChord(ch,6,'x - - - - -','Eb3')],
    [{w:'triangle',v:0.22,g:0.85},musArp(ch,6,'1 - . 5 . .','Eb2')],
    [{dr:1,v:0.5},dA+dB+dA]);
})();
/* @endsong */

/* ---------- models ---------- */
const w11Wood=['#c99a6a','#e8c08e','#9a6e46'];
/* a cushion with piped edges, tufted corners and a button */
function w11dPillow(c){ const l=shade(c,1.08), d=shade(c,0.82); return [[-3.4,0,-2.4,6.8,2.2,4.8,c],[-3.8,0.5,-2.8,7.6,1.2,5.6,d],[-2.8,2.2,-1.8,5.6,0.5,3.6,l],
  [-4,0.3,-3,0.9,1.6,0.9,d],[3.1,0.3,-3,0.9,1.6,0.9,d],[-4,0.3,2.1,0.9,1.6,0.9,d],[3.1,0.3,2.1,0.9,1.6,0.9,d],[-0.4,1,2.4,0.8,0.8,0.25,d]]; }
/* a folded blanket, two colours, with its satin edge */
function w11dBlanket(a,b){ return [[-3.5,0,-2.5,7,1.2,5,a],[-3.3,1.2,-2.4,6.6,1.2,4.8,b],[-3.5,2.4,-2.5,7,1.2,5,a],[-3.5,1.2,2.4,7,0.25,0.2,'#fff4fa'],[-3.5,3.6,-2.5,7,0.15,5,shade(a,1.1)],[3.5,0,-2.5,0.4,3.6,5,shade(a,0.85)]]; }
function w11dSlippers(c){ const s='#fff0f6', one=x=>[[x,0,-1.6,1.8,1,4,s],[x-0.1,1,-1.6,2,1,2.4,c],[x,1,0.8,1.8,0.6,1.6,c],[x+0.3,1.6,1.8,1.2,1,1,'#ffffff']]; return [...one(-2.4),...one(0.6)]; }
function w11dBooks(R){ const C=['#ff8a8a','#8ab4ff','#ffd56a','#9be0b0','#c9a0ff'], b=[]; let y=0;
  for(let i=0,n=3+((R()*3)|0);i<n;i++){ const w=5+R()*2, d=3.6+R(), h=0.9+R()*0.6, x=(R()-0.5)*1.2, c=pick(R,C); b.push([x-w/2,y,-d/2,w,h,d,c],[x-w/2+0.3,y+0.15,-d/2+0.2,w-0.2,h-0.3,d,'#fff8e8']); y+=h; }
  return b; }
function w11dMug(c){ return [[-1.6,0,-1.6,3.2,3,3.2,c],[1.6,0.8,-0.4,1,1.6,0.8,c],[-1.3,2.6,-1.3,2.6,0.5,2.6,'#7a4a2e'],[-1.2,0.6,1.6,2.4,1,0.15,shade(c,0.8)]]; }
function w11dSpool(c){ const w=w11Wood[1]; return [[-1.6,0,-1.6,3.2,0.6,3.2,w],[-1.2,0.6,-1.2,2.4,2.4,2.4,c],[-1.6,3,-1.6,3.2,0.6,3.2,w],[1.2,1,1.2,0.3,1.6,0.3,shade(c,1.2)]]; }
function w11dButton(c){ const d=shade(c,0.75); return [[-1.6,0,-1.6,3.2,0.5,3.2,c],[-1.2,0.5,-1.2,2.4,0.15,2.4,shade(c,1.1)],[-0.7,0.6,-0.7,0.4,0.1,0.4,d],[0.3,0.6,-0.7,0.4,0.1,0.4,d],[-0.7,0.6,0.3,0.4,0.1,0.4,d],[0.3,0.6,0.3,0.4,0.1,0.4,d]]; }
/* a tassel off the quilt's fringe, for the flora list */
function w11dTassel(c){ const l=shade(c,1.15); return [[-0.3,0,-0.3,0.6,3.6,0.6,c],[-1,3.4,-0.5,2,1.2,1,l],[-0.9,0,-0.2,0.4,3,0.4,l],[0.5,0,0,0.4,3.2,0.4,c]]; }
/* a turned bedpost with a ball on top */
function w11dPost(){ const w=w11Wood; return [[-1.4,0,-1.4,2.8,3,2.8,w[2]],[-1,3,-1,2,18,2,w[0]],[-1.5,8,-1.5,3,1,3,w[2]],[-1.5,15,-1.5,3,1,3,w[2]],[-1.8,21,-1.8,3.6,1,3.6,w[2]],[-1.6,22,-1.6,3.2,3,3.2,w[1]],[-1,25,-1,2,1,2,w[0]]]; }
/* a bedside lamp: its stand, and its shade (which glows once the lamps are on) */
function w11dLampBase(){ return [[-2.5,0,-2.5,5,1,5,w11Wood[0]],[-1.5,1,-1.5,3,2.6,3,w11Wood[0]],[-0.5,3.6,-0.5,1,6.4,1,w11Wood[1]]]; }
function w11dShade(c){ return [[-4,10,-3.5,8,4,7,c],[-3,14,-2.5,6,1,5,shade(c,1.08)],[-4.4,10,-3.9,8.8,0.6,7.8,shade(c,0.9)]]; }
/* a plug-in night-light: a little stand and a star that glows */
function w11dLightStand(){ return [[-1.2,0,-0.9,2.4,1.2,1.8,'#e8e0f0'],[-0.3,1.2,-0.3,0.6,1.4,0.6,'#cfc4e0']]; }
function w11dGlowStar(c){ return [[-1,2.6,-0.5,2,2,1,c],[-0.4,1.9,-0.5,0.8,3.4,1,c],[-1.7,3.2,-0.5,3.4,0.8,1,c]]; }
/* in the dream: a little staircase that goes nowhere, a puff of stuffing, a star on a stick */
function w11dStairs(c){ const b=[]; for(let i=0;i<5;i++) b.push([-6+i*2.4,i*2.2,-2,2.4,2.2,4,i%2?c:shade(c,1.1)],[-6+i*2.4,i*2.2+2.2,-2,2.4,0.3,4,'#ffffff']); return b; }
function w11dFluff(){ return [[-2.4,0,-2,4.8,2.4,4,'#ffffff'],[-1.6,2.2,-1.4,3.2,1.4,2.8,'#fbf6ff'],[1.6,0,-0.6,2,1.6,2,'#f4eeff'],[-3.4,0,0,1.6,1.2,1.6,'#f4eeff']]; }
function w11dStick(){ return [[-0.3,0,-0.3,0.6,7,0.6,'#e8e0f0']]; }
/* a star lantern on a ribbon, hung `len` eighths below where it is put: the night-lights of the dark level */
function w11dRibbon(len){ const b=[]; for(let y=0,i=0;y<len;y+=3,i++) b.push([-0.3,-Math.min(len,y+3),-0.3,0.6,Math.min(3,len-y),0.6,i%2?'#ffb3cf':'#ffd6e4']); return b; }
function w11dLantern(c){ const l=mixc(c,'#ffffff',0.5); return [[-1.6,-4.4,-1.2,3.2,3.2,2.4,c],[-0.6,-5.6,-1,1.2,5.6,2,c],[-2.8,-3.4,-1,5.6,1.2,2,c],[-1,-3.8,-1.3,2,2,2.6,l]]; }

/* ---------- the far view's own pieces (in tiles) ---------- */
/* a mountain of pillows, each smaller than the one under it */
function w11Pile(far,R,P,x,z,n,w){ let y=-8;
  for(let i=0;i<n;i++){ const c=pick(R,P), h=Math.max(1.6,w*0.26), d=Math.min(w*0.55,11), cx=x+(R()-0.5)*w*0.2;
    far.push([cx-w/2,y,z-d/2,w,h,d,c],[cx-w/2-0.35,y+h*0.3,z-d/2-0.35,w+0.7,h*0.4,d+0.7,shade(c,0.93)],[cx-w*0.42,y+h,z-d*0.42,w*0.84,0.45,d*0.84,shade(c,1.05)]);
    if(R()<0.6) far.push([cx-0.45,y+h*0.42,z+d/2+0.35,0.9,0.9,0.2,shade(c,0.78)]);
    y+=h*0.9; w*=0.74+R()*0.1; if(w<4) break; }
  return y; }
/* a bedpost the size of a tower */
function w11Post(far,x,z,h){ const w=w11Wood; far.push([x-0.9,-8,z-0.9,1.8,h+8,1.8,w[0]]);
  for(let y=1;y<h-2;y+=5) far.push([x-1.2,y,z-1.2,2.4,0.8,2.4,w[2]]);
  far.push([x-1.4,h,z-1.4,2.8,0.6,2.8,w[2]],[x-1.3,h+0.6,z-1.3,2.6,2.2,2.6,w[1]],[x-1,h+2.8,z-1,2,0.6,2,w[0]],[x-0.4,h+3.4,z-0.4,0.8,0.6,0.8,w[1]]); }
/* a flight of steps hanging in the air, up to nowhere */
function w11FarStairs(far,x,y,z,n,c,dir){ for(let i=0;i<n;i++){ const sx=x+i*1.6*dir; far.push([sx,y+i*1.1,z-1.5,1.6,1.1,3,i%2?c:shade(c,1.08)],[sx,y+i*1.1-0.5,z-1.5,1.6,0.5,3,shade(c,0.8)]); }
  const dx=x+(n-1)*1.6*dir; far.push([dx-0.1,y+n*1.1,z-0.2,1.8,2.6,0.3,shade(c,0.7)],[dx+0.15,y+n*1.1,z+0.1,1.3,2.2,0.2,shade(c,0.85)],[dx+1.05,y+n*1.1+1,z+0.3,0.25,0.25,0.1,'#ffd23e']); }
/* the mobile of felt planets, in eighths: it turns on its string */
function w11mMobile(){ const b=[[-0.3,0,-0.3,0.6,90,0.6,'#f2e6ff'],[-22,0,-0.4,44,0.8,0.8,w11Wood[0]],[-0.4,0,-22,0.8,0.8,44,w11Wood[0]],[-1.2,-0.8,-1.2,2.4,1.6,2.4,'#ffd23e']];
  const hang=(x,z,len,m)=>{ b.push([x-0.15,-len,z-0.15,0.3,len,0.3,'#f2e6ff']); for(const q of m) b.push([q[0]+x,q[1]-len,q[2]+z,q[3],q[4],q[5],q[6]]); };
  const ball=(c,r)=>[[-r*0.7,-2*r,-r*0.7,r*1.4,2*r,r*1.4,c],[-r,-r*1.7,-r,2*r,r*1.4,2*r,c],[-r*1.15,-r*1.45,-r*0.6,r*2.3,r*0.9,r*1.2,shade(c,1.08)],[-r*0.6,-r*1.45,-r*1.15,r*1.2,r*0.9,r*2.3,shade(c,0.94)],[-r*0.3,-r*1.2,r*1.0,r*0.5,r*0.5,0.3,shade(c,1.2)]];
  hang(-21,0,10,ball('#ffb38a',3.6).concat([[-7,-4,-1.2,14,0.8,2.4,'#ffe08a'],[-1.2,-4,-7,2.4,0.8,14,'#ffe08a']]));
  hang(21,0,14,[[-4,-7,-1,2,5,2,'#fff3b0'],[-3,-8.4,-1,2.6,1.6,2,'#fff3b0'],[-3,-2.2,-1,2.6,1.6,2,'#fff3b0'],[-0.6,-9,-1,2.2,1.2,2,'#fff3b0'],[-0.6,-1.2,-1,2.2,1.2,2,'#fff3b0']]);
  hang(0,-21,8,[[-1.5,-6,-1,3,3,2,'#ffd23e'],[-0.6,-8.4,-1,1.2,7.8,2,'#ffd23e'],[-4,-5.1,-1,8,1.2,2,'#ffd23e'],[-3,-7.6,-1,1.4,1.4,2,'#ffd23e'],[1.6,-7.6,-1,1.4,1.4,2,'#ffd23e']]);
  hang(0,21,12,ball('#9be0c8',3).concat([[-1,-4,3.2,2,1,0.3,'#5aa0e0'],[0.6,-2.4,3.4,1.4,1.4,0.3,'#9be0b0']]));
  return b; }
function w11mHand(len){ return [[-0.5,-1,-0.25,1,len,0.5,'#2c2447']]; }

/* ---------- the creatures ---------- */
/* the Inchsock: a striped sock that inches along on its heel and toe */
function w11mSock(){ const a='#ff8fb0', b='#ffe08a', w='#fff6ea', d='#d0607e'; return [
  [-5.4,0.4,-1.7,1.6,3.2,3.4,a],[-4,0,-2,2,4,4,a],[-2,0,-2,2,4,4,b],[0,0,-2,2,4,4,a],[2,0,-2,1.6,4,4,b],[0.6,0,-2.05,2.6,1.6,4.1,d],
  [3.6,0,-2.2,1.2,5.2,4.4,w],[4.6,0,-2.2,0.8,5.4,4.4,'#ece2d6'],[3.8,5.2,-1.6,1.4,0.4,3.2,'#ffe9f0'],
  ...eye(-5.3,2,1.7,1.5,1.6,0.8,0.9,0.3,0.3),...eye(-3.5,2,2,1.5,1.6,0.8,0.9,0.4,0.3),[-4.4,0.9,2.05,1.6,0.35,0.1,INK]]; }
/* the Dust Bunny: a hopping ball of fluff from under the bed, with two long ears */
function w11mBunny(){ const c='#b8b0c8', l='#d8d2e4', d='#8e86a2'; return [
  [-3,0.4,-2.6,6,4.4,5.2,c],[-3.6,1,-2,7.2,3.2,4,c],[-2.4,4.6,-2,4.8,0.8,4,l],[-4,2.6,-1,0.8,0.8,0.8,l],[3.4,3.4,0.4,0.8,0.8,0.8,l],[-0.6,5.2,1.6,0.8,0.7,0.8,l],
  [-2.6,4.8,-0.6,1.1,3.4,1,c],[-2.4,7.6,-0.4,0.7,1,0.6,l],[1.4,4.8,-0.6,1.1,3,1,c],[1.6,7.2,-0.4,0.7,1,0.6,l],
  ...eye(-2.2,2.2,2.6,1.5,1.6,0.8,0.9,0.4,0.3),...eye(0.6,2.2,2.6,1.5,1.6,0.8,0.9,0.3,0.3),[-0.5,1.4,2.6,1,0.5,0.15,'#ff9bb0'],
  [-2.4,0,0.6,1.6,0.6,1.8,d],[0.8,0,0.6,1.6,0.6,1.8,d]]; }
/* the Rouser: an alarm clock on legs, and its two bells, which shake when it rings */
function w11mClock(){ const r='#ff5a5f', d='#c23a48', f='#fff6e0'; return [
  [-3.4,1.2,-2,6.8,5.6,4,r],[-2.8,0.6,-2,5.6,6.8,4,r],[-3.8,1.8,-1.6,7.6,4.4,3.2,d],[-2.6,1.8,2,5.2,4.4,0.3,f],[-2,1.2,2,4,5.6,0.3,f],
  [-0.2,6.2,2.3,0.4,0.5,0.1,INK],[-0.2,1.3,2.3,0.4,0.5,0.1,INK],[-2.5,3.8,2.3,0.5,0.4,0.1,INK],[2,3.8,2.3,0.5,0.4,0.1,INK],
  ...eye(-1.9,3.6,2.3,1.4,1.6,0.8,0.9,0.3,0.3),...eye(0.5,3.6,2.3,1.4,1.6,0.8,0.9,0.3,0.3),[-1.2,2.4,2.35,2.4,0.4,0.15,INK],
  [-2.6,0,-0.8,1,0.9,1.6,INK],[1.6,0,-0.8,1,0.9,1.6,INK],[-0.4,7.4,-0.4,0.8,0.8,0.8,d]]; }
function w11mBells(){ const y='#ffd23e', l='#fff3a0'; return [[-3.8,6.6,-1.2,2.6,1.4,2.4,y],[-3.4,8,-0.8,1.8,0.6,1.6,l],[1.2,6.6,-1.2,2.6,1.4,2.4,y],[1.6,8,-0.8,1.8,0.6,1.6,l],[-0.3,8.2,-0.3,0.6,1.2,0.6,'#8a94ab'],[-1.4,9.2,-0.3,2.8,0.5,0.6,'#8a94ab']]; }
/* shared monsters in this world's clothes: a sheep for every kite, a star night-light for every Wisp, a ball of wool for every roller */
function w11mSheep(c){ const k='#4a4458', d=shade(c,0.9); return [[-3.6,-2.2,-2.6,7.2,4.6,5.2,c],[-4.2,-1.4,-2,8.4,3.2,4,c],[-2.8,2.4,-2,5.6,0.9,4,d],[-3,-2.8,-2,6,0.8,4,d],
  [-6.6,-0.6,-1.4,3,3,2.8,k],[-6.2,2.2,-1.1,2.2,0.7,2.2,c],[-7.1,1.2,-0.4,0.8,1.6,0.8,k],[-4.2,1.2,-0.4,0.8,1.6,0.8,k],
  ...eye(-6.4,0.6,1.4,1,1.1,0.55,0.65,0.25,0.2),[-6,-0.2,1.45,1,0.3,0.1,'#ff9bb0'],
  [-3,-4.2,-1,1,1.6,1,k],[1.8,-4.2,-1,1,1.6,1,k],[-3,-4.2,1,1,1.6,0.8,k],[1.8,-4.2,1,1,1.6,0.8,k],[3.4,-0.2,-0.6,1.2,1.2,1.2,c]]; }
function w11mStar(){ const c='#fff0a0', l='#fffbe0'; return [[-1.8,1.6,-1.2,3.6,3.6,2.4,c],[-0.7,0,-0.8,1.4,6.8,1.6,c],[-3.6,2.8,-0.8,7.2,1.4,1.6,c],[-2.8,0.6,-0.8,1.2,1.2,1.6,c],[1.6,0.6,-0.8,1.2,1.2,1.6,c],
  [-1,2.4,-1.3,2,2,2.6,l],[-1.2,3.2,1.25,0.6,0.8,0.15,INK],[0.6,3.2,1.25,0.6,0.8,0.15,INK],[-0.5,2.2,1.25,1,0.3,0.15,INK]]; }
function w11mYarn(){ const c='#ff8fb0', d='#d0607e', l='#ffc2d4'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.4,-3.4,-3.6,6.8,6.8,7.2,c],[-3.7,-1,-3.7,7.4,0.6,7.4,d],[-3.7,1.4,-3.7,7.4,0.6,7.4,l],
  [-1,-3.7,-3.7,0.6,7.4,7.4,d],[1.2,-3.7,-3.7,0.6,7.4,7.4,l],[-1.5,-0.2,3.7,1.1,1.3,0.15,INK],[0.5,-0.2,3.7,1.1,1.3,0.15,INK],[-1,-2,3.7,2,0.4,0.15,INK],[3,-3.8,-0.4,3,0.6,0.8,c]]; }

/* Inchsock: inches along, bunching up and stretching out, and turns back at a ledge. One stomp. */
defEnemy('pillowSock',{w:1,h:0.6,stomp:true, init(e){ e.dir=-1; e.ph=Math.random()*3; e.vx=-0.3; },
  mesh:()=>G1('w11Sock',w11mSock),
  tick(e,dt){ if(e.vx&&sgn(e.vx)!==e.dir) e.dir=sgn(e.vx);
    e.ph+=dt*1.4; e.vx=e.dir*(0.3+2.3*Math.max(0,Math.sin(e.ph*Math.PI*2)));
    if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
    if(walk(e,dt)) e.dir=-e.dir; },
  anim(e,m,dt){ const k=1+Math.sin(e.ph*Math.PI*2)*0.16; m.rotation.y=-0.35*e.dir; m.scale.set(-e.dir*k,1/k,1); }});
/* Dust Bunny: hops along in little bounds, turning at ledges and walls, and comes after the hero once it sees him. */
defEnemy('pillowBunny',{w:0.75,h:0.7,stomp:true, init(e){ e.dir=-1; e.wait=0.3+Math.random()*0.5; },
  mesh:()=>G1('w11Bunny',w11mBunny), onKill(e){ puff(e.x,e.y+0.4,'#d8d2e4',8,0.2,0.7); },
  tick(e,dt){ const p=player;
    if(e.onGround){ e.vx=0; e.wait-=dt;
      if(e.wait<=0){ if(!p.dead&&Math.abs(p.x-e.x)<6&&Math.abs(p.y-e.y)<3) e.dir=p.x<e.x?-1:1;
        const ax=Math.floor(e.x+e.dir*0.9), ay=Math.floor(e.y-0.5); if(!solidAt(ax,ay)&&!semiAt(ax,ay)) e.dir=-e.dir;
        e.vx=e.dir*2.8; e.vy=6.5; e.onGround=false; e.wait=0.35+Math.random()*0.25; } }
    if(walk(e,dt)) e.dir=sgn(e.vx); },
  anim(e,m,dt,time){ const k=e.onGround?1-Math.max(0,0.2-e.wait)*1.2:1+clamp(e.vy,-5,6)*0.04, q=1/Math.sqrt(k); m.scale.set(q,k,q); m.rotation.y=e.dir*0.5; m.rotation.z=Math.sin(time*5+e.x)*0.06; }});
/* Rouser: an alarm clock asleep on its feet. When the hero comes near it rings (and its bells are not to be landed on),
   then runs straight at where he was until it meets a ledge or a wall or runs out of puff, then stands dizzy. */
defEnemy('pillowAlarm',{w:0.95,h:0.95,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.5+Math.random(); e.dir=-1; },
  mesh(){ const g=G1('w11Rouser',w11mClock), u=g.userData; u.bells=vmesh('w11Bells',w11mBells); g.add(u.bells); return g; },
  spiky:e=>e.st===1,
  tick(e,dt){ const p=player, d=p.x-e.x; e.stT-=dt;
    if(e.st===0){ e.vx=0; if(e.stT<=0&&!p.dead&&!p.goal&&Math.abs(d)<6.5&&Math.abs(p.y-e.y)<2.5&&onScreen(e)){ e.st=1; e.stT=0.75; e.dir=d<0?-1:1; soundAt(e.x); sfx.rattle(); } }
    else if(e.st===1){ e.vx=0; if(e.stT<=0){ e.st=2; e.stT=1.5; } else if(Math.random()<dt*7){ soundAt(e.x); sfx.rattle(); } }
    else if(e.st===2){ e.vx=e.dir*5.2; if(ledgeAhead(e)||e.stT<=0){ e.st=3; e.stT=1.4; e.vx=0; } }
    else { e.vx=0; if(e.stT<=0){ e.st=0; e.stT=1; } }
    if(walk(e,dt)&&e.st===2){ e.st=3; e.stT=1.4; e.vx=0; } },
  anim(e,m,dt,time){ const u=m.userData;
    u.bells.rotation.z=e.st===1?Math.sin(time*70)*0.25:0; u.bells.position.y=e.st===1?Math.abs(Math.sin(time*50))*0.04:0;
    m.rotation.y=e.dir*0.55; m.rotation.z=e.st===1?Math.sin(time*45)*0.08:e.st===2?-e.dir*0.18:e.st===3?Math.sin(time*9)*0.12:0;
    if(e.st===2&&Math.random()<dt*10) dust(e.x-e.dir*0.3,e.y,1,-e.dir); }});

/* ---------- the pillow look for bouncy blocks, and a quilted edge for one-way ledges ---------- */
BOUNCE_LOOKS.pillowPuff=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[1],2,2,12,12); PX(g,c[0],4,4,8,8); PX(g,c[2],0,0,16,1); PX(g,c[2],0,15,16,1); PX(g,c[2],0,0,1,16); PX(g,c[2],15,0,1,16);
    PX(g,c[2],7,7,2,2); PX(g,WHITE,7,7); PX(g,c[2],1,1,2,2); PX(g,c[2],13,1,2,2); PX(g,c[2],1,13,2,2); PX(g,c[2],13,13,2,2); return; }
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,2,16,4); PX(g,WHITE,2,3,5,1); PX(g,c[2],0,0,16,2); PX(g,c[2],0,14,16,2); for(let x=1;x<16;x+=3) PX(g,c[1],x,0,1,1);
  PX(g,shade(c[0],0.92),0,10,16,4); PX(g,c[2],7,7,2,2); };
SEMI_LOOKS.pillowQuilt=function(g,part,R,c){ c=c||['#ffc8dc','#fff0f6','#b890c8'];
  const P=[c[0],'#d8ccff','#c8e6ff','#fff0c8'];
  if(part===0){ for(let y=0;y<16;y+=8) for(let x=0;x<16;x+=8) PX(g,P[((x+y)/8)%4],x,y,8,8); for(let i=0;i<16;i+=2){ PX(g,c[2],i,7); PX(g,c[2],7,i); } return; }
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[2],0,7,16,1); for(let x=0;x<16;x+=4) PX(g,P[(x/4)%4],x,2,4,5); for(let x=1;x<16;x+=2) PX(g,c[2],x,4);
  PX(g,shade(c[0],0.9),0,8,16,8); for(let x=2;x<16;x+=5) PX(g,c[1],x,11,2,1);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.pillowQuilt='#9a86c4';

/* ---------- the theme ---------- */
THEMES.pillow={ music:'pillow', air:'crickets',
  sky:['#4a3f8f','#c97fb0','#ffc48a'], skyMid:0.55, glowCol:0xffb070, sunGlow:0.85, cloud:0.4, cloudCol:'#ffd8e6', cloudShade:'#c08ab8', cloudY:0.64,
  fog:0xe8b4c8, fogNear:18, fogFar:140,
  hemiSky:0xffe6f0, hemiGround:0xb89ac8, hemiI:0.62, sunI:0.66, sunCol:0xffd2a8, sunDir:[-0.62,0.5,0.5],
  top:'#f6c9d9', topS:['#ffd6e4','#f2b8cd','#fbe0ea','#e9b0c6'], dirt:'#8a76c4', dirtS:['#7a66b4','#9886d2','#6c5aa6'], cap:'#fff4fa', capL:'#ffffff', capD:'#d8b8d0',
  brick:['#8fb0ff','#5a72c8','#c4d4ff'], hard:['#c99a6a','#e8c08e','#8e6a48'], pipe:['#b49cf0','#e2d6ff','#7a62c0','#2a1f4a'],
  semi:'pillowQuilt', semiCols:['#ffc8dc','#fff0f6','#b890c8'], plat:['#ffcf6a','#c9902a'], dust:'#fff0f6', back:-6, fringe:['#fff4fa','#ffd6e4','#d8ccff','#ffe9c4'],
  liquid:{kind:'void'},
  bounce:{kind:'pillowPuff',cols:['#cfe3ff','#f2f8ff','#8fa8e0']}, bounceCol:'#f2f8ff',
  sticky:['#7a4a2e','#a8714a','#4f2c1a'], stickyCol:'#a8714a', crack:['#e8cfa0','#fff0d0','#b8955e'],
  scale:['#ffcf6a','#c9902a'], cart:['#ff8fb0','#fff0f6','#4a4458'],
  kiteCols:['#ffffff','#fff2e0','#ffe6f2','#e6ecff','#f0e6ff'], rollerCol:'#ff8fb0', wispCol:0xfff0a0, darkAmb:0x2c2654,
  skins:{kite:w11mSheep,wisp:w11mStar,roller:w11mYarn},
  disc:['#ffb060','#ffd8a0','#c0602a'], rays:0.35, bloom:0.95, hi:0.16, sat:1.08, grade:{shadow:[0.96,0.93,1.08],high:[1.06,1.0,0.95]},
  /* the colours of the pillows, quilts and far shapes, the bed skirt that hangs over the dark, and what kind of night it is */
  pil:['#ffd6e4','#ffe9c4','#d8ccff','#c8e6ff','#fff4fa','#ffc8a8'], skirt:['#f2b8cd','#ffd6e4'], under:'#130d24',
  looks:[null,
    /* lamplight: night outside, the bedside lamp on */
    {sky:['#151a44','#2c2f6a','#6a5a92'],skyMid:0.5,fog:0x5a4a80,fogNear:16,fogFar:130,hemiSky:0xffe2c0,hemiGround:0x6a5a8a,hemiI:0.6,sunI:0.62,sunCol:0xffc888,sunDir:[0.55,0.55,0.5],
      glowCol:0xfff2c8,sunGlow:0.5,stars:0.6,cloud:0.25,cloudCol:'#4a4a8a',cloudShade:'#2a2a5a',disc:['#fff6d8','#fffdf0','#c9b8a0'],rays:0.2,lit:true,
      pil:['#ffd6e4','#ffe9c4','#d8ccff','#c8e6ff','#fff4fa','#b8e8d0'],grade:{shadow:[0.92,0.93,1.12],high:[1.08,1.0,0.92]}},
    /* lights out: the night-lights are all there is */
    {sky:['#07061a','#100d2c','#1e1842'],skyMid:0.5,fog:0x1a1638,fogNear:12,fogFar:100,hemiSky:0xe8dcff,hemiGround:0x4a3a6a,hemiI:0.62,sunI:0.45,sunCol:0xd6ccff,sunDir:[-0.3,0.8,0.5],
      glowCol:0xc8b8ff,sunGlow:0.3,stars:0.9,shoot:1,cloud:0,disc:['#f6f2ff','#ffffff','#b8b0d8'],rays:0,lit:true,vig:0.5,
      pil:['#c8a8d8','#a8b8e8','#b8a0d0','#9aa8d8','#d0c0e8'],skirt:['#6a5a9a','#8070b0'],under:'#07051a',grade:{shadow:[0.9,0.92,1.14],high:[1.04,1.0,1.0]}},
    /* the dream: soft colours, and everything floats */
    {grav:0.82,dream:true,sky:['#5a8cf0','#c4a0f4','#ffc8e4'],skyMid:0.5,fog:0xd8bcec,fogNear:18,fogFar:150,hemiSky:0xfff4ff,hemiGround:0xb8a0d8,hemiI:0.6,sunI:0.56,sunCol:0xfff0f8,sunDir:[-0.4,0.75,0.5],
      glowCol:0xffe0f8,sunGlow:0.8,cloud:0.55,cloudCol:'#ffffff',cloudShade:'#e8c8f0',cloudY:0.6,stars:0.25,spokes:0.3,disc:['#fff3b0','#ffffff','#e0a0c0'],ring:'#ff9ad0',rays:0.3,
      cloudTints:['#f4e8ff','#ffe8f6','#e4eeff'],sat:1.1,hi:0.1,bloom:0.8,pil:['#ffb8e0','#b0e0ff','#dcc0ff','#ffe8a0','#b8f0d0','#ffc8a8'],skirt:['#c8a8f0','#e0c8ff'],under:'#1c1440',grade:{shadow:[0.98,0.94,1.08],high:[1.04,1.0,1.02]}},
    /* the edge of the sky: the dream climbing into the stars */
    {grav:0.82,dream:true,sky:['#140f48','#5a3ea8','#ff9ad0'],skyMid:0.48,fog:0x8a6ab8,fogNear:18,fogFar:150,hemiSky:0xffe8ff,hemiGround:0x8a70b8,hemiI:0.66,sunI:0.6,sunCol:0xffe0f4,sunDir:[-0.5,0.6,0.5],
      glowCol:0xffb0e0,sunGlow:0.35,stars:0.85,shoot:1,cloud:0.3,cloudCol:'#f0c8f0',cloudShade:'#8a60b0',disc:['#ffb8e8','#ffffff','#8a60c0'],ring:'#9affe0',rays:0.2,
      neb:['#ff7ac8','#6a8aff'],nebI:0.4,sat:1.12,bloom:0.7,dof:0.35,hi:0.1,cloudTints:['#b8a0e0','#d8a8e0','#a8b8f0'],pil:['#ffb8e0','#b8e0ff','#d8c0ff','#fff0a8','#b8ffd8'],skirt:['#7a5ab8','#9a7ad0'],under:'#0e0a2a',grade:{shadow:[0.94,0.92,1.12],high:[1.05,1.0,1.0]}}],
  /* The far view. Under the lane, the dark under the bed with a frilled skirt along its top. Behind: mountains of
     pillows, quilted hills, bedposts like towers, the bedside table with its clock (the hands go round) and lamp, sheep
     hopping a fence for whoever is counting, and the mobile of felt planets turning overhead. In the dream the bed falls
     away: floating stairs to nowhere, drifting pillows, clouds of stuffing, and a ringed planet in the sky. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, far=S.far, gf=S.glowFar, lit=!!TH.lit, dream=!!TH.dream, P=TH.pil, tall=H>20, dark=(L.dark===undefined?(TH.dark||0):L.dark)>0.3;
    /* under the bed */
    far.push([-60,-60,-9.5,W+120,59.7,2.5,TH.under]);
    for(let x=-60,i=0;x<W+60;x+=1.6,i++) far.push([x,-3.6+(i%3)*0.12,-8.2,1.6,2,0.5,shade(TH.skirt[i%2],0.62)],[x+0.5,-4,-8.1,0.6,0.5,0.4,shade(TH.skirt[(i+1)%2],0.62)]);
    if(dream) for(let i=0;i<W/3;i++) gf.push([R()*(W+80)-40,-3-R()*14,-9.4,0.18,0.18,0.1,pick(R,['#ffffff','#fff3a0','#c8e6ff'])]);
    /* the far mountains of pillows (or, in the dream, of cloud) */
    for(let x=-50;x<W+50;x+=24+R()*22){ const z=-62-R()*34;
      if(dream){ const top=w11Pile(far,R,P,x,z,4+((R()*3)|0),26+R()*16); if(!tall) S.addCloud(x-6+R()*8,top+1+R()*3,z+6,R,pick(R,TH.cloudTints),0.15); }
      else w11Pile(far,R,P,x,z,5+((R()*3)|0),28+R()*14); }
    /* quilted hills nearer, with patches stitched on */
    for(let x=-40;x<W+40;x+=18+R()*16){ const z=-36-R()*12, w=16+R()*14, top=1+R()*5, c=pick(R,P);
      hill(far,x,top,z,w,c,R,false,shade(c,1.08));
      for(let k=0;k<6;k++){ const d=1.6+R()*4.5, py=top-d, half=w*0.17+d*w*0.045-1.5; if(half<0.4) continue; const px=x+(R()*2-1)*half, c2=pick(R,P);
        far.push([px-1.1,py-1.1,z+2.02,2.2,2.2,0.12,c2===c?shade(c2,0.9):c2]); for(let s=0;s<3;s++) far.push([px-1.1+s*0.8,py+1.12,z+2.05,0.4,0.12,0.1,'#ffffff']); } }
    if(!dream){
      /* bedposts, and the rail between two of them */
      for(let x=10+R()*20;x<W+20;x+=46+R()*30){ const z=-30-R()*14, h=(tall?H*0.7:20)+R()*6; w11Post(far,x,z,h); if(R()<0.5){ w11Post(far,x+14,z,h); far.push([x,h-6,z-0.6,14,1.2,1.2,w11Wood[2]]); } }
      /* the bedside table: a lamp and a clock whose hands go round */
      for(let x=30+R()*30;x<W;x+=110+R()*60){ const z=-58, ty=5+(tall&&L.goal?L.goal.y*0.4:0);
        far.push([x-9,-8,z-6,1.4,ty+8,1.4,w11Wood[2]],[x+7.6,-8,z-6,1.4,ty+8,1.4,w11Wood[2]],[x-9,-8,z+3.6,1.4,ty+8,1.4,w11Wood[2]],[x+7.6,-8,z+3.6,1.4,ty+8,1.4,w11Wood[2]],
          [x-10,ty,z-7,20,1.2,12,w11Wood[0]],[x-9.4,ty-4,z-6,18.8,4,10.6,w11Wood[1]],[x-1.2,ty-2.6,z+4.7,2.4,0.8,0.3,w11Wood[2]]);
        const cx=x-4.5, cy=ty+1.2;
        far.push([cx-3.6,cy,z-1.8,7.2,7.2,3.6,'#7fa8ff'],[cx-4.2,cy+0.8,z-1.4,8.4,5.6,2.8,'#7fa8ff'],[cx-2.8,cy+0.9,z+1.85,5.6,5.6,0.2,'#fff6e0'],
          [cx-4,cy+7.2,z-0.8,2.6,1.2,1.6,'#ffd23e'],[cx+1.4,cy+7.2,z-0.8,2.6,1.2,1.6,'#ffd23e'],[cx-3,cy-0.6,z-0.6,1,0.6,1.2,'#2c2447'],[cx+2,cy-0.6,z-0.6,1,0.6,1.2,'#2c2447']);
        for(let k=0;k<12;k++){ const a=k/12*6.283; far.push([cx+Math.sin(a)*2.3-0.15,cy+3.7+Math.cos(a)*2.3-0.15,z+2.05,0.3,0.3,0.05,'#2c2447']); }
        for(const q of [[1.8,0.9],[2.6,0.07]]){ const hm=new T.Mesh(geo('w11Hand'+q[0],()=>w11mHand(q[0]*8)),MAT.vox); hm.position.set(cx,cy+3.7,z+2.15); world.add(hm); const sp=q[1];
          critters.push({tick(dt,time){ hm.rotation.z=-time*sp; }}); }
        const lx=x+5; far.push([lx-1.6,ty+1.2,z-1.6,3.2,0.8,3.2,w11Wood[2]],[lx-0.3,ty+2,z-0.3,0.6,5,0.6,w11Wood[1]]);
        (lit?gf:far).push([lx-3,ty+6.5,z-2.6,6,3,5.2,lit?'#ffd890':'#ffe8c8'],[lx-2.2,ty+9.5,z-1.8,4.4,0.6,3.6,lit?'#ffeab0':'#fff0d8']);
        if(lit){ lamps.push({x:lx,y:ty+5,z:z+3,col:0xffc070,power:1.4,reach:24}); S.addShaft(lx+2,ty-6,z+4,5,11,'#ffd890',0.2); } }
      /* counting sheep: a fence, and a sheep that hops it for ever */
      if(!dark) for(let x=40+R()*30;x<W;x+=90+R()*50){ const z=-46, gy=3+(tall?(L.goal?L.goal.y*0.5:0):0);
        hill(far,x,gy,z-2.5,34,pick(R,P),R,false); far.push([x-5,gy,z,10,0.5,0.4,w11Wood[1]],[x-5,gy+1.4,z,10,0.5,0.4,w11Wood[1]],[x-4.6,gy-2,z-0.1,0.6,4.2,0.6,w11Wood[0]],[x-0.3,gy-2,z-0.1,0.6,4.2,0.6,w11Wood[0]],[x+4,gy-2,z-0.1,0.6,4.2,0.6,w11Wood[0]]);
        const m=new T.Mesh(geo('w11SheepFar',()=>w11mSheep('#ffffff')),MAT.vox); m.scale.setScalar(2.6); m.rotation.y=Math.PI; world.add(m); const ph=R();
        critters.push({tick(dt,time){ const u=(time*0.32+ph)%1, j=u<0.7?u/0.7:1; m.position.set(x-8+j*16,gy+0.8+Math.sin(j*Math.PI)*3.4+(u>=0.7?-30:0),z+0.6); m.rotation.z=(0.5-j)*0.5; }}); }
    } else {
      /* stairs that go nowhere, and pillows that drift */
      for(let x=-20+R()*20;x<W+20;x+=26+R()*24){ const z=-36-R()*24, y=(tall?R()*H*0.8:-2+R()*8)+2; w11FarStairs(far,x,y,z,5+((R()*5)|0),pick(R,P),R()<0.5?1:-1); }
      for(let i=0;i<Math.ceil(W/30);i++){ const c=pick(R,P), m=new T.Mesh(geo('w11FloatPil'+c,()=>w11dPillow(c)),MAT.vox), x0=R()*W, y0=(tall?4+R()*(H-6):8+R()*7), z=-22-R()*16, ph=R()*9;
        m.scale.setScalar(4+R()*3); m.position.set(x0,y0,z); world.add(m);
        critters.push({tick(dt,time){ m.position.y=y0+Math.sin(time*0.5+ph)*0.8; m.rotation.z=Math.sin(time*0.3+ph)*0.25; m.rotation.y=Math.sin(time*0.2+ph)*0.6; }}); }
      for(let x=-40;x<W+40;x+=14+R()*12) S.addCloud(x,(tall?R()*H:8+R()*8),-44-R()*30,R,pick(R,TH.cloudTints),0.2);
      /* sheep floating by in the dream */
      for(let i=0;i<Math.ceil(W/60);i++){ const m=new T.Mesh(geo('w11SheepFar',()=>w11mSheep('#ffffff')),MAT.vox), y0=(tall?6+R()*(H-10):9+R()*5), z=-20-R()*10, ph=R()*W;
        m.scale.setScalar(2.4); world.add(m); critters.push({tick(dt,time){ const x=((ph-time*1.6)%(W+40)+W+40)%(W+40)-20; m.position.set(x,y0+Math.sin(time*1.4+ph)*0.6,z); m.rotation.z=Math.sin(time*2+ph)*0.15; }}); }
    }
    /* the mobile of felt planets, turning overhead */
    const colTop=x=>{ let t=0; for(let cx=Math.max(0,Math.floor(x)-8);cx<Math.min(W,Math.floor(x)+8);cx++) for(let y=H-1;y>t;y--) if(SOLID[L.tiles[y*W+cx]]===1){ t=y+1; break; } return t; };
    for(let x=24+R()*30;x<W;x+=70+R()*40){ const y=(tall?colTop(x)+13:14.5), z=-17-R()*4, m=new T.Mesh(geo('w11Mobile',w11mMobile),MAT.vox), sp=0.15+R()*0.1, ph=R()*6;
      m.scale.setScalar(1.6); m.position.set(x,y,z); world.add(m); critters.push({tick(dt,time){ m.rotation.y=time*sp+ph; }}); }
    /* the sky's own lamp: the sun going down, the moon, or a ringed planet in the dream */
    if(!dark||true) skyDisc(TH.disc,dream?TH.ring:null,tall?H*0.72:13.5);
    /* night-lights hung where the level asks for them */
    const sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[L.tiles[y*W+x]]===1;
    for(const q of L.w11Lamps||[]){ const x=q[0]+0.5, y=q[1], tx=Math.floor(x); let top=Math.ceil(y); while(top<H&&!sol(tx,top)) top++;
      const c=pick(R,['#fff0a0','#ffd0e8','#c8f0ff']); put(S.near,w11dRibbon(Math.max(2,(top-y)*8)),x*8,top*8,-14); put(S.glow,w11dLantern(c),x*8,y*8+2,-14);
      lamps.push({x,y:y-0.2,z:-1.2,col:0xffe6b0,power:1.25,reach:9.5}); }
    /* the air: lamp-lit dust, fireflies in the dark, or stars and feathers in the dream */
    if(dream){ S.addWeather('star',{n:70,cols:['#ffffff','#fff3a0','#ffd0ec','#c8f0ff']}); S.addWeather('petal',{n:34,cols:['#ffffff','#fff6fb','#f6f0ff'],size:[0.22,0.12]}); S.addWeather('petal',{n:8,z:6,size:[0.3,0.16],box:[46,18,4],cols:['#ffffff']}); }
    else if(dark){ S.addWeather('firefly',{n:28,cols:['#fff0a0','#ffe6b0']}); S.addWeather('star',{n:40,cols:['#c8c0ff','#ffffff']}); }
    else { S.addWeather('dust',{n:60,cols:['#fff0d0','#ffe0c0','#ffffff'],glow:lit?1:0,twinkle:lit?1.2:0,size:[0.08,0.08],vel:[0.1,-0.05,0]}); S.addWeather('petal',{n:10,cols:['#ffffff'],size:[0.2,0.1]});
      if(!lit) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,4+R()*3,-3.6-R()*2,2.4+R()*2,10,'#ffd0a0',-0.5); }
  },
  /* On the quilt: pillows, folded blankets, slippers, books, cocoa mugs, cotton reels and buttons, tassels on the front
     edge, and now and then a bedpost or a bedside lamp (lit once it is dark). In the dream: little staircases to
     nowhere, puffs of stuffing and stars on sticks. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit, P=TH.pil;
    if(D.wet) return;
    if(TH.dream){
      if(r<0.06&&D.free(3)&&D.open) put(S.near,w11dStairs(pick(R,P)),D.jx(),y,D.zb(2.8,5.2));
      else if(r<0.15) put(S.near,w11dPillow(pick(R,P)),D.jx(),y,D.zb(1.4,5.4));
      else if(r<0.25) put(S.near,w11dFluff(),D.jx(),y,D.zb(1.3,5.6));
      else if(r<0.3&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4.6), c=pick(R,['#fff0a0','#ffd0ec','#c8f0ff']); put(S.near,w11dStick(),x,y,z); put(S.glow,scaled(w11dGlowStar(c),1.3),x,y+4.4,z); }
      else if(r<0.38) put(S.near,w11dButton(pick(R,P)),D.jx(),y,D.zb(1.2,5.6));
      else if(r<0.46) put(S.flora,w11dTassel(pick(R,P)),D.jx(),y,D.zb(1.2,5.6),1);
      const f=R(); if(f<0.12) put(S.near,scaled(w11dFluff(),0.6),D.jx(),y,D.zf()); else if(f<0.2) put(S.flora,w11dTassel(pick(R,P)),D.jx(),y,D.zf(),1);
      return; }
    if(r<0.035&&D.free(6)&&D.open){ const x=D.jx(), z=D.zb(3,5.4), c=pick(R,['#ffe8c8','#ffd6e4','#d8ccff']); put(S.near,w11dLampBase(),x,y,z);
      put(lit?S.glow:S.near,w11dShade(lit?'#ffd890':c),x,y,z); if(lit) lamps.push({x:x/8,y:D.ty+1.5,z:z/8,col:0xffc070,power:1.3,reach:8}); }
    else if(r<0.06&&D.free(5)&&D.open) put(S.near,w11dPost(),D.jx(),y,D.zb(3.2,5.4));
    else if(r<0.09&&D.free(2)) put(S.near,w11dBooks(R),D.jx(),y,D.zb(1.6,5.2));
    else if(r<0.19) put(S.near,w11dPillow(pick(R,P)),D.jx(),y,D.zb(1.4,5.4));
    else if(r<0.25){ const a=pick(R,P); put(S.near,w11dBlanket(a,pick(R,P)),D.jx(),y,D.zb(1.5,5.4)); }
    else if(r<0.29) put(S.near,w11dSlippers(pick(R,['#ff8fb0','#8ab4ff','#c9a0ff','#ffcf6a'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.32) put(S.near,w11dMug(pick(R,['#ff8a8a','#8ab4ff','#ffffff','#9be0b0'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.35) put(S.near,w11dSpool(pick(R,['#ff8fb0','#8ab4ff','#ffd56a','#9be0b0'])),D.jx(),y,D.zb(1.3,5.4));
    else if(r<0.39&&lit){ const x=D.jx(), z=D.zb(1.3,4), c=pick(R,['#fff0a0','#ffd0e8','#c8f0ff']); put(S.near,w11dLightStand(),x,y,z); put(S.glow,w11dGlowStar(c),x,y,z); lamps.push({x:x/8,y:D.ty+0.5,z:z/8,col:0xfff0b0,power:0.9,reach:5}); }
    else if(r<0.5) put(S.flora,w11dTassel(pick(R,P)),D.jx(),y,D.zb(1.2,5.6),1);
    const f=R();
    if(f<0.1) put(S.near,w11dButton(pick(R,P)),D.jx(),y,D.zf());
    else if(f<0.2) put(S.flora,w11dTassel(pick(R,P)),D.jx(),y,D.zf(),1);
  }
};
/* a night-light on a ribbon, hung at a tile: the scenery reads the list */
function w11Lamp(B,x,y){ (B.L.w11Lamps=B.L.w11Lamps||[]).push([x,y]); return B; }

/* 11-1: Pillow Pass, at dusk. The bounce as the whole idea: pillows in the floor, then pillows over the dark under the
   bed, a pillow that only a pound gets the most from, sheep to count across, and the first Inchsocks and Dust Bunnies.
   Spilt cocoa and a run of falling slippers on the way. */
function w11l1(){
  const B=LevelBuilder(272,'pillow');
  B.room(0,239).room(244,271,0,15,true);
  B.ground(0,40).ground(63,94).ground(106,137).ground(154,165).ground(178,243);
  B.coins(4,3,3).sign(7,'Pillows are bouncy. Land on one, and hold {jump} as you land to go high.');
  B.row(11,5,'?M?').bounce(16,17,1).coinCol(16,5,4).coinCol(17,5,4).row(19,10,'====').coins(19,11,4);
  B.sign(25,'An Inchsock inches along. Stomp it between the inches.').enemy('pillowSock',30).row(32,5,'B?B').enemy('pillowBunny',35);
  /* the first pillows over nothing; the first twinkle is above the middle one */
  B.sign(38,'Under the bed there is nothing at all. Bounce across!');
  B.row(44,3,'JJ').row(50,4,'JJ').row(56,3,'JJ').arc(45,6,5).arc(51,6,5).twinkle(50,11);
  B.row(66,5,'?B?B').enemy('pillowBunny',70).enemy('pillowSock',75);
  /* spilt cocoa, and a step just past it: leap the puddle, or wade back out and try again */
  B.sign(78,'Spilt cocoa is sticky, and jumps from it are low. Leap it!').sticky(81,1,85,1).fill(86,2,87,4,HARD).coins(81,5,5).coins(88,3,3);
  /* slippers that drop away */
  B.fall(97,3,3).fall(101,4,3).coins(97,5,3).coins(101,6,3);
  /* a pillow in the floor: a held bounce gets nowhere near the second twinkle, a pound does */
  B.sign(108,'Pound a pillow ({down} in the air), and up you fly!').bounce(112,112,1).coinCol(112,5,4).twinkle(112,13);
  B.row(117,5,'BFB').checkpoint(124).enemy('pillowSock',131);
  /* counting sheep */
  B.sign(134,'Counting sheep? Hop from one to the next.').flock(136,155,4,1.7,-1,0.5).coins(140,8,3).coins(148,8,3);
  B.row(156,5,'?').warp(158,2,'in').enemy('pillowBunny',163);
  B.row(171,3,'JJ').arc(166,5,5).arc(173,5,5);
  /* a crumb of biscuit in the wall of a box: Tumble rolls through it to the coins inside */
  B.fill(182,2,188,4,HARD).clear(184,2,187,3).cracked(183,2,183,3).coinBox(184,2,187,3).coins(183,5,5);
  B.warp(191,3,'out',true).enemy('pillowSock',195);
  B.stairs(198,6).fill(204,2,204,7,HARD);
  /* a ledge across a gap too wide to jump, for a hero who can hang in the air */
  B.row(215,7,'=====').coins(215,8,5);
  B.goal(226);
  /* under the pillow fort: a pillow, two ledges, and the third twinkle at the top */
  B.fill(240,2,243,15,GROUND).ground(244,271).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD);
  B.warp(246,2,'in',true).row(251,2,'JJ').coinCol(251,5,4).coinCol(252,5,4).row(255,8,'====').coins(255,9,4).row(260,11,'===').twinkle(261,13).coinBox(263,3,265,5).warp(267,2,'out');
  return B.L;
}

/* 11-2: Tick-Tock Tallboy, by lamplight. The bedside table and the clock on it: red and blue blocks that swap on its
   tick, first over the floor and then over nothing, Rousers that ring and run, the first scales, a Mimic among the
   blocks, balls of wool rolling out of a drawer, and stairs on the beat up to the second twinkle. */
function w11l2(){
  const B=LevelBuilder(268,'pillow');
  B.room(0,235).room(240,267,0,15,true).beat(2.4);
  B.ground(0,44).ground(61,100).ground(109,163).ground(177,239);
  B.sign(4,'Tick, tock. Red and blue blocks swap with the clock: three ticks, then over.').row(9,5,'?M?');
  /* the first beat stairs, over the floor */
  B.row(14,4,'RR').row(17,6,'UU').row(20,8,'RR').row(23,10,'===').coins(23,11,2).twinkle(25,12).coins(14,6,2).coins(17,8,2);
  B.sign(28,'A Rouser rings, then runs at you. Let the bell stop, then stomp.').enemy('pillowAlarm',35).row(39,5,'B?B');
  /* a bridge on the beat, with a post to wait on between each pair */
  B.row(45,2,'RRR').fill(48,0,48,2,HARD).row(49,2,'UUU').fill(52,0,52,2,HARD).row(53,2,'RRR').fill(56,0,56,2,HARD).row(57,2,'UUUU');
  B.coins(45,5,3).coins(49,5,3).coins(53,5,3).coins(57,5,3);
  B.enemy('pillowSock',66).row(69,5,'?F?');
  /* scales up the side of the drawers */
  B.sign(72,'Scales! Stand on one pan and the other rises. Hop across, and climb.');
  B.scales(76,4,80,4,3,2.5).fill(86,2,88,8,HARD).coins(86,9,3);
  B.row(92,2,'?').enemy('mimic',94).row(96,2,'?');
  B.row(104,3,'JJ').coins(104,6,2);
  B.checkpoint(112);
  /* a ledge seven up with nothing under it to climb */
  B.row(115,8,'===').coins(115,9,3);
  /* the drawer of wool, and a tall wall: Blorp climbs it, everybody else takes the pipe */
  B.sign(120,'Balls of wool roll out of the drawer. Hop them, or bounce on top.');
  B.stairs(124,4).ground(128,147,6).chute(145,6,3.2,-1).row(134,9,'?O?');
  B.warp(149,2,'wa').fill(153,2,154,13,HARD).coins(153,14,2).warp(157,3,'wa',true);
  /* stairs on the beat over nothing, up to the second twinkle; the way on is the bridge below them */
  B.row(164,2,'RRR').fill(167,0,167,2,HARD).row(168,2,'UUU').fill(171,0,171,2,HARD).row(172,2,'RRRRR');
  B.row(169,5,'RR').row(172,8,'UU').row(175,11,'RR').twinkle(176,13);
  B.enemy('pillowAlarm',183).row(186,5,'B?B').enemy('pillowBunny',190);
  B.warp(194,2,'in').warp(201,3,'out',true);
  B.stairs(205,6).fill(211,2,211,7,HARD);
  B.goal(217);
  /* inside the clock: stairs on the beat, and the third twinkle at the top */
  B.fill(236,2,239,15,GROUND).ground(240,267).fill(240,2,240,15,HARD).fill(267,2,267,15,HARD);
  B.warp(242,2,'in',true).row(247,3,'RR').row(250,5,'UU').row(253,7,'RR').row(256,9,'UU').row(259,11,'===').twinkle(260,13).coins(247,5,2).coins(250,7,2).coins(253,9,2).warp(263,2,'out');
  return B.L;
}

/* 11-3: Night-Light Nook. Lights out: night-lights hung on ribbons are all there is to see by, with Wisps over the
   worst of the dark. A cocoa chimney, Smudge the bad dream on your heels twice, crumbling crumbs, a biscuit floor to
   pound through to the second twinkle, and slippers that fall away with Smudge behind. */
function w11l3(){
  const B=LevelBuilder(272,'pillow');
  B.room(0,239).room(244,271,0,15,true).set('dark',0.6).set('lightR',5.2);
  B.ground(0,36).ground(49,59).ground(60,95,10).ground(96,124).ground(137,157).ground(175,243);
  B.sign(4,'Lights out. Keep near the night-lights, and watch your step.').row(9,5,'?O?');
  B.enemy('pillowBunny',15).row(19,5,'B?B').enemy('wisp',27,6.5,{rx:1.8}).enemy('pillowSock',32);
  /* crumbs that crumble */
  B.row(39,2,'KKK').row(44,3,'KKK').coins(39,4,3).coins(44,5,3);
  /* a cocoa chimney up to the high shelf; the first twinkle is over the top of it */
  B.sign(50,'Cocoa is sticky. It holds you on a wall: kick up between.').sticky(56,4,56,12).coinCol(58,3,6).twinkle(58,13);
  B.sign(64,'Smudge, a bad dream, follows your every step. Keep moving!',10).enemy('shade',63,10,{until:96});
  B.row(70,13,'?M?').enemy('pillowBunny',76,10).enemy('pillowAlarm',88,10);
  /* far out from the end of the shelf, a ledge too far to jump to */
  B.row(107,9,'====').coins(107,10,4).row(108,13,'L');
  B.row(113,5,'B?B').enemy('pillowBunny',116).checkpoint(119);
  /* pillows over the dark, with a Wisp up above to light them */
  B.row(128,3,'JJ').row(133,4,'JJ').enemy('wisp',131,11,{rx:1.5}).coins(128,6,2).coins(133,7,2);
  /* a biscuit floor: pound through it to the second twinkle, and climb out of the far end */
  B.stairs(138,3).fill(141,2,156,5,GROUND).clear(144,2,152,4).cracked(146,5,147,5).row(151,5,'==').fill(152,2,152,3,HARD).twinkle(148,2).coins(144,2,3).coins(146,6,2);
  B.enemy('pillowBunny',154,6);
  /* falling slippers, and Smudge again */
  B.enemy('shade',150,6,{until:178}).fall(160,3,3).fall(165,4,3).fall(170,3,3).coins(161,6,2).coins(166,7,2).coins(171,6,2);
  B.enemy('pillowAlarm',182).row(186,5,'?M?').warp(190,2,'in').enemy('pillowSock',195).warp(199,3,'out',true);
  B.stairs(204,6).fill(210,2,210,7,HARD);
  B.goal(216);
  /* the toy box: a chimney of cocoa up to the third twinkle */
  B.fill(240,2,243,15,GROUND).ground(244,271).fill(244,2,244,15,HARD).fill(271,2,271,15,HARD);
  B.warp(246,2,'in',true).sticky(252,3,252,12).sticky(256,3,256,12).coinCol(254,3,8).twinkle(254,13).row(258,9,'===').coins(258,10,3).coinBox(260,3,263,5).warp(266,2,'out');
  for(const q of [[6,7],[22,8],[40,8],[46,9],[54,9],[66,14],[80,14],[93,14],[104,8],[110,13],[121,8],[147,8.5],[150,4.2],[158,8],[167,9],[176,8],[188,8],[200,9],[214,10],[249,10],[262,10]]) w11Lamp(B,q[0],q[1]);
  return B.L;
}

/* 11-4: Dream Drift. Asleep at last, and everything floats: a staircase that goes nowhere, the longest chain of pillows
   yet, dream bubbles up a cliff, a flock of sheep from the cliff top, a pillow pounded all the way up to the second
   twinkle, falling ledges with a Puff to bounce on, and a bubble over nothing to finish. */
function w11l4(){
  const B=LevelBuilder(276,'pillow',20);
  B.room(0,243).room(248,275,0,19,true);
  B.ground(0,30).ground(61,71).ground(72,96,11).ground(119,150,6).ground(171,182).ground(186,203,11).ground(204,247);
  B.sign(4,'You are dreaming! Everything floats here: jumps go higher, and further.').row(9,6,'?F?').enemy('pillowSock',15);
  /* a staircase that goes nowhere, with the first twinkle off its top */
  B.row(19,4,'HH').row(21,6,'HH').row(23,8,'HH').row(25,10,'HH').coins(19,5,2).coins(21,7,2).coins(23,9,2).coins(25,11,2).twinkle(29,14);
  /* the long chain */
  B.row(34,3,'JJ').row(41,4,'JJ').row(48,3,'JJ').row(55,4,'JJ').enemy('puff',45,11,{rx:2}).arc(36,7,5).arc(43,7,5).arc(50,7,5);
  /* dream bubbles up the cliff; a biscuit door at its foot hides a stash for Tumble */
  B.sign(63,'Dream bubbles float up. Ride one, and step off before it pops.').bubbles(69,2,10).coinCol(69,13,2);
  B.cracked(72,2,72,3).clear(73,2,77,3).coinBox(73,2,77,3);
  B.row(78,11,'?').enemy('mimic',80,11).row(82,11,'?').enemy('pillowBunny',89,11).row(86,15,'?M?');
  /* sheep from the cliff top across the dark */
  B.flock(95,120,9,1.8,-1,0.6).coins(100,12,3).coins(108,12,3);
  B.checkpoint(123,6).enemy('pillowAlarm',130,6).enemy('pillowSock',135,6);
  /* a pillow in the floor: only a pound reaches the second twinkle */
  B.bounce(140,140,5).coinCol(140,8,5).twinkle(140,19);
  B.row(144,9,'?B?');
  /* slippers that fall, and a Puff to bounce off */
  B.fall(153,6,3).fall(158,7,3).fall(163,6,3).enemy('puff',160,11,{rx:2}).coins(154,8,2).coins(159,9,2).coins(164,8,2);
  B.enemy('pillowBunny',177);
  /* a bubble over nothing, up to the next cliff */
  B.bubbles(183,1,11).enemy('pillowAlarm',193,11).row(196,14,'B?B');
  B.warp(208,2,'in').enemy('pillowSock',212).warp(215,3,'out',true);
  B.stairs(219,6).fill(225,2,225,7,HARD);
  B.goal(231);
  /* a dream inside the dream: a bubble, floating stairs, and the third twinkle */
  B.fill(244,2,247,19,GROUND).ground(248,275).fill(248,2,248,19,HARD).fill(275,2,275,19,HARD);
  B.warp(250,2,'in',true).bubbles(255,2,10).row(258,9,'HH').row(261,11,'HH').row(264,13,'===').twinkle(265,16).coinBox(258,3,262,4).warp(270,2,'out');
  return B.L;
}

/* 11-5: The Edge of the Sky. The long climb out of the dream, still floating: pillows up the first step, a bubble to the
   second, a Mimic, stairs on the clock, a pillow pounded to the second twinkle, a chain of pillows and sheep over nothing,
   Smudge one last time, scales up the final wall, and the flag at the top of the sky. */
function w11l5(){
  const B=LevelBuilder(268,'pillow',44);
  B.room(0,235).room(240,267,0,15,true).beat(2.6);
  B.ground(0,22).ground(23,46,9).ground(49,72,17).ground(73,100,24).ground(131,158,28).ground(159,169,24).ground(170,239,34);
  /* a pillar at the start, for a hero who can climb a single wall */
  B.fill(0,2,1,15,HARD).coins(0,16,2);
  B.sign(5,'The long climb, up through the dream to the edge of the sky. Up you go!').row(9,6,'?M?').enemy('pillowSock',14);
  B.bounce(18,19,1).coinCol(18,5,3).coinCol(19,5,3);
  /* a biscuit door in the first step, and a stash behind it */
  B.cracked(23,2,23,3).clear(24,2,29,3).coinBox(24,2,29,3);
  B.enemy('pillowBunny',32,9).row(34,13,'?B?').enemy('pillowAlarm',40,9);
  B.bubbles(47,9,10).coinCol(47,21,2);
  B.row(53,17,'?').enemy('mimic',55,17).row(57,17,'?');
  /* stairs on the clock */
  B.row(63,19,'RR').row(66,21,'UU').row(69,23,'RR').coins(63,21,2).coins(66,23,2);
  B.checkpoint(77,24);
  /* a pillow in the floor for the second twinkle */
  B.bounce(84,84,23).coinCol(84,27,4).twinkle(84,37).row(90,28,'?O?').enemy('pillowSock',95,24);
  /* pillows, then sheep, over nothing; the first twinkle hangs over the middle pillow */
  B.row(103,24,'JJ').row(110,25,'JJ').row(117,24,'JJ').twinkle(110,31).flock(118,131,27,1.8,-1,0.5).coins(121,30,3).coins(126,30,3);
  /* Smudge on the last shelf */
  B.sign(133,'Smudge again! Keep going, all the way up.',28).enemy('shade',134,28,{until:170}).enemy('pillowAlarm',140,28).enemy('wisp',147,32,{rx:2}).enemy('pillowBunny',153,28);
  /* scales up the final wall, with a floor below them to fall back to */
  B.scales(160,29,164,29,3,2.5).coins(160,31,3).coins(164,31,3);
  B.row(178,38,'?L?').enemy('pillowSock',182,34).warp(186,2,'in',false,34).enemy('pillowBunny',191,34).warp(195,3,'out',true,34);
  B.stairs(199,6,1,34).fill(205,34,205,39,HARD);
  B.goal(211,34);
  /* at the edge of the sky: a bubble up to the third twinkle */
  B.fill(236,0,239,43,GROUND).fill(240,16,266,43,GROUND).fill(267,0,267,43,HARD).ground(240,267).fill(240,2,240,15,HARD);
  B.warp(242,2,'in',true).bubbles(247,2,9).row(250,11,'====').twinkle(251,13).coinBox(255,3,259,5).warp(262,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the pillow fort: a tower of cushions under a blanket roof, a flag on top, and a night-light in its window */
function w11mpFort(){ const P=['#ff9ec0','#b8a4f4','#94cff4','#ffd98a','#ffb8d8','#9be0c8','#ffffff'], b=[];
  for(let i=0;i<7;i++){ const s=20-i*1.8, y=i*4.2, c=P[i]; b.push([-s/2,y,-s/2,s,4,s,c],[-s/2-0.5,y+1.4,-s/2-0.5,s+1,1.2,s+1,shade(c,0.9)],[-s/2+1,y+4,-s/2+1,s-2,0.3,s-2,shade(c,1.06)],[-0.6,y+1.6,s/2+0.5,1.2,1.2,0.3,shade(c,0.75)]); }
  const t=29.4;
  b.push([-8,t,-8,16,1,16,'#8a76c4'],[-6.5,t+1,-6.5,13,1.2,13,'#9a86d4'],[-5,t+2.2,-5,10,1.2,10,'#8a76c4'],[-3.4,t+3.4,-3.4,6.8,1.2,6.8,'#9a86d4'],[-1.8,t+4.6,-1.8,3.6,1.2,3.6,'#8a76c4'],
    [-8.4,t-1.6,7.6,1,2.6,0.8,'#fff4fa'],[7.4,t-1.6,7.6,1,2.6,0.8,'#fff4fa'],[-0.5,t-1.4,7.8,1,2.2,0.8,'#fff4fa'],
    [-0.3,t+5.8,-0.3,0.6,9,0.6,w11Wood[1]],[0.3,t+11.4,-0.2,6,3.6,0.4,'#ff5f8f'],[1.6,t+12.3,0.2,1.6,1.6,0.2,'#ffd23e'],
    [-2.6,0,9.9,5.2,5.6,0.3,'#3a2a55'],[-3.2,5.6,9.9,6.4,0.8,0.5,'#c99a6a'],[-2.4,17,6.5,4.8,3.6,0.2,'#3a2a55']);
  for(const s of [-1,1]) b.push([s*12-1.5,0,4,3,6,3,'#c8e6ff'],[s*12-1.2,6,4.3,2.4,0.4,2.4,'#e0f2ff'],[s*13-1.5,0,-6,3,4,3,'#ffd6e4']);
  return b; }
function w11mpFortGlow(){ return [[-1.6,17.4,6.75,3.2,2.8,0.15,'#ffe9a0'],[-0.6,16.8,6.8,1.2,4,0.15,'#fff6c8'],[-2,0.4,10.25,4,4.6,0.1,'#ffd27a']]; }
defWorld({name:'Pillow Fort Peaks',theme:'pillow',levels:[w11l1,w11l2,w11l3,w11l4,w11l5],
  map:{
    /* soft hills of patchwork quilt */
    ground:(h,p)=>[p<0.18?['#ff9ec0','#f592b6']:p<0.32?['#b8a4f4','#ad98ea']:p<0.42?['#94cff4','#88c4ea']:p<0.5?['#ffd98a','#f6cf7e']:['#f7b6cf','#efaac6'],['#8a76c4','#7f6ab8']],
    pond:['#d8a878','#a8744e','#7a4f32'],
    scatter(M,c){ const r=c.r, P=['#ff9ec0','#ffd98a','#b8a4f4','#94cff4','#ffffff'];
      if(r<0.1) M.put(M.land,w11dPillow(pick(c.R,P)),c.x,c.y,c.z,0.75);
      else if(r<0.14&&c.clear(2)) M.put(M.land,w11dPost(),c.x,c.y,c.z,0.55);
      else if(r<0.19){ M.put(M.land,w11dLightStand(),c.x,c.y,c.z,0.8); M.put(M.glow,w11dGlowStar(pick(c.R,['#fff0a0','#ffd0e8','#c8f0ff'])),c.x,c.y,c.z,0.8); if(c.r2<0.4) M.lamp(c.x,c.y+0.4,c.z+0.2,0xfff0b0,0.9,4); }
      else if(r<0.25) M.put(M.land,w11dBlanket(pick(c.R,P),pick(c.R,P)),c.x,c.y,c.z,0.7);
      else if(r<0.29) M.put(M.land,w11dBooks(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.32) M.put(M.land,w11dSlippers(pick(c.R,['#ff8fb0','#8ab4ff','#c9a0ff'])),c.x,c.y,c.z,0.8);
      else if(r<0.44) M.put(M.flora,w11dTassel(pick(c.R,P)),c.x,c.y,c.z,0.9,1);
      if(r>0.9) M.mote({kind:2,x:c.x,y:c.y+0.5+c.r2*0.7,z:c.z,col:pick(c.R,['#fff3a0','#ffffff','#ffd0ec']),size:0.05,span:0.6,rate:0.4+c.r2*0.4}); },
    landmark(M,x,y,z){ M.put(M.land,w11mpFort(),x,y,z,1.1); M.put(M.glow,w11mpFortGlow(),x,y,z,1.1); M.lamp(x,y+2.2,z+0.9,0xffd890,1.5,7); M.lamp(x,y+0.6,z+1.4,0xffc070,1.1,5); }
  }});
