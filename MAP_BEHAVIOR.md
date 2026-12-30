# Map behavior

Vibe Quest keeps every listing individually discoverable, including several listings at one venue or several pins that visually collide at the current zoom.

## Example listings

**Show examples** starts on and remembers the visitor’s choice in this browser. Turning it off hides examples from map pins, results and Roll the Dice without moving the map or clearing other filters. Saved examples and shared links still open with the example label. Choosing **Show examples on map** from an example’s details turns the switch back on.

## Pin placement rules

1. A listing with no nearby collision stays on its exact public map coordinate.
2. At local zoom levels, pins whose centers land within 28 screen pixels form one visual map spot. At zoom 6 and below, only pins within 12 pixels of the first pin in a group join it. This keeps a chain of towns from merging into one block. Placement is recalculated after every pan and zoom.
3. Two listings spread horizontally, three form a triangle, and four form a diamond.
4. Five or more listings use a centered grid with 32 pixels between pin centers. At zoom 4 and below, spacing shrinks by 20% and the icons retain 24-pixel tap targets. At zoom 6 and below, any targets that still overlap move to nearby open positions, with isolated pins placed first.
5. Ordering is stable: listings happening today come first, then upcoming, then anytime listings; title and ID break ties. Pins do not randomly swap places while browsing.
6. Fan-out changes only the rendered pin position. Search, map bounds, directions, privacy, and listing data continue to use the listing's original public coordinate.
7. Hover and tap labels identify the individual listing and note how many listings share that map spot.

The public map currently renders at most 150 pins at once. At substantially higher city density, the next scaling step is server-side viewport queries plus count clusters at low zoom, while preserving this fan-out behavior after clusters are opened.
