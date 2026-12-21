---
name: video-script-writer
description: >-
  Writes structured AI video and AI drama pre-production scripts (Stage 1 of
  the cong-pro-max pipeline) aligned with data-contract/video-handoff.schema.json.
  Use this skill when the user asks to write, draft, or outline a video script,
  episode script, scene list, narration, or dialogue ("viết kịch bản", "lên kịch
  bản", "tạo kịch bản video AI", "script step 1").
---

# Video Script Writer (Stage 1)

Produces **human-reviewable Markdown** (`01_script.md`) and **contract-aligned JSON** (`01_script.json`) for Stage 1 of [FLOW.md](../../FLOW.md), ready to feed into Stage 2 (Entities) and Stage 3 (Shots & Prompts).

## References & Tools

- Output format specification: [script-output-format.md](./references/script-output-format.md)
- Target handoff contract: [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json)
- Stage 1 validator: [validate_script.mjs](./scripts/validate_script.mjs)

## Workflow

### 1. Gather or confirm the brief
Collect these inputs (if the user omits non-critical ones, state the defaults explicitly and proceed rather than blocking):
- **Core idea / premise** (required — ask briefly if missing).
- **Series Bible** (optional `cong-pro-max/series-bibles/<series_id>.bible.json` if writing an episode of a multi-episode series).
- **`target_duration_sec`** (default: `30`–`60` based on idea scope; ask if ambiguous).
- **`aspect_ratio`** (default: `"16:9"`; allowed: `"16:9"`, `"9:16"`, `"1:1"`, `"4:5"`, `"21:9"`).
- **`language`** (default: `"vi"` for story, action summaries, narration, dialogue).
- **`prompt_language`** (default: `"en"` — recorded for downstream Stages 2 & 3).
- **Tone / visual style direction** for `project.style_bible` (genre, color palette, lighting, camera feel).

### 2. Enforce Data Contract & Series Bible rules
Read [script-output-format.md](./references/script-output-format.md) before authoring `01_script.json`. Strictly enforce:
- **ID formats**:
  - `project.id`: `^[a-z0-9_-]+$` (e.g., `proj_rainy_cafe_001`)
  - `characters[].id`: `^char_[a-z0-9_]+$`
  - `locations[].id`: `^loc_[a-z0-9_]+$`
  - `props[].id`: `^prop_[a-z0-9_]+$`
  - `scenes[].scene_id`: `^sc_[0-9]{2,3}$` (`sc_01`, `sc_02`...)
  - `beats[].beat_id`: `^sc_[0-9]{2,3}_bt_[0-9]{2,3}$` (`sc_01_bt_01`, `sc_01_bt_02`...)
- **Allowed enums**:
  - `project.aspect_ratio`: `"16:9" | "9:16" | "1:1" | "4:5" | "21:9"`
  - `characters[].role`: `"protagonist" | "supporting" | "antagonist" | "narrator" | "extra"`
  - `locations[].time_of_day`: `"dawn" | "morning" | "day" | "afternoon" | "sunset" | "dusk" | "night" | "unspecified"`
- **Series Bible reuse**: When `cong-pro-max/series-bibles/<series_id>.bible.json` is provided, reuse existing IDs verbatim and set `"from_series_bible": true` on reused characters, locations, and props. Only invent new IDs for entities introduced in this episode.
- **Boundary discipline**: Do **NOT** generate `reference_image_prompt`, `image_prompt`, or `video_prompt` in Stage 1. Those belong strictly to Stages 2 and 3.

### 3. Design scenes, beats, and pacing
- Group story events into **Scenes** by continuous location and time (new location or time jump = new `scene_id`).
- Break each scene into concise narrative **`beats[]`** that cleanly map to Stage 3 shots:
  - Target **4–8 seconds** per beat (avoid beats > 10s unless clearly meant to split later).
  - Pace Vietnamese narration/dialogue at roughly **2.5–3 words/second** so spoken lines actually fit inside `estimated_duration_sec`.
  - Keep total `estimated_duration_sec` within **±15%** of `project.target_duration_sec`.
  - Keep `visual_description` focused on stable, repeatable appearance cues (age, hair, outfit, architecture, materials) so Stage 2 can lock clean reference prompts.
  - Every `location_id`, `character_id`, `speaker_id`, and `prop_id` referenced in scenes/beats must exist in the top-level `locations`, `characters`, or `props` arrays.

### 4. Write Stage 1 outputs
Save both files under `cong-pro-max/outputs/<project_id>/step-1/`:
1. **`01_script.md`** — Clean Vietnamese screenplay for user review containing:
   - Project header (title, logline, aspect ratio, target vs estimated duration, style bible).
   - Summary lists of Characters (`char_*`), Locations (`loc_*`), Props (`prop_*`).
   - Scene-by-scene breakdown with numbered beats, action, narration/dialogue, and audio notes.
   - Duration summary table per scene.
2. **`01_script.json`** — Machine-readable JSON matching [script-output-format.md](./references/script-output-format.md) 1:1.

### 5. Validate `01_script.json`
Run the validator from the workspace root:
```bash
node cong-pro-max/skills/video-script-writer/scripts/validate_script.mjs cong-pro-max/outputs/<project_id>/step-1/01_script.json
```
Fix every reported `[ERROR]` and review any `[WARN]` (duration drift > 20% or beats > 10s) until the script exits with code `0` (`[PASS]`).

### 6. Present summary for approval
Report:
- Clickable paths to `01_script.md` and `01_script.json`.
- Counts of characters, locations, props, scenes, beats, and total vs target duration.
- Any entities marked `from_series_bible: true` vs newly introduced.
- Ask the user to review/approve `01_script.md` before moving to **Stage 2 (Characters / Locations / Props locking)**.
