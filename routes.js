// Each route is a schematic. Grid coordinates locate named stops, not game-world tiles.
// The last digit of each milestone identifies its original checklist row.
const chapters=[], plates=[]
function dungeon(name,age,ink,art,loot,spiders){
 chapters.push({name,age,ink,art,loot,spiders,parts:[]})
}
function part(name,level,layout,checkpoint,raw){
 const chapter=chapters.at(-1),i=plates.length
 const points=layout.split(' ')
 const steps=raw.trim().split('\n').map((line,k)=>{
   const [code,label,action,detail]=line.split('|'),[x,y,type]=points[k]
   return {parent:code.slice(0,-1)+'-'+code.at(-1),label,action,detail,x:+x,y:+y,type,id:i+'.'+k}
 })
 if(steps.length!==points.length)throw Error(name)
 const plate={name,level,steps,checkpoint,chapter,i,number:chapter.parts.length+1}
 plates.push(plate);chapter.parts.push(plate)
}
dungeon('Great Deku Tree','Child','#286044',11,'Fairy Slingshot',[39])
part('Up the hollow trunk','1F · 2F · 3F','23o 12c 02k 01s 21o 40k','Before the fall • Collect the Slingshot, Map and Compass. The left alcove off the Compass room hides a token.',`
60|Roots|Stock up at the entrance|Wait for a Deku Baba to stand upright and cut the stalk. Keep at least two sticks for the basement. Take the ladder beside the wall.
60|Map ledge|Follow the outer walkway|Open the large Map chest near the vines. Leave the wall spiders alone for now. Follow the wooden ledge to the door beyond them.
60|Scrub|Turn its seed around|Stand square to the Scrub, stop moving and raise the Deku Shield. After the rebound, intercept it before it burrows. Use the newly opened exit.
60|Slingshot|Escape the broken bridge|Run across to the big chest. Equip the Slingshot, turn toward the entrance and shoot the eye above the door. Climb the ladder that drops.
61|Vine wall|Clear the entire climb|Back at the Map chest, pick off spiders before touching the vines. Climb to the top and move sideways onto the wooden rim.
61|Compass|Work the timed platforms|Enter the upper side room. Press the plate, jump straight across and take the Compass. Reset the plate for the side alcove. Light the cold brazier to leave.`)
part('Below the web','3F · B1 · B2','20o 21w 01s 02w 22c 23b','Boss • After the fight, collect the Heart Container before entering the warp for the Kokiri Emerald.',`
62|Rim|Land in the center|Wait for the hanging spider to expose its belly. Clear it, line up a running jump from the high platform and hit the web in its center in one fall.
62|Pool|Take the shallow crossing|Check the grate and vines for two spiders. Step on the island switch. Light a stick and cross on the shallow shelf to burn the passage web.
63|Eye gate|Make a note of the order|Deflect the Scrub’s seed and approach it for the clue. Shoot the eye above the barred doorway. Equip the shield again before moving on.
63|Roller|Lower the pool first|Dive onto the underwater switch by the grate. Swim back, ride the raft under the spikes, clear the next spider and push the block under the upper exit.
63|Larvae|Bring fire back to the hub|Light all three braziers. Clear the eggs. Burn the corner web for the vine token, then the other web for the crawlway. Push the block down, fetch fire and roll over the floor web.
64|Gohma|Reflect 2, then 3, then 1|Facing the Scrubs, deflect middle, right, then left. Catch the last one. Inside, look up. Shoot the queen’s red eye and slash while she’s down. Shoot again on the ceiling to prevent eggs.`)
dungeon('Dodongo’s Cavern','Child','#a14220',14,'Bomb Bag',[40])
part('A bridge over lava','1F · 2F','03k 23w 43c 42b 22s 02o','Fuse trick • Set the loose flower on the ground between the rows. A blast at one end may leave half the stairs standing.',`
70|Map|Break into the left chamber|Lift a Bomb Flower near the entrance. Clear the cracked barrier, follow the stone rim left and use the next flower on the fractured wall for the Map.
70|Lava hall|Cross to the other wing|Use the moving platforms at their highest point. Bomb the Beamos if its beam interrupts the crossing, then blast open the opposite passage.
70|Nursery|Use a Baby Dodongo as a bomb|Lure one to the damaged wall, strike and retreat before it bursts. This side room hides a spider. Move a horned statue onto the main gate switch.
70|Lizalfos|Control the narrow platforms|Keep both enemies in sight. Shield the active fighter and counter after it lands. Let the other jump to you. Take the far exit after the pair falls.
71|Torches|Open the opposite side|Bomb the fire breathers from the flank. Run a lit stick between the unlit torches. Step on the balcony plate, cross the hall and bomb into the Armos room for the Compass.
71|Stairs|Chain the two lines of flowers|Return to the pillar. Place the single flower in the empty slot and withdraw. Climb the fallen stairs, check the net behind you and bomb the obstruction above.`)
part('Wake the stone skull','2F · 1F · B1','00s 20c 40k 41o 22s 23b','Exit • Return to the mountain trail with bombs. The summit fountain unlocks magic and Din’s Fire for 25 Rupees.',`
72|Tower|Expose the ladder|Shoot the Fire Keese. Pull the inert statue away from the ladder without waking the others. Climb and stand on the plate. Cross the hanging slabs outside.
72|High wall|Time the throw|Wait out each moving blade. Climb the stacked ledges and face the weak wall. Let a flower burn briefly before throwing so it explodes at ledge height.
73|Bomb Bag|Open both fire gates|Shoot the first eye and cross. Defeat the second Lizalfos pair. Take the Scrub Seed, shoot the next eye and check the side recess for a second switch. Cross to the bag.
73|Skull|Light both eye sockets|Activate the elevator shortcut. Stand above each gap in the bridge and drop a bomb straight down. Look for two red eyes before descending through the open jaw.
74|Blocks|Use the lower block as a stair|Follow the side corridor past the bats. Pull the lower block beside the walkway. Climb and loop around behind the other block. Push it down into the recessed switch.
74|King|Feed King Dodongo a bomb|Blast the cracked rock beyond the gate. When he inhales, throw a bomb directly into his mouth. Hit his stunned head, then move to the edge of his rolling path.`)
dungeon('Jabu-Jabu’s Belly','Child','#844363',16,'Boomerang',[41])
part('Carry Princess Ruto','1F · B1','23s 21o 01c 02w 42s 41o','Lost Ruto? • Retrace your steps to her last safe room. Set her down on dry ground before aiming or diving.',`
80|Mouth|Shoot the hanging switch|Stay out of the water jets and look up at the soft switch above the exit. Shoot it. Pass the moving lift without dropping into the lower pool.
80|Pits|Follow Ruto’s fall|Watch which opening she slips through. Drop into that hole, speak to her until she sits down and pick her up. Carry her through the round door.
80|Bubbles|Clear a path before carrying|Set her down near the entrance. Pop the bubbles with short swings and wait for electric enemies to discharge before passing. Fetch Ruto.
80|Map pool|Fill, drain and refill|Leave Ruto on the bank. Step on the lower switch and swim to the Map. Drain from above. Carry her into the basin, toss her onto the far bank and refill from below.
81|Tunnel|Raise the next gate|Swim over to Ruto. Put her down while you stop the jellyfish and shoot the yellow switch hanging over the exit. Carry her through before entering the lift room.
81|Lift|Ride back to the junction|Wait for the round platform to descend, step on with Ruto and exit at the top. Pass the pit chamber and keep north to the fork.`)
part('Cut the three parasites','1F · B1 · 2F','02k 42s 01s 41k 20s 23b','Read the branch labels with north up. Clear red before blue. An open floor hole in the pit room signals that the final parasite is gone.',`
81|West|Take the Boomerang|From the first fork head west. Stand together on the switch, enter and set Ruto down. Shoot each ray as it rises out of the floor. Open the large chest.
82|East|Sever the red tentacle|Return to the fork. Leave Ruto holding the eastern switch. Lock onto the bright segment, throw the Boomerang and retreat out of its sweep. Repeat until it disappears.
82|Northwest|Remove the blue parasite|Collect Ruto and check the northwestern opening. Stop the jellyfish. Bait the stem into reach before locking on, then cut it with repeated throws.
82|Northeast|Find the Compass|Enter the bubble chamber. Sweep groups with the Boomerang, getting close enough to pop the last bubbles with the sword. Take the chest and bring Ruto back.
82|Center|Open the drop|Clear the remaining central branch. Cut the final hanging stem behind its guards. Go back to the large pit chamber and drop with Ruto through the formerly blocked hole.
83|Octo|Win the chase from behind|Throw Ruto onto the stone dais. Stun Big Octo and move to its glowing rear. If the front faces you, let it spin and stun again. Slash the exposed spot and ride the lift.`)
part('The electric core','2F · 1F · Arena','00s 20c 21o 41s 42k 23b','Boss • Targeting the body too early wastes throws. Check the ceiling tethers first, then the ring of jellyfish.',`
84|Pillars|Make the crossing safe|After the lift, replenish supplies from the pots. Stun the first trembling pillar with the Boomerang. Cross, stun the second and jump before the current returns.
84|Walkway|Bring the weight up first|Use the descending platform to reach the lower path. Find the loose block and throw it onto the upper walkway. Climb the vines empty-handed.
84|Plate|Hold the exit open|Carry the block to the switch by the sealed door. Set it down squarely and check the bars have lifted. Leave the weight there.
84|Membrane|Curve the throw|Kill jellyfish before climbing the tall central pillar. From the top, line up a Boomerang throw that swings past the membrane and clips the switch behind it.
84|Antechamber|Prepare for Barinade|Descend, check the open bars and move to the red room. Break the pots. Equip the Boomerang and keep room to circle as you enter.
84|Barinade|Strip the rotating shield|Strafe around the outside. Sever the overhead tendrils, stun the base and break exposed jellyfish. Throw through gaps in the next ring. Slash the bare core when it collapses.`)
dungeon('Forest Temple','Adult','#235441',50,'Fairy Bow',[42])
part('The courtyard circuit','1F · B1 · 2F','23k 21o 20b 01c 02w 42k','Key check • You found three and spent one at the front door. Leave the courtyard circuit with two unused keys.',`
90|Tree|Find the entrance key|Pass Mido with Saria’s Song. At the meadow use the high Hookshot target. Inside, beat the wolf, climb the vines and follow the ledge to Small Key 1.
90|Hall|Spend the first key|Open the chained entry. Watch the Poes remove the flames. Use the empty lift as your landmark. Cross to the staircase under the green window.
90|Stalfos|Take Small Key 2|Guard until the skeleton finishes its swing. Counter while the shield is out of line. Defeat the room, take the key chest and return to the torches.
90|Blue gate|Open the courtyard|Stand by the blue obstruction and play Song of Time. Outside, shoot the wall spiders, climb the vines and Hookshot from the balcony to the switch ledge.
91|Well|Drain the shaft|Step on the balcony switch before dropping to ground level. Enter the well and swim through the residual water. Follow the dry walkway to Key 3 beside the ladder.
91|Map|Close the loop|Climb the far ladder. Look inside the low arch for the Map chest. Return through the courtyard door and activate the connecting switch to reopen the hall.`)
part('Twist the red corridor','1F · 2F · 3F','03s 02c 00o 20b 40k 42c','The same eye changes the corridor both ways. Straight leads to the ornate key chest. Twisted leads back to the portrait stairs.',`
92|Lower block|Spend Key 2 on the carpeted door|Climb the ladder. Pull the carved block clear of its slot. Walk behind it and push along the triangular markings until it drops into the recess.
92|Upper block|Build the second stair|Pull out the higher block. Drop one level and climb the ladder behind it. Push it to its stop. Climb both blocks, then the last ladder.
92|Twist|Unlock the tilted passage|Spend the remaining key. Run through the sloping red hall. Keep moving if a shadow grows beneath you. Descend the portrait stairs into the green arena.
92|Bow|Finish the Stalfos together|Keep the survivors close after one falls. Defeat them before a fallen fighter recovers. Take the Fairy Bow and shoot the diamond above the return door.
93|Boss Key|Straighten the corridor|Climb back through the red passage to the block room. Shoot the eye above its entrance. Enter the straight hall and collect the ornate Boss Key before dropping through the floor.
93|Hand|Recover Key 4|Follow the balcony to the side chamber. Break up the Floormaster and destroy every small hand before they reunite. Open the chest and take the ladder route back.`)
part('Four flames for the lift','3F · 2F · 1F','00s 20b 40k 42s 22c 23b','Color check • Red gives a key, blue gives the Compass, green opens the return path and purple restores the elevator.',`
93|Red eye|Twist the red wing again|Climb back above the carved blocks and shoot the same eye. Cross the tilted hallway. Stop where you can see the first portrait from a distance.
93|Joelle|Win Key 5|Shoot each occupied frame before approaching it. Follow the red Poe down. Stun her with an arrow, then close in. Open her key chest. You should hold two keys.
93|Beth|Cross into blue|Use one key beyond the Bow arena. Shoot the blue portraits and beat Beth for the Compass. Follow the stairs and ladder and spend the last key at the far door.
94|Frozen eye|Shoot twice|Aim through the torch at the ice. Once it melts, hit the exposed eye again. Backtrack through the twisted blue corridor and take the floor opening to the pool.
94|Tiles|Survive the ceiling|Wait in illuminated squares while the ceiling falls. Move after impact. Press the right-hand switch. Beyond it, shoot the portrait, discard the spare block and join the four image blocks.
94|Amy & Meg|Relight green and purple|Stagger Amy and slash. Shoot the purple picture on the return path. In the main hall, look for the lantern among Meg’s copies. Stun that figure and attack. Ride down once all four flames burn.`)
part('The rotating basement','B1 · B2 · Gallery','23o 03s 01s 21k 41b 43b','Boss • Stand back from the paintings to see more frames at once. Keep a clear lane between you and the phantom during the volley.',`
100|Lift|Descend from the hub|Stand squarely in the middle of the elevator. At the bottom, find the horizontal stone fins. Grab the side of one and push to rotate the outer wall.
101|Red room|Find the floor plate|Stop with the red alcove exposed. Step on its switch. Restock arrows from the chest if needed. Return to the circular room and turn another section.
101|Window|Line up the flame|Find the small opening that frames both a burning torch and a frozen eye. Aim the bow straight through the flame. Shoot once to melt the ice, again to trigger the eye.
102|Boss door|Check the bars|Find the newly opened passage. If the exit is blocked, verify that the red plate and eye both triggered. Follow the long corridor and unlock the golden chain.
103|Rider|Watch the canvases|Walk into the gallery and turn back toward the exit. Scan opposite paintings. Draw as the rider approaches. Shoot the figure breaking through the picture while the decoy turns away.
104|Volley|Return the magic|Lock on as Phantom Ganon floats above the floor. Swing into each orb just before contact. For each rebound expect a quicker return. When he falls, rush in and slash.`)
dungeon('Fire Temple','Adult','#a0371c',13,'Megaton Hammer',[43])
part('The first three prisoners','1F · 2F · 3F','03k 22w 20k 42k 41o 40s','Cell rule • The switch releases the prisoner. Open the chest too. The ninth cell contains the Boss Key.',`
110|Darunia|Start left of the stairs|Wear the Goron Tunic. Talk to Darunia, then jump along the low platforms on your left to the southwest cell. Step on the switch, talk and take Key 1.
110|Lava hall|Spend Key 1 opposite the stairs|Return to the entrance and take the east chain door. Note the two locked exits across the lava. Search both side branches before trying either.
110|North cell|Follow the left platforms|Cross to the open doorway on the north rim. Release the prisoner and take Key 2. Back out to the lava and face the opposite ledge.
110|South cell|Blast the weak wall|Look for cracked stone above the southern landing. Bomb through and rescue the third prisoner. You should have two keys. Spend both on the east route.
111|Fire shaft|Ride the block|Climb the mesh beside the rising flames. Push the block over the fire column, get on top and stay centered until it lifts you to the doorway.
111|Mesh|Set up before hitting the crystal|Slide the carved block to its floor marking. Climb to the ledge by the fenced wall. Shoot the crystal from here and climb immediately while the fire is out.`)
part('Two levels of the maze','3F · 2F · 3F','10k 30s 42c 22k 02k 03o','Key check • Before entering the central fire maze passage, you should hold two keys. The prisoner behind its bars needs the Hammer later.',`
112|North cell|Follow the outer boulder lane|Wait inside recesses for a boulder to roll by. Follow it toward the northern cell. Free the Goron, take Key 4 and spend it on the lower maze exit.
112|Walkway|Collect both navigation tools|Shoot the eye by the narrow bridge for the Compass. Return to the lower maze and search the open recess for the Map. Go back to the bridge.
112|Fire chase|Run across the grates|Climb the tall stone step. Commit to the upper grates as the wall of fire begins moving. Clear the block at the far end to reach the maze roof.
113|Roof|Get Key 5 before dropping|Bomb the fractured floor but stay up. Follow the high southwest paths to the plate and the fifth prisoner. Open the chest before returning to the hole.
113|Lower cell|Drop behind the bars|Jump down the bomb hole to the earlier block chamber. Rescue the prisoner and take Key 6. Climb back up and unlock the exit on the high grating.
113|Fire maze|Sweep the outer edge|Follow the safe perimeter around rotating flames to the northeast cell. Claim Key 7. Spend one key on the central door, pass the captive and emerge into the far half.`)
part('The Hammer run','3F · 4F · 5F','03s 23b 22s 20c 40k 42o','Missed the timer? • Return to the floor switch before trying again. Center the camera down the narrow path before starting the run.',`
114|Cubes|Pin the fire switch|Find the loose cubes on a low platform. Carry one between the columns to the floor plate. Check the barrier stays down when you leave it.
114|Dancer|Remove the burning cloak|Shoot the flying enemy and use the remaining key. Pull the Flare Dancer’s core out with the Hookshot. Cut across its circular path to land sword hits.
114|Lift|Climb to the bomb flowers|Stand on the arena lift after the fight. Scale the first mesh and locate the crystal beneath the ledge. Face it while standing close to the second climb.
120|Upper mesh|Delay the blast|Throw a lit flower down at the crystal. Use the fuse time to get against the mesh. Climb as soon as the blast drops the flames.
120|Spiral|Run for the Hammer|Step on the timed switch. Follow the narrow rim to the chest without cutting across the open middle. Take the Megaton Hammer and equip it.
121|Floor plug|Open the descent|Strike the big round plug at the edge. Ride it down. Hammer the stack blocking the doorway. Hit the floor mechanism to make stairs, descend and smash the next plug.`)
part('The ninth Goron','3F · 1F · Arena','00s 02o 22c 42b 40k 20b','Boss tell • Follow the sparks until the real head emerges. A false eruption can waste your Hammer swing.',`
122|Time block|Release prisoner eight|Play Song of Time at the blue block. Take the lower route to the heavy plate. Hammer it, free the prisoner and keep Key 8 for the entrance hall.
122|Pillar|Build the boss crossing|Stand on the broad pillar cap. Hammer it to bring it down into Darunia’s chamber. The new step stays there. Hook back toward the entrance.
123|Statue|Use the last small key|Stand at the foot of the entrance stairs. Knock apart the carved stack on the right, open the hidden door and clear the enemy rooms.
123|Rematch|Stop the second dancer|Shield against the flying tiles. Deal with the Like Like before moving close. Hook the dancer’s core and intercept its run. Continue beyond the arena.
123|Final cell|Free all nine|Hammer the heavy switch. Talk to the last Goron, collect the Boss Key and return to Darunia’s room. Use the pillar you dropped to reach the door.
124|Volvagia|Punish the stunned head|Sidestep the sweeping hair. Hammer the exposed head and immediately use the sword. When Volvagia flies, circle away from fire and falling rock shadows. Repeat at the holes.`)
dungeon('Ice Cavern','Adult','#246481',12,'Iron Boots',[44])
part('Carry the blue flame','1F · East branch','03c 13b 11o 31w 30s 41k','Bottle plan • Each patch consumes one charge. Scoop another flame before returning to the spinning blades.',`
130|Fountain|Hop across the ice|From behind the frozen king, jump from the large slab to the line of floating ice leading to the cave. Take at least one empty bottle.
130|Freezards|Move across the breath|Cut the small icicles. Let each ice statue breathe past you, then strike from its side. Finish all enemies and leave through the lifted gate.
131|Blades|Clear the silver set|Follow the sweeping blade in the same direction. Collect the exposed Rupees and climb for the raised one. Use the newly opened passage.
132|Platforms|Secure the round steps|Clear the diving bat and stationary breath attacks from the bank. Climb around the circular platforms to the blue flame recess.
132|Blue fire|Fill a free bottle|Stand close to the flame and scoop it. Select the filled bottle next to the ice surrounding the chest. Empty it only when you are within reach.
132|Map|Open the frozen chest|Claim the Map. Refill near the platforms and return to the blade hub. Look behind the pillar on the side branch for the Compass area spider before moving on.`)
part('The sliding block','1F · West branch','00s 01c 21c 41s 43k 23b','Do not warp out empty-handed. Thaw King Zora with Blue Fire for the Zora Tunic before diving at Lake Hylia.',`
133|West gate|Melt the second seal|Spend a flame on the other passage from the blades. Shoot the ice bats before going onto the floor. Notice which stone posts stop a slide.
133|Pillar A|Build a step|Stand directly behind the block, facing the first tall pillar. Push it until it stops, climb it and jump onto the pillar for the silver Rupee.
133|Pillar B|Change the push axis|Get down and push from the adjacent side toward the other Rupee pillar. Recover any loose Rupees between the posts. A lost block resets at its start.
133|Alcove|Reach the high fire|Use the short posts to stop the block in line with the raised Blue Fire. Climb and refill. Move it again to reach the high pink ice and melt the last Rupee free.
134|Exit|Refill before climbing out|Return to the fire alcove for another charge. Slide the block to the stop below the open gate. Climb up, clear the icicles and melt the barrier before the wolf.
134|Wolfos|Collect the Iron Boots|Guard the lunge and counter the recovery. Open the chest and speak to Sheik for Serenade of Water. Practice sinking and surfacing, then collect Blue Fire on the way back.`)
dungeon('Water Temple','Adult','#155f81',50,'Longshot',[44,45])
part('Drain the pavilion','3F · 1F · Low','23w 43c 40s 20b 22c 02k','Switch 2 key ledger • Four small keys total. This route spends the first in the green tower. Water controls cost no keys.',`
140|Gate|Enter beneath the island|Equip the Zora Tunic. Sink in Iron Boots facing the temple entrance and pull the mechanism above the gate. Rise inside the main hall.
140|Ruto|Find the blue-lit passage|Sink to the bottom ring. Enter the blue-lit passage marked by torches. Meet Ruto in the tall shaft, then remove the boots and float all the way up.
140|Blue crest|Set low water|Clear the side chamber for the Map. Return to the Triforce by the blue lights and play Zelda’s Lullaby. Check the exposed floor below before descending.
141|Spikes|Earn Key 1|At the foot of the shaft, use Din’s Fire between the unlit torches. Enter the unbarred room and defeat all the Spikes. Take the small chest.
141|Cracked wall|Open the Compass detour|Back in the low main room, bomb the cracked doorway. Sink along the tunnel and attack open shells. Remove the boots at the far vertical shaft.
141|Compass|Raise the grapple post|Step on the square switch. Hook to the raised target. Clear the jumping enemies and grapple again to the gold-lit room for the Compass. Return with one key.`)
part('Two middle-water keys','1F · 2F · B1 · 3F','03s 01c 21k 23w 43k 40s','Stuck at zero? • The cracked gold entrance and tower basement give separate keys. Neither requires the Longshot.',`
142|Green door|Spend Key 1|Unlock the green-lit door in the central pavilion while the water is low. Hook to the landing above you. Play Zelda’s Lullaby at the green crest to set middle water.
143|Gold wall|Look for cracked stone|Swim out through the upper opening. Circle the middle walkway to the gold-lit obstruction. Bomb it, sink into the short passage and surface on the far side.
143|Lift|Take Key 2|Hit the crystal to move the circular lift into reach. Get on it and hit the switch again. Ride up to the key chest. Return to the green central room.
142|Basement|Look under the float|Put on Iron Boots inside the tower. Drop through the gap left by the rising platform. Follow the submerged basement corridor until you reach a grate.
142|Grate|Reach Key 3|Hook the bright mechanism above the grate. Rise into the warm-lit pocket and take the key. Backtrack to the central tower. Confirm two keys in hand.
144|Pink crest|Set high water|Unlock the pink route on the middle ring. Use the crystal-controlled round lift to reach the upper crest and play the Lullaby. Spend the remaining key on the upper moving-platform hall.`)
part('Cross the mirror lake','3F · High · River','03c 02s 22o 20b 40k 43w','Before you leave • The ring above the barred exit is the way out of the Longshot room. You can skip the time-block trick from older editions.',`
150|Cascade|Time the descending grates|Shoot the bats. Wait until the biggest moving platform arrives. Jump along the grates, using their circular targets to recover a fall. Grapple to the high exit.
150|Crystal|Raise the target pillars|Hit the blue switch until it turns pink. Hook along the raised targets. Defeat the Tektites from stable ground before changing the switch again.
150|Last post|Ride the pillar itself|Hook to the wall beside the final column. Lower the column, step on its top and raise it while standing there. Pull up and continue to the green doorway.
151|Dark Link|Turn at the far gate|Cross past the dead tree. Face your shadow. Let him attack, guard and counter once. Release targeting if he mirrors your rhythm. Use a short burst of Din’s Fire if surrounded.
151|Longshot|Open the new exit|Enter after the illusion lifts. Take the Longshot and equip it immediately. Face the bars and pull the high ring to reveal the channel.
152|Current|Leave by the eye gate|Stay beside the banks to avoid whirlpool centers. Check the tunnel for a spider. Shoot the eye at the end and immediately Longshot the exposed target back toward the hall.`)
part('The fourth key','Low · Middle · Low','20s 22s 42k 43w 23c 03s','Inventory check • After the tall gold door, all four small keys are spent. Bring the Hammer into the room beyond the enemy pool.',`
153|Blue reset|Drain again|From the flooded hub, use the boots to reach Ruto’s shaft. Float to the blue door and play the Lullaby. Return to the exposed pavilion at the bottom.
153|Green reset|Raise to the middle|Use the unlocked green door and hook up to the crest. Play again. Swim out of the upper doorway, readying both Bow and Longshot.
153|Eye gate|Beat the timer|Stand across from the barred passage on the middle ring. Shoot its eye, then immediately grapple to the target visible through the opening. Retry from a straighter angle if needed.
153|Gold cage|Take Key 4|Sink beside the cage and swim through its underwater opening. Get behind the carved block and push it clear. Surface in the alcove and claim the last key.
153|Tall door|Spend the fourth key at low water|Return to the blue shaft and drain once more. From the low hall cross the short pool. Longshot to the ring above the golden chain and unlock the door.
153|Hammer|Expose both sides|Cross the enemy pool. Strike the cracked panel near the entrance with the Megaton Hammer. Follow the side route and break the second weak section behind the block.`)
part('The nucleus hunt','1F · 2F · 3F','03c 23s 43k 41s 21o 01b','After Morpha • Stand at the lake inscription at daybreak, fire an arrow at the rising sun and retrieve the Fire Arrows before Shadow Temple.',`
153|Block|Create a step in the pool|Push the stone along the narrow passage until it tips into the water. Swim around and climb from its top to the raised bank.
153|Three discs|Press the square plate|Watch three discs rise. Shoot the enemy that can knock you off before crossing. Jump across the discs and clear the far doorway.
153|Boss Key|Follow the waterfall|Time your run between the moving obstacles. Check the back of the waterfall for a token. Open the ornate chest and return through both pools.
154|Reflood|Use green, then pink|Raise water halfway inside the central structure. Return to the unlocked pink route. Ride its round platform and play at the upper crest to reach full height.
154|Pavilion|Reach the gold door|Walk along the raised central structure. Longshot to the golden pillar. Wait for the spikes to separate and take the narrow path to the final lock.
154|Morpha|Pull the core onto dry stone|Stay well back from the edge. Sidestep the grab. Hook the red sphere out of the water and slash it on the walkway. Reposition if it escapes, then repeat.`)
dungeon('Bottom of the Well','Child','#52563c',39,'Lenses of Truth',[45])
part('The hidden channel','B1 · B2 · B1','23c 43s 41w 21k 01c 00b','The Lenses require no small keys. If you only want to enter Shadow Temple, leave after Dead Hand.',`
160|Windmill|Drain the village well|Learn Song of Storms from the musician as an adult. Return as a child and play it beside him. Climb down the well ladder outside.
160|Wall|Walk through solid stone|Crawl inside and descend. Kill the hanging spider. Walk straight through the wall behind it. Turn right around the central chambers, avoiding the green skull.
161|Trapdoor|Take the Map detour|Pass the grate and approach the warning sign. The false floor drops into a pool. Climb out by the pots. Follow the shoreline and swim between the dry shelves.
161|Green pool|Return to the upper ring|Enter the green glow, clear the shore and open the corner Map chest. Take the eye door on the illuminated bank and climb the shaft ladder.
161|Stone face|Stop the flow|Follow the outer channel to the mouth pouring water. Stand on its crest and play Zelda’s Lullaby. Drop into the empty channel and crawl beneath the face.
162|Dead Hand|Win the Lenses|Defeat the hanging spider and enter the eye door. Cut the hands as they rise. Approach the body until its head drops. Strike, retreat and repeat. Take the Lenses of Truth.`)
part('The optional crypt','B1 · Secret rooms','03s 01k 21c 41k 43c 23o','Use short pulses of the Lenses to conserve magic. Small keys here serve the optional rooms. The exit is through the original false wall.',`
163|Inner ring|Reveal the Compass|Return to the central chamber. Toggle the Lenses at each apparent dead end to find a concealed room. Check the large chest inside for the Compass.
163|Candles|Find the skull niche|Look through the inner walls for a candlelit recess with skulls. Step through the illusion and claim the small key inside the chest.
163|Coffins|Open the webbed crypt|Walk to the far end of the crypt. Use explosives to open the wall coffin. Defeat the enemy inside before taking the other small key.
164|Northeast|Clear the outer room|Check the floor with the Lenses before approaching the northeast passage. Defeat the Like Like. Look beyond it at the rear wall for a token.
164|East lock|Find the unseen path|Return to the central room. Take its eastern locked door. Reveal the missing walkway before crossing and collect the token at the far end with the Boomerang.
164|West lock|Finish the sweep|Unlock the western room. Cut the plant and hold your shield toward the flying jars. Retrieve the rear token. Leave through the southern illusion, then return to adulthood.`)
dungeon('Shadow Temple','Adult','#604270',20,'Hover Boots',[46])
part('The skull that stays','B1 · B2 · B3','23o 03c 01b 21s 41k 43c','Pack the Lenses, Longshot, Bow, Fire Arrows, Hammer and Din’s Fire. The first small key is in a hidden side chamber.',`
170|Entrance|Light the entire circle|After Forest, Fire and Water, enter Kakariko as an adult. Play Nocturne of Shadow. Stand at the center of the torch ring and cast Din’s Fire.
170|False wall|Explore the concealed side|Longshot across the entrance. Walk through the false stone. From the bird, reveal the side passage with the Lenses. Search the concealed rooms for the Map.
170|Dead Hand|Win the Hover Boots|Work through the hidden corridors into the fog. Defeat the emerging hands, sidestep the body and strike when the head dips. Take the boots and return to the bird.
170|Bird|Find the real skull|Inspect the skull posts through the Lenses. Aim the beak at the one still visible. Once the way opens, take a running hover across the gap. Change back for traction.
171|Scythe|Collect Key 1 and the Compass|Hammer the boards on B2. In the blade chamber, reveal the hidden chest behind a false wall. At the junction, take the eye door and defeat the mummies for the Compass.
171|Blades|Descend one gap at a time|Spend Key 1 at the junction. Shoot hanging spiders before approaching the guillotines. Wait for each blade to land, then cross as it lifts. Reach the suspended platforms.`)
part('Through the wind tunnel','B3 · B4','00c 20s 40k 42o 22c 02k','If the fans push you past a door, use Iron Boots to line up. Switch to Hover Boots only when facing the hidden opening.',`
172|Chains|Open the floor route|Follow the moving platforms to the lower silver Rupees. Collect the full set, using the Longshot for elevated targets. Enter the room with the falling spikes.
172|Spikes|Use the block as a roof|Reveal the hidden stone with the Lenses. Pull it out, then push it beneath the crushers. Stay in the protected space. Climb the block at the far side to collect Key 2.
173|Hidden gap|Reach the skull chamber|Return to the chains. Reveal the platforms and hover to the locked door. Spend Key 2. In the next room hook through the floating silver Rupees and check the floor for traps.
173|Skull|Drop a bomb inside|Climb the side room and clear the bats. Toss a bomb into the top of the giant skull. Retrieve Key 3 from the debris and spend it on the next main door.
174|Fans|Leave through the side wall|Use Iron Boots for the gusts. On the long bridge inspect the side wall with the Lenses. Switch to Hover Boots to cross through the false wall toward the stone plaque.
174|Mummies|Take Key 4|Go through the eye door beyond the plaque. Freeze the mummies with Sun’s Song and defeat them. Take the chest that appears. Unlock the route to the wooden dock.`)
part('Voyage into darkness','B4 · Boss chamber','03o 23c 43s 41k 21s 01b','If you are missing the Boss Key, look beyond the fallen bird. The chest in the optional spinning-skull room does not unlock the boss.',`
180|Dock|Reach the deck|Position the block under the ladder. Climb to the ship. Before departing, summon Pierre near the hanging cage for the optional spider. Return to the deck.
181|Ship|Start the crossing|Stand on the Triforce and play Zelda’s Lullaby. Keep your back to the center while fighting the Stalfos. Jump onto the stone landing before the ship goes down.
183|Bird|Build the bridge|Hit the statue’s base with the Megaton Hammer. Walk across the fallen stone. Burn the doorway web with a Fire Arrow and turn on the Lenses.
182|Hands|Find Key 5|Trace the passages between the invisible walls. Enter the hand chamber. Kill all the small hands before they regroup. Take the key back to the hall and spend it on the chain.
182|Thorns|Burn the closing walls|Cast Din’s Fire before the walls meet. Deal with the enemies and open the ornate chest for the Boss Key. Backtrack over the statue and take the remaining exit across hidden platforms.
184|Bongo|Break the drum rhythm|Shoot both hands before either recovers. Reveal the eye with the Lenses. Fire as Bongo Bongo charges, then move in with the sword. Repeat after the hands rise.`)
dungeon('Spirit Temple','Both ages','#90521b',43,'Mirror Shield',[47])
part('The child’s passage','Child · 1F · 2F','23c 03s 01o 20c 40k 42s','First visit • Enter and leave as an adult to meet Sheik. Return as a child with Requiem of Spirit, Deku Sticks and Din’s Fire.',`
190|Colossus|Reach the desert temple|Use the Gerudo Pass at the gate. Cross the sand with the Longshot, trace the flags and follow the ghost with the Lenses. Learn the warp outside the temple.
191|Junction|Crawl past Nabooru|Return as a child. Agree to help Nabooru. Crawl through, clear the junction and use the Boomerang to reach the crystal around the barrier on the bridge path.
191|Octagon|Burn the hovering enemy|Get close enough to hit the floating foe with Din’s Fire. Once the barrier falls, cross the little platforms. Keep the wooden shield away from the fire bats.
192|Mesh|Find the braziers|Kill the bats, climb across the mesh and check for the token. Carry fire from the lit bowl to the two cold ones. Open the chest between them for Key 1.
192|Crawlway|Return to the junction|Go back the same way. Enter the other low tunnel. Spend Key 1, shoot the wall spiders and climb to the upper room. Clear the Lizalfos.
192|Sunlight|Open the high crack|Shoot the crystal to produce a chest of Bombchus. Line up with the bright crack high on the wall and release one. The new shaft of sunlight powers the sun emblem.`)
part('Silver hands','Child 2F · 3F · Adult 1F','00o 20s 40c 42b 22k 02s','The outdoor chest changes which side of the entrance you can use. Draw the Master Sword again before trying to move the heavy block.',`
193|Statue|Take the Map|Light both braziers in the giant hall. Follow the lower ledge, wait for the boulder to pass and climb toward the blocked upper doorway.
193|Weight|Move the statue twice|Climb the mesh by the doorway. Push the little statue off its ledge, descend and move it squarely onto the floor plate. Return upstairs through the released door.
193|Sun block|Separate key from exit|Bomb the eye sentries. Clear the plain blocks and slide the sun into the light for Key 2. Climb the blocks for the last silver Rupee to unlock the exit.
194|Knight|Break the armor|Spend Key 2 upstairs. Approach the Iron Knuckle just far enough to provoke a swing. Dodge out and punish the recovery. Repeat and go through the door behind it.
194|Gauntlets|Change eras|Open the outside chest for Silver Gauntlets. Return to the Temple of Time, draw the sword and warp back to Desert Colossus as an adult.
200|Adult gate|Open the other wing|Move the massive entrance block and activate the high crystal. On the left, defeat the wolf and play the Lullaby on the carpet. Longshot across for the Compass.`)
part('Win the Mirror Shield','Adult · 1F to 3F','03c 01k 21s 23o 43b 41k','Key ledger • The boulder wing provides Key 3, the statue hand gives Key 4 and the reflected sun unlocks Key 5.',`
200|Boulders|Clear the right branch|Shelter in the niches. Use Song of Time on the blue blocks. Climb the mesh and jump to the floating silver Rupee. Finish the set to open the end gate.
200|Like Like|Claim Key 3|Stay outside its mouth and counter after it lunges. Recover any stolen equipment. Open the key chest and return to the junction to unlock the central route.
201|Mirror|Find the useful sun|Clear the enemies before turning the stand. Rotate it one face at a time until light on a wall emblem opens the way back to the statue hall.
201|Hand|Play over the palm|Step down to the marked hand ledge. Play Zelda’s Lullaby. Longshot beside the new chest across the hall. Take Key 4 and unlock the upper door.
202|Honeycomb|Reach the armored guard|Clear the floating enemies and bomb the sentries. In the sunlit chamber, hammer the block in the floor grate. Defeat the knight using the familiar dodge-and-counter rhythm.
202|Shield|Reflect for Key 5|Take the Mirror Shield outside and equip it. Return to the sunlit room. Aim the reflected beam above the sealed door. Collect the final small key and return to the honeycomb.`)
part('The beam relay','Adult · 3F · 4F','03c 01s 00k 20s 40o 42b','Twinrova • The shield redirects a beam in phase one. In phase two it stores energy. Watch the color of the charge before blocking.',`
203|Moving wall|Time the climb|Open the other honeycomb door with Key 5. Clear the laser enemies. Climb in stages, stopping at the ledge to defeat the lizards. Wait for the shifting mesh to line up.
203|False door|Reveal the switch|Play the Lullaby at the fourth-floor carpet. Hammer the decoy door beside the grate. Shoot the eye behind it and Longshot to the ceiling over the mesh ledge.
203|Boss Key|Extinguish the chest|Step on the raised switch. Drop down for the ornate key and climb to the mirror gallery. Hit the crystal by the bars to enter the sandy rooms.
203|Mirrors|Connect both stands|Clear the enemies and smash the partition. Turn the first beam toward the second stand. Rotate the second to send light through the bars onto the hanging platform.
203|Face|Lower the platform|Stand in the beam. Reflect onto the wall sun until the lift descends. Shine light onto the giant face and Longshot to the revealed entrance. Beat the armored guard.
204|Twinrova|Match three blasts|Aim one witch’s beam at the other. After they fuse, block three blasts of one element, dodging the opposite color. Aim the discharge at Twinrova, then rush in and slash.`)
dungeon('Ganon’s Castle','Adult','#75313c',26,'Golden Gauntlets',[])
part('The first three seals','Spirit · Forest · Water','03s 01s 20c 22o 42w 40s','Return to the hub after each seal. Use Light Arrows on the colored cores. If you need Bombchus, check the right chest in the Water trial.',`
211|Spirit|Get above the blades|Collect silver Rupees around the sliding blades. Longshot the ceiling to reach the high one. Clear the fire enemies. Send a Bombchu up the mesh at the yellow switch.
211|Skylight|Redirect the sunlight|Burn the web overhead with a Fire Arrow. Stand in the sunbeam with the Mirror Shield. Reflect it onto the sun over the exit. Shoot the core for Nabooru and return.
210|Forest|Light both tiers|Beat the wolf. Cast Din’s Fire among the low torches and shoot the high torch with a Fire Arrow. Hover past the fans between gusts and bomb the central Beamos.
210|Fans|Reach the high Rupees|Summon a time block beneath the floating Rupee. Press the floor switch to raise a target pillar and hook through the next one. Finish the set and break Saria’s core.
210|Water|Bring an extra flame|Hammer the Freezards. Scoop Blue Fire, melt the ice over the door and immediately refill. In the block room fill the square pit with one block to make a level floor.
210|Ice step|Expose the heavy plate|Use the low stops to park the other block under the ice ledge. Melt the barrier and hammer the switch. Climb to the exit and break Ruto’s core.`)
part('Lift the final barriers','Shadow · Fire · Light','00c 02k 22s 23w 43k 41o','Optional defense • With Golden Gauntlets, lift the pillar outside the castle. Bring 500 Rupees to the fairy and play Zelda’s Lullaby.',`
211|Shadow|Light the far torch|Aim an arrow through the brazier into the distant torch. Sprint over the appearing blocks. Defeat the Like Like and hover past the broken section to the lone plate.
211|Gauntlets|Recover the golden gloves|Press the switch and return to the new chest. Equip the Golden Gauntlets. Lift the giant pillar nearby and stand on the plate it hid.
211|Hidden path|Find the broken rail|Go back to the chest platform. Look beyond the broken fence with the Lenses. Hover across the invisible steps and shoot Impa’s barrier core.
212|Fire|Make a bridge over lava|Wear the Goron Tunic and Hover Boots. Take the silver Rupees, lifting the big pillar to uncover one and form a bridge to the others. Hook to the exit. Break Darunia’s core.
212|Light|Find the invisible key|Throw the pillar blocking the yellow entrance. Reveal and defeat the hidden foes. In the next room inspect the space between two wall torches with the Lenses for the key.
212|Boulders|Open the central tower|Unlock the door. Use the niches to evade boulders. Longshot upward for the high silver Rupee. Clear the last obstruction and shoot Rauru’s orb. Confirm the central barrier has vanished.`)
part('From tower to rubble','Tower · Escape','03c 02b 00k 20o 40c 42s','Save magic for the last fight. When Zelda stops at a barrier, look for her cue before sprinting ahead.',`
213|Stairs|Clear the tower in pairs|Break pots, shoot Fire Keese and climb. Fight the two armored lizards, then the two Stalfos. Take each stairway only after both enemies fall.
213|Knuckles|Separate the axe swings|Keep one knight between you and the other. Bait a swing, dodge sideways and strike on recovery. Open the Boss Key chest when both fall. Restock before entering.
213|Ganondorf|Return the energy|Stand on intact flooring. Swing as a single ball reaches you and adjust to each faster rebound. If he forms a ring of smaller balls, charge a spin and release on impact.
213|Stun|Close the gap quickly|When the volley stuns him, fire a Light Arrow, then grapple or cross to the center. Slash before he floats up. Repeat. After the battle stay beside Zelda.
214|Escape|Follow the princess|Pause at purple gates for Zelda. Defeat the two Stalfos if a door separates you. At the collapsed crossing, use the Longshot target opposite to get both of you across.
214|Wall|Open the way out|When Zelda holds enemies back, hammer the cracked wall beside you. Defeat the immobilized enemies on the final path. Follow her through the last door and approach the rubble.`)
part('The last weak point','Final arena · Combat phases','03o 01s 21c 41s 43c 23b','This plate tracks combat phases in one arena. Save a green potion or use the sword on the arms to conserve magic for the last eye.',`
214|Fire ring|Change weapons|The Master Sword is outside the fire. Equip the Hammer or Biggoron’s Sword. Keep Light Arrows available and stay clear of both blades.
214|Face|Create an opening|Shoot Ganon in the face with a Light Arrow. Immediately move around the side. Watch for him turning as the stun wears off.
214|Tail|Break the tail crystal|Smash the crystal at the tail tip. Retreat and stun him again. Once it shatters, wait for Zelda to return the sword. The target changes.
214|Forearms|Break both growths|Target the pink crystal on each arm with Light Arrows. When an arm lands in reach, swing the Master Sword instead. Move out of red floor marks.
214|Lightning|Survive the storm|After both arm crystals break, stop spending arrows. Keep moving between clear patches and collect hearts if your path is safe. Wait for Zelda to restrain Ganon.
214|Last eye|Finish with the sword|Shoot the exposed purple forehead eye with Light Arrows. As he kneels, close in with the Master Sword. Follow the finishing prompt and watch the ending.`)
dungeon('Gerudo Proving Grounds','Adult','#955125',36,'Ice Arrows',[37])
part('Four keys before the fire','Training Ground · West','03b 01c 20s 40k 42o 23k','Optional dungeon • Bring the Gerudo Pass, 30 Rupees, Silver Gauntlets, both tunics, Hammer, Iron Boots, Longshot and Scarecrow Song.',`
530|Arena|Take the timed fight|Start the combat branch. Guard the Stalfos attacks and focus one at a time. Open the chest for Key 1 and leave behind it.
530|Ramps|Avoid the rolling rocks|Cross the broken slopes by aiming at the wall and ceiling targets. Pause behind solid corners. Use the Longshot to reach the far exit.
530|Wolfos|Move the silver block|Defeat the pack, including the dark wolf. Push the heavy marked stone into its socket. Follow the exposed passage and shoot the crystal above the bars.
530|Plants|Find the low chest|Clear the biting plants in each hall. Keep going past the supply and Scrub Seed chests. Kill the last plant and open the lower chest by the wall for Key 2.
531|Lava eye|Drain the center|Wear the Goron Tunic. Play Scarecrow Song at the straw. Shoot the rock creature’s red eye repeatedly from the rim until the lava drains. Walk onto the grate for Key 3.
531|Pierre|Take the high branch|Longshot to the scarecrow. Use the doorway on its ledge. Check the chest along the passage lined with cages for Key 4 before entering the next room.`)
part('Nine locks to the ice','Training Ground · Vault','00s 02w 22c 42k 40b 20k','Key check • Reach the chained doors with eight keys. The ninth is beyond the first lock, above the climbable mesh beside a torch.',`
532|Wall eyes|Extinguish the central chest|Hammer the stacked stones to expose the wall eyes. Shoot the switches and clear the flying enemies. Take Key 5 from the middle chest.
532|Hot isles|Gather the silver set|Play Song of Time beside the marked plinth. Step on the plate, cross the blue blocks and drop onto the cooled island. Hammer the rusted switch and grapple for the other Rupees.
532|Dive|Recover Key 6|Enter the pool room and switch to the Zora Tunic. Play Song of Time to uncover the pool. Sink in Iron Boots, retrieve the key and return to the lava in the Goron Tunic.
533|High exit|Collect Key 7|Use the time blocks to reach the other elevated doorway. Follow the corridor. Check the key chest before detouring for arrows or Bombchus in the cages.
533|Lizalfos|Complete the outer circuit|Defeat the fighters inside the ring of fire. Block each swing and counter between attacks. Take Key 8 from the center and head for the chained doors.
534|Vault|Climb past the first lock|Open the first door. Longshot to the wall mesh next to the torch and climb over for Key 9. Return the same way. Open the remaining locks and claim the Ice Arrows.`)
// Link the original milestone IDs to the expanded route without moving any saved page.
const routeStart=70,allSteps=plates.flatMap(p=>p.steps),groups={}
for(const t of allSteps)(groups[t.parent]??=[]).push(t)
for(const [id,steps] of Object.entries(groups)){
 const [i,j]=id.split('-').map(Number)
 const page=pages[i],old=page.items[j].split('~')[0]
 const headings={'14-2':'Central tower & basement','14-3':'Gold wall lift','15-3':'Fourth key & Boss Key','18-3':'Statue bridge','21-1':'Spirit & Shadow','21-2':'Fire & Light','21-4':'Escape & Ganon','7-4':'Skull blocks & King Dodongo','8-4':'Barinade','9-0':'First two keys','10-2':'Open the final bars','11-3':'Upper cells & fire maze','19-2':'Mesh & Bombchus','20-3':'Mirrors & Boss Key'}
 page.items[j]=(headings[id]||old)+'~'+(steps.length===1?steps[0].detail:steps.map(s=>s.action).join('. ')+'.')
}
pages[9].tip='Look for the lantern among Meg’s copies. Stun the carrier with an arrow before closing in.'
pages[14].tip='The blue crest lowers the water, green sets it halfway and pink raises it to the top. Four small keys open the route.'
pages[21].tip='Finish all six seals with Light Arrows. Keep enough magic for the tower and the changing weak points outside.'
