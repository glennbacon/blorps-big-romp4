/* ================= World 7: Whistlestop Canyon ================= */
/* A desert railway strung along the rim of a red canyon: mesas and spires on the skyline, a long trestle where a train
   puffs to and fro, cactus, water towers, signal arms and telegraph poles beside the line. The world of the rail cart:
   rides over gulches that go a very long way down, legs that dive and climb, a jump from one cart to the next, a
   platform to hop over while the cart runs underneath. Also boost pads, hot springs, chutes of tumbleweeds, and the
   first Fizzles, Rammies and cannons in the game. Its own creature is the Rattler, a rattlesnake that warns before it
   strikes low. Golden morning, noon glare, an amber afternoon over a muddy river, a starless night at the depot, and
   a red sunset for the runaway express. */

/* ---------- the tune ---------- */
/* @song */
/* E minor, on the move: a reedy harmonica tune over a banjo's rolling picking, a boom-chick bass and an offbeat strum,
   with a shaker and a tick on the rail joints for the drums. Twice a verse, the train whistle blows. */
SONGS.canyon=(()=>{
  const a1='E4 . G4 A4 B4 - B4 .  D5 B4 A4 G4 A4 - - .  G4 . E4 G4 C5 - B4 A4  A4 - F#4 . D4 - - . ';
  const a='E4 . G4 A4 B4 - D5 .  E5 - D5 B4 D5 - B4 .  A4 . C5 B4 A4 G4 E4 .  F#4 - D#4 - B3 - - . ';
  const a2='G4 . B4 D5 G5 - F#5 E5  D5 - A4 . F#4 . A4 .  B4 . A4 G4 F#4 . G4 .  E4 - - - . . B3 D4 ';
  const b='B4 - - D5 B4 - G4 .  D5 - - . B4 A4 G4 .  A4 - - F#4 A4 - D5 .  E5 - D5 . A4 - - . '+
          'G4 . C5 . E5 - D5 C5  E5 - - . C5 . G4 .  B4 . E5 . G5 - E5 B4  D#5 - - . B4 - A4 F#4 '+
          'G4 . B4 . D5 - G5 .  F#5 - E5 D5 B4 - - .  A4 . D5 . F#5 - E5 D5  A4 - - . F#4 - - . '+
          'E5 . E5 . G5 - E5 D5  D5 - C5 . A4 . F#4 .  G4 . B4 . E5 - - -  E5 - . . . . . . ';
  const ch='Em Em C D Em Em Am B7  Em Em C D G D Em Em  G G D D C C Em B7  G G D D C D Em Em';
  const rest='. . . . . . . . ', toot='G5+B5 - . G5+B5 - - - - ';
  const whistle=toot+rest.repeat(7)+toot+rest.repeat(13)+toot+rest.repeat(7)+toot+rest;
  const D='kr t sr t kr kr sr t ', Dx='kx t sr t kr kr sr t ', F='kr t sr s m m l lo ';
  const drums=(Dx+D.repeat(6)+F).repeat(4);
  return song({key:'E minor',bpm:138,sw:0.12,ec:0.5,fb:0.28},
    [{w:'square',v:0.065,a:0.02,s:0.75,g:0.92,det:9,lp:[3.5,5],vib:20,e:1,r:0.3,pan:-0.12},a1+a+a1+a2+b],
    [{w:'sawtooth',v:0.04,g:0.45,lp:[9,1.1],r:0.2,pan:0.35},musArp(ch,8,'1 5 8 5 3^ 5 8 5','G3')],
    [{w:'square',v:0.026,g:0.22,lp:[4,1.4],pan:-0.3},musChord(ch,8,'. x . x . x . x','E3')],
    [{w:'triangle',v:0.26,g:0.7},musArp(ch,8,'1 . 5_ . 1 . 5_ 3','E2')],
    [{w:'sine',v:0.05,a:0.05,s:0.9,g:1,vib:28,h:2.01,r:0.6,pan:0.4},whistle],
    [{dr:1,v:0.8},drums]);
})();
/* @endsong */

/* ---------- models: things beside the line ---------- */
function w7dSaguaro(R){ const g='#4f9a4a',d='#3d7f3c',l='#74c06a', h=14+((R()*8)|0), b=[[-1.6,0,-1.6,3.2,h,3.2,g],[-0.4,0.6,1.6,0.8,h-1.2,0.2,l],[-1.6,0.6,-0.4,0.2,h-1.2,0.8,d],[-1.2,h,-1.2,2.4,0.8,2.4,g]];
  const arm=(s,y,up)=>{ const x=s>0?1.6:-4.6, vx=s>0?2.8:-4.6; b.push([x,y,-1,3,1.8,2,d],[vx,y+1.8,-1,1.8,up,2,g],[vx+0.2,y+1.8+up,-0.8,1.4,0.6,1.6,g],[vx+(s>0?1.6:0),y+2.2,-0.3,0.2,up-0.8,0.6,l]); };
  arm(1,4+((R()*4)|0),3+((R()*4)|0)); if(R()<0.75) arm(-1,6+((R()*4)|0),2+((R()*3)|0));
  if(R()<0.5) b.push([-0.6,h+0.8,-0.6,1.2,0.8,1.2,'#fff0e8'],[-0.3,h+1.6,-0.3,0.6,0.4,0.6,'#ffd84a']);
  return b; }
function w7dBarrel(){ const g='#5aa850',d='#468a40'; return [[-2,0,-2,4,3,4,g],[-1.5,3,-1.5,3,0.8,3,d],[-1.2,0.4,2,0.4,2.4,0.2,d],[0.6,0.4,2,0.4,2.4,0.2,d],[-0.8,3.8,-0.8,1.6,0.8,1.6,'#ff6a8a'],[-0.3,4.6,-0.3,0.6,0.4,0.6,'#ffd84a']]; }
function w7dSage(c){ const l=shade(c,1.15), d=shade(c,0.82); return [[-2.4,0,-1.6,4.8,1.6,3.2,d],[-1.8,1.6,-1.2,3.6,1.2,2.4,c],[-2.8,1,-0.6,1.4,1,1.4,c],[1.6,0.8,-0.4,1.4,1.2,1.4,l],[-0.8,2.8,-0.6,1.6,0.6,1.2,l]]; }
function w7dRedRock(c){ const l=shade(c,1.14), d=shade(c,0.78); return [[-3,0,-2.5,6,2.4,5,c],[-2,2.4,-1.8,4.2,1.6,3.6,l],[-2.6,0.9,2.5,5,0.4,0.15,d],[1.2,0,-3,2.2,1.2,1.6,d]]; }
function w7dSkull(){ const w='#f2ead8',k='#cfc4ac'; return [[-1.2,0,-1,2.4,1.6,2,w],[-0.8,0,1,1.6,0.8,0.8,k],[-3.2,1.2,-0.4,2,0.6,0.8,w],[1.2,1.2,-0.4,2,0.6,0.8,w],[-3.4,1.8,-0.4,0.6,1,0.8,k],[2.8,1.8,-0.4,0.6,1,0.8,k],[-0.9,0.9,1,0.6,0.5,0.1,INK],[0.3,0.9,1,0.6,0.5,0.1,INK]]; }
function w7dPebbles(c){ return [[-1.6,0,-0.6,1.2,0.6,1,c],[0.2,0,-0.2,1,0.5,0.8,shade(c,1.15)],[-0.4,0,0.6,0.8,0.4,0.6,shade(c,0.85)]]; }
/* a signal post: a red-and-white arm, a ladder, and a lamp box */
function w7dSignal(){ const p='#3a3a44',d='#5a5a66'; return [[-1.5,0,-1.5,3,1,3,d],[-0.5,1,-0.5,1,14,1,p],[-0.4,15,-0.4,0.8,0.8,0.8,'#ffc928'],[0.5,11.5,-0.3,5.2,1.1,0.6,'#e8473f'],[2.4,11.5,-0.35,0.9,1.1,0.7,WHITE],[4.2,11.5,-0.35,0.9,1.1,0.7,WHITE],
  [-1.3,12.2,0.5,2.6,2.6,1.4,'#2a2a30'],[0.7,2,-0.2,0.3,9,0.3,d],[1.6,2,-0.2,0.3,9,0.3,d],...[3,5,7,9].map(y=>[0.7,y,-0.2,1.2,0.25,0.3,d])]; }
function w7dSignalGlow(c){ return [[-0.6,12.9,1.9,1.2,1.2,0.15,c]]; }
function w7dTelePole(){ const p='#7a5232',d='#6a4428',g='#9ad0d8'; return [[-0.6,0,-0.6,1.2,22,1.2,p],[-4.4,19,-0.5,8.8,0.8,1,d],[-3,17.2,-0.4,6,0.5,0.8,d],
  [-4,19.8,-0.3,0.6,0.8,0.6,g],[3.4,19.8,-0.3,0.6,0.8,0.6,g],[-2.2,19.8,-0.3,0.6,0.8,0.6,g],[1.6,19.8,-0.3,0.6,0.8,0.6,g],
  [-12,20,0,8,0.15,0.15,'#3a3a40'],[4,20,0,8,0.15,0.15,'#3a3a40'],[-12,19.6,0,2,0.15,0.15,'#3a3a40'],[10,19.6,0,2,0.15,0.15,'#3a3a40']]; }
function w7dWaterTower(){ const w='#9a5a2e',l='#b8743e',p='#6a4428',k='#3a3a44', b=[];
  for(const x of [-5,4]) for(const z of [-5,4]) b.push([x,0,z,1,14,1,p]);
  b.push([-5,6,-5,10,0.6,1,p],[-5,6,4,10,0.6,1,p],[-5,6,-5,1,0.6,10,p],[4,6,-5,1,0.6,10,p],[-5.5,13.4,-5.5,11,0.8,11,p]);
  b.push([-6,14.2,-6,12,9,12,w],[-6.2,15.6,-6.2,12.4,0.6,12.4,k],[-6.2,20.6,-6.2,12.4,0.6,12.4,k],[-4,14.2,6,0.6,9,0.15,l],[-1,14.2,6,0.6,9,0.15,l],[2,14.2,6,0.6,9,0.15,l]);
  b.push([-6.6,23.2,-6.6,13.2,1,13.2,'#7a3a2a'],[-4.6,24.2,-4.6,9.2,1,9.2,'#8a4632'],[-2.4,25.2,-2.4,4.8,1,4.8,'#7a3a2a'],[-0.4,26.2,-0.4,0.8,1.2,0.8,k],
    [5.8,17,-0.5,3,1,1,k],[8,13.4,-0.5,1,3.6,1,k],[7.6,13,-0.7,1.8,0.6,1.4,k]);
  return b; }
/* the little station: board walls, a red roof, a clock on the gable and a bench by the door */
function w7dStation(){ const w='#ecc98a',s='#d8b070',r='#a8412e',rd='#7a2e22',k='#5a3a22', b=[[-13,0,-6,26,1,12,'#9a7a5a'],[-12,1,-5,24,10,10,w]];
  for(let x=-11;x<12;x+=3) b.push([x,1,5,0.3,10,0.2,s]);
  b.push([-14,11,-7,28,1.2,14,r],[-12,12.2,-5.5,24,1.6,11,rd],[-9,13.8,-4,18,1.6,8,r],[-5,15.4,-2.5,10,1.4,5,rd],
    [-2.5,1,5.1,5,7,0.3,k],[-2,1.4,5.3,4,6.2,0.2,'#7a5232'],[1,4.4,5.5,0.6,0.6,0.2,'#ffc928'],
    [-10,4,5.1,4.5,4,0.3,k],[-9.5,4.5,5.3,3.5,3,0.2,'#3a5a7a'],[5.5,4,5.1,4.5,4,0.3,k],[6,4.5,5.3,3.5,3,0.2,'#3a5a7a'],
    [-2.2,13.4,6,4.4,4.4,0.6,k],[-1.8,13.8,6.5,3.6,3.6,0.3,'#fff6e0'],[-0.2,15.4,6.85,0.4,1.6,0.1,INK],[-0.2,15.4,6.85,1.4,0.4,0.1,INK],
    [-7,9,6,14,1.6,0.3,'#5a3a22'],[-6,9.4,6.35,12,0.8,0.1,'#ffe9b0'],
    [-11,1,7.5,6,1.4,2,'#8a5a32'],[-11,2.4,7.4,6,0.5,0.6,'#8a5a32'],[-10.6,0,7.6,0.6,1,0.6,k],[-5.6,0,7.6,0.6,1,0.6,k]);
  return b; }
function w7dStationGlow(){ return [[-9.5,4.5,5.5,3.5,3,0.1,'#ffd27a'],[6,4.5,5.5,3.5,3,0.1,'#ffd27a'],[-1.8,13.8,6.8,3.6,3.6,0.05,'#fff6c9']]; }
function w7dWoodBarrel(){ const c='#9a6232',k='#4a4a52'; return [[-1.8,0,-1.8,3.6,4.4,3.6,c],[-2,0.8,-2,4,0.5,4,k],[-2,3.2,-2,4,0.5,4,k],[-1.4,4.4,-1.4,2.8,0.3,2.8,shade(c,1.15)]]; }
function w7dFence(){ const p='#8a5a32',l='#a8743e'; return [[-4,0,-0.4,0.8,4,0.8,p],[3.2,0,-0.4,0.8,4,0.8,p],[-4.4,1.4,-0.2,8.8,0.6,0.4,l],[-4.4,3,-0.2,8.8,0.6,0.4,l]]; }
function w7dLampPost(){ const p='#3a3a44'; return [[-1.2,0,-1.2,2.4,0.8,2.4,p],[-0.4,0.8,-0.4,0.8,9,0.8,p],[-1.4,9.8,-1.4,2.8,0.5,2.8,p],[-1.2,12.4,-1.2,2.4,0.6,2.4,p],[-0.5,13,-0.5,1,0.5,1,p]]; }
function w7dLampGlow(c){ return [[-1,10.3,-1,2,2.1,2,c]]; }
function w7dWheel(){ const c='#7a5232'; return [[-3,0,-0.3,6,1,0.6,c],[-3,5,-0.3,6,1,0.6,c],[-3.5,1,-0.3,1,4,0.6,c],[2.5,1,-0.3,1,4,0.6,c],[-0.5,1,-0.3,1,4,0.6,shade(c,0.8)],[-2.5,2.5,-0.3,5,1,0.6,shade(c,0.8)],[-0.7,2.3,-0.5,1.4,1.4,1,'#3a3a44']]; }

/* ---------- models: the far view ---------- */
function w7Loco(){ const k='#2a2a32',r='#c9443a',g='#ffc928',w='#5a5a66'; return [
  [0,3,-3,22,1,6,k],[2,4,-2.6,14,6,5.2,k],[2.4,6.4,2.65,13,0.6,0.1,g],[15,4,-3.2,8,10,6.4,r],[15.6,9,3.25,3,3,0.1,'#ffe9b0'],[14.4,14,-3.6,9.4,1,7.2,k],
  [4,10,-1,2.4,4,2,k],[3.4,13.6,-1.4,3.6,1.2,2.8,k],[9,10,-1,2,1.6,2,g],[-0.4,3,-0.6,1.4,2,1.2,g],[-2.6,1.2,-3,3,2,6,w],
  [3,0,-3.4,3,3,0.8,r],[8,0,-3.4,3,3,0.8,r],[13,0,-3.4,3,3,0.8,r],[18,0,-3.4,3,3,0.8,r],[3,0,2.6,3,3,0.8,r],[8,0,2.6,3,3,0.8,r],[13,0,2.6,3,3,0.8,r],[18,0,2.6,3,3,0.8,r],[3,1.2,-3.6,15,0.5,0.2,w]]; }
function w7Car(c){ const k='#2a2a32', d=shade(c,0.75); return [[0,3,-3,18,8,6,c],[-0.4,11,-3.4,18.8,1,6.8,d],[0,3,3,18,0.4,0.15,d],[6,4,3.05,6,6,0.15,d],[-1,2.4,-0.4,20,0.8,0.8,k],[2,0,-3.4,3,3,0.8,k],[13,0,-3.4,3,3,0.8,k],[2,0,2.6,3,3,0.8,k],[13,0,2.6,3,3,0.8,k]]; }
function w7Puff(){ return [[-1,-1,-1,2,2,2,'#f4efe6'],[-1.4,-0.6,-0.6,2.8,1.2,1.2,'#e8e2d8']]; }
/* a water tank built round the hard blocks Blorp can climb in 7-1: its staves front and back, and its legs behind */
function w7Tank(w,h){ const W8=w*8, H8=h*8, c='#9a5a2e', l='#b8743e', k='#3a3a44', b=[[-1,-1,-10,W8+2,H8+1,1.6,c],[-1,-1,8.6,W8+2,1.2,1.4,c],[-1,H8-2,8.6,W8+2,1.4,1.4,c]];
  for(let x=1;x<W8;x+=3) b.push([x,0,9.2,0.5,H8-1,0.3,l]);
  b.push([-1.4,2,-10.4,W8+2.8,0.8,21,k],[-1.4,H8-4,-10.4,W8+2.8,0.8,21,k]);
  for(const x of [0,W8-1.4]) b.push([x,-60,-11,1.4,60,1.4,'#6a4428']);
  b.push([0,-30,-10.8,W8,1,1,'#6a4428'],[0,-14,-10.8,W8,1,1,'#6a4428'],[W8+1,H8-6,-1,2,1,2,k],[W8+2.4,H8-12,-1,1,6,1,k]);
  return b; }

/* ---------- models: creatures ---------- */
/* Swoop as a vulture: dark feathers, a white ruff and a bald pink head */
function w7mVulture(){ const c='#4a3530',d='#2e201c',r='#efe4d0',hd='#e8909a',bk='#f0c060'; return [[-2.2,0.8,-3.2,4.4,3.6,6,c],[-2,3.8,1.6,4,1.2,2.4,r],[-1.4,4.4,2.6,2.8,2.4,2.6,hd],[-0.6,4.6,5.2,1.2,1,1.8,bk],[-0.5,4.2,5.2,1,0.4,1.2,shade(bk,0.8)],
  [1.3,5.6,3.6,0.15,1,1,WHITE],[1.4,5.8,4,0.12,0.5,0.5,INK],[-1.45,5.6,3.6,0.15,1,1,WHITE],[-1.52,5.8,4,0.12,0.5,0.5,INK],[-1.2,6.6,3,2.4,0.4,1.4,d],
  [-0.6,1.4,-5,1.2,2,2,d],[-1.2,0,-0.6,0.8,0.9,1.2,bk],[0.4,0,-0.6,0.8,0.9,1.2,bk]]; }
function w7mVultureWing(sx){ const d='#3a2a26',l='#6a5048',t='#1e1410'; return sx>0?[[0,-0.5,-2.2,4,1,4.4,d],[4,-0.3,-1.8,2.6,0.7,3.6,d],[6.6,-0.2,-1.4,1.6,0.5,2.8,t],[0.6,0.5,-1.6,3,0.12,3,l]]:[[-4,-0.5,-2.2,4,1,4.4,d],[-6.6,-0.3,-1.8,2.6,0.7,3.6,d],[-8.2,-0.2,-1.4,1.6,0.5,2.8,t],[-3.6,0.5,-1.6,3,0.12,3,l]]; }
/* Dugg as a prairie dog, up on his hind legs */
function w7mPrairieDog(){ const c='#c89a62',d='#a07848',l='#f2dcb4'; return [[-2.4,0,-2,4.8,5,4,c],[-1.4,0.6,2,2.8,3.6,0.4,l],[-2,5,-1.8,4,2.6,3.6,c],[-1,5.4,1.8,2,1.2,0.8,l],[-0.4,6.2,2.6,0.8,0.6,0.3,INK],
  [-1.7,6.6,1.8,0.8,0.9,0.15,INK],[0.9,6.6,1.8,0.8,0.9,0.15,INK],[-2.2,7.4,-0.6,1,0.8,1,d],[1.2,7.4,-0.6,1,0.8,1,d],[-2.8,2.4,0.8,1,1.6,1.2,d],[1.8,2.4,0.8,1,1.6,1.2,d],[-0.4,0.4,-3,0.8,2,1,d]]; }
/* a roller as a tumbleweed: a tangle of twigs with a worried face */
function w7mTumbleweed(){ const c='#c8a060',d='#a8803e',l='#e2c88a', b=[];
  for(const q of [[-3.6,-1.2,-1.2,7.2,2.4,2.4],[-1.2,-3.6,-1.2,2.4,7.2,2.4],[-1.2,-1.2,-3.6,2.4,2.4,7.2],[-3,-3,-0.4,6,0.8,0.8],[-3,2.2,-0.4,6,0.8,0.8],[-0.4,-3,-3,0.8,6,0.8],[2.2,-3,-0.4,0.8,6,0.8],[-3,-0.4,-3,0.8,0.8,6],[2.2,-0.4,-3,0.8,0.8,6],[-2.6,-2.6,-2.6,5.2,5.2,5.2]])
    b.push([q[0],q[1],q[2],q[3],q[4],q[5],b.length%3===0?d:b.length%3===1?c:l]);
  b[9][6]='#b89050'; b.push([-1.5,0.2,3.6,1,1.2,0.15,INK],[0.5,0.2,3.6,1,1.2,0.15,INK],[-0.8,-1.4,3.6,1.6,0.4,0.15,INK]); return b; }
/* Whirl as a dust devil */
function w7mDustDevil(){ const a='#f0d8a8',b_='#d8b878',c='#c49a5e', b=[]; const R=[[1.2,0],[1.9,1.5],[2.6,3],[3.3,4.5],[4,6]];
  R.forEach((q,i)=>{ const r=q[0], y=q[1]; b.push([-r,y,-r*0.8,r*2,1.3,r*1.6,i%2?b_:a],[-r*0.6,y+0.3,-r,r*1.2,0.9,r*2,i%2?c:b_]); });
  b.push([-1.9,4.9,3.2,1.2,1.4,0.2,INK],[0.7,4.9,3.2,1.2,1.4,0.2,INK],[-0.8,3.9,2.7,1.6,0.4,0.2,INK],[-3,7.4,-1,1,1,1,a],[2.4,7,0.4,0.8,0.8,0.8,b_]); return b; }
/* the Rattler: a coil, a head on a long neck that strikes, and a rattle on its tail */
const w7RattleCols=['#c8a060','#8a6a3a','#e8d4a0'];
function w7mRattlerBody(){ const c=w7RattleCols[0],d=w7RattleCols[1]; return [[-3.2,0,-3,6.4,1.5,6,c],[-2.6,1.5,-2.4,5.2,1.3,4.8,d],[-1.8,2.8,-1.6,3.6,1.2,3.2,c],[-3.25,0.4,-1,0.2,0.6,0.8,d],[3.05,0.4,0.4,0.2,0.6,0.8,d],[-1,0.4,3,2,0.6,0.15,d],[-2.2,1.8,2.4,1.2,0.6,0.15,c],[0.6,1.8,2.4,1.2,0.6,0.15,c]]; }
function w7mRattlerHead(){ const c=w7RattleCols[0],d=w7RattleCols[1]; return [[-1.4,-1,-1.6,3.6,2,3.2,c],[1.2,-0.8,-1.2,1.8,1.4,2.4,c],[-1.2,0.9,-1.4,3,0.4,2.8,d],[0.6,0.4,1.6,1,1,0.15,'#ffe14d'],[0.9,0.5,1.7,0.4,0.8,0.1,INK],[0.6,0.4,-1.75,1,1,0.15,'#ffe14d'],
  [2.6,-1.2,-0.2,1.6,0.3,0.4,'#e8304a'],[3.8,-1.4,-0.4,0.5,0.3,0.3,'#e8304a'],[3.8,-1.4,0.2,0.5,0.3,0.3,'#e8304a'],[2,-1.4,-1,0.4,0.6,0.3,WHITE],[2,-1.4,0.7,0.4,0.6,0.3,WHITE]]; }
function w7mRattlerTail(){ const c=w7RattleCols[2],d='#b8a070'; return [[-0.8,0,-0.6,1.4,1,1.2,c],[-0.6,1,-0.5,1.2,0.9,1,d],[-0.5,1.9,-0.4,1,0.8,0.8,c]]; }

/* ---------- the Rattler ---------- */
/* Lies coiled and still. When a hero comes within about five tiles on its level it rattles for a moment, then its head
   shoots out three tiles along the ground and back: low enough to hop over. It can be stomped, rattling or not. */
defEnemy('canyonRattler',{h:0.75,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.6+Math.random(); e.dir=-1; e.tl=0; e.reach=3.2; },
  mesh(){ const g=new T.Group(), u=g.userData; u.head=vmesh('w7rattlerHead',w7mRattlerHead); u.tail=vmesh('w7rattlerTail',w7mRattlerTail); u.neck=new T.Mesh(partGeo,pmatOf(w7RattleCols[0])); u.neck.visible=false;
    u.tail.position.set(-0.42,0.05,-0.1); g.add(vmesh('w7rattlerBody',w7mRattlerBody),u.head,u.tail,u.neck); return g; },
  tick(e,dt){ const p=player; walk(e,dt); e.stT-=dt;
    if(e.st===0){ e.tl=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0&&e.onGround&&!p.dead&&!p.goal&&Math.abs(p.x-e.x)<4.8&&Math.abs(p.y-e.y)<1.6){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } } }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=0.42; e.reach=Math.min(3.2,tongueReach(e,4)); if(onScreen(e)){ soundAt(e.x); sfx.tongue(); } } }
    else { e.tl=Math.sin((1-e.stT/0.42)*Math.PI)*e.reach; if(tongueHits(e,0.3,e.tl,0.05,0.55)) hurtPlayer(); if(e.stT<=0){ e.st=0; e.stT=1.6+Math.random(); e.tl=0; } } },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=0; m.scale.x=e.dir;
    if(e.st===2){ u.head.position.set(0.3+e.tl,0.22,0.05); u.neck.visible=e.tl>0.08; if(u.neck.visible){ u.neck.position.set(0.25+e.tl/2,0.18,0.05); u.neck.scale.set(e.tl,0.2,0.24); } }
    else { u.neck.visible=false; const back=e.st===1?0.1:0; u.head.position.set(0.12-back,0.58+back*0.6+Math.sin(time*2+e.x)*0.03,0.05); }
    u.tail.rotation.x=e.st===1?Math.sin(time*70)*0.5:Math.sin(time*3+e.x)*0.05; }});

/* ---------- the theme ---------- */
const w7MesaCols=['#c8643c','#d8784a','#b8553a','#e08a58'];
THEMES.canyon={ music:'canyon', air:'wind',
  sky:['#4f8fd8','#ffd59a','#ffb070'], skyMid:0.55, glowCol:0xffd08a, sunGlow:1, cloud:0.25, cloudCol:'#fff0dc', cloudShade:'#f0b08a', cloudY:0.72, spokes:0.25,
  fog:0xf2c49a, fogNear:30, fogFar:230,
  hemiSky:0xfff0dc, hemiGround:0xd09070, hemiI:0.62, sunI:0.78, sunCol:0xffe2b0, sunDir:[-0.6,0.6,0.5],
  top:'#e8a860', topS:['#f0b46c','#dc9c56','#eab066','#f4c07a'], dirt:'#c8643c', dirtS:['#b8553a','#d8784a','#a84c34'], cap:'#e8a860', capL:'#ffd08a', capD:'#9a4a2e',
  brick:['#d9824a','#a04e2a','#f2b07a'], hard:['#c98a5a','#e8b888','#8a5236'], pipe:['#3f8a8a','#8fd0c8','#245a5a','#0f2a2a'],
  semi:'plank', plat:['#c9703a','#7a3a1c'], dust:'#f2d0a0', back:-6, fringe:['#c8b070','#a8a060','#d8c088'],
  liquid:{kind:'void',a:'#5a2a1e',b:'#e8a860'},
  cart:['#c9443a','#ffd27a','#3a2a2a'], rail:['#8a8f9c','#6a4224'], crack:['#d8a878','#f2d0a8','#9a6a48'],
  bounce:{kind:'hay',cols:['#e8c060','#fff0a0','#a87a2a']}, bounceCol:'#fff0a0', geyser:['#bfe8ff','#ffffff'],
  heapCol:'#c98a5a', rollerCol:'#d8b878', stackCols:['#c8643c','#e8a860','#4f9a4a'],
  disc:['#ffe14d','#fff3a0','#e08a12'], discX:-0.6, bloom:0.95, hi:0.16, rays:0.42, sat:1.08, grade:{shadow:[0.98,0.94,1.04],high:[1.06,1.01,0.94]},
  skins:{swoop:w7mVulture, swoopWL:()=>w7mVultureWing(-1), swoopWR:()=>w7mVultureWing(1), dugg:w7mPrairieDog, roller:w7mTumbleweed, whirl:w7mDustDevil},
  looks:[null,
    /* noon: a white-hot sky, the sun overhead, a shimmer of heat and the sand blowing */
    {kind:'noon',sky:['#2f7fe0','#8fc4f4','#fff4dc'],skyMid:0.5,fog:0xf6e2c4,glowCol:0xffffe0,sunGlow:0.7,sunDir:[-0.25,0.92,0.3],sunI:0.9,sunCol:0xfff6e6,hemiSky:0xffffff,hemiI:0.66,
      cloud:0.12,haze:0.0012,sat:1.0,con:1.06,rays:0.25,disc:['#fffbe0','#ffffff','#f0c060'],grade:{shadow:[0.97,0.97,1.02],high:[1.05,1.03,0.97]}},
    /* afternoon in the narrows: amber light, and the river below is mud */
    {kind:'river',sky:['#4a8ad8','#f0c890','#ffcf98'],fog:0xe8b888,sunDir:[-0.66,0.5,0.5],sunCol:0xffd49a,glowCol:0xffb060,
      liquid:{kind:'mud',a:'#8a5a32',b:'#c8915a',op:1,glint:'#e0b080',flow:0.5,far:18},grade:{shadow:[1.0,0.94,1.0],high:[1.08,1.0,0.9]}},
    /* night at the depot: no stars (the magpie has them), a big moon, and every lamp lit */
    {kind:'night',lit:true,air:'crickets',dark:0.5,darkAmb:0x2c2a4a,sky:['#08081e','#1c1c44','#3a2c54'],skyMid:0.5,fog:0x2a2648,fogNear:18,fogFar:140,stars:0,
      glowCol:0xd8d8ff,sunGlow:0.5,sunDir:[-0.5,0.62,0.5],sunI:0.42,sunCol:0xb8c0ff,hemiSky:0xb8b8e8,hemiGround:0x4a3a5a,hemiI:0.5,cloud:0.18,cloudCol:'#4a4878',cloudShade:'#24224a',
      disc:['#f4f0e0',null,'#b8b0c8'],rays:0.15,spokes:0,sat:1.02,grade:{shadow:[0.9,0.92,1.14],high:[1.06,1.0,0.94]}},
    /* the runaway express, at a red sunset */
    {kind:'sunset',sky:['#4a1a4a','#e0503a','#ffb050'],skyMid:0.45,fog:0xe07a5a,glowCol:0xff8040,sunGlow:1.2,sunDir:[-0.75,0.36,0.5],sunCol:0xffa070,sunI:0.85,
      hemiSky:0xffc0a0,hemiGround:0x8a4a4a,hemiI:0.58,cloud:0.4,cloudCol:'#ffb080',cloudShade:'#a83a4a',cloudY:0.66,disc:['#ff7a2a','#ffc060','#a8341a'],rays:0.6,spokes:0.4,sat:1.14,con:1.08,fogNear:34,fogFar:210,
      grade:{shadow:[1.0,0.9,1.06],high:[1.1,0.98,0.9]}}],
  /* The far view: a deep canyon floor, mesas striped red and orange on the skyline, buttes and spires nearer, a long
     trestle with a train puffing along it, vultures wheeling, and trestle bents under every cart line in the lane. */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, Lv=S.L, night=lit, cols=night?['#5a3a50','#6a4256','#4a3048','#7a4c5c']:w7MesaCols, river=TH.kind==='river', floorY=river?1.7:-14;
    /* the canyon floor, far below the rim; in the narrows, a sandy valley just above the muddy river */
    far.push([-80,floorY-2,-170,W+160,2,river?152:164,night?'#3a2a44':river?'#d8a068':'#d08a58']);
    /* the far mesas: flat tops, striped sides, a skirt of scree */
    for(let x=-70;x<W+70;x+=34+R()*36){ const z=-70-R()*60, w=22+R()*30, top=8+R()*18, d=12+R()*10;
      far.push([x-w/2-5,floorY,z-d/2-3,w+10,4,d+6,shade(cols[3],0.9)]);
      let k=0; for(let y=floorY+4;y<top;y+=2.2+R()*1.4,k++) far.push([x-w/2-(k<2?2-k:0),y,z-d/2,w+(k<2?4-2*k:0),Math.min(3.6,top-y),d,cols[k%3]]);
      far.push([x-w/2-0.6,top,z-d/2-0.6,w+1.2,1,d+1.2,night?'#7a5a6a':'#e8a860']); }
    /* buttes and spires nearer in */
    for(let x=-40;x<W+40;x+=16+R()*24){ const z=-30-R()*16, w=5+R()*8, top=-2+R()*12, d=5+R()*4;
      for(let y=floorY,k=0;y<top;y+=2+R()*1.6,k++) far.push([x-w/2,y,z-d/2,w,Math.min(3.6,top-y),d,cols[(k+1)%3]]);
      far.push([x-w/2-0.5,top,z-d/2-0.5,w+1,0.8,d+1,night?'#7a5a6a':'#e8a860']);
      if(R()<0.4){ const sx=x+w/2+3+R()*4, st=top-4-R()*6; for(let y=floorY,k=0;y<st;y+=1.8,k++) far.push([sx-0.9+(k%2)*0.2,y,z+1,1.8,1.8,1.8,cols[k%3]]); far.push([sx-1.6,st,z+0.3,3.2,1.2,3.2,cols[2]]); } }
    for(let x=-30;x<W+30;x+=10+R()*14){ const z=-14-R()*8, top=-6+R()*7; for(let y=floorY,k=0;y<top;y+=1.6,k++) far.push([x-0.8+(k%3===1?0.3:0),y,z,1.6+(k%3===2?0.6:0),1.6,1.6,cols[k%3]]); far.push([x-1.6,top,z-0.6,3.2,1,2.8,cols[3]]); }
    /* the long trestle across the canyon, and the train on it */
    const ty=river?5:-7.5, tz=-62;
    far.push([-80,ty-0.7,tz-1,W+160,0.7,2,'#7a4a2a'],[-80,ty,tz-0.7,W+160,0.2,0.2,'#8a8f9c'],[-80,ty,tz+0.5,W+160,0.2,0.2,'#8a8f9c']);
    for(let x=-80;x<W+80;x+=3.2){ far.push([x,floorY,tz-0.8,0.4,ty-floorY-0.7,0.4,'#6a4428'],[x,floorY,tz+0.4,0.4,ty-floorY-0.7,0.4,'#6a4428']); if(((x+80)/3.2|0)%2===0) for(let y=floorY+2;y<ty-1;y+=3.4) far.push([x,y,tz-0.7,3.2,0.3,1.4,'#5a3a22']); }
    { const g=new T.Group(), k=S8*1.5; g.add(new T.Mesh(geo('w7loco',w7Loco,k),MAT.vox));
      const carCols=['#d8a040','#5a7a9a','#a84a3a'];
      for(let i=0;i<3;i++){ const m=new T.Mesh(geo('w7car'+i,()=>w7Car(carCols[i]),k),MAT.vox); m.position.x=-(i+1)*20.5*k; g.add(m); }
      const puffs=[]; for(let i=0;i<7;i++){ const m=new T.Mesh(geo('w7puff',w7Puff,S8*2),MAT.soft); g.add(m); puffs.push(m); }
      if(lit){ const lamp=new T.Mesh(geo('w7lamp',()=>[[0,5,-1.5,1,2,3,'#fff0b0']],k),MAT.glow); lamp.position.x=22.2*k; g.add(lamp); }
      const span=W+120, sp=2.4, x0=R()*span; g.position.set(0,ty,tz); world.add(g);
      critters.push({tick(dt,time){ g.position.x=((x0+time*sp)%span)-60; puffs.forEach((m,i)=>{ const u=(time*0.7+i/puffs.length)%1; m.position.set(5*k*8-u*4,13.6*k*8+u*3.4,0); m.scale.setScalar(0.4+u*1.4); m.visible=u<0.92; }); }}); }
    /* vultures wheeling over the canyon */
    for(let i=0;i<Math.ceil(W/90);i++){ const g=new T.Group(), body=new T.Mesh(geo('w7vulture',w7mVulture),MAT.vox), wl=new T.Mesh(geo('w7vultureWL',()=>w7mVultureWing(-1)),MAT.vox), wr=new T.Mesh(geo('w7vultureWR',()=>w7mVultureWing(1)),MAT.vox);
      wl.position.set(-2*S8,3.4*S8,-0.4*S8); wr.position.set(2*S8,3.4*S8,-0.4*S8); g.add(body,wl,wr); g.scale.setScalar(0.9);
      const cx=R()*W, cy=10+R()*5, z=-24-R()*14, r=4+R()*3, sp=0.35+R()*0.2, ph=R()*7; world.add(g);
      critters.push({tick(dt,time){ const a=time*sp+ph; g.position.set(cx+Math.cos(a)*r,cy+Math.sin(a*2)*0.4,z+Math.sin(a)*r*0.6); g.rotation.y=-a; const f=Math.sin(time*2.2+ph)*0.15; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    /* trestle bents under every cart line, stopping on whatever ground is below */
    for(const p of Lv.plats){ if(p.axis!=='r') continue; let x=p.x, y=p.y;
      for(const leg of p.path){ const len=Math.abs(leg[0]); for(let s=0.5;s<len;s+=1.5){ const bx=x+(leg[0]<0?-s:s)+p.w/2, by=y+leg[1]*s/len, col=Math.floor(bx);
          let foot=floorY; for(let ty_=Math.min(Lv.H-1,Math.floor(by)-1);ty_>=0;ty_--){ const id=Lv.tiles[ty_*W+col]; if(SOLID[id]===1){ foot=ty_+1; break; } }
          const top=by-0.95; if(top-foot<0.3) continue;
          const bt=[[-0.3,(foot-top)*8,-6.4,0.6,(top-foot)*8,0.8,'#7a4a2a'],[-0.3,(foot-top)*8,5,0.6,(top-foot)*8,0.8,'#7a4a2a'],[-0.8,-0.6,-7,1.6,0.8,13.4,'#6a4224']];
          for(let q=-3;q>(foot-top)*8;q-=10) bt.push([-0.25,q,-6.2,0.5,0.6,12,'#5a3a22']);
          put(S.near,bt,bx*8,top*8,0); }
        x+=leg[0]; y+=leg[1]; } }
    /* the stations a level asks for, by the line */
    const topAt=x=>{ let y=0; while(y<Lv.H&&Lv.tiles[y*W+x]===GROUND) y++; return y; };
    for(const x of Lv.stations||[]){ const y=topAt(x), z=-4.7; put(S.near,w7dStation(),x*8,y*8,z*8); if(lit){ put(S.glow,w7dStationGlow(),x*8,y*8,z*8); lamps.push({x,y:y+1,z:z+1,col:0xffc060,power:1.6,reach:9}); } }
    /* Blorp's water tank */
    for(const t of Lv.tanks||[]) put(S.near,w7Tank(t[2],t[3]),t[0]*8,t[1]*8,0);
    for(let x=-50;x<W+50;x+=18+R()*20) S.addCloud(x,12+R()*7,-50-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',night?0:0.4),0.15+R()*0.2);
    skyDisc(TH.disc,null,night?13.5:TH.kind==='noon'?15.5:TH.kind==='sunset'?8.5:12,night?1.3:1.15);
    if(TH.kind==='noon') S.addWeather('sand',{n:160}); else if(!night) S.addWeather('dust',{n:70,cols:['#fff0c9','#ffd8a0']});
    if(night) S.addWeather('firefly',{n:30,cols:['#ffe9a0','#fff6d0']}); else S.addWeather('sand',{n:40,z:5,box:[46,18,4],op:0.35});
    if(!night) for(let x=8;x<W;x+=14+R()*14) S.addShaft(x,5+R()*3,-3.6-R()*2,2+R()*2,9,TH.kind==='sunset'?'#ffb070':'#fff0c8',-0.5);
  },
  /* on the rim: saguaros, barrel cactus, sage and red rock, skulls, telegraph poles and signal posts, now and then a
     water tower or a little station; at night lamp posts, and every window lit */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.07&&D.free(5)&&D.open) put(S.flora,w7dSaguaro(R),D.jx(),y,D.zb(2.6,5.2),0.12);
    else if(r<0.1&&D.free(5)&&D.open) put(S.near,w7dTelePole(),D.jx(),y,D.zb(4.6,5.4));
    else if(r<0.12&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2.4,4.4); put(S.near,w7dSignal(),x,y,z); put(S.glow,w7dSignalGlow(lit?'#ff4a3a':'#ff7a5a'),x,y,z); if(lit) lamps.push({x:x/8,y:D.ty+1.7,z:z/8+0.3,col:0xff5a3a,power:0.9,reach:5}); }
    else if(r<0.13&&D.free(5)&&D.open) put(S.near,w7dWaterTower(),D.jx(),y,D.zb(4.4,5));
    else if(r<0.138&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(4.6,5); put(S.near,w7dStation(),x,y,z); if(lit){ put(S.glow,w7dStationGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+1,z:z/8+1,col:0xffc060,power:1.5,reach:8}); } }
    else if(lit&&r<0.19&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(1.8,3.2); put(S.near,w7dLampPost(),x,y,z); put(S.glow,w7dLampGlow('#ffd27a'),x,y,z); lamps.push({x:x/8,y:D.ty+1.4,z:z/8,col:0xffc870,power:1.4,reach:7.5}); }
    else if(r<0.21) put(S.near,w7dBarrel(),D.jx(),y,D.zb(1.3,5));
    else if(r<0.29) put(S.flora,w7dSage(pick(R,['#9aa878','#8a9a6a','#a8b488'])),D.jx(),y,D.zb(1.3,5.2),0.6);
    else if(r<0.35) put(S.near,w7dRedRock(pick(R,['#c8643c','#b8553a','#d8784a'])),D.jx(),y,D.zb(1.4,5.2));
    else if(r<0.37) put(S.near,w7dSkull(),D.jx(),y,D.zb(1.3,3));
    else if(r<0.4) put(S.near,R()<0.5?w7dWoodBarrel():dCrate('#b07a42'),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.42) put(S.near,w7dWheel(),D.jx(),y,D.zb(1.4,3));
    else if(r<0.45) put(S.near,w7dFence(),D.jx(),y,D.zb(3,5));
    const f=R();
    if(f<0.16) put(S.near,w7dPebbles(pick(R,['#c8643c','#e8a860','#a84c34'])),D.jx(),y,D.zf());
    else if(f<0.24) put(S.flora,w7dSage('#a8b488'),D.jx(),y,D.zf(),0.5);
  }
};

/* ---------- the levels ---------- */
/* 7-1: Tumbleweed Junction, on a golden morning. The first cart over the first gulch, prairie dogs and a scorpion, the
   first Fizzle and a brick shed for it to blow open, a plateau with a chute of tumbleweeds, a boosted leap across a
   wide gulch, and a cart that humps up over the second, with a twinkle for whoever jumps at the top. */
function w7l1(){
  const B=LevelBuilder(264,'canyon');
  B.room(0,231).room(236,263,0,15,true).set('stations',[14]);
  B.ground(0,51).ground(70,140).ground(150,167).ground(192,231);
  B.sign(6,'Whistlestop Canyon! The gulches go a long way down, so mind your step.');
  B.coins(9,3,3).row(12,5,'?M?').enemy('dugg',18).coins(21,4,3);
  B.enemy('snippy',26).row(28,5,'B?B');
  /* the first Fizzle, and a shed of bricks with coins in it */
  B.sign(32,'A Fizzle! Stomp it to light the fuse, then kick it. The bang breaks bricks.');
  B.enemy('fizzle',37).fill(40,2,40,3,BRICK).fill(45,2,45,3,BRICK).fill(40,4,45,4,BRICK).coinBox(41,2,44,3);
  /* the first cart */
  B.sign(48,'Step onto a cart and away it rolls. Hop off at the far end.');
  B.cart(52,2,3,[[15,0]],4.5).coins(55,2,10).twinkle(60,4);
  B.enemy('dugg',76).row(79,5,'?B?B').enemy('swoop',84,9,{span:8});
  /* a water tank on stilts: Blorp can climb its side for the coins and the life on top */
  B.fill(88,7,90,9,HARD).coins(88,10,3).row(89,13,'L').set('tanks',[[88,7,3,3]]);
  B.enemy('prickle',94);
  /* the plateau, and tumbleweeds rolling off it */
  B.stairs(99,3).ground(102,118,5).chute(118,5,3.2,-1).stairs(119,3,-1).coins(104,6,3).enemy('dugg',110,5);
  B.checkpoint(126);
  /* boost pads, and a leap across the wide gulch */
  B.sign(130,'Boost pads! Run over them and jump, and off you fly.');
  B.boost(136,140,1).arc(141,6,9).enemy('snippy',158);
  B.row(154,5,'B?F?B').enemy('dugg',164);
  /* the hump: a cart that climbs over the second gulch, and a twinkle for a jump at the top */
  B.cart(168,2,3,[[4,0],[6,4],[5,0],[6,-4]],4).coins(173,4,3).row(180,8,'===').twinkle(181,9);
  B.row(195,5,'?').warp(198,2,'in').enemy('prickle',202).warp(206,3,'out',true);
  B.stairs(210,5).fill(215,2,215,6,HARD);
  B.goal(221);
  /* the cellar under the station: a stack of crates with the third twinkle on top */
  B.ground(232,263).fill(232,2,235,15,GROUND).fill(236,2,236,15,HARD).fill(263,2,263,15,HARD);
  B.warp(238,2,'in',true).coinBox(241,2,243,3).fill(245,2,245,3,HARD).fill(248,2,250,5,HARD).twinkle(249,8).coins(253,2,4).row(253,6,'?L?').warp(259,2,'out');
  return B.L;
}

/* 7-2: Trestle Trouble, in the noon glare. Mesas joined by carts on trestles: one dives into the gulch and climbs out,
   and two meet in mid-air, so the rider jumps from one to the next. The first Rammy, a dust devil that throws heroes
   high, a cave under a cracked floor, and a Rammy that charges through a wall of bricks. */
function w7l2(){
  const B=LevelBuilder(240,'canyon',20);
  B.ground(0,33).ground(38,62,6).ground(87,112,7).ground(156,190,3).ground(217,239,3);
  B.coins(6,3,3);
  /* the first Rammy: a post to stand on while it charges */
  B.sign(12,'A Rammy charges at whatever it sees. Let it crash into something, then stomp it.');
  B.fill(19,2,19,3,HARD).coins(19,4,1).row(23,6,'?M?').enemy('rammy',29);
  B.stairs(34,4);
  /* a storehouse on the first mesa: the twinkle is on its roof, and Tumble can roll through its cracked door */
  B.fill(46,6,50,8,HARD).clear(47,6,49,7).cracked(46,6,46,7).coinBox(47,6,49,7).twinkle(48,9);
  B.enemy('swoop',54,12,{span:9}).enemy('dugg',57,6);
  /* the first trestle: down into the gulch and up the far side */
  B.cart(63,6,3,[[2,0],[4,-4],[8,0],[5,5],[2,0]],4.5).coins(70,2,8);
  /* the second mesa: a cracked floor over a cave, a dust devil, and a ledge high over it */
  B.enemy('prickle',90,7).coins(97,8,2);
  B.clear(94,2,101,5).cracked(97,6,98,6).warp(94,2,'cv').twinkle(99,2).coins(97,2,2);
  B.enemy('whirl',101,7,{rx:1.5,power:24}).row(100,13,'===').twinkle(101,15).coins(100,14,1).coins(102,14,1);
  B.warp(105,2,'cv',true,7).checkpoint(110,7);
  /* two carts that meet in mid-air */
  B.sign(111,'Where one cart stops, jump to the next.',7);
  B.cart(113,7,3,[[8,0],[5,3]],4.5).arc(129,12,4).cart(132,10,3,[[6,0],[7,-7],[8,0]],4.5).coins(141,6,2);
  B.enemy('snippy',161,3).row(165,7,'?F?');
  /* a ledge for Pogo, and a Rammy behind a wall of bricks */
  B.row(170,9,'==').coins(170,10,2);
  B.fill(178,3,178,5,BRICK).enemy('rammy',185,3);
  /* the last cart, up over a hump */
  B.cart(191,3,3,[[3,0],[6,6],[5,0],[6,-6],[3,0]],4.5).coins(201,9,5);
  B.enemy('dugg',220,3);
  B.goal(225,3);
  return B.L;
}

/* 7-3: Mudslide Narrows, in the amber afternoon. A muddy river below. Rattlers, hot springs to ride up a cliff, a
   tumbleweed chute down the cliff's steps, the first cannon, a long cart over the river, a stepping-stone crossing
   with a spout on every stone, and a hot-spring grotto down a pipe. */
function w7l3(){
  const B=LevelBuilder(264,'canyon');
  B.room(0,231).room(236,263,0,15,true);
  B.ground(0,30).ground(35,37).ground(41,46).ground(47,59,8).ground(60,64,10).stairs(65,8,-1).ground(73,95).ground(122,130).ground(135,136).ground(141,142).ground(147,148).ground(151,231);
  B.sign(6,'A Rattler! When it rattles, it is about to strike low along the ground. Hop over the bite.');
  B.enemy('canyonRattler',15).coins(19,4,3).row(22,5,'?M?');
  /* a ledge over the river for Pip, from the clifftop */
  B.row(32,8,'====').coins(32,9,4).row(33,12,'L');
  /* the hot spring up the cliff */
  B.sign(42,'A hot spring! Ride the spout up, then jump off the top.');
  B.geyser(44,2,7,4.5).coinCol(44,4,4);
  B.twinkle(51,8).enemy('canyonRattler',55,8).coins(57,9,2);
  /* tumbleweeds come down the steps */
  B.chute(64,10,3.6,-1).coins(61,11,2);
  /* the first cannon */
  B.sign(76,'A cannon! It fires rockets your way. Jump them, or stomp them.');
  B.row(80,5,'B?B').fill(87,2,87,2,HARD).cannon(87,3,3.4).enemy('canyonRattler',92);
  /* the long cart over the river */
  B.cart(96,2,3,[[23,0]],4).coins(100,2,15).enemy('swoop',110,9,{span:8});
  B.checkpoint(125);
  /* stepping stones, each with a spout; the middle one reaches a ledge with the second twinkle */
  B.geyser(135,2,6,4.5,0).geyser(141,2,7,4.5,1.5).geyser(147,2,6,4.5,3).row(140,10,'===').twinkle(141,11).coins(132,5,2).coins(138,5,2).coins(144,5,2);
  B.enemy('canyonRattler',157).stairs(161,4).ground(165,180,6).row(168,10,'?O?').enemy('dugg',172,6).chute(180,6,3.4,-1).stairs(181,4,-1);
  B.row(189,5,'B?B').warp(194,2,'in').enemy('prickle',198).warp(202,3,'out',true).enemy('snippy',206);
  B.stairs(210,5).fill(215,2,215,6,HARD);
  B.goal(221);
  /* a hot-spring grotto: ride the spout to the shelf */
  B.ground(232,263).fill(232,2,235,15,GROUND).fill(236,2,236,15,HARD).fill(263,2,263,15,HARD);
  B.warp(238,2,'in',true).coins(242,2,3).geyser(246,2,8,3.5).coinCol(246,4,5).fill(249,6,253,6,HARD).twinkle(251,7).coins(249,7,2).coins(252,7,2).warp(259,2,'out');
  return B.L;
}

/* 7-4: Lamplight Depot, at night. The yard of the depot by lamplight: a Fizzle and a brick shed, a cart under a
   platform that must be hopped over and the cart caught again, a frostberry and a bat to freeze, a locked gate and its
   key on the crates, a crawlway, and a cart up to the high platform. */
function w7l4(){
  const B=LevelBuilder(264,'canyon');
  B.room(0,231).room(236,263,0,15,true);
  B.ground(0,40).ground(80,164).ground(187,200,8).ground(207,231).set('stations',[12,84,140,191]);
  B.coins(6,3,3).row(10,5,'?M?').enemy('fizzle',17);
  B.fill(22,2,22,3,BRICK).fill(26,2,26,3,BRICK).fill(22,4,26,4,BRICK).row(23,2,'CmC').enemy('prickle',33);
  /* the platform over the line */
  B.sign(36,'A platform over the line! Hop up as the cart runs underneath, then drop back on.');
  B.cart(41,2,4,[[36,0]],4).fill(56,2,60,2,HARD).twinkle(58,3).coins(45,2,8).coins(64,2,8);
  B.enemy('prickle',86).row(90,5,'?N?').enemy('snippy',96);
  /* a ledge for Pogo, and a Rammy */
  B.fill(101,2,101,3,HARD).enemy('rammy',108).row(110,9,'==').coins(110,10,2);
  B.checkpoint(115);
  /* the key on the crates, and the depot gate */
  B.sign(118,'The depot gate is locked. The key is up on the crates.');
  B.fill(120,2,121,3,HARD).fill(122,2,123,5,HARD).key(122,7).locks(130,2,130,5).fill(130,6,130,15,HARD);
  /* a bat to freeze, for a step up to the second twinkle */
  B.enemy('batty',140,5,{rx:1.5,ry:0.2}).twinkle(140,10,'frost');
  /* a crawlway for Tumble, with coins in it */
  B.fill(146,3,151,4,HARD).coins(146,2,6).warp(155,2,'in').warp(160,3,'out',true);
  /* up to the high platform by cart */
  B.cart(165,2,3,[[5,0],[6,6],[8,0]],4.5).coins(178,8,5);
  B.enemy('snippy',193,8).enemy('swoop',197,13,{span:8}).stairs(201,6,-1);
  B.enemy('prickle',209);
  B.goal(216);
  /* the depot cellar: the third twinkle under a cracked board */
  B.ground(232,263).fill(232,2,235,15,GROUND).fill(236,2,236,15,HARD).fill(263,2,263,15,HARD);
  B.warp(238,2,'in',true).coins(241,2,3).fill(245,2,252,4,HARD).clear(247,2,250,3).cracked(248,4,249,4).twinkle(248,2).coins(249,2,2).row(246,8,'?L?').warp(259,2,'out');
  return B.L;
}

/* 7-5: The Runaway Express, at sunset. From station to station by cart all the way: down into the gulch and up the far
   side, cart to cart over the drop, a rock to hop while riding, a platform to cross while the cart runs underneath, a
   climb to the very top of the sky and the long run home. */
function w7l5(){
  const B=LevelBuilder(290,'canyon',20);
  B.room(0,255).room(260,289,0,19,true);
  B.ground(0,16,6).ground(104,124,9).ground(218,255,3).set('stations',[8,116,230]);
  B.start(3,6);
  B.sign(6,'All aboard! Carts from here to the flag. Jump from cart to cart.',6);
  B.row(10,10,'?M?').enemy('dugg',13,6);
  /* down into the gulch, and up the far side */
  B.cart(17,6,3,[[10,0],[6,-4],[8,0]],4.6).coins(29,6,2).coins(36,2,4);
  B.cart(46,2,3,[[4,0],[8,7],[8,0]],4.6).twinkle(62,11).coins(58,9,3);
  /* a dive with a rock in the way at the bottom */
  B.cart(71,9,4,[[6,0],[6,-6],[8,0],[6,6],[4,0]],4).fill(88,3,88,3,HARD).coins(88,4,1).coins(97,9,3);
  /* the halfway station */
  B.checkpoint(112,9).warp(107,2,'in',false,9).enemy('canyonRattler',117,9).row(114,13,'?O?').warp(121,2,'out',true,9);
  /* a platform over the line */
  B.cart(125,9,3,[[4,0],[8,-6],[10,0],[8,6],[4,0]],4.6).fill(140,3,143,3,HARD).coins(141,4,2);
  /* the climb to the top of the sky */
  B.cart(164,9,3,[[4,0],[6,6],[4,0],[6,-6],[6,0]],4.6).row(176,17,'===').twinkle(177,18);
  B.cart(195,9,4,[[4,0],[8,-6],[10,0]],4.8).coins(209,3,8);
  B.enemy('snippy',228,3).enemy('swoop',236,9,{span:8});
  B.goal(240,3);
  /* the guard's van: the third twinkle on the luggage rack */
  B.ground(256,289).fill(256,2,259,19,GROUND).fill(260,2,260,19,HARD).fill(289,2,289,19,HARD);
  B.warp(262,2,'in',true).coinBox(266,2,268,3).fill(270,2,272,4,HARD).row(273,7,'====').fill(279,2,281,4,HARD).twinkle(275,8).coins(278,9,4).warp(285,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w7mpStationGlow(){ return w7dStationGlow(); }
defWorld({name:'Whistlestop Canyon',theme:'canyon',levels:[w7l1,w7l2,w7l3,w7l4,w7l5],
  map:{
    /* sand and red rock, with a crust of sage here and there and redder rock up high */
    ground:(h,p)=>[h>=4?(p<0.5?['#d8784a','#cf7044']:['#e08a58','#d8804e']):p<0.25?['#c8b070','#bca664']:['#e8a860','#e0a058'],h>=4?['#b8553a','#a84c34']:['#c8643c','#b85a34']],
    pond:['#c8915a','#a8703e','#7a4a28'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2)) M.put(M.flora,w7dSaguaro(c.R),c.x,c.y,c.z,0.7+c.r2*0.3,0.1);
      else if(r<0.14&&c.clear(2.6)) M.put(M.land,w7dTelePole(),c.x,c.y,c.z,0.55);
      else if(r<0.2) M.put(M.land,w7dBarrel(),c.x,c.y,c.z,0.9);
      else if(r<0.3) M.put(M.flora,w7dSage(pick(c.R,['#9aa878','#8a9a6a'])),c.x,c.y,c.z,0.9,0.4);
      else if(r<0.38) M.put(M.land,w7dRedRock(pick(c.R,['#c8643c','#b8553a'])),c.x,c.y,c.z,0.9);
      else if(r<0.4) M.put(M.land,w7dSkull(),c.x,c.y,c.z,0.9);
      else if(r<0.42&&c.clear(1.6)) M.put(M.land,w7dSignal(),c.x,c.y,c.z,0.6);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.5,z:c.z,col:'#ffe0a8',size:0.05,span:0.9,rate:0.2+c.r2*0.2}); },
    /* the water tower, the little station and a locomotive in steam at the platform */
    landmark(M,x,y,z){
      M.put(M.land,w7dWaterTower(),x-0.8,y,z-0.8,1.15);
      M.put(M.land,w7dStation(),x+0.55,y,z-0.55,0.55); M.put(M.glow,w7mpStationGlow(),x+0.55,y,z-0.55,0.55);
      M.land.push([x-1.45,y,z+0.55,2.9,0.06,0.5,'#6a4224'],[x-1.45,y+0.06,z+0.6,2.9,0.04,0.06,'#8a8f9c'],[x-1.45,y+0.06,z+0.92,2.9,0.04,0.06,'#8a8f9c']);
      M.put(M.land,w7Loco(),x-1.05,y+0.08,z+0.77,0.8);
      const sx=x-1.05+5*0.1, sy=y+0.08+13.6*0.1;
      for(let i=0;i<8;i++) M.smoke({x:sx,y:sy,z:z+0.77,col:'#f4efe6',rise:1.5,drift:-0.6,size:0.26,rate:0.32,ph:i/8});
      M.lamp(x+0.1,y+1,z+0.6,0xffc060,1.3,6); }
  }});
