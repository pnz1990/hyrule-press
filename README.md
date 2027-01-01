# hyrule-press
Zelda OOT remake guide inspired on 90s games magazines 

[Open Hyrule Press](https://pnz1990.github.io/hyrule-press/)

## Run locally

Serve the repository root with `python3 -m http.server 8000` and visit http://localhost:8000/. No build or backend is required.

## Save data

Progress, bookmarks, selected age, region and last page use the browser's local storage under `hyrule-press-1`. Use **Progress → Export** in the original browser and **Progress → Import** on a different domain, browser or device. Importing replaces the destination save after confirmation. Keep backups out of the public repository.

## Publishing

The static entry point is `index.html`. Keep the assets alongside it. The GitHub Pages publishing branch is `gh-pages` at the repository root. To release a new version from an up-to-date main branch, run `git push origin main:gh-pages`.

## Credits

Independent fan guide. The Legend of Zelda, game imagery and map are © Nintendo. See the in-app atlas for references. Third-party library and font licenses are included alongside the assets.

## Dungeon atlas

[Jump to the atlas](https://pnz1990.github.io/hyrule-press/#page-69). 37 route spreads link 222 individual steps to the original checklist. Select a number to follow a stop. Route diagrams show travel order. Floor overlays are approximate landmark guides, not exact walking tracks. The castle and training ground use route diagrams only.

Floor screens © Nintendo via [QuestFern's interactive atlas](https://questfern.com/oot/guides/interactive-map/). Route references include [QuestFern](https://questfern.com/oot/). This is an unofficial guide.

## Turning pages

Drag across a page in either direction. Vary the pull height to tilt the curl. A short drag settles back and a flick carries through. The slider and index fan up to four leaves in a single-page layout and five in a spread. Reduced motion skips the animation. Three.js provides the transformation matrices for each hinge, leaving text and controls in the DOM.

Run `node tests/atlas.cjs` from the repository root to check both page layouts, route coverage, floor assets and checklist synchronization.

### Reproduce the swipe benchmark

In a temporary checkout, prepare the previous reader and serve both builds on the same local origin. Use a fresh browser profile because the test changes the saved reading position.

```sh
git show 578d29e:paper.js > baseline.js
git show 578d29e:style.css > baseline.css
git show 578d29e:index.html | sed 's/paper.js/baseline.js/;s/style.css/baseline.css/' > baseline.html
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/tests/benchmark.html and repeat with `?reverse`. The 390 × 844 reader runs four warm-ups, then 12 synthetic swipes each way with a 95 ms gap. The timed section includes input dispatch and one synchronous layout after the first movement. It excludes idle preparation, later animation frames, browser painting and display latency. The complete route must be 7 → 19 → 7.
