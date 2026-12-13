# Kingdom Pitch — pitcher intro cards (Remotion)

Seamless 5s looping intro card: 1920×1080, 30fps, silent MP4.

## New pitcher = config change
Edit `src/config.ts` (`pitcherConfig`: name, idea, description, region, ask, accent, gold, slime, shoe colors), or override at render time:

```bash
npx remotion render src/index.ts PitcherCard out/miriam.mp4 \
  --props='{"name":"MIRIAM","idea":"Grace Bakes","description":"Custom celebration cakes","region":"REGION 3","ask":"$450"}'
```

Long names auto-shrink to fit the left column.

## Commands
- `npm run studio`: live preview
- `npm run render`: render `out/pitcher-card.mp4`
- `npm run still`: render a still frame
- Seam check: render `SeamCheck` frames 0 and 150 into `out/seam_0.png` / `out/seam_150.png`, then
  `python3 scripts/seam_check.py out/pitcher-card.mp4`

## How the loop stays seamless
Every animated value is a sine with an integer number of cycles per 5s (`src/loop.ts`), so frame 150 equals frame 0. The slime drips use a sawtooth phase, but only behind envelopes that are zero at the wrap. There are no fades or entrances.
