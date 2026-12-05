# Final QA Report — AI Labs Hit the Brakes

## Delivery

- Status: **PASS / delivered**
- YouTube video: `KcEdRs2hGB0`
- Visibility: private
- Final upload filename: `Anthropic and OpenAI Just Hit the Brakes — Here’s Why.mp4`
- Runtime: 903.700 seconds (15:03.700)
- Master: 1920×1080, 30 fps, H.264 High, AAC stereo, 27,111 frames
- Final 20-shard render: GitHub Actions run `47490641587`, completed in 4 minutes 29 seconds

## Automated master checks

- Full decode: clean
- Duration against 27,111-frame plan: pass (±0.05-second gate)
- Black events: 0
- Freeze events of 3 seconds or longer: 0
- Integrated loudness: −14.15 LUFS
- True peak: −1.00 dBTP
- Loudness range: 5.60 LU
- Gate A: pass
- Gate B: pass
- Twenty word-timing anchor frames: extracted and reviewed across the full runtime

## Editorial metrics

- Locked script words: 2,347
- Aligned Whisper words: 2,326, with locked-script interpolation retained for exact word anchors
- Word-timed shots: 124
- Unique exact-subject video excerpts: 64
- Unique exact-subject stills/screens: 60
- Bespoke explanatory scenes: 15
- Word-timed explanatory overlays: 84
- Approximate screen-time mix: 38.04% exact video, 20.34% exact stills, 9.87% exact screens, 31.75% bespoke explanation
- Third-party video excerpts: each at or below the five-second editorial ceiling, source audio removed, transformed by narration/reframing/graphics
- Source URLs, rightsholders, evidence class, and risk decisions: recorded in the film manifest

## Defects found and corrected

1. The first master exposed that nested Remotion scenes were reading the global composition frame instead of scene-local time. This caused the scene animation to finish before the scene appeared. The film was not published.
2. Scenes and overlays were moved into correctly timed `Sequence` contexts and re-rendered.
3. The second master reduced the issue to five 3.2–4.2 second camera-tail holds. Publication was stopped again.
4. Continuous nonlinear, scene-specific evidence-following camera motion was extended through each scene transition.
5. The third master passed full decode, black detection, freeze detection, duration, codec, frame-rate, loudness, peak, and timing-anchor checks.

## YouTube verification

- Title: exact
- Description, chapters, six hashtags, and source links: exact
- Five SEO tags: exact
- Privacy: private
- Audience: not made for kids
- Default language and default audio language: English
- Synthetic-media disclosure: requested through the API
- Custom thumbnail: present; the named real person is shown with an authenticated CBS source frame rather than a generated likeness
- English caption track: serving
- YouTube processing: succeeded, HD

