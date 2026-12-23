---
name: video-shot-prompt-director
description: >-
  Directs Stage 3 of the cong-pro-max AI video pipeline: breaks Stage 1 script
  beats into cinematic 4–8s shots with cross-shot continuity, static keyframe
  image_prompt (T2I + reference conditioning), and delta-only motion
  video_prompt (I2V-first), conforming verbatim to
  data-contract/video-handoff.schema.json (#/$defs/scene and #/$defs/shot). Use
  this skill when the user asks to split scenes into shots, build a storyboard,
  or write image and video prompts ("phân shot", "chia phân cảnh", "tạo image
  prompt và video prompt", "tạo storyboard", "step 3 shots", "viết prompt phân
  cảnh").
---

# Video Shot & Prompt Director (Stage 3)

Turns Stage 1 script beats (`01_script.json`) plus Stage 2 locked entities (`02_characters.json`, `02_locations_props.json`) into a **Vietnamese Director Storyboard** (`03_shots.md`) and **contract-ready JSON** (`03_shots.json`) whose `scenes[]` and `scenes[].shots[]` conform verbatim to [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json) (`#/$defs/scene`, `#/$defs/shot`).

## References & Tools

- Cinematography & prompt engineering handbook: [shot-prompt-craft.md](./references/shot-prompt-craft.md)
- Output schema, storyboard layout & continuous example: [shot-output-format.md](./references/shot-output-format.md)
- Target handoff contract: [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json)
- Cross-stage validator: [validate_shots.mjs](./scripts/validate_shots.mjs)

## Workflow

### 1. Load locked Stage 1 & Stage 2 inputs
- Read `cong-pro-max/outputs/<project_id>/step-1/01_script.json`, `step-2/02_characters.json`, and `step-2/02_locations_props.json` (plus optional `step-1/01_script.md` for pacing/emotional nuance).
- Read **both** [shot-prompt-craft.md](./references/shot-prompt-craft.md) and [shot-output-format.md](./references/shot-output-format.md) before authoring any shot.
- **Hard gate**: If any `char_*`, `loc_*`, or `prop_*` needed by the script is missing from Stage 2 files, **stop** and instruct the user to lock it in Stage 2 first. Never invent new entity IDs in Stage 3.

### 2. Split `beats[]` into 4–8s `shots[]` using film grammar
- Target **4–8s per shot** (`3–5s` for crisp inserts/reactions), **1 primary visual verb per shot**, and total duration within **±15%** of `project.target_duration_sec`.
- **Mandatory split triggers**: beat > 8s, multi-verb action, ≥ 2 dialogue speakers, key prop reveal/interaction, or > 4 visible reference entities.
- Apply scene coverage & spatial discipline from [shot-prompt-craft.md](./references/shot-prompt-craft.md): establishing shot first (or wide Shot 2 after cold-open hook), shot/reverse-shot + reaction, 180° axis locking **both characters and fixed spatial landmarks** in `scene.extensions.axis_of_action`, **no foreign `loc_*` landmarks** inside mismatched scenes, `action_summary` aligned to the shot's exact `location_id` & Frame 0, 30° framing shift, no identical consecutive `(shot_size, camera_angle)` pair (except flipped `over_the_shoulder` + `eye_level`), and aspect-ratio framing calibration (`16:9`/`21:9` vs `9:16`/`4:5`).
- Apply Vietnamese speech timing: **2.5–3.0 words/s** (`max_words ≈ floor((duration_sec - 0.5) * 2.8)`). Conserve every Stage 1 narration/dialogue line **exactly once** (split long narration cleanly on clause boundaries; set `narration: null` / `dialogue: []` on silent cutaways; avoid overlapping narration + dialogue inside the same shot).

### 3. Lock Cross-Shot Continuity
- For every shot, track the 6 continuity locks (pose/posture end→start, prop & transient `wearable_states` such as helmet/visor/gloves, lighting direction, 180° screen direction & fixed landmarks, progressive narrative deltas + audio-visual SFX sync, and insert bridges for large pose jumps).
- Store `source_beat_id` and `continuity` (`prev_shot_end_state`, `next_shot_handoff`, `screen_direction`, `lighting_anchor`, `prop_states`, `wearable_states`, `use_prev_last_frame`) strictly inside **`shot.extensions`** — never at top level of `shot` (`additionalProperties: false`).
- Set `use_prev_last_frame: false` for editorial cuts (default ~90%+); set `true` **only** for unbroken same-angle continuous extensions paired strictly with `transition_out: "none"` → `transition_in: "none"`.

### 4. Author Keyframe `image_prompt` (Frame-0 Stillness Only)
- Follow the **7-clause formula** in [shot-prompt-craft.md](./references/shot-prompt-craft.md) (55–110 English words):
  1. Shot size & camera angle
  2. Subject(s) + 3–5 visible Stage 2 `appearance_tags` + frozen Frame-0 pose/eyeline
  3. Visible prop & hand/surface contact cues
  4. Locked location cues (`time_of_day` + `atmosphere`)
  5. `style_bible` lighting & color integration onto the subject
  6. Focal length & depth of field
  7. Verbatim `style_bible.visual_style`
- Never put camera moves or temporal sequences (`then`, `begins to`) in `image_prompt.positive`. Never write `character sheet`, `turnaround`, or `studio background` in `positive`.
- **Explicit In-Prompt Direction**: Embed frame placement & facing/travel direction (e.g., `positioned on screen-left riding left-to-right facing screen-right`) directly inside **`image_prompt.positive`** — never hide it only in `composition_notes`.
- Populate `reference_ids` bijectively with **visible-in-Frame-0 entities only** in canonical order `[...visible_char_ids, loc_id?, ...visible_prop_ids]` (target 1–3, soft max 4). **Reference-conflict rule**: if a partial-body/supernatural shot intentionally contradicts a locked `character_sheet` (e.g., floating trouser hems with no feet/slippers), omit that conflicting `char_*` from both `character_ids` and `reference_ids` so turnaround features do not bleed in.
- Write 3-tier `image_prompt.negative` — **always** include turnaround-sheet leakage blockers (`character sheet, turnaround layout, split screen, multiple views, neutral gray studio background`) whenever any `character_sheet` ref is in `reference_ids`.

### 5. Author Motion `video_prompt` (Delta / Motion Only for I2V)
- Follow the **5-clause formula** in [shot-prompt-craft.md](./references/shot-prompt-craft.md) (35–75 English words):
  1. Camera motion & pace matching `camera_movement` enum **1:1** (e.g., never write `"handheld"` or `"pan"` when `camera_movement` is `"static"`)
  2. One primary subject action with **explicit screen-space direction (`left-to-right` / `right-to-left` / `screen-left` / `screen-right`) synced 1:1 with `image_prompt.positive` and chained across Shot N → N+1 and Scene N → N+1**
  3. Secondary subject / prop physics
  4. Environmental micro-physics (rain, mist, steam, blink, breath)
  5. 0.5–1s end-state settle
- Do **NOT** re-describe static outfits, walls, or colors (causes morphing). Do **NOT** paste raw Vietnamese dialogue text into `motion_prompt`. Cap `orbit` at ≤ 30°; reserve `dynamic` for `wide`/`medium_wide`. Pair `transition_in` (`fade_in`) and `transition_out` (`fade_out`) cleanly. Add anti-morphing temporal `video_prompt.negative`.

### 6. Write Stage 3 outputs
Save both files under `cong-pro-max/outputs/<project_id>/step-3/`:
1. **`03_shots.md`** — Full Vietnamese Director Storyboard following [shot-output-format.md](./references/shot-output-format.md) (Header & metadata table, Master Shot List & Pacing table, **full per-shot cards with verbatim `image_prompt`, `video_prompt`, `audio_cues`, and `continuity` — never 1-line summaries**, and Pre-Assembly Audit footer).
2. **`03_shots.json`** — Machine-readable JSON whose `scenes[]` and `scenes[].shots[]` conform verbatim to `#/$defs/scene` and `#/$defs/shot`.

### 7. Validate across all stages
Run from workspace root:
```bash
node cong-pro-max/skills/video-shot-prompt-director/scripts/validate_shots.mjs cong-pro-max/outputs/<project_id>/step-3/03_shots.json --script cong-pro-max/outputs/<project_id>/step-1/01_script.json --characters cong-pro-max/outputs/<project_id>/step-2/02_characters.json --world cong-pro-max/outputs/<project_id>/step-2/02_locations_props.json --storyboard cong-pro-max/outputs/<project_id>/step-3/03_shots.md
```
Fix every `[ERROR]` and review every `[WARN]` until exit code `0` (`[PASS]`).

### 8. Present Director Summary for Approval
Report:
- Clickable paths to `03_shots.md` and `03_shots.json`.
- Counts of scenes and shots, total vs target duration (% drift), reference slot usage, and any remaining warnings.
- Ask the user to approve before **Stage 4** (assembling `project.json` and running `data-contract/validate.mjs`) in [FLOW.md](../../FLOW.md).
