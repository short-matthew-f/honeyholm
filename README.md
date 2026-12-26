# Honeyholm

[Settle an island](https://short-matthew-f.github.io/honeyholm/)

Choose a tile and tap a lit hex beside an existing building. Tap it again or press Build to confirm. A preview shows the neighbors and points. Undo is available until the island ends.

- Each placement earns 3 points. Gain 6 for each favorite neighbor, 3 per match and 3 for the local festival tile. Linking three or more favorites earns a 10-point bonus.
- Form a connected district of three matching tiles to earn 15 bonus points. Extending one earns 8.
- Reach the target to progress. Beat it by 30% for another star. Earn a third by triggering two district bonuses and a 30-point move. Refresh your hand with the crossed arrows. Every ten stars add a refresh, up to three extra.
- Open the map to see your best settlements. Free build lets you paint and erase tiles after completing an island. Saved designs are independent of your score and the island in play.

The tests check hex adjacency, preview accuracy, undo, refreshes, records and simulated clears of the first 60 islands.

## Install and develop

On iPhone, open the game in Safari and use Share → Add to Home Screen. Launch once online for offline play. Saves live on the current device in the browser or installed app. Clearing site data erases them. Updates download automatically and wait for a break in play before reloading.

Open index.html directly to play from source. No package installation is required.

- `node test.mjs` runs the game logic tests.
- `node pack.mjs` builds a portable HTML file in the parent directory.
- `node pack.mjs --pages` builds the PWA in _site. Serve that directory on localhost for offline testing.

GitHub Actions tests and publishes main to Pages. The art is drawn in Canvas and SVG. Audio cues use Web Audio. Font licenses are in fonts/.
