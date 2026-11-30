/* ================= World 1: Blossom Bluffs ================= */
/* A garden on a hillside in spring: cherry trees shedding petals, red gates, stone lanterns, a river far below. The
   world that teaches the moves, old and new: drums to bounce on, a fountain to ride, the sunbloom and its dash. A fall
   lands in the river, which can be swum out of. */

/* ---------- the tune ---------- */
/* @song */
/* G major, on five notes, in no hurry: a plucked koto carries the tune in the middle of its range over a second koto's
   ripples, a flute holds long notes a little above, and two drums and a wood block keep time. */
SONGS.bluffs=(()=>{
  const h='D4 . E4 G4 A4 - G4 E4  D4 - B3 . D4 - . .  E4 . G4 A4 B4 - A4 G4  A4 - E4 . G4 - . . ';
  const a=h+'B4 . A4 G4 E4 - G4 A4  B4 - D5 . B4 - . .  A4 . G4 E4 D4 - E4 G4  A4 - - . D4 E4 G4 A4 ';
  const a2=h+'B4 . D5 E5 D5 - B4 A4  G4 - A4 . B4 - . .  A4 . G4 E4 D4 . E4 .  G4 - - . . D4 E4 G4 ';
  const b='E5 - - D5 B4 - A4 .  G4 - A4 - B4 - - .  D5 - - B4 A4 - G4 .  E4 - G4 - A4 - - .  E5 - - D5 B4 - D5 .  E5 - G5 - E5 - - .  D5 . B4 . A4 . G4 .  A4 - - - D4 E4 G4 A4 ';
  const ch='G G Em Em C C D D  G G Em Em C D G G  C C G G Am Am D D7  G G Em Em C D G G';
  return song({key:'G major',bpm:122,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.13,h:3,g:0.85,lp:[7,1.6],e:1,r:0.3,pan:-0.15},a+a2+b+a2],
    [{w:'triangle',v:0.055,h:2,g:0.5,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','G3')],
    [{w:'sine',v:0.045,vib:14,s:0.9,a:0.1,g:1,r:0.6,pan:0.2},musArp(ch,8,'3 - - - 5 - - -','D4')],
    [{w:'triangle',v:0.24,g:0.8},musArp(ch,8,'1 . . 5 1 . 5 .','E2')],
    [{dr:1,v:0.8},'l . r . m . r r  l . r w m . m . '.repeat(15)+'l . r . m . r r  l l m m l m w w']);
})();
/* @endsong */

/* ---------- models ---------- */
function dSakura(R){ const t='#7a4a3a',t2='#5f372b', p=['#ffb7d5','#ff9cc4','#ffd0e4','#ffe6f0'], b=[]; let x=0; const n=5+((R()*2)|0), lean=(R()-0.5)*1.4;
  for(let i=0;i<n;i++){ b.push([x-1.3,i*3,-1.2,2.6,3,2.4,i%2?t:t2]); x+=lean*(i>1?0.7:0.2); }
  const top=n*3;
  b.push([x-1,top,-1,2,2,2,t],[x+0.5,top-2,-0.6,4,1.2,1.2,t2],[x-4.5,top-3.5,-0.6,4,1.2,1.2,t2]);
  for(let i=0;i<9;i++){ const a=i/9*6.283+R(), r=3+R()*4.5, s=4+R()*3; b.push([x+Math.cos(a)*r-s/2,top-2+R()*5,Math.sin(a)*r*0.7-s/2,s,s*0.7,s,pick(R,p)]); }
  b.push([x-4.5,top+1,-4,9,4.5,8,p[0]],[x-3,top+5.5,-3,6,2.5,6,p[2]]);
  return b; }
function dTorii(){ const r='#e8473f',d='#a82c30',k='#2c2447'; return [[-7,0,-1,2,16,2,r],[5,0,-1,2,16,2,r],[-7.4,0,-1.4,2.8,1.6,2.8,k],[4.6,0,-1.4,2.8,1.6,2.8,k],[-9,12,-1,18,1.6,2,r],[-10.5,15.6,-1.4,21,2,2.8,d],[-11.5,17.6,-1.6,2,1,3.2,d],[9.5,17.6,-1.6,2,1,3.2,d],[-1,13.6,-0.8,2,2,1.6,r]]; }
function dStoneLantern(){ const s='#c4bfd0',d='#948fa6'; return [[-2,0,-2,4,1,4,d],[-0.8,1,-0.8,1.6,4,1.6,s],[-1.8,5,-1.8,3.6,0.8,3.6,d],[-1.4,5.8,-1.4,2.8,2.4,2.8,s],[-2.4,8.2,-2.4,4.8,0.8,4.8,d],[-1.4,9,-1.4,2.8,0.8,2.8,s],[-0.5,9.8,-0.5,1,0.8,1,d]]; }
function dBamboo(R){ const g='#6fc45a',d='#4a9a48',l='#a8ec8a', b=[]; for(let i=0;i<3+((R()*2)|0);i++){ const x=(i-1.5)*1.6+R(), z=R()*2-1, h=10+R()*9;
    for(let y=0;y<h;y+=3) b.push([x,y,z,0.9,2.8,0.9,(y/3|0)%2?g:d]); b.push([x-1.6,h-1,z-0.4,2,0.5,1.4,l],[x+0.6,h-2.4,z-0.4,2,0.5,1.4,l],[x-0.4,h,z-0.6,1.6,0.5,1.8,l]); } return b; }
function dAzalea(c){ const g='#4fae5a',l='#62c26a'; return [[-2.5,0,-2,5,2.6,4,g],[-1.8,2.6,-1.4,3.6,1.2,2.8,l],[-2.2,1.4,2,1,1,0.2,c],[0.6,1.8,2,1,1,0.2,c],[-0.8,3.2,1.4,1,1,0.2,c],[1.8,0.8,2,0.8,0.8,0.2,shade(c,1.15)],[-2.6,2.2,-0.4,0.2,1,1,c],[2.4,1.6,0.4,0.2,1,1,c]]; }
function dTeaHouse(){ const w='#f4e9dc',r='#c93d3d',d='#8a2630',k='#5f372b'; return [[-9,0,-6,18,1.4,12,k],[-8,1.4,-5,16,9,10,w],[-8,1.4,5,2,9,0.3,k],[6,1.4,5,2,9,0.3,k],[-2.5,1.4,5,5,7,0.3,'#e8c58a'],[-0.2,1.4,5.2,0.4,7,0.15,k],[-2.5,4.6,5.2,5,0.4,0.15,k],
  [-11,10.4,-8,22,1.2,16,r],[-9.5,11.6,-6.5,19,1.2,13,d],[-7,12.8,-4.5,14,1.2,9,r],[-4,14,-2.5,8,1,5,d],[-12,10,-8.6,2,0.8,2,d],[10,10,-8.6,2,0.8,2,d],[-12,10,6.6,2,0.8,2,d],[10,10,6.6,2,0.8,2,d]]; }
function dPetalPile(){ return [[-2,0,-1.5,4,0.5,3,'#ffc2dc'],[-1,0.5,-0.8,2.2,0.4,1.8,'#ffe3ef']]; }
function mKoi(){ return mSnapper('#ff8a3d','#fff2e0'); }
/* a butterfly: two wings hinged on a body, for the scenery to flap */
function mFlutter(c,sx){ return sx>0?[[0,-1.5,-0.1,3,3,0.2,c],[0.5,-0.8,0.1,1.4,1.4,0.1,shade(c,1.3)]]:[[-3,-1.5,-0.1,3,3,0.2,c],[-1.9,-0.8,0.1,1.4,1.4,0.1,shade(c,1.3)]]; }

THEMES.bluffs={ music:'bluffs', air:'birds',
  sky:['#4f9ff0','#b9e0ff','#ffe6ef'], skyMid:0.5, glowCol:0xfff1c8, sunGlow:0.9, cloud:0.5, cloudShade:'#f6cfe0', cloudY:0.68, spokes:0.5,
  fog:0xf2deee, fogNear:18, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xe2c8d6, hemiI:0.62, sunI:0.7, sunCol:0xfff1dc, sunDir:[-0.45,0.76,0.5],
  top:'#7fd66a', topS:['#93e07c','#6cc45a','#88da72','#a2e88a'], dirt:'#b9845a', dirtS:['#a97650','#c9966a','#9a6a48'], cap:'#7fd66a', capL:'#b0f090', capD:'#4a9a48',
  brick:['#e8786a','#b04a44','#ffb0a0'], hard:['#d9d0c4','#f6f0e8','#9a8f84'], pipe:['#6fc45a','#c2f0a0','#3f8a3a','#1f4a22'],
  semi:'bamboo', plat:['#e8504a','#a82c30'], dust:'#ffe3ef', back:-6, fringe:['#8fe07a','#6cc45a','#ffc2dc','#a2e88a'],
  liquid:{kind:'water',a:'#3a9fd6',b:'#eafcff',op:0.8,far:70}, pool:{kind:'water',a:'#48b4e0',b:'#eafcff',op:0.58},
  bounce:{kind:'drum',cols:['#e8504a','#ffd9a0','#8a2630']}, bounceCol:'#ffe3ef', geyser:['#9fdcff','#f0fdff'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.14, rays:0.3, grade:{shadow:[0.97,0.95,1.05],high:[1.04,1.01,0.97]},
  skins:{snapper:mKoi},
  looks:[null,
    {sky:['#58a8f4','#c4e6ff','#fff0e6'],fog:0xf6e6f0,cloud:0.62},
    {sky:['#3f8fe8','#a6d4fa','#ffeccc'],fog:0xf0e2d8,sunCol:0xffecc8,sunDir:[-0.55,0.66,0.5],cloud:0.4,grade:{shadow:[0.97,0.97,1.04],high:[1.05,1.02,0.95]}},
    {sky:['#e87a8a','#ffb890','#ffe9b8'],fog:0xffd2c0,sunCol:0xffc49a,hemiSky:0xffe2d6,glowCol:0xffa060,sunDir:[-0.68,0.44,0.5],disc:['#ff9a3d','#ffd27a','#b3520f'],cloudCol:'#ffe3c9',cloudShade:'#f09a8a',rays:0.5,
      liquid:{kind:'water',a:'#5a8fd0',b:'#ffd9b8',op:0.8,far:70},grade:{shadow:[1.0,0.93,1.04],high:[1.08,1.0,0.92]}},
    {sky:['#2b2a78','#8a5aa8','#ffa98a'],fog:0xb890b8,sunCol:0xd6b8ff,hemiSky:0xe6d6ff,hemiGround:0x9a88b8,hemiI:0.5,sunI:0.5,glowCol:0xffc0e0,sunDir:[-0.6,0.5,0.5],stars:0.7,shoot:1,sunGlow:0.45,disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.35,cloudCol:'#c9a8e0',cloudShade:'#7a5aa0',rays:0.18,
      liquid:{kind:'water',a:'#3a4fa8',b:'#ffc2e6',op:0.82,far:70},lit:true,grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,1.0]}}],
  /* the far view: hills of cherry trees, a snow-capped mountain, a pagoda on a rise, gates and big trees in the middle
     distance, butterflies, and petals on the wind near and far */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit;
    /* the mountain, once, a long way back */
    { const x=W*0.35+R()*W*0.3, z=-96, w=70, h=30, n=10; for(let k=0;k<n;k++){ const ww=w*Math.pow(1-k/n,1.25); far.push([x-ww/2,k*h/n-2,z-3,ww,h/n,6,k>=n-3?'#ffffff':k%2?'#9aa9e0':'#8d9cd6']); } }
    for(let x=-60;x<W+60;x+=22+R()*24){ const z=-40-R()*38, w=16+R()*18, top=4+R()*7;
      hill(far,x,top,z,w,pick(R,['#6fcf7a','#62c26f','#7ed98a']),R,false);
      for(let k=0;k<4;k++){ const px=x+(R()-0.5)*w*0.5, s=2.4+R()*2; far.push([px-0.25,top-1,z,0.5,2,0.5,'#7a4a3a'],[px-s/2,top+0.6,z-s/2,s,s*0.7,s,pick(R,['#ffb7d5','#ff9cc4','#ffd0e4'])]); } }
    /* pagodas on their own rises */
    for(let i=0;i<Math.max(1,Math.round(W/150));i++){ const x=W*(0.2+0.6*R()), z=-34-R()*10, y=5+R()*3; hill(far,x,y,z,14,'#62c26f',R,false);
      for(let k=0;k<4;k++){ const s=5-k*0.9; far.push([x-s/2,y+k*2.6,z-s/2,s,1.9,s,'#f4e9dc'],[x-s/2-0.9,y+k*2.6+1.9,z-s/2-0.9,s+1.8,0.5,s+1.8,'#c93d3d'],[x-s/2-0.4,y+k*2.6+2.4,z-s/2-0.4,s+0.8,0.3,s+0.8,'#8a2630']); }
      far.push([x-0.2,y+10.4,z-0.2,0.4,2.4,0.4,'#ffc928']); S.glowFar.push([x-0.5,y+0.5,z+2.55,1,1.1,0.1,'#ffe9a0']); if(lit) for(let k=1;k<4;k++) S.glowFar.push([x-0.4,y+k*2.6+0.5,z+(5-k*0.9)/2+0.05,0.8,0.9,0.1,'#ffd27a']); }
    /* big cherry trees and gates on the far bank of the river, where the water can show them twice */
    for(let x=-20;x<W+20;x+=11+R()*13){ const z=-9-R()*7;
      if(R()<0.3) put(S.near,scaled(dTorii(),1.3),x*8,(L.liquidY+0.2)*8,z*8);
      else put(S.flora,scaled(dSakura(R),1.5),x*8,(L.liquidY+0.2)*8,z*8,0.25);
      far.push([x-5,L.liquidY-1.5,z-3,10,1.8,6,'#7fd66a']); }
    for(let x=-50;x<W+50;x+=12+R()*12) S.addCloud(x,9+R()*8,-34-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,14.5);
    S.addWeather('petal'); S.addWeather('petal',{n:12,z:6,size:[0.26,0.18],box:[46,18,4]});
    for(let x=10;x<W;x+=13+R()*14) S.addShaft(x,5+R()*3,-3.5-R()*2,2.2+R()*2,9,TH.lit?'#d6b8ff':'#fff1c8',-0.42);
    /* butterflies about the lane */
    for(let i=0;i<Math.ceil(W/26);i++){ const c=pick(R,['#ffe14d','#ff8fc7','#7fdcff','#ffffff','#ff9a3d']), g=new T.Group(), wl=new T.Mesh(geo('flutL'+c,()=>mFlutter(c,-1)),MAT.vox), wr=new T.Mesh(geo('flutR'+c,()=>mFlutter(c,1)),MAT.vox);
      g.add(wl,wr); const x0=R()*W, y0=3.5+R()*4, z=-1.6-R()*2.6, ph=R()*9, sp=0.5+R()*0.5; g.position.set(x0,y0,z); g.scale.setScalar(0.5); world.add(g);
      critters.push({tick(dt,time){ g.position.x=x0+Math.sin(time*sp+ph)*3; g.position.y=y0+Math.sin(time*sp*2.3+ph)*0.6; g.rotation.y=Math.cos(time*sp+ph)>0?0.5:-0.5; const f=Math.sin(time*16+ph)*1.1; wl.rotation.y=f; wr.rotation.y=-f; }}); }
  },
  /* on the grass: cherry trees, bamboo, lanterns that light up at dusk, a tea house now and then, azaleas and petals */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.085&&D.free(7)&&D.open) put(S.flora,dSakura(R),D.jx(),y,D.zb(2.8,5),0.3);
    else if(r<0.13&&D.free(5)&&D.open) put(S.flora,dBamboo(R),D.jx(),y,D.zb(2.4,5.2),0.7);
    else if(r<0.165&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,4.4); put(S.near,dStoneLantern(),x,y,z); S.glow.push([x-0.9,y+6.2,z+1.4,1.8,1.6,0.15,lit?'#ffe9a0':'#fff6d9']); if(lit) lamps.push({x:x/8,y:D.ty+0.9,z:z/8+0.4,col:0xffd27a,power:1.3,reach:7}); }
    else if(r<0.18&&D.free(6)&&D.open) put(S.near,dTorii(),D.jx(),y,D.zb(3.4,4.6));
    else if(r<0.195&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(4,4.8); put(S.near,dTeaHouse(),x,y,z); if(lit){ S.glow.push([x-2.5,y+1.4,z+5.1,5,7,0.1,'#ffd27a']); lamps.push({x:x/8,y:D.ty+0.8,z:z/8+1.2,col:0xffc060,power:1.5,reach:8}); } }
    else if(r<0.3) put(S.near,dAzalea(pick(R,['#ff8fc7','#ff5fa2','#ffffff','#ffb347'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.42) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffe14d','#ffffff','#b58cff'])),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.5) put(S.near,dRock(pick(R,['#c4bfd0','#aaa5ba'])),D.jx(),y,D.zb(1.2,5));
    else if(r<0.6) put(S.near,dPetalPile(),D.jx(),y,D.zb(1.2,5.4));
    const f=R();
    if(f<0.14) put(S.near,dPetalPile(),D.jx(),y,D.zf());
    else if(f<0.24) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffffff','#ffe14d'])),D.jx(),y,D.zf(),1);
  }
};

/* a test level for the fourth game's new things */
function wTl1(){
  const B=LevelBuilder(226,'bluffs');
  B.ground(0,225);
  B.enemy('copycat',10);
  /* boost pads, and a gap only a boosted jump clears */
  B.boost(15,19,1).clear(20,0,28,1).coins(22,6,5);
  B.enemy('volt',33);
  /* a key on a ledge, and a locked gate */
  B.row(36,5,'===').key(37,7).locks(44,2,45,5).fill(44,6,45,15,HARD);
  B.enemy('springle',49).enemy('dugg',53);
  /* a plateau with a tunnel through it: in by pounding the cracked plug, out by the far shaft */
  B.stairs(56,4).ground(60,90,6).fill(75,6,75,15,HARD).clear(70,2,80,4).cracked(71,5).clear(79,5,80,5).fill(80,2,80,3,HARD);
  B.twinkle(73,2).enemy('flinger',86,6);
  B.stairs(91,4,-1);
  /* a cart over a long gap */
  B.clear(100,0,124,1).cart(100,2,3,[[22,0]],5);
  /* a frost block, a batty to freeze, and a twinkle only its frozen back reaches */
  B.row(126,5,'N').enemy('batty',131,5,{rx:1.5,ry:0.2}).twinkle(131,10,'frost');
  /* bubbles up a tall wall */
  B.bubbles(136,2,9).fill(140,2,140,9,HARD).twinkle(137,13);
  B.enemy('whirl',146,2,{rx:2});
  /* scales to a high ledge */
  B.scales(150,4,154,4,3,2.5).fill(160,2,162,8,HARD);
  /* a skitter round a block in the air, and kites over a wide gap */
  B.row(165,5,'HHH').enemy('skitter',166,6);
  B.clear(172,0,187,1).flock(170,190,4,1.6,-1,0.5);
  B.water(192,2,196,4).ground(190,198,5).clear(192,2,196,4).stairs(187,3).stairs(199,3,-1).enemy('inky',194,2.5);
  B.goal(206);
  return B.L;
}
/* a flat test level for the heroes' own moves */
function wTl2(){
  const B=LevelBuilder(140,'bluffs',24);
  B.ground(0,139);
  B.fill(20,2,20,20,HARD);            /* a wall to scramble up, and over */
  B.fill(40,2,40,3,BRICK).fill(44,2,44,3,CRACK).fill(48,3,52,3,HARD).enemy('blob',60).enemy('spikit',64).enemy('shellby',68);
  B.row(75,5,'N').enemy('blob',80).enemy('batty',86,5,{rx:1,ry:0.2});
  B.twinkle(5,4).twinkle(6,4).twinkle(7,4);
  B.goal(110);
  return B.L;
}
/* ---------- the island on the map ---------- */
function mpPagoda(){ const w='#f4e9dc',r='#c93d3d',d='#8a2630',k='#5f372b', b=[[-9,0,-9,18,1.2,18,'#c4bfd0']];
  for(let i=0;i<4;i++){ const s=14-i*2.6, y=1.2+i*6.2; b.push([-s/2,y,-s/2,s,4.2,s,w],[-s/2-2,y+4.2,-s/2-2,s+4,1,s+4,r],[-s/2-1,y+5.2,-s/2-1,s+2,1,s+2,d],[-1,y+0.6,s/2,2,2.6,0.2,k]); }
  b.push([-0.4,26,-0.4,0.8,5,0.8,'#ffc928'],[-1,28,-1,2,0.6,2,'#ffc928']); return b; }
function mpPagodaGlow(){ const b=[]; for(let i=0;i<4;i++){ const s=14-i*2.6, y=1.2+i*6.2; b.push([-s/2+1,y+1.2,s/2+0.05,1.6,2,0.15,'#ffe9a0'],[s/2-2.6,y+1.2,s/2+0.05,1.6,2,0.15,'#ffe9a0']); } return b; }
const wTestWorld=({name:'Blossom Bluffs',theme:'bluffs',levels:[wTl1,wTl2,wTl2,wTl2,wTl2],
  map:{
    /* lawn, with drifts of fallen petals on the terrace */
    ground:(h,p)=>[h>=4&&p<0.4?['#ffc7df','#ffb8d6']:p<0.25?['#a2e88a','#98de80']:['#7fd66a','#74cc60'],['#b9845a','#a97650']],
    pond:['#58c4ea','#2f95d6','#1f66b0'],
    scatter(M,c){ const r=c.r;
      if(r<0.11&&c.clear(2.4)) M.put(M.flora,dSakura(c.R),c.x,c.y,c.z,0.62+c.r2*0.25,0.2);
      else if(r<0.16&&c.clear(1.8)) M.put(M.flora,dBamboo(c.R),c.x,c.y,c.z,0.7,0.5);
      else if(r<0.2){ M.put(M.land,dStoneLantern(),c.x,c.y,c.z,0.7); M.glow.push([c.x-0.08,c.y+0.54,c.z+0.12,0.16,0.14,0.02,'#ffe9a0']); if(c.r2<0.5) M.lamp(c.x,c.y+0.7,c.z+0.3,0xffd27a,1.1,5); }
      else if(r<0.23&&c.clear(1.6)) M.put(M.land,dTorii(),c.x,c.y,c.z,0.6);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff','#b58cff'])),c.x,c.y,c.z,0.75,1);
      else if(r<0.48) M.put(M.land,dAzalea(pick(c.R,['#ff8fc7','#ff5fa2','#ffffff'])),c.x,c.y,c.z,0.6);
      else if(r<0.54) M.put(M.land,dPetalPile(),c.x,c.y,c.z,0.9);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffc2dc',size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    /* the pagoda, with a lamp in every window */
    landmark(M,x,y,z){ M.put(M.land,mpPagoda(),x,y,z,1); M.put(M.glow,mpPagodaGlow(),x,y,z,1); M.lamp(x,y+1.2,z+1.6,0xffd27a,1.5,7); }
  }});

/* TEMPORARY: while the real worlds are being written, this file loads last and puts a stand-in wherever one is missing,
   so that every world sits at its own place on the map. */
{ const WANT=['prairie','toybox','bay','paper','suds','beanstalk','canyon','glacier','scrap','museum','pillow','roost'], have=WORLDS.slice(); WORLDS.length=0;
  WANT.forEach((t,i)=>{ const w=have.find(q=>q.theme===t); WORLDS.push(w||{name:'Test World '+(i+1),theme:'bluffs',levels:[wTl1,wTl2,wTl2,wTl2,wTl2]}); }); }
