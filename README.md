# Blorp's Big Romp 4

A voxel platformer with a 2.5D side-scrolling view, built with [three.js](https://threejs.org/), and the fourth of Blorp's romps, after [Blorp's Big Romp](https://github.com/glennbacon/blorps-big-romp), [Blorp's Big Romp 2](https://github.com/glennbacon/blorps-big-romp2) and [Blorp's Big Romp 3](https://github.com/glennbacon/blorps-big-romp3). Madam Magpie has pinched every star out of the night sky to line her nest. Blorp, a one-eyed teal monster, and three friends who each have a trick of their own cross twelve worlds and sixty levels to bring them home: three twinkles are hidden in every level, 180 in all.

**[Play it in your browser](https://glennbacon.github.io/arcade/blorps-big-romp-4/)**

![The title screen, the four heroes to choose from, Tumble on a rail cart in Whistlestop Canyon, Pip in the frost form on Glacier Glide, Pogo facing Madam Magpie, and the world map](screenshot.png)

It is one of the games in [Glenn Bacon's arcade](https://glennbacon.github.io/arcade/), next to the first three.

The whole game is one HTML file. There are no image or sound files: every model is built in code from boxes, every texture is drawn on a 16×16 canvas, and all music and sound effects are synthesized with the Web Audio API.

## Play

Play online at <https://glennbacon.github.io/arcade/blorps-big-romp-4/>.

To run it from a copy of this repository, open `index.html` in a current version of Chrome, Safari, Firefox or Edge. Nothing needs installing. An internet connection is needed either way because three.js and the fonts load from CDNs.

## The heroes

A new game begins by asking who is playing, and on the map the hero can be swapped at any time (**H** or **C**, or the button with the hero's face). All four walk, run, jump, kick off walls, pound, swim and use power-ups alike, so any of them can finish any level and find every twinkle. Each has one move more:

| Hero | Move | How |
| --- | --- | --- |
| **Blorp**, teal, one eye | **Wall scramble.** He kicks his way up a single wall, as high as it goes, and slides down walls slowly | Keep pushing at the wall and jump, again and again |
| **Pip**, a yellow fledgling | **Flutter.** At the top of a jump, or in a fall, she hangs in the air and drifts a long way | Hold jump |
| **Pogo**, pink, long ears, a spring for a tail | **Double jump.** A second jump in mid-air | Jump again |
| **Tumble**, violet, in a banded shell | **Roll.** He rolls up and bowls through monsters, bricks and cracked blocks, and under roofs too low to walk under. A jump out of a roll is a long one | Press down while running |

The map remembers which heroes have cleared each level: four pips beside the level's name, one in each hero's colour.

## Controls

In a level:

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | Arrow keys or A / D | Arrow pads |
| Jump (hold to go higher), swim, kick off a wall, flutter, double jump | Space, Up, W or Z | A |
| Run; spit fire in fire form; dash in sun form; throw a snowball in frost form | Shift or X | B |
| Ground pound (in the air), go down a pipe, sink faster, roll | Down or S | ▼ |
| Pause | P or Esc | Pause button |
| Sound on/off | M | Sound button |

On the map:

| Action | Keyboard | Touch |
| --- | --- | --- |
| Walk along the path | Arrow keys or W A S D | Four-way pad |
| Walk faster | Shift or X | B |
| Play the level the hero stands on | Space, Enter, Z or K | A |
| Swap hero | H or C | The button with the hero's face |
| Sound on/off | M | Sound button |

On a phone held upright the game sits above a handheld-style control deck. In landscape the controls float over the bottom corners, and in a level the view rides up so the ground the hero walks on stays above them.

## What is new since the third game

**Four heroes**, as above. Every level is built so that all of them can finish it, and so that each of them finds something in it that the others cannot reach.

**Power-ups**

- The muffin (big), chili (fire spit), candyfloss (fluff: a second jump and a glide), sunbloom (sun: a dash), star jelly and the heart are as before.
- **Frostberry** gives the frost form. The run button throws a snowball, and the monster it hits is a block of ice for seven seconds: harmless, and a ledge to stand on, even in mid-air. Anything that bumps the block from the side or from below, or pounds it, smashes it. In the frost form ice is not slippery.

**Twinkles**

Every level hides three. One is usually in plain sight, one takes a trick, and one is tucked away. A twinkle is kept the moment it is touched, even if the hero then loses a life. The map shows how many each level has given up.

**Things in the levels**

New: rail carts that set off when they are stepped on; bubble lifts; pairs of scales, where one pan sinks as the other rises; keys, and the lock blocks they open; cracked blocks, which only a ground pound, a roll, a dash or a blast will break; boost pads that fire whoever steps on them along the ground; and flocks of kites to bounce across on. Back from before: bouncy blocks, sticky blocks, geysers, lasers, chutes and rollers, swinging ledges, red and blue blocks on a switch or a beat, rising tides, dark levels, crumbling blocks, conveyor belts, launch pods, falling and circling ledges, updrafts, flame jets, cannons, hint signs and secret rooms.

**Monsters**

New: Copycat, who jumps whenever the hero does; Skitter, who walks all the way round whatever he is standing on; Volt, a battery who cannot be touched while he crackles; Flinger and his boomerang; Whirl, a whirlwind that means no harm and throws heroes into the air; Dugg the mole, who comes up to lob a clod; Springle, who cannot be squashed and bounces whoever tries; Inky the squid; and kites. Most of the first three games' monsters are back as well, many in a new body for the world they turn up in.

Every world has creatures nobody else has: Hopsy the grasshopper on the prairie; Tin Tommies and clockwork Whizzers in the toybox; the Squatter, a hermit crab whose shell is a springboard, and Old Soak the fading pirate in the bay; the origami Hopper among the paper peaks; Squeakers, Slicks and Grumbletaps at the springs; Trudge the snail, the greenfly and Podge the pea-pod up the beanstalk; the Rattler in the canyon; Belly Floppers, Snowbowlers and Flurries on the glacier; the Rivet Rat, Torchbot and Magnet Mag in the scrapheap; Sir Clank, the Spitting Image and the Urnie in the museum; the Inchsock, the Dust Bunny and the Rouser in the pillow fort; and the magpie's own Pinchers and Snatchers.

**Bosses**

Major Windup in the toybox, Crumple the paper dragon among the peaks, Colonel Munch at the top of the beanstalk, Big Brrr on the glacier, Rex Rattle in the museum, and Madam Magpie on her heap of stolen things. Each takes stomps: three, three, four, four, four and six. When the last of them falls, the stars go home.

**Worlds**

1. **Pinwheel Prairie**: windy grassland, windmills and kites, and the place to learn the moves, old and new.
2. **Toybox Tumble**: a playroom at toy height, with a wooden railway, marble runs and a ball pit.
3. **Barnacle Bay**: a pirate cove of jetties, wrecks and locked treasure, and a tide that rises.
4. **Papercraft Peaks**: everything cut and folded from paper, with ink in the pits.
5. **Soapsud Springs**: bath time among the hot springs: bubble lifts, soapy floors and rubber ducks.
6. **Beanstalk Heights**: a giant's kitchen garden, and the long climb up the beanstalk.
7. **Whistlestop Canyon**: a desert railway, most of it ridden on rail carts.
8. **Glacier Glide**: ice underfoot, the northern lights overhead, and the frost form's home ground.
9. **Scrapheap Shuffle**: a junkyard at dusk, all belts, lasers and switches.
10. **Midnight Museum**: a museum after closing, in the dark.
11. **Pillow Fort Peaks**: bedtime, and then the dream, where gravity goes soft.
12. **The Glitter Roost**: the magpie's nest of stolen shiny things, under a sky with no stars in it.

**Sound**

Every tune is new, on the third game's sequencer: tracks of notes and chords, a filter on each instrument that can pluck or swell, a room to play in, and instruments placed from left to right. Effects come from the side of the screen they happen on, and every world has small sounds of its own under the music.

## Saved progress

The game remembers, in the browser's local storage, how far the path is open, which marker the hero stands on, who the hero is, the score, coins, lives and power-up, every twinkle found, which heroes have cleared each level, and the graphics setting if one was chosen by hand. The title screen then offers **Continue**. Game over resets the score, coins, lives and power-up but not the map, the twinkles or the heroes' clears. If the browser blocks storage, the game still plays but forgets where you were.

## Physics

Walking, running, skidding and jumping use the NES Super Mario Bros. speeds and gravities, converted from pixels per frame to tiles per second, with the first game's slightly stronger jump (about 4.2 tiles standing, 5 running) and its jump buffering and ledge forgiveness. The simulation runs at a fixed 120 steps per second, independent of frame rate. The four heroes share all of it; their special moves are added on top.

## Project layout

| Path | What it holds |
| --- | --- |
| `index.html` | The built, playable game |
| `src/head.html` | Page markup, styles, HUD, screens and touch deck |
| `src/a_art.js` | Voxel geometry builder, materials, pixel textures, the four heroes and every shared model |
| `src/b_levels.js` | Tile types, the level builder, and the list of worlds |
| `src/c_audio.js` | Sound effects, the sequencer, and the tunes every world shares |
| `src/d_render.js` | Renderer, lights, shadows, the sky, quality settings and post-processing |
| `src/e_world.js` | Terrain mesher, water and its mirror, the scenery framework, the heroes' rig and the level camera |
| `src/e2_fx.js` | Flying bits, weather, rings and pop-ups |
| `src/f_play.js` | The heroes, player physics, blocks, power-ups, pipes, ledges and everything else that moves by rule |
| `src/g_enemies.js` | Every shared monster, freezing, and what bosses have in common |
| `src/worlds/` | One file per world: its tune, its looks, its scenery, its five levels, its boss if it has one, and its island on the map |
| `src/m_map.js` | The world map's islands, its route, and the rules of what is open and of walking |
| `src/n_mapview.js` | Drawing the world map |
| `src/z_flow.js` | Level loading, animation, screens, choosing a hero, saving, input and the main loop |
| `src/tail.html` | Closing markup |
| `build.sh` | Joins the pieces in `src/` into `index.html` |
| `screenshot.png` | The picture at the top of this page |
| `tools/` | Checks that run in Node, and a camera (see below) |

## Build

```bash
./build.sh
```

This needs only bash. If Node.js is installed, the script also checks the game script for syntax errors and for two things in different files that have been given the same name.

## Checks

```bash
node tools/check-levels.js              # every level and every twinkle; add --jobs 4 to use four processes
node tools/check-levels.js 4-2          # one level
node tools/check-levels.js --quick 4-2  # the way to the flag only, not the twinkles
node tools/check-levels.js --map 4-2    # print a level as text
node tools/check-levels.js --hero 2 4-2 # as one hero (0 Blorp, 1 Pip, 2 Pogo, 3 Tumble), special move and all
node tools/check-map.js                 # the world map: its route, walking, opening levels, controls
node tools/check-map.js --map           # print the islands as text
node tools/check-save.js                # saved progress, twinkles, heroes and Continue
node tools/check-heroes.js              # the four heroes' own moves and the frost form, in numbers
node tools/check-audio.js               # every sound effect and every tune
```

These need Node.js and nothing else. The level check loads the game code from `src/` with the 3D and page layers stubbed out, then has a search bot play each level with the real rules until it reaches the flag or beats the boss. The bot plays as nobody in particular: it has the moves the four heroes share and none of their special ones, so a level it can finish, any of them can. Each level is played small and big (big, the bot must not get hurt), and the bot jumps 5% lower than a player can. It then goes after each of the three twinkles. It also reports common slips, such as a monster placed in mid-air, a pipe that leads nowhere, a key with no lock, a roof low enough to hit when jumping for the flag, or a tree standing in front of the checkpoint flag. Run it after editing a level.

The map check proves there is one marker per level, that the path moves one cell at a time, never climbs more than one step, never crosses or runs alongside itself and is never hidden by the ground, and then drives the real walking rules, the flow between map and levels, and the map's keys and touch pad. The save check starts the game the way a page load does, with a stand-in for the browser's storage, and checks what is saved at each point, what the title screen offers afterwards, and that heroes are chosen, swapped and remembered as they should be. The heroes check builds a bare level of its own and measures each hero's move: how high Blorp gets up a lone wall, how far Pip's flutter carries her, how high Pogo's second jump goes, what Tumble's roll breaks and fits under; and that a snowball makes a ledge of a monster. The audio check calls every effect and plays every tune twice through against a strict stand-in for Web Audio.

To look at a level without playing to it, there is a camera. It needs [Playwright](https://playwright.dev/) (`npm i playwright`), which nothing else here does:

```bash
node tools/shot.js out.png 3-2                # the start of level 3-2
node tools/shot.js out.png 3-2 120 2          # the hero put at x 120, y 2
node tools/shot.js out- 3-2 20,2 80,2 140,6   # several places: out-0.png, out-1.png, out-2.png
node tools/shot.js out.png map 12 --zoom 2    # the map, the hero on marker 12, from further off
node tools/shot.js out.png 3-2 60 2 --hero 3 --form 5   # as Tumble (0 Blorp, 1 Pip, 2 Pogo, 3 Tumble) in the frost form (0 small, 1 big, 2 fire, 3 fluff, 4 sun, 5 frost)
node tools/shot.js out.png heroes             # the screen where a hero is chosen
```

Where the network cannot reach the CDN that three.js loads from, set `THREE_JS` to a local copy of `three.min.js` (r128).

## Making levels

A level is a function that builds itself with a small builder and returns `B.L`. Coordinates are in tiles; the walking surface is at `y = 2` (ground fills rows 0 and 1), and a level is 16 tiles tall unless it asks for more.

```js
function w1l9(){
  const B=LevelBuilder(204,'prairie');   // width in tiles, theme, and optionally height (default 16)
  B.ground(0,44).ground(48,203)         // ground from column 0 to 44, a gap, and on to the end
   .row(21,5,'B?BMB')                   // a row of blocks starting at column 21, height 5
   .pipe(31,2,true)                     // a pipe two tiles tall; true adds a Chomper
   .enemy('blob',27)                    // a monster standing on the ground at column 27
   .enemy('puff',40,6,{rx:3})           // one in the air at height 6, with options
   .cart(46,2,3,[[12,0],[6,3]])         // a rail cart: 12 tiles along, then 6 along and 3 up
   .key(52,6).locks(58,2,58,5)          // a key, and a gate of lock blocks it opens
   .plat(60,4,3,'x',5,1.3)              // a ledge 3 wide that slides 5 tiles along x
   .water(70,2,90,5)                    // a pool: both corners, in tiles
   .twinkle(80,3).twinkle(120,9).twinkle(150,4,'sun')
   .checkpoint(100)
   .goal(190);                          // the flag; a boss level ends with .boss(...) instead
  return B.L;
}
```

Characters for `row`:

| Char | Tile | Char | Tile |
| --- | --- | --- | --- |
| `B` | Brick | `m` | Brick holding many coins |
| `?` | Coin block | `s` | Brick holding a star |
| `M` | Power-up block (muffin, then chili) | `I` | Hidden block with a life |
| `F` | Power-up block (muffin, then candyfloss) | `i` | Hidden block with a coin |
| `O` | Power-up block (muffin, then sunbloom) | `H` | Hard block |
| `N` | Power-up block (muffin, then frostberry) | `D` | Lock block |
| `%` | Cracked block | `{` `}` | Boost pad, left and right |
| `S` | Star block | `=` | One-way ledge |
| `L` | Life block | `^` | Spikes |
| `C` | Coin | `K` | Crumbling block |
| `#` | Ice | `<` `>` | Conveyor belt, left and right |
| `X` | Toggle switch | `J` | Bouncy block |
| `R` | Red block (solid until the switch is hit) | `Y` | Sticky block |
| `U` | Blue block (solid after) | | |

Only ground, hard block, ice, belts, boost pads, sticky and bouncy blocks may sit in the two rows under the walking surface (rows 0 and 1), with a one-way ledge or a crumbling block allowed in row 1. A red or blue bridge over a pit therefore goes at row 2 or higher. The level check says so if anything else is down there.

Everything the builder can do:

| Call | What it makes |
| --- | --- |
| `fill(x0,y0,x1,y1,TILE)` / `clear(x0,y0,x1,y1)` | A box of one tile (`GROUND`, `HARD`, `BRICK`, `ICE`, `BOUNCE`, `STICKY`, ...) or of nothing |
| `ground(x0,x1,h)` | Ground from row 0 up, `h` rows tall (default 2) |
| `ice(x0,x1,y)` | A strip of ice; with no `y`, the top row of ordinary ground |
| `row(x,y,'...')` | A row of tiles from the table above |
| `coins(x,y,n)` `coinCol(x,y,n)` `coinBox(x0,y0,x1,y1)` `arc(x,y,n)` | Coins in a row, a column, a block, and an arch for a jump |
| `stairs(x,n,dir,base)` | `n` steps of hard block, rising to the right (`dir` 1) or the left (-1) |
| `pipe(x,h,chomper,base)` | A pipe two tiles wide |
| `warp(x,h,tag,oneWay,base)` | A pipe the hero can go down. Two warps with the same tag are the two ends; `oneWay` makes this end an exit only |
| `room(x0,x1,y0,y1,bonus)` | A part of the level the camera stays inside. The first room is where the level starts. Put a secret room beyond the hut, walled in, and reach it by a warp |
| `enemy(type,x,y,opts)` | A monster. `y` defaults to the ground |
| `plat(x,y,w,axis,range,speed,phase)` | A moving ledge: axis `'x'` or `'y'` slides, `'c'` circles at radius `range`, `'s'` swings on a rope `range` tiles long hung straight above where it is put (it swings about 0.8 of that to either side) |
| `fall(x,y,w)` | A ledge that drops away a moment after the hero lands on it |
| `cart(x,y,w,path,speed)` | A rail cart `w` wide whose top is at row `y`. It waits until someone steps on, then runs along `path`, a list of legs `[dx,dy]`, each from the end of the one before (no leg steeper than 45 degrees), at `speed` tiles a second (default 4.5). At the far end it stops; two seconds after it is left it runs home. A jump made from a moving cart keeps the cart's pace, so a hop straight up comes down on it again. Put its start flush with the ground it is boarded from, over the gap it crosses |
| `bubbles(x,y,rise,speed,gap)` | A bubble lift at columns `x` and `x+1`: bubbles rise from row `y` for `rise` tiles and pop, one every `gap` tiles (default 4.5), at `speed` tiles a second (default 1.7). A bubble is a ledge two tiles wide; ride it up and step off before the top |
| `scales(x1,y1,x2,y2,w,range)` | A pair of scales: two ledges `w` wide on one rope. The one stood on sinks at 2.3 tiles a second and the other rises by as much, up to `range` tiles (default 3); left alone they drift level. Jump from the sinking one to the risen one to gain height |
| `spring(x,y)` | A springshroom |
| `bounce(x0,x1,y)` | A run of bouncy blocks (the same as `J` in a row). A landing bounces about 4 tiles; with jump held, about 9; from a ground pound, about 13 |
| `sticky(x0,y0,x1,y1)` | A box of sticky blocks (the same as `Y`). Walking on them is slow and jumps from them are low (about 2 tiles). Sliding down a sticky wall, the hero all but stops, so kicking up between two of them, or up one and a plain wall, is easy |
| `pod(x,y,angle,power)` | A launch pod, aimed `angle` degrees from straight up, firing at `power` tiles a second (24 goes about ten tiles up) |
| `wind(x0,y0,x1,y1,ax,ay)` | Moving air, as a push in tiles per second squared. About 110 upward lifts anyone; 60 lifts only a glider |
| `geyser(x,y,h,period,phase)` | A spout on the floor at row `y` that throws up a column `h` tiles high for about half of every `period` seconds (default 4.5). It hurts nobody: it carries the hero to its top and holds him there, and he can jump from it |
| `jet(x,y,len,period,phase)` | A flame jet standing on the floor at row `y` |
| `laser(x,y,dir,len,period,phase,opts)` | A block at (x,y) whose beam runs `dir` (`'l'`, `'r'`, `'u'`, `'d'`) for up to `len` tiles or until something solid. It is on for half of every `period` seconds, after a flicker of warning; a period of 0 never goes off. `opts`: `duty` (the share of the time it is on), `sw:'red'` or `'blue'` (on by turns with the blocks of that colour instead), `col` |
| `cannon(x,y,period,phase)` | A block that fires rockets toward the hero |
| `chute(x,y,period,dir,phase)` | A hatch at (x,y) that lets a roller out every `period` seconds, rolling `dir` (-1 left, 1 right). Rollers roll off ledges, bounce down steps, and break on the first wall. A roller's top is safe to bounce on |
| `firebar(x,y,n,speed,phase)` | A spinning chain of embers around a hard block |
| `spikes(x0,x1,y)` | Spikes |
| `key(x,y)` | A key. Whoever carries one opens the first lock block he touches |
| `locks(x0,y0,x1,y1)` | A box of lock blocks (the same as `D` in a row). One key opens every lock block joined to the one touched. Put hard block above a locked gate if it is not to be jumped |
| `cracked(x0,y0,x1,y1)` | A box of cracked blocks (the same as `%`). A ground pound breaks them from above, at any size; a roll, a dash or a blast breaks them from the side. A head from below does nothing. So a cracked floor is a way down for everyone, and a cracked wall is a door for Tumble, for the sun form, and for anyone with a Fizzle to kick |
| `boost(x0,x1,dir,y)` | Boost pads in the floor from `x0` to `x1` at row `y` (the top row of the ground unless said), shooting `dir` (-1 left, 1 right). Whoever steps on one is going 15 tiles a second; a jump made at that speed carries about 12 tiles |
| `flock(x0,x1,y,period,dir,amp,phase)` | Kites: every `period` seconds (default 2.2) one flies in at height `y` from the end of the stretch `x0`..`x1` that `dir` points away from (-1 flies leftward), bobbing `amp` tiles (default 0.8), at 3.2 tiles a second. A kite is good for one bounce of about 5 tiles, whether or not jump is held |
| `water(x0,y0,x1,y1)` | A box of water to swim in |
| `liquid(y)` | Where the stuff in the pits stands (default 1.3) |
| `rise(speed,to,delay)` | The stuff in the pits rises: `speed` tiles a second, up to row `to`, starting `delay` seconds in. For climbs; make the level tall |
| `beat(period)` | The red and blue blocks change over by themselves every `period` seconds, with three ticks of warning |
| `conveyor(x0,x1,y,dir)` | A belt |
| `sign(x,text,y)` | A hint sign. `{jump}`, `{run}` and `{down}` become the right key or button names |
| `twinkle(x,y,needs)` | One of the three twinkles. `needs` is `'fluff'`, `'fire'`, `'sun'` or `'frost'` if it cannot be reached without that form; the level check then goes after it in that form |
| `checkpoint(x,y)` `start(x,y)` `goal(x,y)` | The halfway flag, where the hero begins, and the flagpole (on the ground unless `y` says higher; it needs 18 tiles of floor after it) |
| `boss(x,x0,x1,hp,kind)` | A boss and the stretch it may move in (see below). A stomp takes 3 hit points, a fireball or a snowball 1 |
| `look(i)` | Use another of the theme's looks than the one that goes with the level's number |
| `set(key,value)` | Leave a note on the level. `set('dark',0.7)` makes it a dark level (0 to about 0.85), `set('lightR',5)` is how far the hero's own light reaches in it; anything else is for the theme's scenery, read there as `S.L[key]` |

Monster types and their options:

| Type | Options | Notes |
| --- | --- | --- |
| `blob` `spikit` `shellby` `boing` `prickle` `fizzle` `rammy` `snippy` | | Walkers from the first two games; stand them on something. A Spikit cannot be stomped; a Shellby leaves a shell to kick; a Boing hops at the hero; a Prickle lobs seeds; a Fizzle is a bomb once stomped; a Rammy charges |
| `gloop` | | A slow walker that turns back at ledges. Stomped, it becomes two small quick ones |
| `bones` | | Walks its beat, turning at ledges. A stomp only knocks it down for a few seconds |
| `stack` | | Three high. Each stomp takes the top one off |
| `mimic` | | Sits like a block until the hero is near, then hops after him |
| `ribbit` | | Sits. When the hero is within about 5 tiles on its level it croaks, and half a second later its tongue goes out 3.6 tiles and back, low enough to jump |
| `batty` | `rx` `ry` `sp` | Flies a figure of eight that wide and tall |
| `puff` | `rx` | Floats at its height and drifts after the hero up to `rx` tiles either way. Good to bounce off |
| `buzz` | | Hovers. When the hero is below and within 6 tiles it shivers, dives straight at where he was, and flies home |
| `swoop` | `span` `dir` | Perches in the air. When the hero is under its beat it swoops down to his height across `span` tiles (default 10, to the left unless `dir` is 1), and perches at the far end to come back |
| `drone` | `ry` | Hovers, keeps level with the hero within `ry` tiles of its height, bleeps three times and shoots straight across |
| `wisp` | `rx` `ry` `sp` `phase` | Circles its spot for ever, and lights the dark. Only a star or a dash puts it out |
| `saw` | `rx` `ry` `sp` `phase` | Slides to and fro along a line from where it is put to `rx`, `ry` away. Not to be touched |
| `balloon` | `col` | Harmless. Good for one bounce, pops, and comes back three seconds later |
| `shade` | `until` | the hero's shadow: it appears where he was 1.6 seconds ago and follows his every step until he is past x `until` |
| `chomper` | | Use `pipe(x,h,true)` |
| `icicle` | | Needs a solid tile directly above |
| `jelly` | `ry` `rx` `sp` | Must be in water. Bobs `ry` up and down from where it is put |
| `puffer` | `rx` `sp` | Must be in water. Swims `rx` either way |
| `snapper` `ember` | `rise` `gap` `phase` | Leaps `rise` tiles above where it is put, every `gap` seconds. Put it over a pit, at `y` 2 |
| `ghost` | | Floats through walls, and only moves while the hero's back is turned |
| `clonk` | | Put it in the air; it drops to the floor when the hero walks under, and climbs back. Its top is safe |
| `zappy` | `rx` | Hovers at its height, follows the hero up to `rx` tiles either way, and drops bolts |
| `copycat` | | Walks its beat, turning at ledges, and jumps whenever the hero jumps |
| `skitter` | `ccw` `leash` `sp` | Walks all the way round whatever it is put next to: top, sides and underneath. Put it on a tile beside something solid, best a block in mid-air. Cannot be stomped. It turns back `leash` tiles from home (default 7) |
| `volt` | `phase` | Walks its beat. For the second half of every three seconds it crackles and cannot be touched at all; it flickers first. It lights the dark |
| `flinger` | | Stands still and throws a boomerang, which goes out up to 8.5 tiles at the height he threw it and comes back a little lower. The boomerang cannot be hurt |
| `whirl` | `rx` `sp` `phase` `power` | A whirlwind that wanders `rx` tiles either way (default 3). Harmless: it throws whoever touches it about 7 tiles up (`power` 20; 24 is about 10 tiles) |
| `dugg` | | A mole in a heap of earth. When the hero is between 1.6 and 8 tiles away it comes up, lobs a clod, and goes down. Only up can it be touched or stomped |
| `springle` | | A spring with a face. It cannot be squashed: landing on it throws the hero about 12 tiles up. Its sides hurt; a pound's shock, fire or frost deal with it |
| `inky` | | Must be in water. Hangs there and, every so often, jets at the hero |

Kites come from `flock`, and boomerangs from Flingers. Every monster can be frozen by a snowball except bosses and whatever is `heavy` or `glowing` (wisps, embers, saws, rollers, clonks, ghosts, balloons, whirls, kites, boomerangs).

Bosses, for `boss(x,x0,x1,hp,kind)`. An arena is flat floor from `x0` to `x1`, at least 24 tiles of it, with a wall at each end that reaches the top of the level (Blorp can climb any wall that stops short) and nothing overhead for 10 tiles. With walls like that the way in is a pipe that drops the hero inside (a room of its own: see `warp` and `room`), or a gate in the wall open at floor level. The level has no flag; the fight starts when the hero is 6 tiles from `x0`.

| Kind | Hit points | How it fights |
| --- | --- | --- |
| `windup` Major Windup | 9 | Marches at the hero stamping (with shockwaves once he is angry) and fires corks along the floor, which must be jumped. After every second volley his spring runs down and he topples onto his face: stomp him then |
| `crumple` Crumple | 9 | Hovers out of reach spitting balls of paper, then swoops the length of the arena, low (jump him) and high (stay down) by turns. After the last swoop of a round he lands and lies unfolded: stomp him then |
| `munch` Colonel Munch | 12 | Humps toward the hero, too spiky to touch anywhere along his length, spits balls of chewed leaf, then rears up and crashes down, sending a shockwave both ways. After the crash his head lies on the floor seeing stars: stomp it |
| `brrr` Big Brrr | 12 | Lobs huge snowballs in high arcs, belly-slides the length of the arena (jump him), then beats the ice so that icicles fall where the sparkles show. After that he sits down out of breath: stomp him then |
| `rex` Rex Rattle | 12 | Stamps after the hero (with shockwaves once he is angry), roars, then charges the wall with his head down, to be jumped. He hits it and falls to pieces: stomp the skull where it lies |
| `magpie` Madam Magpie | 18 | Circles overhead dropping stolen trinkets, then dives in a long swoop that skims the floor and must be jumped; later she also darkens the arena, and later still brings down a row of crowns with gaps to stand in. After every swoop she lands to preen: stomp her then. When she falls, the stars come back |

A boss lives in the file of the world it guards, and is made with `defBoss(kind, name, line, K)`: its name for the boss bar, what the clear screen says once it is beaten, and what `defEnemy` takes (see below). The ones here are the examples to copy.

What every hero can do, for judging a jump: about 4 tiles up from a standstill and 5 from a run; a gap of 4 tiles at a walk and 6 at a run, comfortably. A wall kick gains about 4 tiles a kick between walls 2 to 5 apart. A spring throws them about 8 tiles up. The fluff form's second jump adds about 3.5. The dash carries them about 3.4 tiles level, and can follow a jump. A world with `grav` below 1 makes everything go further.

**Levels are for all four heroes.** The way to the flag, and to each twinkle, must need nothing but those shared moves (and, for a twinkle marked with `needs`, that form): the level check plays with nobody's special move, so what it can do, anyone can. On top of that, each hero can do one thing more, and a good level leaves something lying about for each of them, a string of coins, a life, a short cut, never a twinkle:

| Hero | The move | What to leave for it |
| --- | --- | --- |
| Blorp | Scrambles up a single wall, about 2 tiles a kick, as high as the wall goes; slides down walls slowly | A ledge on top of a tall wall or pillar with nothing opposite to kick off |
| Pip | Holding jump at the top of a jump, she hangs for 0.6 s: about 13 tiles from a running jump instead of 8 | Coins far out over a pit; a ledge across a gap too wide to jump |
| Pogo | A second jump in mid-air: about 7.5 tiles up in all | A ledge 6 or 7 tiles up with no way to it |
| Tumble | Rolls: through bricks and cracked blocks from the side at any size, under roofs one tile high even when big, and over most monsters | A cracked wall with something behind it; a tunnel one tile high |

No wall that is meant to keep anyone out may stop short of the top of the level, because Blorp will climb it: run it to the top row (a wall of ground or hard block that reaches the top row carries on upward for ever).

For poking at a running game, the browser console has a `__romp` object: `__romp.load(7)` jumps to a level (levels count from 0, so 7 is level 2-3), `__romp.tp(x, y)` moves the hero, `__romp.hero(2)` swaps hero, `__romp.form(4)` changes the form (0 to 5), and `__romp.quality(0..2)` sets the graphics. Adding `?q=2` to the address forces full graphics.

## Making a world

Each file in `src/worlds/` holds one world: its tune, a theme, the functions that build its five levels, and one call that lists them and says how its island on the map is drawn. The files are joined in the order of their names. Everything in every file shares one scope, so a name used at the top of one file must not be used at the top of another: `build.sh` says so if it is.

```js
/* @song */
SONGS.prairie=(()=>{ ... return song({key:'G major',bpm:122}, [instrument, track], ...); })();
/* @endsong */

THEMES.prairie={ music:'prairie', air:'birds',
  sky:['#4f9ff0','#b9e0ff','#ffe6ef'],   // top, middle and horizon colours of the sky; skyMid is where the middle sits
  fog:0xf2deee, fogNear:18, fogFar:150,  // haze, and how far behind the lane it starts and ends
  hemiSky:0xffffff, hemiGround:0xe2c8d6, hemiI:0.62, sunI:0.7, sunCol:0xfff1dc, sunDir:[-0.45,0.76,0.5],
  top:..., topS:[...], dirt:..., dirtS:[...], cap:..., capL:..., capD:...,   // ground: its top, its earth and the lip between
  brick:[...], hard:[...], pipe:[...], semi:'bamboo', plat:[...],            // blocks, pipes, one-way ledges, moving ledges
  back:-6,                               // how far back the ground runs before the far scenery (default -2.5)
  fringe:[...],                          // colours of grass along the ground's front lip, if any
  liquid:{kind:'water',a:...,b:...,op:0.8,far:70},   // what stands in the pits. 'water' can be swum in, 'void' is nothing at all, anything else is deadly
  looks:[null,{...},{...},{...},{...}],  // what to change for levels 2 to 5: usually sky, fog and light
  scenery(S,R){ ... },                   // the far view
  decor(S,D,R){ ... }                    // what stands on each tile of open ground
};
defWorld({name:'Pinwheel Prairie',theme:'prairie',levels:[w1l1,w1l2,w1l3,w1l4,w1l5],map:{...}});
```

`src/worlds/w01_prairie.js` is the one to read first.

**More a theme can say.** All are optional, and any can be changed by a look.

| Key | What it does |
| --- | --- |
| `air` | The small sounds under the music: `'birds'`, `'crickets'`, `'frogs'`, `'drips'`, `'wind'`, `'rain'`, `'crowd'`, `'hum'`, `'bubbles'`, `'embers'`, `'bells'` |
| `glowCol` `sunGlow` | The colour and strength of the glow in the sky round the sun or moon |
| `disc` `discX` | `[face, rays, ink]` colours for `skyDisc`, and where across the screen it hangs (1 is right of centre, -1 left) |
| `stars` `shoot` | Stars, 0 to 1; and with `shoot:1`, one falls now and then |
| `band` | A colour for a ribbon of northern lights |
| `cloud` `cloudCol` `cloudShade` `cloudY` | Two decks of pixel cloud drawn in the sky itself: how much (0 to 1), their lit and shaded colours, and how high (0 to 1 up the screen, default 0.62) |
| `neb` `nebI` | `[a, b]`, two colours of dust for a night or outer-space sky, and how strong (default 0.5) |
| `spokes` | Faint rays turning round the sun, 0 to 1 |
| `eclipse` | 1 draws the sun as a black disc with a burning rim |
| `rays` | Shafts of sunlight round whatever hides the sun, 0 to about 0.8 (default 0.4). They need the sun or moon on screen: call `skyDisc` |
| `ao` | Shade in corners, 0 to 1 (default 0.8) |
| `dof` `dofA` `dofB` | Blur with distance: how much at most (default 0.55; 0 for none), and how many tiles behind the lane it starts and is complete (defaults 9 and 70) |
| `bloom` `hi` | How far light spreads from things that glow (default 0.95), and how much of it bright surfaces give off (default 0.2) |
| `sat` `con` `vig` | Saturation and contrast (1 is none; defaults 1.06 and 1.03), and how dark the corners go (default 0.42) |
| `grade` | `{shadow:[r,g,b], high:[r,g,b]}`: what dark and bright parts of the picture are multiplied by. `{shadow:[0.94,0.97,1.1], high:[1.06,1.0,0.94]}` is cool shade and warm light |
| `dark` `darkAmb` | Makes every level of the world dark (a level can say otherwise with `set('dark',...)`); and the colour unlit things keep (default `0x2a2c4d`) |
| `haze` | A wobble over the whole picture, for heat: about 0.0012 |
| `grav` | Gravity, where 1 is normal |
| `lip` | `false` leaves off the slab of turf that overhangs the earth |
| `stone` | `true` draws the ground as courses of stone instead of earth |
| `bounce` `bounceCol` | What bouncy blocks look and sound like: `{kind, cols:[body, light, dark]}` with kind `'jelly'`, `'drum'`, `'hay'`, `'tramp'` or `'cap'`; and the colour of the dust they throw up |
| `sticky` `stickyCol` | `[body, light, dark]` for sticky blocks (default honey), and the colour of what drips from the hero's feet |
| `semi` `semiCols` | The look of one-way ledges: `'plank'`, `'cloud'`, `'shroom'`, `'beam'`, `'bamboo'`, or `'slab'` with `semiCols:[body, light, dark]` |
| `geyser` `laser` | `[column, crest]` colours for geysers; the colour of laser beams |
| `skins` | Other bodies for shared monsters: `{swoop:myCrow, roller:myPumpkin}`. Each value is a function returning a model. The rules of the monster stay the same. Can be given for `blob`, `spikit`, `boing`, `chomper`, `prickle`, `icicle`, `snapper`, `ember`, `jelly`, `puffer`, `clonk`, `rocket`, `zappy`, `rammy`, `puff`, `buzz`, `gloop`, `ribbit`, `wisp`, `swoop`, `swoopWL`, `swoopWR` (its wings), `bones`, `roller`, `drone`, `saw`, `copycat`, `skitter`, `volt`, `flinger`, `rang` (what a Flinger throws), `whirl`, `dugg`, `springle`, `inky`, and `kite` (a function of the kite's colour: whatever flies in a flock, a sheep, a paper plane). A new body should fill about the same space |
| `stackCols` `rollerCol` `wispCol` | Three colours for a Totter, bottom to top; the colour of a roller's splinters; the colour of a Wisp's light |
| `liquid.mirror` `liquid.glint` `liquid.flow` | For what stands in the pits: how much of a mirror it is (0 to 1; water is 0.62, everything else 0), the colour of the dashes of light on it, and how fast they run |
| `pool` | A second liquid look, for `water(...)` pools |
| `crack` | `[body, light, dark]` for cracked blocks (default pale stone) |
| `cart` `rail` | `[body, trim, wheel]` for rail carts, and `[rail, sleeper]` for what they run on |
| `scale` | `[pan, dark]` for the pans of scales |
| `kiteCols` | Five colours for the kites of a flock |
| `heapCol` | The colour of the earth a Dugg lives in |
| `finale(k,to)` | For the last world only: what the sky does once the last boss is down. `k` runs from 0 to 1; `to(colour, hex)` eases one of `skyU`'s or the lights' colours toward another. Without it, the stars come out |

To add a look for one-way ledges or bouncy blocks, add a function to `SEMI_LOOKS` or `BOUNCE_LOOKS` (see `src/a_art.js`); to add a monster, call `defEnemy`, and for a boss `defBoss` (see `src/g_enemies.js`). All of it can be done from a world's file.

**A monster of the world's own.** `defEnemy(name, K)` takes flags (`stomp`, `flip`, `fly`, `heavy`, `fireproof`, `bouncy`, `harmless`, `glowing`, `noFreeze`, `solo`: the top of `src/g_enemies.js` says what each means), a size (`w`, `h`, in tiles), and functions: `init(e,d)` sets it up from what the level said, `mesh(e)` builds its model (`G1('aKey',modelFunction)` for a plain one), `tick(e,dt)` is one step of its rules, `anim(e,m,dt,time)` is looks only, `box(e)` gives `[bottom, height]` of where it can be touched right now or `null`, `stomped(e)` replaces being squashed, `bounced(e)` is told of a bounce, `spiky(e)` says it cannot be stomped just now, `touch(e)` takes over when a hero touches it. Helpers: `walk(e,dt)` (gravity, walls, belts; true on meeting a wall), `ledgeAhead(e)`, `throwAt(x,y,vx,vy,model,key,opts)` for something thrown, `shockwave(x,y)`, `onScreen(e)`, `soundAt(e.x)` before a sound. Two rules keep the level check honest: everything the monster remembers goes on `e` as plain numbers, strings and booleans (the check rewinds the game by copying them), and anything random uses `Math.random()`.

**A boss.** `defBoss(kind, name, line, K)`. `K.init(e,d)` calls `bossInit(e,d)` and then sets its own size and first state; `K.tick` counts `e.inv` and `e.stT` down, moves with `bossMove(e,dt)` (gravity and the arena's walls; `e.wall` is true on the step it meets one, and it returns true on a hard landing), and keeps `e.spiky` true whenever a stomp should hurt the stomper instead. `K.hurt(e)` is told when a hit lands, `K.down(e)` when the last one does. Hit points come in threes: a stomp is 3. `bossMesh(key, model, scale)` builds a plain body; `bossBlink(e,m,time)` in `anim` makes it flash while it cannot be hit, and `bossStars(e,time)` circles stars round its head while it can. A fight should read at a glance: a tell before every attack, something to jump or dodge, and then a clear moment, a second or two long, when the boss is open. The level check has to win it too, with nothing but running, jumping and stomping, so that moment must come round reliably. `K.tune` names a song of the world's own for the fight, if it has one (the final boss has: `'magpie'`).

**Scenery.** `scenery(S,R)` and `decor(S,D,R)` add boxes to lists, each box `[x,y,z,w,h,d,colour]` from its lowest corner. `R()` is a random number that is the same every time the level loads.

| List | Units | Drawn |
| --- | --- | --- |
| `S.far` | tiles | Lit, no shadows: hills, walls, anything distant |
| `S.glowFar` | tiles | Unlit and blooming: windows, lava falls, crystals |
| `S.soft` | tiles | Unlit, a faint bloom: clouds, mist |
| `S.near` | eighths of a tile | Lit, with shadows: props beside the lane |
| `S.flora` | eighths of a tile | The same, and it sways in the wind and parts round the hero |
| `S.glow` | eighths of a tile | Unlit and blooming |

`put(list,model,x,y,z,gain)` adds a whole model (a list of boxes) to a list at a place; `gain` sets how much it sways. `scaled(model,k)`, `mirrored(model)` and `recolor(model,{old:new})` make another model from one. Helpers: `hill`, `pyramid`, `S.addCloud(x,y,z,R,tint,speed)` for a voxel cloud, and `skyDisc(colours,ring,y)` for a sun, moon or planet.

- **Weather.** `S.addWeather(kind,opts)` fills the air round the camera with flakes that move by themselves. Kinds: `'petal'`, `'leaf'`, `'snow'`, `'rain'`, `'ember'`, `'firefly'`, `'bubble'`, `'dust'`, `'spore'`, `'confetti'`, `'star'`, `'sand'`. `opts` can change anything about a kind: `n` (how many), `size:[w,h]`, `vel:[x,y,z]`, `sway:[across, in-and-out, speed]`, `spin`, `tilt`, `cols:[...]`, `glow:1`, `twinkle`, `op` (below 1 is see-through), `box:[w,h,d]` (the space they fill) and `z` (where that space sits: 0 is the lane, 6 is close to the camera and out of focus). `S.addMotes(colour,count,size,fall,glow)` is the short way to ask for plain specks.
- **Light.** `S.addShaft(x,y,z,w,h,colour,lean)` stands a slanting bar of light in the air. Lamps that should light their surroundings go in `lamps` as `{x,y,z,col,power,reach}` in tiles; in a dark level they are what can be seen by.
- **Things that move.** Anything that moves by itself goes in `critters` as `{tick(dt,time){...}}`, with a mesh of its own added to `world`: `new T.Mesh(geo('aName',modelFunction),MAT.vox)`. `MAT.glow` is a light, `MAT.soft` a faint one, `MAT.shiny` has a highlight.
- **The ground itself.** `decor` is called once for every tile of open ground with `D`: `D.ty` is the height of the surface, `D.free(n)` says whether `n` tiles above it are clear, `D.open` is false near the checkpoint, the hut and signs (keep tall props away), `D.wet` is true under water, and `D.jx()`, `D.zb(a,b)` and `D.zf()` give a spot along the tile, on the shelf behind the lane between two depths, and on the lip in front.

The lane the hero walks in is at depth 0, blocks reach one tile either side of it, the camera looks from the front (positive z), and anything in the way of the lane must be kept out of it: nothing taller than a flower nearer than 1.2 tiles behind, and nothing at all in front but small things on the lip. Far scenery is out of focus, so it wants big shapes and clear colours more than detail.

**The tune.** A world's tune is written in its file between `/* @song */` and `/* @endsong */`, as `SONGS.name=...`, and named by the theme's `music`. `src/c_audio.js` explains the sequencer: tracks of notes (`'E5'`, `'.'` a rest, `'-'` a hold, `'C4+E4+G4'` a chord), `musArp` and `musChord` to spell bass, arpeggios and stabs from a line of chord names, drums by letter, and what an instrument can be. A tune needs a drum track and at least three others, at least 16 bars, and a tempo quicker than the map's 92.

**The island.** The fifth thing in `defWorld` is `map`, which says how the world's island is drawn on the world map: `ground(h,p)` for the colours of a cell, `scatter(M,c)` for what stands on each free cell, `landmark(M,x,y,z)` for the great sight behind the world's fifth marker, and optionally `pond`, `under` and `pondScatter`. `src/n_mapview.js` explains them, and the first world shows them in use. The islands' shapes and the route are in `buildIsle` in `src/m_map.js`.

## Editing the map

The islands are painted in `buildIsle` in `src/m_map.js` with a small builder, on a grid 78 cells wide and 54 deep with north at the top. Heights are in steps of half a tile, and each piece of land belongs to a world (0 to 11).

```js
B.blob(10,43,8,5.5,0,2)          // an ellipse of land: middle, radii, world, height
 .raise(4.5,40,2.4,3,0.7)        // a hill on land that is already there: middle, radius, extra height, roundness
 .flat(10,40.6,7.4,2.3,4)        // level an area
 .plate(49,5,56,8,21)            // set a rectangle of land to one height
 .pool(64.6,43.6,1.6,1.1,MK_POND) // turn land into water
 .cut(8.5,4,0.6,3.6)             // take land away
 .lift(52,9,12,6,16)             // make land float, its underside at this height
```

The markers are a list of cells, `MAP_MARKS`, five to a world. The stretches of path between them are worked out: each is a straight line, an L or a Z, whichever crosses least water without touching the path already laid. `MAP_HINTS` names the shape of a stretch outright where that choice is not the handsome one. The path's heights are worked out from the land it crosses: it cuts and fills by halves so that no step is more than one high, and it bridges sea, pools and thin air by itself. Run `node tools/check-map.js` after any change.

On the map, `__romp.open(60)` opens every level, `__romp.at(12)` stands the hero on a marker, and `__romp.zoom(2.6)` pulls the camera back far enough to see everything.

## Credits

- [three.js](https://github.com/mrdoob/three.js) r128, MIT license, loaded from cdnjs.
- [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), SIL Open Font License, loaded from Google Fonts.
- [Jersey 20](https://fonts.google.com/specimen/Jersey+20), SIL Open Font License, loaded from Google Fonts. It is used for the digits only.

The characters, levels, art and music are original to this project and its predecessors.

## License

[MIT](LICENSE)
