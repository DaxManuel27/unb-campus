# Modelling kit contract (site/kit.js)

One building = one ES module `site/b/<slug>.js`: `export default { idx, name, ...spec }`. Units are metres.

## Frame
`ref/<group>/<slug>/data.json` and `plan.png` define a **building-local frame**: origin = footprint centroid, X/Y = plan axes
(as drawn in plan.png: X right, Y up; the red N arrow shows true north), Z = height above `base_elev` (median ground; ground on
slopes goes below 0 or above, see `faces[].ground`). `poly` is the CCW footprint. Face `i` runs from corner i to i+1.
Seen from OUTSIDE, `u` runs left→right from 0 to the face length. `faces[].faces` = compass bearing the wall looks toward.
`scan.npz` has `z` (roof height, 0.5 m cells, NaN = no roof), `ground`, `x0,y0,S`.

## Spec
```js
export default {
  idx: 64, name: 'Sir Howard Douglas Hall',
  colors: { wall:'#a08b6e', trim:'#e9e4d6', roof:'#3d4148', ... },      // your own names, reuse by name anywhere a color is wanted
  win: { A: {w:1.1,h:2.0,type:'sash',panes:[3,2],frame:'trim',...}, B:{...} },   // named openings
  masses: [ {
    id:'main', poly:[[x,y],...] /* CCW */ | 'footprint',
    z0: optional bottom (default: 1 m below lowest ground), top: 9.2 /* eave / parapet height */,
    wall: {mat:'brick', color:'wall'},                      // default wall
    base: {h:1.2, mat:'stone', color:'...'},                // plinth, h is a Z value (top of plinth)
    bands: [{z:4.1,h:.25,out:.06,color:'trim'}],            // string courses round the mass (faces:[..] limits them)
    cornice: {h:.5,out:.35,color:'trim',dentils:true},      // at the top
    quoins: {w:.5,color:'trim'},                            // corner blocks
    roof: { type:'flat', parapet:.6, cap:'trim', mat:'gravel' }
        | { type:'hip', h:3.5, over:.4 }                    // rectangle-ish; h = ridge above eave
        | { type:'gable', h:3.5, axis:'x'|'y', over:.4 }    // ridge direction; gable ends become part of the wall
        | { type:'mansard', h:3.6, in:1.1, top:.5, curve:0..1 }   // steep part h tall, inset `in`, then a low hip `top` high
        | { type:'shed', h:2, dir:'+x'|'-x'|'+y'|'-y' }     // high side
        | { type:'pyramid', h:4 } | { type:'dome', h:3 } | { type:'barrel', h:3, axis } | { type:'none' },
        // all roofs: mat:'shingle'|'slate'|'metal'|'copper'|'gravel'|'membrane', color:'roof'
    faces: {                                                // key = edge index of THIS poly
      0: { wall:{...}, rows:[ row, ... ], items:[ item, ... ], hide:false },
      all: { rows:[...] }                                   // applied to every face without its own entry
    } } ],
  extra(k) { ... }                                          // free modelling, see primitives
}
```
row: `{win:'A', z:1.3, n:5}` evenly spaced over the face, or `{win:'A', z, at:[2.1,5.4,...]}` (u of centres), or `{win:'A', z, from:2, to:20, step:3.1}`,
optional `m` (margin each side for `n`). `z` = sill height. Rows may repeat: `{..., floors:3, fh:3.6}`.
item: a one-off opening, `{win:'A'|{...inline}, u, z}`.

Openings are REAL holes with reveals. Fields: `w,h`; `type`: `sash` (double hung) `casement` `fixed` `curtain` (glass grid, any size) `door` `louver` `blind`
(bricked-up recess) `open` (dark void); `shape`: `rect` `arch` (semicircular head) `segment` (shallow arch) `round`; `panes:[cols,rows]`
(for sash: per sash); `bar` (mullion width), `frame` color, `fw` frame width, `depth` reveal depth (default .12); `sill:{h,out,color}|false`;
`head:{type:'flat'|'key'|'arch',h,color,out}|false`; `surround:{w,out,color}`; `spandrel:[rowIndices]` + `spandrelColor` for curtain;
`tint` glass colour, `lit` 0..1; door: `leaves:1|2, glass:0..1, color, transom:.5, side:.4 (sidelights), pull:true`.
Doors: set `z` to the floor/ground level at that point.

## Primitives in extra(k) (all in the building-local frame unless a face is given)
`k.box(x,y,z, dx,dy,dz, {mat,color,rot})` centre x,y, bottom z. `k.cyl(x,y,z,r,h,{r2,seg,...})` `k.cone` `k.sphere(x,y,z,r,{squash,half})`
`k.prism(poly,z0,z1,opt)` extrude CCW polygon. `k.lathe(x,y,z,[[r,h],...],opt)`. `k.mesh([[x,y,z]*3...],opt)` raw triangles (CCW from outside), `k.quad(a,b,c,d,opt)`.
`k.beam([x,y,z],[x,y,z],w,h,opt)`. `k.mass({...})` same fields as `masses`.
Face-anchored: `k.on(massId, face)` returns `f` with `f.p(u,z,out)` → [x,y,z], `f.len`, and
`f.box(u,z,w,h,out,opt)` slab stuck on the wall (u centre, z bottom), `f.window(win,u,z)` surface-mounted window (no hole),
`f.pediment(u,z,w,h,out,opt)`, `f.columns({u:[...],z0,z1,r,out,color,order:'doric'|'ionic'|'square'})`, `f.pilasters({...same})`,
`f.portico({u,w,z0,z1,out,n,r,roof:'flat'|'gable',color,railing})`, `f.steps({u,w,z,rise /*total drop*/,run,rails,cheeks,mat})` (top landing at z, going down and out),
`f.text('HEAD HALL',u,z,h,{color,out,font})`, `f.canopy({u,w,z,out,h,color,posts})`, `f.rail(u0,u1,z,{out,h,color})`, `f.lamp(u,z)`.
Roof things: `k.dormer({x,y,z,face:'+x'|'-x'|'+y'|'-y',w,h,depth,win,roof:'gable'|'arch'|'shed'|'flat',color,roofColor})` (x,y = front centre of the dormer, z = its sill),
`k.chimney(x,y,z,dx,dy,h,{color,cap})`, `k.cupola({x,y,z,w,h,sides:4|8,roof:'cone'|'dome'|'ogee',color,roofColor,vane})`, `k.flagpole(x,y,z,h)`, `k.vent(x,y,z,s)`, `k.hvac(x,y,z,dx,dy,dz)`.
Materials: `brick stone ashlar rubble concrete stucco siding(v: vertical) metal panel wood paint shingle slate copper gravel membrane glass`.

## Rules
Follow the scan for size and height (check: `python3 src/fit.py <slug>`), follow the photos for everything else. Do not invent: where no photo shows a side,
continue the visible side's pattern and list it under "Not seen" in the sheet.

## Workflow
- Read `site/b/sir-howard-douglas-hall.js` (finished example) and skim `class Kit` in `site/kit.js` for exact options.
- Write `site/b/<slug>.js`; look at it with `python3 src/see.py <slug> <views…>` (8 s; prints fit numbers and warnings, saves `out/see/<slug>.jpg`: open it with Read).
  Views: `n ne e se s sw w nw` from the air, `f<face>[,distance[,u[,height]]]` standing in front of footprint face, `x,y,z>x,y,z` local eye>target. `NAME=x` changes the file name.
- Always put your render next to the photos in the ref folder and correct what differs: proportions, window count and rhythm, colours, roof shape, entrance.
- Targets: IoU above .9 (steps, porches and overhangs count as extra, which is fine), median height error below .3 m, no warnings.
- Albedo: hexes in the sheets were sampled from sunlit photos. Brick usually has to be a bit darker than the photo. `coursed` = squared coursed sandstone, `rubble` = irregular.
- Budget: under 60k triangles for a big building, 25k for a house. Use shader panes (`panes`) rather than modelling muntins. `fine:true` puts small parts in the layer that is only drawn nearby and casts no shadow.
- More options: mass `noWalls`; roofs `type:'profile', profile:[[inset,height],…]` (convex outlines, or small insets on concave ones), `hip` with `slope` (degrees) or `cut` (truncate at this height), `hips:{mat,w}` ridge rolls, `deck:{…}` top colour, `thick`, `fascia`;
  gable `ridge` = coordinate of an off-centre ridge; flat `parapet:0`, `cap:false`. `hip`/`pyramid`/`dome` need CONVEX outlines: compose L/T/U shapes from several overlapping rectangles, with the hidden faces `hide:true`.
  Two masses must not have walls or roofs in exactly the same plane where both are visible (flicker): offset by 0.05.
- `also:[idx,…]` in the spec hides the old automatic model of other footprints you replaced (porticos, stray pieces). A stray footprint that needs no model of its own: list it there; do not write a module for it.
- Only the scan and photos count, never decorate from imagination. If you find a kit bug, fix it in `site/kit.js` only if the fix is small and cannot change other buildings' look (others use it right now; re-read before editing, use Edit); otherwise work around it with primitives and report it.
