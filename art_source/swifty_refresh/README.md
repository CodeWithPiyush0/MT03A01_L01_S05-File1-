# Swifty animation refresh

The cover wave uses `assets/swifty/wave-soft.webp`. The hint, retry, cheer and default avatar use new background-free cutouts (`assets/swifty/*-cutout.webp`). Their blue disc and white border are stationary CSS layers, shared by every mood. Only the character frames move. The avatar frames use one 400 × 400 canvas, filled-head area and face anchor, keeping the character scale consistent across frames and moods. Original gesture sequences and timings are retained; the soft line style is preserved.

The celebration talk and idle frames come from the original PNG sheets. The jump retains its original body poses; clipped white hands were repaired using an ImageGen outpaint reference, with extra transparent room in each frame. `repair-report.json` lists the repaired frames and measured horizontal margins.

The final screen waits for the narration callback before enabling the bonus interaction. Rest uses a fixed body with two eye states, so only the eyes blink. Tap, Enter or Space plays a new 16-frame belly laugh once and returns to rest. Further taps during a laugh do not restart it. Leaving the screen removes the handler and stops playback.

Runtime sheets: `../../assets/swifty/`. Player: `../../swifty-sprites.js`.

Build the header avatars with `tools/build_avatar_cutouts.cjs` from `cutout/*-generated.png`. Rebuild the cover wave with `tools/package_clean_swifty.cjs wave art_source/swifty_refresh/soft_outline/wave-generated.png soft`. The end-screen sheets are rebuilt separately with `tools/build_swifty_sprites.cjs` and `tools/finish_swifty_sprites.cjs <generated-hands.png> <generated-laugh.png>`; rerun the avatar and wave commands afterwards to restore their active descriptors. Finally run `tools/gen_asset_sizes.js`.

`cutout/alignment-report.json` records common scale/anchor measurements and checks for residual cyan backdrops. `tools/qa_avatar_circle.cjs` checks actual browser playback, fixed circle geometry, persistent white border pixels, still mode, and consistent head size. Its report and screenshots are in `cutout/review/`. Generated source prompts are in `cutout/generation-manifest.json`.

The dev-menu Cover action invalidates pending mounts and clears the celebration. Every slide jump clears it immediately, before the next slide's assets finish loading. Both the voice-synced player and optional laugh loop are stopped, and delayed callbacks are guarded against returning to a stale screen. Actual dev-menu button/dropdown regression checks are recorded in `review/dev-navigation-qa.json`.

Navigation also cancels pending asset waits and their spinners, phase-intro callbacks, and incomplete question transitions. Voice-over chains retain their mount owner, preventing an old chain from continuing on another page. Rapid navigation, cancelled intro callbacks, ordinary cover start, and a deliberately held VO download are checked by `tools/qa_dev_navigation.cjs` (`review/dev-rapid-navigation-qa.json`).

Review images and the automated browser report are in `review/`. The tap laugh plays a 2.35-second original cartoon duck chuckle on a separate reusable SFX element. It replaces the rejected human giggle. Repeated taps cannot layer it, leaving the screen stops it, and dev mute is respected. Rebuild it with `node tools/build_duck_laugh.cjs`; source details are in `duck-laugh-source.json` and browser checks in `review/laugh-sfx-qa.json`.
