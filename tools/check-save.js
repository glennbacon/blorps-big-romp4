#!/usr/bin/env node
/* Checks that progress is saved in the browser and offered back as "Continue" on the title screen.

   Each check starts the real game code (see game.js) the way a page load would, with a stand-in for the browser's
   localStorage that keeps its contents from one load to the next.

     node tools/check-save.js
*/
'use strict';
const assert=require('assert');
const {loadGame}=require('./game.js');

function storage(){ const m=new Map(); return {map:m,getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{ m.set(k,String(v)); },removeItem:k=>{ m.delete(k); }}; }
const saved=s=>{ assert.strictEqual(s.map.size,1,'expected exactly one saved entry, found '+s.map.size); return JSON.parse([...s.map.values()][0]); };
/* the parts of a save most checks are about */
const core=d=>({level:d.level,open:d.open,score:d.score,coins:d.coins,lives:d.lives,form:d.form});
/* One page load. The probe looks names up inside the game's own scope when they are asked for, so `g.act` is the
   game's act and a name the game lacks fails only the checks that use it. `els` holds the page elements it touched.
   Screen wipes are told not to wait for frames, of which there are none here. */
/* While worlds are still being written, the first one stands in for the ones that are missing, so there are levels to save. */
const probe=function(){
  if(WORLDS.length<MAP_WORLDS){ while(WORLDS.length<MAP_WORLDS) WORLDS.push({name:'World '+(WORLDS.length+1),theme:WORLDS[0].theme,levels:WORLDS[0].levels.slice()});
    LEVELS.length=0; LABELS.length=0; LEVEL_WORLD.length=0; finishWorlds(); G.twinkles=LEVELS.map(()=>0); }
  return n=>eval(n);
};
function page(s){ const pg=loadGame(probe,s); pg.api('WP').instant=true; return {api:new Proxy({},{get:(_,k)=>pg.api(k)}),els:pg.els}; }
const continueShown=pg=>{ const b=pg.els['btn-continue']; return !!b&&b.hidden===false; };
/* stand Blorp on a marker with everything before it cleared, and start its level */
/* a new game: Start on the title screen, then a hero on the screen after it (Blorp, unless said) */
function begin(g,hero){ g.act('start'); g.chooseHero(hero||0); }
function enter(g,level,open){ g.G.open=open===undefined?level:open; g.mapPlace(level); assert.strictEqual(g.mapEnter(),true,'the level did not start'); }
/* play to the end of level 2-2 (number 6, counting from 0) for the first time, with a recognisable score, coins, lives and form */
function clearLevel22(s){ const g=page(s).api; begin(g); enter(g,6); g.G.score=1234; g.G.coins=7; g.G.lives=4; g.player.form=3; g.levelClear(); return g; }
/* put a hand-written save where the game keeps its own */
function plant(s,text){ begin(page(s).api); const key=[...s.map.keys()][0]; assert(key,'nothing was saved, so there is no save to replace'); s.setItem(key,text); }

const checks=[
  ['a first visit offers no Continue',()=>{
    assert(!continueShown(page(storage())));
  }],
  ['starting a new game opens the map on 1-1 and saves it, with no twinkles',()=>{
    const s=storage(), g=page(s).api; begin(g);
    assert.strictEqual(g.G.state,'map'); assert.strictEqual(g.MAPST.at,0);
    assert.deepStrictEqual(core(saved(s)),{level:0,open:0,score:0,coins:0,lives:3,form:0});
    assert.strictEqual(saved(s).twinkles.length,g.LEVELS.length); assert(saved(s).twinkles.every(b=>b===0));
  }],
  ['clearing a level opens the next one and saves both, with the score, coins, lives and form',()=>{
    const s=storage(); clearLevel22(s);
    assert.deepStrictEqual(core(saved(s)),{level:6,open:7,score:1234,coins:7,lives:4,form:3});
  }],
  ['clearing a level again opens nothing new',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,6,9); g.levelClear();
    assert.strictEqual(saved(s).open,9);
  }],
  ['after a reload the title offers Continue at the marker Blorp stood on',()=>{
    const s=storage(); clearLevel22(s);
    const pg=page(s);
    assert(continueShown(pg),'Continue is not shown');
    assert.strictEqual(pg.els['btn-continue'].textContent,'Continue at 2-2');
  }],
  ['with a save, the main action on the title continues on the map and restores everything',()=>{
    const s=storage(); clearLevel22(s);
    const g=page(s).api; g.primaryAction();
    assert.deepStrictEqual({at:g.MAPST.at,open:g.G.open,score:g.G.score,coins:g.G.coins,lives:g.G.lives,form:g.player.form,state:g.G.state},
      {at:6,open:7,score:1234,coins:7,lives:4,form:3,state:'map'});
  }],
  ['a twinkle is saved the moment it is touched, and is still there after a reload',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,3);
    g.collectTwinkle(g.twinkles[1]);
    assert.strictEqual(saved(s).twinkles[3],2);
    g.collectTwinkle(g.twinkles[0]); assert.strictEqual(saved(s).twinkles[3],3);
    const h=page(s).api; h.primaryAction();
    assert.deepStrictEqual([h.twinkleHad(3,0),h.twinkleHad(3,1),h.twinkleHad(3,2),h.twinkleCount(3),h.twinkleTotal()],[1,1,0,2,2]);
    enter(h,3); assert.deepStrictEqual(h.twinkles.map(q=>q.had),[1,1,0],'a twinkle already found should show as found');
  }],
  ['a twinkle found before is not counted twice',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0);
    g.collectTwinkle(g.twinkles[2]); const score=g.G.score; g.afterDeath();
    assert.strictEqual(g.twinkles[2].had,1); g.collectTwinkle(g.twinkles[2]);
    assert.strictEqual(g.G.score,score); assert.strictEqual(g.twinkleTotal(),1);
  }],
  ['a new game forgets the twinkles of the last one',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0); g.collectTwinkle(g.twinkles[0]); g.levelClear();
    const h=page(s).api; begin(h);
    assert.strictEqual(h.twinkleTotal(),0); assert(saved(s).twinkles.every(b=>b===0));
  }],
  ['a save with no furthest level, or with twinkles that make no sense, is repaired',()=>{
    const s=storage(); plant(s,'{"level":7,"score":10,"coins":2,"lives":3,"form":1,"twinkles":[9,"x",-1,3.7,null,7]}');
    const pg=page(s); assert.strictEqual(pg.els['btn-continue'].textContent,'Continue at 2-3');
    const g=pg.api; g.primaryAction();
    assert.deepStrictEqual({at:g.MAPST.at,open:g.G.open,score:g.G.score,form:g.player.form,state:g.G.state},{at:7,open:7,score:10,form:1,state:'map'});
    assert.strictEqual(g.G.twinkles.length,g.LEVELS.length); assert(g.G.twinkles.every(b=>Number.isInteger(b)&&b>=0&&b<=7),'twinkles are not all whole numbers from 0 to 7: '+g.G.twinkles.slice(0,7));
    assert.strictEqual(g.G.twinkles[5],7);
  }],
  ['a save whose furthest opened level makes no sense falls back to the level Blorp stood on',()=>{
    for(const open of ['-1','99','"3"','2.5','4','null']){
      const s=storage(); plant(s,'{"level":5,"open":'+open+',"score":0,"coins":0,"lives":3,"form":0}');
      const g=page(s).api; g.primaryAction();
      assert.strictEqual(g.G.open,5,'for an opened level of '+open); assert.strictEqual(g.MAPST.at,5);
    }
  }],
  ['losing a life saves the lives that are left',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0); g.afterDeath();
    assert.strictEqual(saved(s).lives,2);
  }],
  ['game over keeps the map and the twinkles, and resets the rest',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,9,12); g.collectTwinkle(g.twinkles[0]);
    g.G.lives=1; g.G.score=500; g.G.coins=3; g.player.form=1; g.afterDeath();
    assert.strictEqual(g.G.state,'over');
    assert.deepStrictEqual(core(saved(s)),{level:9,open:12,score:0,coins:0,lives:3,form:0}); assert.strictEqual(saved(s).twinkles[9],1);
    g.primaryAction();
    assert.deepStrictEqual({state:g.G.state,at:g.MAPST.at,open:g.G.open,score:g.G.score,coins:g.G.coins,lives:g.G.lives,form:g.player.form,twinkles:g.twinkleTotal()},
      {state:'map',at:9,open:12,score:0,coins:0,lives:3,form:0,twinkles:1});
  }],
  ['a graphics setting chosen by hand is saved and comes back; Auto is not pinned',()=>{
    const s=storage(), g=page(s).api; begin(g);
    assert.strictEqual(saved(s).gfx,-1);
    enter(g,0); g.G.state='pause'; g.act('gfx'); assert.strictEqual(g.Q.auto,false);
    const level=g.Q.level; assert.strictEqual(saved(s).gfx,level);
    const h=page(s).api; assert.deepStrictEqual([h.Q.auto,h.Q.level],[false,level]);
  }],
  ['finishing the game keeps the save, with every level open',()=>{
    const s=storage(), g=page(s).api, last=g.LEVELS.length-1; begin(g); enter(g,last); g.showWin();
    assert.deepStrictEqual([saved(s).level,saved(s).open],[last,last+1]);
    const pg=page(s); assert(continueShown(pg),'Continue is not shown'); pg.api.primaryAction();
    assert.strictEqual(pg.api.G.state,'map'); assert.strictEqual(pg.api.mapMarkState(last),2);
  }],
  ['a damaged save is ignored',()=>{
    for(const bad of ['not json','null','[]','{"level":999}','{"level":-1}','{"level":"2"}','{"level":1.5}']){
      const s=storage(); plant(s,bad);
      const pg=page(s); assert(!continueShown(pg),'Continue shown for '+bad);
      pg.api.primaryAction(); assert.strictEqual(pg.api.G.state,'hero','the title did not go on to the hero screen for '+bad);
      pg.api.primaryAction(); assert.deepStrictEqual([pg.api.G.state,pg.api.MAPST.at,pg.api.G.open],['map',0,0],'did not start a new game for '+bad);
    }
  }],
  ['a new game asks who is playing; the hero chosen is saved, and comes back with Continue',()=>{
    const s=storage(), g=page(s).api; g.act('start');
    assert.strictEqual(g.G.state,'hero'); assert.strictEqual(s.map.size,0,'something was saved before a hero was chosen');
    g.chooseHero(2); assert.deepStrictEqual([g.G.state,g.G.hero,saved(s).hero],['map',2,2]);
    const h=page(s).api; assert.strictEqual(h.G.hero,2,'the title screen does not show the saved hero'); h.primaryAction();
    assert.deepStrictEqual([h.G.state,h.G.hero],['map',2]);
  }],
  ['on the hero screen the arrows move from card to card, Enter picks, and Escape goes back',()=>{
    const key=code=>({code,preventDefault(){}});
    const g=page(storage()).api; g.act('start'); assert.strictEqual(g.G.hero,0);
    g.keyDown(key('ArrowRight')); g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,2);
    g.keyDown(key('ArrowLeft')); assert.strictEqual(g.G.hero,1); g.keyDown(key('ArrowLeft')); g.keyDown(key('ArrowLeft')); assert.strictEqual(g.G.hero,3,'the cards do not wrap round');
    g.keyDown(key('Escape')); assert.deepStrictEqual([g.G.state,g.G.hero],['title',0],'Escape did not go back to the title with the hero as he was');
    g.act('start'); g.keyDown(key('ArrowRight')); g.keyDown(key('Enter')); assert.deepStrictEqual([g.G.state,g.G.hero],['map',1]);
  }],
  ['heroes can be swapped on the map, and only there; backing out keeps whoever was walking',()=>{
    const key=code=>({code,preventDefault(){}});
    const s=storage(), g=page(s).api; begin(g,0); g.G.open=3; g.mapPlace(2);
    g.keyDown(key('KeyC')); assert.strictEqual(g.G.state,'hero'); g.chooseHero(3);
    assert.deepStrictEqual([g.G.state,g.G.hero,g.MAPST.at,g.G.open,saved(s).hero],['map',3,2,3,3],'swapping moved the hero or lost the map');
    g.act('hero'); g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,0); g.keyDown(key('Escape')); assert.deepStrictEqual([g.G.state,g.G.hero],['map',3]);
    enter(g,2); g.G.state='play'; g.act('hero'); assert.strictEqual(g.G.state,'play','heroes can be swapped in the middle of a level');
    g.keyDown(key('KeyC')); assert.strictEqual(g.G.state,'play');
  }],
  ['a level remembers which heroes have cleared it, across swaps and reloads; a new game forgets',()=>{
    const s=storage(), g=page(s).api; begin(g,1); enter(g,0); g.levelClear();
    assert.deepStrictEqual([g.doneBy(0,0),g.doneBy(0,1),g.doneBy(0,2),g.doneBy(0,3),saved(s).done[0]],[0,1,0,0,2]);
    g.act('map'); g.MAPST.reveal=null; g.act('hero'); g.chooseHero(3); g.mapPlace(0); enter(g,0,1); g.levelClear();
    assert.deepStrictEqual([saved(s).done[0],saved(s).done[1]],[10,0]);
    const h=page(s).api; h.primaryAction(); assert.deepStrictEqual([h.doneBy(0,1),h.doneBy(0,3),h.doneBy(0,0),h.doneBy(1,3)],[1,1,0,0]);
    const n=page(s).api; begin(n,0); assert(saved(s).done.every(b=>b===0),'a new game kept the old game\'s clears');
  }],
  ['a save with a hero or clears that make no sense is repaired',()=>{
    for(const hero of ['9','-1','"2"','1.5','null']){
      const s=storage(); plant(s,'{"level":2,"open":4,"score":0,"coins":0,"lives":3,"form":0,"hero":'+hero+',"done":[99,"x",-3,2.5]}');
      const g=page(s).api; g.primaryAction();
      assert.deepStrictEqual([g.G.state,g.G.hero],['map',0],'for a hero of '+hero);
      assert.strictEqual(g.G.done.length,g.LEVELS.length); assert(g.G.done.every(b=>Number.isInteger(b)&&b>=0&&b<=15),'clears are not all whole numbers from 0 to 15: '+g.G.done.slice(0,5));
    }
    const s=storage(); plant(s,'{"level":2,"open":4,"score":0,"coins":0,"lives":3,"form":5}');
    const g=page(s).api; g.primaryAction(); assert.deepStrictEqual([g.G.hero,g.player.form,g.G.done.length],[0,5,g.LEVELS.length],'a save from before there were heroes');
  }],
  ['a browser that blocks storage still plays',()=>{
    const boom=()=>{ throw new Error('storage is blocked'); };
    for(const s of [{getItem:boom,setItem:boom,removeItem:boom},undefined]){
      const g=page(s).api; begin(g); assert.strictEqual(g.G.state,'map');
      enter(g,0); assert.strictEqual(g.G.state,'card');
      g.collectTwinkle(g.twinkles[0]); assert.strictEqual(g.twinkleTotal(),1);
      g.levelClear(); g.act('map'); assert.strictEqual(g.G.open,1);
      g.G.lives=1; g.MAPST.reveal=null; enter(g,0,1); g.afterDeath(); g.act('map'); g.showWin();
    }
  }]
];

let bad=0;
for(const [name,run] of checks){
  try{ run(); console.log('ok   '+name); }
  catch(e){ bad++; console.log('FAIL '+name+'\n       '+String(e.message).split('\n')[0]); }
}
console.log(bad?bad+' of '+checks.length+' checks failed':'all '+checks.length+' checks pass');
process.exit(bad?1:0);
