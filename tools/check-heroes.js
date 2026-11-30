#!/usr/bin/env node
/* Proves the four heroes' own moves do what the read-me says, in numbers, and that the frost form freezes.

   The game code in src/ is loaded as-is (see game.js), with three.js and the page stubbed out, and a bare test level
   is added after the real ones: flat ground, a tall wall with nothing opposite, bricks, a cracked wall, a roof one
   tile high, and a few monsters. Each check starts that level afresh as one hero, feeds it buttons, and measures.

     node tools/check-heroes.js
*/
'use strict';
const assert=require('assert');
const {loadGame}=require('./game.js');

const probe=function(){
  WP.instant=true;
  let seed=7; Math.random=()=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; };
  const theme=WORLDS[0].theme, at=LEVELS.length;
  LEVELS.push(()=>{
    const B=LevelBuilder(160,theme,24);
    B.ground(0,159);
    B.fill(20,2,20,20,HARD);                                   /* a wall to scramble up */
    B.fill(40,2,40,3,BRICK).fill(44,2,44,3,CRACK);             /* things to roll through */
    B.fill(48,3,54,3,HARD);                                    /* a roof one tile high */
    B.enemy('blob',78).enemy('spikit',82);
    B.enemy('batty',124,5,{rx:0.4,ry:0.1});
    B.twinkle(150,3).twinkle(151,3).twinkle(152,3).goal(138);
    const L=B.L; L.name='Test'; L.world=0; L.stage=0; L.stages=1; L.label='T'; L.rooms.push({x0:0,x1:L.W,y0:0,y1:L.H}); return L;
  });
  LABELS.push('T'); LEVEL_WORLD.push(0); G.twinkles.push(0); G.done.push(0);
  /* start the test level as a hero (-1: nobody's own move), in a form, at a place */
  function begin(hero,form,x,y){
    G.lives=3; G.cp=false; G.bossSeen=false; G.bossDead=false; player.form=form||0; player.plain=hero<0; G.hero=Math.max(0,hero);
    loadLevel(at,false); G.state='play'; player.x=x; player.y=y===undefined?2:y; player.face=1;
    input.left=input.right=input.jump=input.run=input.down=false; input.jumpBuf=0; input.runEdge=false; input.downEdge=false;
  }
  /* hold some buttons for a while: o is {dir, run, jump, down}; a press of jump or down counts once, at the start */
  function hold(sec,o){
    o=o||{}; if(o.jump&&!input.jump) input.jumpBuf=0.11; if(o.down&&!input.down) input.downEdge=true; if(o.fire) input.runEdge=true;
    input.jump=!!o.jump; input.down=!!o.down; input.run=!!o.run; input.left=o.dir<0; input.right=o.dir>0;
    let top=player.y; for(let t=0;t<sec;t+=STEP){ step(STEP); updateCamera(STEP,false); if(player.y>top) top=player.y; }
    return top;
  }
  return n=>eval(n);
};
function game(){ const g=loadGame(probe).api; return new Proxy({},{get:(_,k)=>g(k)}); }
const BLORP=0, PIP=1, POGO=2, TUMBLE=3, NOBODY=-1;

/* a running jump with jump held throughout: how far along the hero comes down */
function runJump(m,hero){ m.begin(hero,0,24); m.hold(1,{dir:1,run:1}); const x0=m.player.x; m.hold(0.3,{dir:1,run:1,jump:1});
  for(let i=0;i<60&&!m.player.onGround;i++) m.hold(0.05,{dir:1,run:1,jump:1}); return m.player.x-x0; }
/* against the lone wall: jump at it, then press and hold jump again and again while pushing at it */
function climb(m,hero){ m.begin(hero,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); let top=m.player.y;
  for(let i=0;i<8;i++){ m.hold(0.2,{dir:1}); top=Math.max(top,m.hold(0.5,{dir:1,jump:1})); } return top; }

const checks=[
  ['nobody in particular: a running jump covers 7 to 9 tiles, and a lone wall gives one kick and no more',()=>{
    const m=game(), far=runJump(m,NOBODY); assert(far>7&&far<9.5,'a running jump covered '+far.toFixed(1)+' tiles');
    const top=climb(m,NOBODY); assert(top<11,'a hero with no move of his own got '+top.toFixed(1)+' up a lone wall');
  }],
  ['Blorp scrambles up a lone wall, kick after kick, and slides down it slowly',()=>{
    const m=game(), top=climb(m,BLORP); assert(top>16,'Blorp only got '+top.toFixed(1)+' up the wall in eight kicks');
    m.begin(BLORP,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.6,{dir:1}); assert(m.player.wallT>0||m.player.wall===1,'Blorp is not on the wall'); assert(m.player.vy>-2.5,'Blorp slides at '+m.player.vy.toFixed(1));
    m.begin(NOBODY,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.6,{dir:1}); assert(m.player.vy<-3,'everyone else should slide faster than Blorp');
  }],
  ['Blorp pushing away from the wall kicks off it like anyone else',()=>{
    const m=game(); m.begin(BLORP,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.25,{dir:1}); m.hold(0.06,{}); m.hold(0.3,{jump:1});
    assert(m.player.x<18.5,'a kick with the stick let go did not send Blorp away from the wall (x '+m.player.x.toFixed(1)+')');
  }],
  ['Pip flutters: a running jump carries her 12 tiles or more, once an airtime, and only while jump is held',()=>{
    const m=game(), far=runJump(m,PIP), plain=runJump(m,NOBODY); assert(far>12&&far<16,'Pip covered '+far.toFixed(1)+' tiles'); assert(far>plain+3.5);
    m.begin(PIP,0,24); m.hold(0.5,{jump:1}); m.hold(0.2,{jump:1}); assert(m.player.flut>0,'holding jump at the top of a jump did not start a flutter');
    m.hold(0.05,{}); assert.strictEqual(m.player.flut,0,'letting go did not end the flutter'); m.hold(0.1,{jump:1}); assert.strictEqual(m.player.flut,0,'a second flutter began in the same airtime');
    m.hold(1,{}); assert(m.player.onGround); m.hold(0.5,{jump:1}); m.hold(0.2,{jump:1}); assert(m.player.flut>0,'landing did not give the flutter back');
  }],
  ['Pogo jumps a second time in mid-air: about 7 tiles up in all, and once an airtime',()=>{
    const m=game(); m.begin(POGO,0,24); let top=m.hold(0.5,{jump:1}); m.hold(0.06,{}); top=Math.max(top,m.hold(0.6,{jump:1})); m.hold(0.06,{}); top=Math.max(top,m.hold(0.6,{jump:1}));
    assert(top-2>6.5&&top-2<8.5,'Pogo reached '+(top-2).toFixed(1)+' tiles');
    m.begin(NOBODY,0,24); let low=m.hold(0.5,{jump:1}); m.hold(0.06,{}); low=Math.max(low,m.hold(0.6,{jump:1})); assert(low-2<4.6,'a second jump worked for a hero who is not Pogo');
  }],
  ['in the fluff form anyone has a second jump, and Pogo has a third',()=>{
    const m=game(), up=hero=>{ m.begin(hero,3,24); let top=m.hold(0.5,{jump:1}); for(let i=0;i<3;i++){ m.hold(0.06,{}); top=Math.max(top,m.hold(0.5,{jump:1})); } return top-2; };
    const a=up(NOBODY), b=up(POGO); assert(a>6.5,'the fluff form gave '+a.toFixed(1)); assert(b>a+2.5,'Pogo in the fluff form reached '+b.toFixed(1)+', others '+a.toFixed(1));
  }],
  ['Tumble rolls: through bricks and cracked blocks at any size, under a roof one tile high, and over monsters',()=>{
    for(const form of [0,1]){ const m=game(); m.begin(TUMBLE,form,30); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1});
      assert(m.player.roll>0,'pressing down on the run did not start a roll'); assert(m.player.h<1,'a rolling hero is '+m.player.h+' tall');
      m.hold(3.4,{dir:1,run:1}); assert(m.player.x>55,(form?'big':'small')+' Tumble only rolled to x '+m.player.x.toFixed(1));
      assert.strictEqual(m.tileAt(40,2),m.AIR,'the brick in his way is still there'); assert.strictEqual(m.tileAt(44,2),m.AIR,'the cracked block in his way is still there');
      assert.strictEqual(m.tileAt(44,3),m.CRACK,'a ball one tile high broke the block above it'); assert(!m.player.dead); }
    const m=game(); m.begin(TUMBLE,0,66); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); m.hold(1.4,{dir:1,run:1});
    assert.strictEqual(m.enemies.filter(e=>!e.dead&&!e.gone&&(e.type==='blob'||e.type==='spikit')).length,0,'the roll did not bowl over the blob and the spikit'); assert(!m.player.dead&&m.player.form===0);
  }],
  ['a roll needs a run-up, a jump out of one is a long one, and nobody else rolls',()=>{
    const m=game(); m.begin(TUMBLE,0,90); m.hold(0.05,{down:1}); assert(!m.player.roll,'Tumble rolled from a standstill');
    m.begin(TUMBLE,0,90); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); m.hold(0.15,{dir:1,run:1}); const x0=m.player.x; m.hold(0.3,{dir:1,run:1,jump:1}); assert(!m.player.roll,'a jump did not end the roll');
    for(let i=0;i<60&&!m.player.onGround;i++) m.hold(0.05,{dir:1,run:1,jump:1}); assert(m.player.x-x0>9,'a jump out of a roll covered '+(m.player.x-x0).toFixed(1)+' tiles');
    m.begin(BLORP,0,90); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); assert(!m.player.roll,'Blorp rolled');
  }],
  ['the frost form: a snowball freezes a monster into a ledge that can be stood on, and it thaws',()=>{
    const m=game(); m.begin(NOBODY,5,121.5); m.hold(0.5,{}); m.hold(0.1,{jump:1}); m.hold(0.02,{jump:1,fire:1}); m.hold(0.6,{});
    const b=m.enemies.find(e=>e.type==='batty'); assert(b&&b.frozen>0,'the batty was not frozen'); const y=b.y;
    m.hold(1,{}); assert.strictEqual(b.y,y,'a frozen monster moved');
    /* onto its back from above */
    m.player.x=b.x; m.player.y=b.y+3; m.player.vx=m.player.vy=0; m.hold(1,{}); assert(m.player.onGround&&m.player.y>4.5,'the hero is not standing on the ice (y '+m.player.y.toFixed(2)+')'); assert.strictEqual(m.player.form,5,'the ice hurt');
    m.hold(7,{}); assert(!(b.frozen>0),'the ice never thawed');
  }],
  ['a block of ice is smashed by a bump from the side, and nothing heavy can be frozen',()=>{
    const m=game(); m.begin(NOBODY,5,118); const b=m.enemies.find(e=>e.type==='batty'); m.freezeEnemy(b); b.y=2; b.ice.y=b.y+b.h+0.1; m.hold(0.02,{});
    m.hold(1.2,{dir:1,run:1}); assert(b.dead,'running into the ice did not smash it'); assert.strictEqual(m.player.form,5,'smashing the ice hurt');
    for(const t of ['saw','wisp','roller','clonk','balloon','whirl','kite','rang']) assert(!m.canFreeze({K:m.ETYPES[t]}),t+' can be frozen');
    for(const t of ['blob','batty','copycat','volt','flinger','dugg','springle','inky','skitter']) assert(m.canFreeze({K:m.ETYPES[t]}),t+' cannot be frozen');
  }]
];

let bad=0;
for(const [name,run] of checks){
  try{ run(); console.log('ok   '+name); }
  catch(e){ bad++; console.log('FAIL '+name+'\n       '+String(e.message).split('\n')[0]); }
}
console.log(bad?bad+' of '+checks.length+' checks failed':'all '+checks.length+' checks pass');
process.exit(bad?1:0);
