# Cooler log

The 100-round pass on the landing (founder, 2026-10-18). Ten rounds per version; round 10 of each cycle is the synthesis.

| What | Where | When |
|---|---|---|
| The rounds | this table | every round |
| Filmstrips | scratchpad, not committed | every round |
| Verified on | `astro build` + `astro preview` :4399 | every round |

| Round | Version | Change | Verified |
|---|---|---|---|
| 0 | v0.0 | Baseline: main at 0b09b54 (the passage). Faults: 38–48% blank fog; end sky grey-cream; Couple App a smudge; dreams flat on the sky. | filmstrip `base` |
| 1 | v0.1 | `.heaven`: the open sky (mint zenith, warm horizon, sun glow by Whimsy) rises under the mist. End sky no longer grey-cream. | `r01` |
| 2 | v0.2 | Mist peak 1 → .72, crossing shorter; dreams present from 30%. Cloud shapes survive the crossing. | `r02` |
| 3 | v0.3 | Cloud rush: two rigs of soft plates born at the vanishing point, rushing out past the lens (`rush()`). The crossing is flight, not a fade. | `r03` |
| 4 | v0.4 | Rush plates start at .75 and mix `island-base` / `island-misty`: no copied stickers. | `r04` |
| 5 | v0.5 | Rush starts at 27% / 33%, after the mark begins to dissolve: no cloud over a solid mark. | `r05` |
| 6 | v0.6 | Couple App bloom → a pearl: two light layers turning at 26s / 41s. Reduced motion stops them. | `r06` |
| 7 | v0.7 | Dreams lit at rest: a cream-and-blush glow 1.9× the slot behind each, .8 at rest, 1 on hover. | `r07b` |
| 8 | v0.8 | Slot focal point (`--focal`, `--focal-zoom`). Whimsy frames the fairy and the island, not the script lettering. | `r08` |
| 9 | v0.9 | Dream numbers hand-lettered (Caveat 1.7rem, -6°, mint-deep with paper halo). | `r09` |
| 10 | **v1.0** | Synthesis. Dreams and rush plates held at opacity .001 before they show, so they decode at the landing: slow frames 2–3% → 0.3–1%, worst 50 → 33ms (old site ~1%, 33–50ms). Landing frame vs old: 0 pixels differ. Phone and reduced motion checked. | `v1d` `v1m` `v1rm`, `perf.py`, `land.py` |
| 11 | v1.1 | Cursor camera listens on the stage, not the mark. The open sky now follows the pointer (old: frozen once the mark retired). Brush blooms stop when the mascot is gone, read from scroll, not computed style. | `--pointer-x` 0.795 after scroll (old: empty) |
| 12 | v1.2 | `.glimpse__bob`: each dream floats whole (painting, glow, name) at 9.5 / 7.8 / 11s. The picture no longer slides inside its circle. | `r12` |
| 13 | v1.3 | Fairy dust: 24 motes (sparks + out-of-focus orbs), seeded positions, each its own tiny layer. Rises in with the sky. | `r13` |
| 14 | v1.4 | Choosing: the painting leans in 7% toward its focal point; a brush-stroke underline draws under the name. | `r14` hover shot |
| 15 | v1.5 | Stage is full height in the passage (was capped at 900px: bare strip on tall screens). Short phones (≤780px) tighten the constellation. | 390×844, 360×740, 430×932, 1440×1100 |
| 16 | v1.6 | Sun rays: a 1000px repeating-conic plate behind Whimsy, swaying ±5° over 34s, rising with the sky. 1500px cost 1–5% slow frames; 1000px: 0.35–0.73% (old site 0.8–1.6%). | `r16`, `perf.py` (headless GPU) |
| 17 | v1.7 | The painting in flight keeps its round bleed (`::view-transition-image-pair` mask). It flew as a hard square for 600ms. | `vt` frames |
| 18 | v1.8 | Couple App pearl: short feather (86%) and a light rim: an object, not a smudge. | `r18` |
| 19 | v1.9 | Inside the cloud is pastel: the mist carries blush and mint at the frame edges. | `r19` |
| 20 | **v2.0** | Synthesis. Sky life (dust, rays, pearl, bob) sleeps until the sky opens (`.is-open`, one flip per crossing). Every scroll keyframe is transform + opacity only: `visibility` / `pointer-events` moved to the class. Dust 24 → 16. 1×: 0.37% slow (old ~1%). 4× CPU: 5.9% → 2.9% (old 2.2%). Landing: same box; 7,537 edge pixels differ by ≤46 levels because the mark is now its own GPU layer (sharpness 6.24 vs 6.18). Click, Back (1260/1260), Tab to dreams checked. | `p5.sh`, `land.py`, `vt.py`, `v2d` |
| 21 | v2.1 | The pearl is one shared style (`global.css` `.pearl`) on the landing and the Couple App field: the click carries the same object. The field's old blurry bloom is gone. | `r21` |
| 22 | v2.2 | Field hero carries the dream's light: a warm glow behind the painting. The field number is hand-lettered. | `r22` |
| 23 | v2.3 | Back to the Dreamland: pinned pill, 158×44px, paper halo. The Kits runs five screens; the way home no longer scrolls away. | box measured at scroll 3000 |
| 24 | v2.4 | The forest grows: a vine extends down beside the entries as the section passes (translate out of a clip; scaling squashed the drawing). Outside the widest entry; hidden under 1100px. | `r24` |
| 25 | v2.5 | Whimsy's quote: the 3px rule (the page's one hard edge) → a blush opening mark. | `r25` |
| 26 | v2.6 | Each field lands on the cloud floor. Cropped in its own box from the measured alpha (art starts at row 160/670): no clipped top, no extra page height. | `r26` 1440 + 390 |
| 27 | v2.7 | All 20 forest source links pointed at `#` (jumped to the top). They render as hand-lettered labels until a real address exists; real links get a 44px hit area. | 0 `href="#"` in `dist/fields` |
| 28 | v2.8 | Grove clearing fades out inside its box (`closest-side`): it showed as a rounded card. | `r28c` contrast-boosted |
| 29 | v2.9 | Field arrival: the cloud banks part outward to their places (1.6s, `translate`, composes with the scroll hang). | left edges 931→1008, 34→-43 |
| 30 | **v3.0** | Synthesis. Contrast: 0 fails on landing, three fields, 1440 + 390. Landing 1×: 0.0% slow; 4×: 2.26% (old 2.22%). Kits field: 0.0%. Click → field, Back → 1260/1260. | `contrast.py`, `p5.sh`, `vt.py` |
| 31 | v3.1 | Whimsy rides a small cloud that floats with it, over the painting's lower rim only (covers the script lettering, not the island). Screen shapes 1024×768, 1800×900, 1920×1080 checked. | `r32c`, `r31a/b` |
| 32 | v3.2 | A warm lamp follows the pointer in the open sky: reads the published damped pointer, `translate` only, fine pointers only. | `r33` |
| 33 | v3.3 | Dream names arrive nearest first, a breath apart (per-dream `animation-range`). | `r34` |
| 34 | v3.4 | Dawn: the sky comes out warm and clears to day as the dreams settle (`.heaven::after`, opacity on the journey). | `r35` |
| 35 | v3.5 | Phones: the top bank rises less (`cam-far-m`) and stays on the top edge of the open sky. | `r36` |
| 36 | v3.6 | Each dream has its own aura from §1: tan (Kits), blush (Whimsy), mint (pearl). | `r37` |
| 37 | v3.7 | Keyboard focus: a separate 3px mint-deep ring. The old rule removed the mask (hard disc) and its outline never showed. | `r38c` |
| 38 | v3.8 | Tried: a larger scroll cue. **Reverted**: the cue is part of the landing frame, which the founder fixed. | land diff back to v2.0 state |
| 39 | v3.9 | Field pages: the speck-like `motes` plates → soft `island-misty`. The vine renders only where saplings exist. | `r39` |
| 40 | **v4.0** | Synthesis. 1×: 0.0%; 4×: 2.54% (old 2.22%). Contrast 0 fails. Click / Back 1260/1260. Reduced motion: two still panels, cushion and pearl in place. | `v4d`, `v4rm`, `p5.sh` |
| 41 | v4.1 | The rush is a third wave and asymmetric: uneven sizes, positions, timing; a last wisp passes almost through the lens. The 2×2 grid read as arranged. | `r41`, fine strip `c5` (no dead stretch) |
| 42 | v4.2 | Click: the unchosen dreams fly past the lens outward (each its own direction, gone by halfway); on Back they come in from depth. | `vt` frames |
| 43 | v4.3 | Emergence: light opens from the vanishing point behind the dreams as you leave the cloud. 4×: 3.0% (budget 5%). | `r43`, `p5.sh` |
| 44 | v4.4 | Field hero glow uses its dream's aura (tan / blush / mint). Phone crossing checked. | `r44f`, `r44` |
| 45 | v4.5 | "The forest *within*": "within" hand-lettered in mint. Same words. | `r45` |
| 46 | v4.6 | Caveat 600 split: a 3KB digits-only cut (inlined, `block`) for the landing's numbers; the 51KB face only where words use it. Landing 527KB → 481KB (old 479KB). | response sizes |
| 47 | v4.7 | Fields preload the one hand weight they use (600, `swap`); the 400 face is no longer fetched (−50KB per field). `optional` could leave a first visit in the fallback cursive. | one Caveat request, `fonts.check` true |
| 48 | v4.8 | Forest icons grow up out of their ground as they enter (transform only). | `r48` |
| 49 | v4.9 | Whimsy's field hero keeps the sky slot's focal framing, so the flight keeps its crop. Tried and **reverted**: a drift on the lower bank (it moves the landing frame; 4× rose to 3.3%). | `r49` |
| 50 | **v5.0** | Synthesis. 1×: 0.0%; 4×: 2.52% (old 2.22%); Kits field 4×: 0.0%. Contrast 0 fails (4 views). Click, Back (both directions filmed), reduced motion. blocklint 0, tests 3/3. | `p5.sh`, `vt.py`, `vtback.py`, `v5r` |
| 51 | v5.1 | Aura is a ring (clear at the painting, peak at 52%, gone by 92%) and tan is held to .22: the Kits halo read muddy. | `r51` |
| 52 | v5.2 | The pearl gets a still, crisp specular glint (`.pearl__glint`, its own layer above the turning lights) and a 93% edge. | `r52c` |
| 53 | v5.3 | The send-off: as you start into the cloud (14–30%), the mascot paints a ring of 7 blooms into it, once per pass, re-armed at the landing. | 7–9 `.bloom.is-open`, `r53s` |
| 54 | v5.4 | A grove with four scenes is two by two (it left an orphan in three columns). | `r54s` |
| 55 | v5.5 | Tried and **reverted**: a slow push-in on each painting (a moving child inside a mask redraws the mask every frame: 1× 0→0.44%). New tool `pab.sh`: old and new interleaved, so load hits both. Delta at 4×: +0.74pt. | `pab.sh` |
| 56 | v5.6 | Paper grain (inline SVG turbulence, ink-brown at 9%) in the open sky and the field ground. Not on the landing frame. | `r56c`, land diff unchanged |
| 57 | v5.7 | Phones: the field hero starts below the pinned back pill. | `r57all` |
| 58 | v5.8 | Phones: the Couple App pearl at 62% with top room. | `r58` |
| 59 | v5.9 | No-JS check: landing is two still panels (1800px), The Kits field shows every entry and the full vine. | `r59` |
| 60 | **v6.0** | Synthesis. Send-off trimmed 9 → 7 blooms (+0.2pt at 4×). 4× interleaved: new 3.0% vs old 2.71% (+0.29). Contrast 0 fails. Click / Back both ways. blocklint 0, tests 3/3. An outside design review was commissioned for cycle 7. | `pab.sh`, `vt.py`, `vtback.py` |
| 61 | v6.1 | Review #3: dream glow 1.9× → 1.45× the slot. Half the sky had gone milky. | `r61` |
| 62 | v6.2 | Review #4: the round bleed starts later (full strength to 74% in the sky, 66% on the field and in flight). More painting at full strength; still no rectangle. | `r62all` |
| 63 | v6.3 | Review #8: the field's top-right cloud moves behind the painting (it sat in front of Whimsy's art). | `r63` |
| 64 | v6.4 | Review #6: on click the old page leaves in 320ms and the new page's words wait 120ms: no title under the flying painting. | `r64` |
| 65 | v6.5 | Review #2: names arrive 58–76% (was 70–88%), nearest first. | `r65` |
| 66 | v6.6 | Review #1 (the part inside the founder's concept): the mark dissolves 26–37% (was 26–44%); the veil clears by 42%. Shorter ghost. | `r66` |
| 67 | v6.7 | Distance haze is sky-coloured (#dcf2e4) at .5: cream haze turned the arriving paintings sepia. | `r67` |
| 68 | v6.8 | Review #12: forest icons 40 → 52px (grove 56 → 64px). | `r68`, boxes 52×52 |
| 69 | v6.9 | Review #5: the pearl lifts to (58%, 66%), clear of the lower bank. 1440, 1024, 1800 wide checked. | `r69all` |
| 70 | **v7.0** | Synthesis. 4× interleaved: new 2.16% vs old 2.62% (now faster than main). 1×: 0.46%. Grain had pushed the field eyebrow to 4.48:1 → ink-green 7.0:1, tagline wood-deep 5.5:1. 0 contrast fails. Skipped from the review: back pill (already 44px, measured), copy moves (founders' words), top-edge clouds (founder's reference frame). | `pab.sh`, `contrast.py` |
| 71 | v7.1 | The field painting keeps floating after arrival (same 9.5s breath as in the sky, on `translate`). Field 4×: 0.0%. | top 99.3 → 94.2 over 3s |
| 72 | v7.2 | A bud on the vine beside each forest entry, opening as it enters (scale). | `r72` |
| 73 | v7.3 | One small wisp crosses the open sky behind the dreams (70s, plate-sized layer, sleeps until the sky opens). 4× interleaved: new 2.36% vs old 3.15%. | `r73`, `pab.sh` |
| 74 | v7.4 | Dark OS theme: forest text had gone cream on the light ground (1.1:1). `.dreamground` pins the light text roles (docs/decisions.md). 0 fails under dark. | `contrast.py` with `SCHEME=dark` |
| 75 | v7.5 | The back pill's focus ring is round (`radius-full`), not the global 8px corners. | `r75` |
| 76 | v7.6 | "← the Dreamland" lands in the open sky (`/#dreams`, an anchor at the journey's foot), as Back does. Was: the top of the landing. | scrollY 1260/1260, 1182/1182 phone |
| 77 | v7.7 | Checked: all three fields prefetched while the sky shows; click → loaded 211ms. | request log |
| 78 | v7.8 | Speculation rules prerender a field on hover (`moderate`, never eager). Verified: the attempt fires on hover; the test browser refuses it only for automation (`PrerenderingDisabledByDevTools`). Not verified: activation in a normal Chrome. | CDP `Preload` events |
| 79 | v7.9 | No grey tap rectangle on Android (`-webkit-tap-highlight-color: transparent`); the back pill presses on `:active`. | built CSS |
| 80 | **v8.0** | Synthesis. Caught: the round-73 wisp showed on the landing frame → hidden until `.is-open`. Landing diff back to 7,537 (layer resample only). 1×: 0.46%. 4× interleaved: new 3.42% vs old 3.06% (+0.36, one 12.9% outlier on new). Contrast 0 fails, light and dark. blocklint 0, tests 3/3. | `land.py`, `pab.sh`, `contrast.py` |
| 81 | v8.1 | Each field has its own air: 16 seeded motes over the painting — lantern gold (Kits), blush dust (Whimsy), mint (Couple App). Field 4×: 0.0%. | `r81` |
| 82 | v8.2 | Checked: the field pearl carries glint, rim and motes. | `r82c` |
| 83 | v8.3 | Big screens: dream caps raised to the paintings' own 640px (Kits 640, Whimsy 440, pearl 340); names and numbers grow past 1440. 1440 unchanged. | `r83all` 2560 / 1920 / 1440 |
| 84 | v8.4 | Field clouds on screen at arrival load eagerly. Couple App largest paint 1256 → ~110ms; Kits 132ms. Layout shift ≤ 0.002 on all 4 pages, both sizes. | PerformanceObserver |
| 85 | v8.5 | The scrollbar is sage on the sky's mint (`scrollbar-color`), not system grey. | built CSS |
| 86 | v8.6 | Touch: a tap no longer leaves the hover look stuck on a dream after Back (`@media (hover: none)` override; keyboard focus keeps it). | underline scale: mouse 1, touch 0 |
| 87 | v8.7 | Filmed the pill → sky flight: the painting lands in its slot. Known: one ~16ms plain-mint frame at the page swap (main had three). | screencast stddev per frame |
| 88 | v8.8 | The pearl's glint slides 5% on hover, like a reflection as you lean in. | `r88` |
| 89 | v8.9 | Selected text is ink on mint (`::selection`), 9.7:1. | computed ratio |
| 90 | **v9.0** | Synthesis. Landing diff 7,537 (unchanged since v2.0: layer resample). 1×: 0.46%. 4× interleaved: new 3.0% vs old 2.69% (+0.31). Whimsy field 4×: 0.45%. Contrast 0 fails light and dark. Click / Back / pill. blocklint 0, tests 3/3. | `v9`, `v9m`, `v9rm` |
| 91 | v9.1 | Mist peak .72 → .58: the rushing clouds now carry the crossing, the cream wash is thinner. | `r91` |
| 92 | v9.2 | Portrait tablets (≥601px, aspect ≤ 4:5) get the diagonal constellation at tablet sizes; they had the landscape one crowded at the top. | `r92` 768×1024, 834×1194, 1440 |
| 93 | v9.3 | Sky dust 16 → 12. 4× interleaved: new 1.75% vs old 3.07%. The sky reads the same. | `pab.sh`, `r93` |
| 94 | v9.4 | The forest vine ends in a blossom that opens as the last entries pass. Phone 4× check: new 2.74% vs old 3.05%. | `r94` |
| 95 | v9.5 | A Dreamland 404: the whole mark on the sky with the landing's warm glow and the "← the Dreamland" pill (to the open sky). No new words. Not in the sitemap. | `r95all`, contrast 5.01:1 |
| 96 | v9.6 | `theme-color` #c9edda: the phone's browser bar takes the sky's colour. | meta in all 5 pages |
| 97 | v9.7 | Removed what nothing uses: `World.astro`, `sky-near` / `sky-front` plates (hard edges, never placed), `logo@900`, two unused mascot formats (−172KB deployed). | grep: 0 references |
| 98 | v9.8 | The send-off ring is sized to the screen, not fixed pixels: 7/7 blooms on screen at 1440 (was 2), 5/7 on a phone (was 3). | bloom centres measured |
| 99 | v9.9 | The field hero answers the cursor: words shift against it, the motes with it (written to the two elements directly; a custom property on the hero cost 4% at 4×). Field 4×: 0.42%. | word −5px, air +18px |
| 100 | **v10.0** | Final synthesis. Landing frame: same box and pixels as main except the 7,537-pixel layer resample along the logo's outline. Landing 1×: 0.46%. 4×: new 1.76% vs main 2.68%. Phone 4×: 2.7% vs 3.2%. Click, Back, pill → open sky. Contrast 0 fails on 4 pages, light and dark. blocklint 0, tests 3/3, typecheck clean. | `v10`, `v10m`, `v10rm` |
