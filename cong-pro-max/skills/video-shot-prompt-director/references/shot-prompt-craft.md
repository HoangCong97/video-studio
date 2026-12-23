# Cinematography & AI Prompt Craft Handbook (Stage 3)

Concrete rules for Stage 3 (`video-shot-prompt-director`), grounded verbatim in [video-handoff.schema.json](../../../../data-contract/video-handoff.schema.json) (`#/$defs/shot`, `#/$defs/image_prompt`, `#/$defs/video_prompt`) and optimized for reference-conditioned **T2I → I2V** pipelines (Google Flow / Flux / Imagen / Veo / Kling / Runway).

---

## 1. Beat-to-Shot Splitting Grammar (`beats[]` → `shots[]`)

### 1.1 Duration & Mandatory Split Triggers
- **Shot duration (`duration_sec`)**: **4–8s** standard (`3–5s` for crisp prop inserts or silent reactions; avoid > 8s because I2V models suffer temporal drift/morphing past ~8s). Use clean integer seconds (`3, 4, 5, 6, 7, 8`).
- **Global budget**: Sum of `shots[].duration_sec` stays within **±15%** of `project.target_duration_sec` (> 20% drift triggers `[WARN]`).
- **1 Beat → 1 Shot** only when: `estimated_duration_sec` is `4–8s`, **1 primary visual verb**, **≤ 1 speaking turn**, and **≤ 4 visible reference entities**.
- **Mandatory Split Triggers (1 Beat → 2+ Shots)**:
  1. **Duration > 8s**: Split into 4–7s shots (e.g., 12s beat → `6s + 6s` or `4s + 4s + 4s`).
  2. **Multi-verb action**: Beat packs > 1 physical state change (*"walks in, sits, opens letter, gasps"*) → **1 shot = 1 primary visual verb**.
  3. **Dialogue exchange**: ≥ 2 `dialogue[]` turns across different `character_id`s → split into shot / reverse-shot coverage.
  4. **Key prop reveal/interaction**: Handling or inspecting a `prop_*` → split out a 3–5s `close_up` / `extreme_close_up` insert shot.
  5. **Reference slot overflow**: Visible `character_ids + prop_ids + location_id > 4` → split into narrower compositions keeping each shot ≤ 3–4 `reference_ids`.
- **Traceability**: Put `"source_beat_id": "sc_XX_bt_YY"` inside `shot.extensions` (never top-level on `shot`). Number `shot_id` sequentially per scene (`^sc_[0-9]{2,3}_sh_[0-9]{2,3}$`) with contiguous 1-based `order`.

### 1.2 Scene Coverage & Spatial Continuity Rules
- **Establishing Rule**: Shot 1 of every scene with a new `location_id` (or `time_of_day`) establishes geography (`extreme_wide`, `wide`, or `medium_wide`). *Exception*: cold-open detail hook (`close_up` / `extreme_close_up`) only if Shot 2 widens to `medium_wide` or `wide`.
- **Dialogue Coverage (Shot / Reverse-Shot + Reaction)**:
  - Canonical pattern: `medium_wide`/`medium` two-shot → `over_the_shoulder` (Speaker A) → `over_the_shoulder` or `medium_close_up` (Speaker B) → optional 3–4s silent `close_up` reaction shot.
  - **Vietnamese lip-sync hygiene**: For longer lines (5–8s), favor `over_the_shoulder` (behind speaker), `medium`, or cutting midway to listener reaction; reserve frontal `close_up` speaking shots for short, decisive lines (≤ 4–5s).
- **Insert / Cutaway Shots**: `close_up` or `extreme_close_up` (`high_angle` or `eye_level`, 3–5s) on props/hands/environment. Also act as **continuity bridges** hiding large pose jumps between wider shots.
- **180-Degree Axis, Eyeline & Fixed-Landmark Lock**: Lock **both** each character's screen side/gaze vector **and** fixed spatial landmarks (shrine, doorway, table, guardrail) per scene inside `scene.extensions.axis_of_action` and `shot.extensions.continuity.screen_direction`. Never flip sides across a direct cut unless crossed via a neutral cutaway (`extreme_close_up`, `birds_eye`, `pov`) or continuous `orbit`/`tracking` move. When a character turns around to face a newcomer, verify fixed landmarks stay on their geometrically true side and never teleport behind the newcomer.
- **Location Landmark Fidelity (No Foreign Landmarks)**: Never describe a signature landmark belonging to another `loc_*` inside a shot bound to the current `scene.location_id` (e.g., do not depict the ancient banyan tree inside a road-only `loc_misty_road_night` shot). Keep transition shots strictly inside the current location's locked visuals (e.g., distant light glow in the mist) and reveal the next landmark on Shot 1 of the next scene.
- **Scene-Boundary Action Alignment**: Every shot's `action_summary` must match the exact `scene.location_id` and Frame-0 state depicted in `image_prompt` — never copy an exit verb from Scene N (e.g., *"jumps on motorbike outside the stall"*) onto a shot already placed inside Scene N+1 (e.g., *"speeding at the foggy curve"*).
- **30-Degree / Framing-Shift Rule**: Cutting on the same subject requires shifting ≥ 1–2 steps on the `shot_size` ladder and/or changing `camera_angle` to avoid jump-cut stutter.

### 1.3 Visual Variety Guardrails (Exact Schema Enums)
- **Shot-Size Ladder**: `extreme_wide` → `wide` → `medium_wide` → `medium` → `medium_close_up` → `close_up` → `extreme_close_up` (specialty: `over_the_shoulder`, `pov`).
- **V1 (No Identical Consecutive Pair)**: Never repeat identical `(shot_size, camera_angle)` on consecutive shots `N` and `N+1`. *Sole exception*: alternating `over_the_shoulder` + `eye_level` reverse-shots where foreground/background characters and eyeline swap.
- **V2 (Max Run Length)**: Never use the same `shot_size` > 2 consecutive shots; never use `camera_movement: "static"` > 2 consecutive shots (unless deliberate stillness with shifting framing).
- **V3 (Angle Discipline)**: `eye_level` is baseline (60–75%). Motivate non-neutral angles: `low_angle` (power/awe/tension), `high_angle` (vulnerability or tabletop prop insert), `birds_eye` (isolation/map), `dutch_angle` (shock/disorientation — max 1–2 per scene).
- **Aspect-Ratio Framing (`project.aspect_ratio`)**:
  - `16:9` / `21:9`: horizontal rule-of-thirds, side-by-side two-shots, deep negative space, `over_the_shoulder`.
  - `9:16` / `4:5`: tighten framing one notch (`medium`, `medium_close_up`, `close_up`), stack depth vertically, minimize wide `pan_left`/`pan_right`.

### 1.4 Vietnamese Dialogue & Narration Timing (Zero Duplication)
- **Speech Rate**: **2.5–3.0 words/s** (calm/wistful `2.2–2.5`; conversational `2.6–3.0`; urgent `3.0–3.5`), plus **0.5s** lead/tail buffer per shot (**0.4s** gap between speakers).
- **Word-Cap Formula**: `max_words ≈ floor((duration_sec - 0.5) * 2.8)` → **4s ≈ 9–10w**, **5s ≈ 12–13w**, **6s ≈ 15–16w**, **8s ≈ 20–21w**.
- **Conservation Rule**: Every narration/dialogue line from Stage 1 `beats[]` maps **exactly once** across `shots[]`. Never clone a full beat line onto multiple shots. Split overlong narration cleanly on Vietnamese clause boundaries (`,` `.` `...`) with identical `speaker_id`/`emotion`. Silent inserts/reactions get `narration: null` and `dialogue: []`. Avoid overlapping non-null `narration` and non-empty `dialogue[]` in the same shot.
- **`audio_cues` Split**: Carry `bgm_mood` and `ambience` smoothly across sibling shots; place each `sfx` strictly on the shot where the event happens.

---

## 2. Keyframe `image_prompt` Craft (T2I + Reference Conditioning)

### 2.1 Core Rule: **Frame-0 Stillness + Reference Echo**
Describe **ONLY the static initial keyframe (`t = 0s`)** in `project.prompt_language` (default `"en"`). No camera moves, no multi-step verbs (`then turns`), no weight syntax `(word:1.4)`. Target **55–110 English words** in one tight cinematography paragraph.

### 2.2 Exact 7-Clause Prompt Formula (Token-Priority Order)
1. **Shot Size & Camera Angle**: Natural wording matching `shot_size` + `camera_angle` verbatim (e.g., `High-angle close-up`, `Low-angle medium close-up`).
2. **Subject(s) + Visible Appearance Anchors + Frame-0 Pose, Position & Direction**: Name character + 3–5 Stage 2 `appearance_tags` visible in this crop (omit shoes on `medium_close_up`!), plus frozen Frame-0 posture, hand placement, eyeline, emotion, **and explicit frame placement & facing/travel direction written directly inside `positive`** (e.g., `"positioned on screen-left in three-quarter profile riding left-to-right facing screen-right"`). Never hide screen direction solely in `composition_notes`, because T2I engines primarily read `image_prompt.positive`.
3. **Prop / Foreground Contact**: Visible `prop_*` with exact surface/hand placement and 2–3 locked material/wear cues.
4. **Environment / Location Context**: 2–3 locked architectural cues + `time_of_day` + `atmosphere` from `loc_*`.
5. **Lighting & Color Integration**: Apply `style_bible.lighting` + `color_palette` directly onto subject skin/outfit/prop so neutral-lit Stage 2 refs blend organically into the scene.
6. **Lens & Depth of Field**: Inherit `style_bible.camera_style` with matching focal length (`24–35mm` wide/OTS, `50–85mm` medium/MCU/CU, `85–100mm macro` ECU) and explicit DoF.
7. **Style Seal**: Append `style_bible.visual_style` verbatim.

### 2.3 Reference-Safe Injection Rules
- **Echo, Never Override**: Never change locked age, hair, outfit color, or room architecture from Stage 2. Progressive states (damp hair, lit phone screen) may be added as subtle surface deltas.
- **No Studio/Sheet Terms in `positive`**: Never write `character sheet`, `turnaround`, `three-quarter reference`, or `plain studio background`.
- **No Unrendered Text**: Avoid readable screen messages or handwriting; use `blurred unreadable notification shapes` or `no readable text`.

### 2.4 Exact `reference_ids` Protocol
- **Include ONLY entities visible in Frame 0**:
  1. All `char_*` in `shot.character_ids` (including blurred foreground OTS shoulders).
  2. `scene.location_id` whenever background/lighting/bokeh is recognizable.
  3. All `prop_*` in `shot.prop_ids` visible in Frame 0.
- **Exclude**: Off-screen `narration.speaker_id`, off-screen voices, hidden props, or any ID not locked in Stage 2.
- **Bijective Sync**: Every `char_*` in `character_ids` and every `prop_*` in `prop_ids` must appear in `reference_ids` (no ghost refs, no missing visible refs).
- **Reference-Conflict Avoidance (Partial-Body / Supernatural / Non-Face Inserts)**: If a shot intentionally omits or contradicts locked `character_sheet` anatomy or wardrobe (e.g., empty floating trouser cuffs with no feet/slippers, or a distant shadowy silhouette), omit that conflicting `char_*` from **both** `character_ids` and `reference_ids` and describe the fabric/silhouette directly in `image_prompt.positive` so the turnaround sheet never bleeds footwear or full-body features into Frame 0.
- **Canonical Order & Cap**: `[...visible_char_ids, loc_id?, ...visible_prop_ids]` (`uniqueItems: true`). Target **1–3**, soft max **4** (multi-ref fidelity drops above 4).

### 2.5 `composition_notes` Craft
1–2 English sentences locking: (1) rule-of-thirds/frame coordinates matched to `aspect_ratio`, (2) foreground/midground/background depth planes, (3) facing & eyeline vector for 180° continuity.

### 2.6 3-Tier `image_prompt.negative` Craft (8–18 Targeted Phrases)
1. **Reference-Sheet Leakage Blockers** *(mandatory whenever any `character_sheet` ref is in `reference_ids`)*: `character sheet, turnaround layout, split screen, multiple views, collage, neutral gray studio background`.
2. **Shot-Specific Blockers**: Hands/props (`deformed hands, extra fingers, duplicate prop, readable text`); 2-person/OTS (`swapped faces, merged limbs, extra background people`); opposite mood (`smiling brightly, cheerful grin` in tense scenes).
3. **Render Hygiene**: `harsh flash, plastic skin, blurry subject, text, subtitle, watermark, logo`.

---

## 3. Motion `video_prompt` Craft (I2V-First)

### 3.1 Core Rule: **Delta / Motion Only**
I2V starts from the keyframe image. **Do NOT re-describe static outfits, wall colors, or lighting** (causes flicker and morphing). Refer concisely to subjects/props (`"Nam"`, `"his right hand"`, `"the cracked phone"`). Target **35–75 English words**.

### 3.2 Exact 5-Clause `motion_prompt` Formula
1. **Camera Motion & Pace**: Matches `video_prompt.camera_movement` enum **1:1** + pace matching `motion_intensity`.
2. **Primary Subject Action (1 Verb)**: Start→end motion with **explicit screen-space direction** (`left-to-right`, `right-to-left`, `screen-left`, `screen-right`) matching `image_prompt.positive` **1:1** (and chained cleanly across Shot N → N+1 and Scene N → N+1), plus motion **quality**. *Speaking shots*: never paste raw Vietnamese dialogue text into `motion_prompt`; use `"speaks softly with subtle natural lip movement"` (keep mouth closed/still during off-screen `narration`).
3. **Secondary Subject / Prop Physics**: Direct physical reaction (e.g., `"paper corner lifts slightly under his thumb"`).
4. **Environmental Micro-Physics**: Raindrops, mist, steam, subtle hair sway, natural blinking/breathing, distant bokeh glow.
5. **End-State Settle**: Final ~0.5–1s landing hold for a clean cut or last-frame handoff.

### 3.3 `camera_movement` Enum Calibration (All 14 Values — 1:1 Text Sync)
Never contradict the enum in text (e.g., never write `"handheld breathing"` or `"gentle pan"` when `camera_movement` is `"static"`).

| `camera_movement` | Prompt Cue | Best Use | I2V Guardrail |
| --- | --- | --- | --- |
| `static` | `Locked-off static camera` | Inserts, precision prop touches, dialogue CU, holds | Lowest morph risk; add subtle ambient micro-physics. |
| `dolly_in` | `Slow smooth dolly in toward...` | Realization, tension, intimacy | Keep slow to protect facial identity. |
| `dolly_out` | `Slow steady pull-back revealing...` | Isolation, endings, reveal | Specify surrounding space revealed. |
| `pan_left` / `pan_right` | `Gentle steady pan left/right...` | Following turn/step, room glance | Keep arc < 30° over 5s to avoid wall smearing. |
| `tilt_up` / `tilt_down` | `Slow vertical tilt up/down...` | Prop-to-face reveal, scale | Keep vertical range moderate and linked. |
| `tracking` | `Smooth lateral/forward tracking...` | Walking/running along path | Prefer `medium_wide`/`wide`. |
| `orbit` | `Slow partial arc orbiting...` | Dramatic hero pivot | **Cap strictly at 15–30° partial arc** (never 180°/360°). |
| `handheld` | `Subtle organic handheld breathing` | Intimate realism, unease | Never write `"shaky cam"`. |
| `zoom_in` / `zoom_out` | `Smooth optical lens zoom in/out...` | Sharp focus, punctuation | Pure focal change (no parallax); keep gradual. |
| `crane_up` / `crane_down` | `Smooth vertical crane rise/descent` | Opening/closing, grand reveal | Use on `wide`/`extreme_wide` only. |

### 3.4 `motion_intensity` Calibration
- **`subtle`** *(default ~50–60% of drama shots)*: blinks, breath, slight head turn, finger trace, mist/rain/steam. Mandatory for `extreme_close_up`, `close_up`, and heavy emotion.
- **`moderate`**: normal walk, stepping forward, picking up prop, torso turn, speaking gesture. Best for `medium`, `medium_wide`, `over_the_shoulder`.
- **`dynamic`**: running, abrupt spin, door slam, fast pass, `whip_pan`. Restrict to `wide`/`medium_wide`.

### 3.5 `transition_in` & `transition_out` Pairing Matrix
- `transition_in`: `cut | fade_in | dissolve | match_cut | whip_pan | none`
- `transition_out`: `cut | fade_out | dissolve | match_cut | whip_pan | none`
- Video start: `fade_in` (or `cut` cold open). Video end: `fade_out`.
- Standard edit (~85%): `cut` → `cut`. Soft time jump: `dissolve` → `dissolve` (hard act break: `fade_out` → `fade_in`).
- Graphic/kinetic bridge: `match_cut` → `match_cut`, or `whip_pan` → `whip_pan` (match direction + `dynamic`).
- Unbroken last-frame extension: `none` → `none` (only when `use_prev_last_frame: true`).

### 3.6 Anti-Morphing `video_prompt.negative`
- **Baseline**: `morphing face, identity drift, warping limbs, melting objects, flickering lighting, temporal jitter, strobing, sudden camera jump, unnatural speed, stiff mannequin motion`
- **Conditional**: Dialogue (`distorted lip movement, hallucinated subtitles, floating text`); Hands/props (`warping prop, extra fingers appearing, object teleporting`); Weather (`jittering raindrops, frozen rain`); Camera move (`background smearing, bending architecture, violent camera shake`).

---

## 4. Cross-Shot Continuity Protocol

### 4.1 Six Continuity Locks (Shot N → Shot N+1)
1. **Pose & Posture End → Start**: Shot N's settled pose/posture (`seated` vs `standing`, hand placement) matches Shot N+1 Frame 0 — bridge posture changes on-screen or with a cutaway.
2. **Prop & Wearable States**: Track exact prop state (`dark` → `lit`, `sealed` → `open`, `left/right hand`) **and** transient wearable state (`wearable_states`: helmet worn/visor-up/held/absent, gloves on/off, jacket collar/ash stain) continuously across shots and scenes.
3. **Lighting Direction & Color Temp**: Lock per `location_id` (naturally reversing on valid 180° reverse-angle OTS).
4. **Screen Direction, 180° Line & Landmarks**: Keep side, travel vector, eyelines, and fixed landmarks geometrically consistent.
5. **Progressive Narrative Deltas & Audio-Visual SFX Sync**: Once changed (damp hair, cracked/lit screen, ash smudge, tears), carry forward until reversed on-screen — and verify `audio_cues.sfx` never contradicts Frame-0 visuals (e.g., no `"gloves rubbing"` SFX on a shot depicting `"bare fingertips"`).
6. **Insert Bridge**: Use a 3–4s prop/detail cutaway to hide large posture jumps (seated → standing).

### 4.2 Contract-Safe `shot.extensions.continuity` Structure
```json
"extensions": {
  "source_beat_id": "sc_01_bt_01",
  "continuity": {
    "prev_shot_end_state": null,
    "next_shot_handoff": "Nam still left-third; right hand gripping cracked phone now glowing pale cool blue; gaze lowered onto screen.",
    "screen_direction": "char_nam screen-left facing right-three-quarter toward empty tracks on screen-right",
    "lighting_anchor": "warm amber sodium overhead key from top-left, cool midnight-blue track mist rim from right",
    "prop_states": {
      "prop_old_phone": "held in right hand, upper-right diagonal crack visible, screen faintly glowing cool blue"
    },
    "wearable_states": {
      "char_nam": "backpack on both shoulders; bare hands (no gloves); no helmet"
    },
    "use_prev_last_frame": false
  }
}
```

### 4.3 `use_prev_last_frame` Decision Rule
- **`false` (default ~90%+)**: Whenever there is a real cut (new `shot_size`/`camera_angle`, reverse-shot, insert, new scene). Downstream runs T2I (`image_prompt` + `reference_ids`) → I2V (`video_prompt`).
- **`true` (continuous extension only)**: Only when Shot N+1 continues Shot N's **exact same camera angle/setup** as one unbroken take > 8s (pair strictly with Shot N `transition_out: "none"` → Shot N+1 `transition_in: "none"`).

---

## 5. Top 11 Failure Modes & Guardrails

1. **Keyframe Action-Compression** — Stuffing sequential verbs (*"lifts phone and turns"*) into `image_prompt.positive` causes double limbs or end-state generation. → *Guardrail*: Frame 0 stillness only; move all progression to `video_prompt.motion_prompt`.
2. **Static Re-Description Bloat in `video_prompt`** — Repeating outfit/room descriptions in `motion_prompt` triggers flicker and morphing. → *Guardrail*: Delta/motion only (35–75 words).
3. **Reference Contradiction & Sheet Leakage** — Overriding Stage 2 wardrobe fights refs; passing `character_sheet` without blockers spawns split panels or gray studio walls. → *Guardrail*: Echo 3–5 Stage 2 `appearance_tags`; never write `character sheet`/`studio` in `positive`; always block turnaround leakage in `image_prompt.negative`.
4. **Reference Overload & Ghost Refs** — > 4 refs or off-screen speakers/props in `reference_ids` blends faces or spawns phantom props. → *Guardrail*: Visible-in-Frame-0 only, bijectively synced with `character_ids`/`prop_ids`/`location_id`, capped at ≤ 3–4.
5. **Overstuffed / Overlong Shots** — > 8s or multi-verb shots collapse temporally in I2V. → *Guardrail*: 4–8s (`3–5s` inserts), 1 primary visual verb per shot.
6. **Vietnamese TTS Overflow, Duplication, or Embedded Dialogue** — Cloning beat narration onto split shots, cramming > 3.5 w/s, or pasting spoken text into `motion_prompt`. → *Guardrail*: Cap `floor((duration_sec - 0.5) * 2.8)` words; conserve every line exactly once; never paste spoken text into `motion_prompt`.
7. **Enum-vs-Text Contradiction, Monotony & Axis Flips** — `static` paired with `"handheld"`/`"pan"`; repeated `medium`+`eye_level`; 360° `orbit`; flipped 180° eyelines; mismatched transitions. → *Guardrail*: 1:1 enum-to-text sync; vary consecutive `(shot_size, camera_angle)`; cap `orbit` ≤ 30°; symmetric transition pairs.
8. **Contract & Referential Violations** — Putting `source_beat_id`/`continuity` at top level of `shot`, invalid enums, or ad-hoc entity IDs. → *Guardrail*: Exact schema enums only; all Stage 3 metadata inside `shot.extensions`; never invent new entity IDs; run `validate_shots.mjs` + `data-contract/validate.mjs`.
9. **Foreign Location Landmarks & Hero-Prop Duplication** — Drawing a Stage 2 landmark from another `loc_*` inside a mismatched scene, or baking a `prop_*` into a `loc_*` ref and passing both in `reference_ids` (spawns 2 lamps/cups). → *Guardrail*: Keep each shot strictly inside its `scene.location_id` visuals; keep hero props out of `loc_*` reference images.
10. **Landmark Axis Teleport, Screen-Direction Drift, Pose Jumps & Wearable/SFX Drift** — Hiding `left-to-right` only in `composition_notes` (so T2I renders the wrong facing direction versus `motion_prompt`), reversing lookback sides across the 180° line, turning a character around while teleporting the shrine/door behind the newcomer, skipping seated→standing transitions, randomly toggling helmets/gloves, or pairing `"bare fingertips"` visuals with `"gloves rubbing"` SFX. → *Guardrail*: Embed explicit `screen-left`/`screen-right`/`left-to-right`/`right-to-left` directly inside **both** `image_prompt.positive` and `video_prompt.motion_prompt`, lock fixed landmarks in `axis_of_action`, track `wearable_states` per shot, align `action_summary` with `image_prompt`, and verify SFX against Frame 0.
11. **Conflicting Character-Sheet Injection & Truncated Storyboards** — Passing a grounded full-body `character_sheet` into a shot requiring missing feet/floating hems (bleeds slippers back in), or collapsing `03_shots.md` into 1-line summaries without verbatim prompts. → *Guardrail*: Omit conflicting `char_*` from `character_ids`/`reference_ids` on partial/supernatural inserts, and write full prompt cards in `03_shots.md` verified with `--storyboard`.
