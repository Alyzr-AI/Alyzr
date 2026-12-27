# Clay world renderer

Draws everything in `public/assets/clay` from code, on the GPU: the landscape, the characters, the small sets and the films.

1. `node tools/clay/server.mjs`
2. Open http://localhost:4321 in Chrome or Edge and run `renderAll()` in the browser console. It takes about fifteen minutes and overwrites the files.

- `scene.glsl`: shapes, colours, light and fingerprints. Each scene is a numbered `LAYER`.
- `render.html`: picture sizes, the characters' poses (`POSES`, same order as `src/components/clay/poses.ts`) and the small sets (`SETS`, same sizes as `src/components/clay/clay-set.tsx`).
- `renderFooter()`: the clay letters, the night ground and the characters that sit on them. `src/components/layout/footer/clay-name.tsx` uses the same letter positions (`LETTERS`).
- `films.js`: the first short films and the code that writes MP4 files.
- `shots.js`: the film sets. Rooms (`ROOMS`), one looping film per kind of video (`LOOPS`: camera from, camera to, close-up, acting) and the story film (`STORY`). Sizes and names match `src/components/clay/clay-film.tsx`.
- `eras.js`: the ads for the timeline from the 1980s to 2027, one drawing per era. 2026 and 2027 are short films (`ERA_FILMS`), saved as `loop-2026` and `loop-2027`.

To redraw only part of it, open the page with a list of names:

- `/?films=story,launch,ugc`
- `/?eras=1980s,1990s`
- `/?nav=all` for the clay logo, top bar and picture frames
- `/?buttons=all` for the clay buttons
- `/?agents=all` for the four agents in their work clothes (`/?agents=video` for one)
- `/?sets=line` or `/?world=3000,` for the landscape

Use a browser with a fast graphics card. `look([frameOf(LOOPS.ugc, 12)])` in the console shows single pictures without saving.
