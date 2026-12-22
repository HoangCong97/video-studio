---
name: video-character-designer
description: >-
  Designs and locks consistent AI video characters and generates reference image
  prompts (Stage 2 of the cong-pro-max pipeline) from a script, conforming
  verbatim to data-contract/video-handoff.schema.json#/$defs/character. Use this
  skill when the user asks to create characters from a script, write character
  prompts, design character sheets, or lock character visuals ("tạo nhân vật từ
  kịch bản", "tạo prompt nhân vật", "character sheet", "step 2 characters",
  "khóa tạo hình nhân vật").
---

# Video Character Designer (Stage 2 — Characters)

Reads the Stage 1 script (`01_script.json`) and produces a **human-reviewable Character Bible** (`02_characters.md`) plus **contract-ready JSON** (`02_characters.json`) whose `characters[]` array conforms verbatim to [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json) (`#/$defs/character`).

## References & Tools

- Output format & prompt guidelines: [character-output-format.md](./references/character-output-format.md)
- Target handoff contract: [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json)
- Character validator: [validate_characters.mjs](./scripts/validate_characters.mjs)

## Workflow

### 1. Load inputs
- Read `cong-pro-max/outputs/<project_id>/step-1/01_script.json` (preferred). If Stage 1 was not run yet, accept a user-provided script/text and confirm `project_id`, `prompt_language` (default `"en"`), and `style_bible.visual_style`.
- Optionally read `step-1/01_script.md` for emotional tone and `cong-pro-max/series-bibles/<series_id>.bible.json` if writing an episode of a recurring series.
- Read [character-output-format.md](./references/character-output-format.md) before authoring `02_characters.json`.

### 2. Audit every character in the script
- Collect all entries from `01_script.json`'s `characters[]`.
- Cross-check every `scenes[].beats[].character_ids[]`, `scenes[].beats[].dialogue[].character_id`, and `scenes[].beats[].narration.speaker_id` to guarantee **zero missing characters**.
- Never rename an existing `char_*` ID from `01_script.json` or `series-bible.json`.

### 3. Lock Series Bible characters verbatim
- For any character flagged `from_series_bible: true` (or matching an ID in `series-bible.json`):
  - Copy its locked `visual_description`, `appearance_tags`, `reference_image_prompt`, and `voice_profile` verbatim.
  - Record `"from_series_bible": true` inside **`character.extensions`** (never at the top level of the character object, because `video-handoff.schema.json` enforces `additionalProperties: false`).

### 4. Design locked visual profiles & reference prompts for new characters
- **`visual_description`** (in script language, default Vietnamese): lock concrete, repeatable anchors — age, ethnicity, build, facial features, hair length/part/color, signature outfit with fabric and color, footwear/accessories. Avoid vague words like *"đẹp"* or *"thời trang"*.
- **Wearable accessories lock**: for any recurring wearable accessory used across scenes (helmet/visor, gloves, glasses, scarf, backpack), either lock it explicitly in `visual_description`/`appearance_tags` and on the sheet, or keep it off-sheet / delegated to `props[]` so Stage 3 never invents or drops wearables inconsistently between shots.
- **`appearance_tags`** (4–8 concise English phrases): reusable visual tags for Stage 3 shot prompts (e.g., `"vietnamese man 27yo"`, `"short black hair"`, `"dark navy bomber jacket"`).
- **`reference_image_prompt`** (in `project.prompt_language`, default `"en"`):
  - Choose `view_type`: `"character_sheet"` (default for `protagonist` / `supporting` / `antagonist`: front, three-quarter, and side turnaround), `"full_body"` (outfit-focused `extra`), or `"portrait"` (close-up only / `narrator`).
  - `positive`: inherit `project.style_bible.visual_style` so render style matches the video; place character on a **clean neutral studio background** with even neutral lighting, **no** action props, **no** scene background clutter, and **no** extra people.
  - `negative`: exclude consistency killers (`different people, inconsistent outfit, cropped head, cluttered background, action props, text, watermark, deformed hands, extra limbs`).
- **`voice_profile`**: populate `gender`, `age_range`, `tone`, `language` (e.g., `"vi-VN"`), and optional `voice_id_hint` for every character who has `dialogue` or `narration.speaker_id`. Set `null` for silent extras if voice is not needed.
- **Boundary discipline**: Do **NOT** generate `locations`, `props`, or shot-level `image_prompt` / `video_prompt` here.

### 5. Write Stage 2 character outputs
Save both files under `cong-pro-max/outputs/<project_id>/step-2/`:
1. **`02_characters.md`** — Clean Vietnamese Character Bible for user review:
   - Summary table (`id`, `name`, `role`, `view_type`, source: Series Bible vs new).
   - One card per character containing `visual_description`, `appearance_tags`, `reference_image_prompt.positive` / `negative`, and `voice_profile`.
2. **`02_characters.json`** — Machine-readable JSON matching [character-output-format.md](./references/character-output-format.md), with every item in `characters[]` strictly valid against `#/$defs/character`.

### 6. Validate `02_characters.json`
Run from workspace root (include `--script` whenever `01_script.json` exists):
```bash
node cong-pro-max/skills/video-character-designer/scripts/validate_characters.mjs cong-pro-max/outputs/<project_id>/step-2/02_characters.json --script cong-pro-max/outputs/<project_id>/step-1/01_script.json
```
Fix all `[ERROR]` lines and review any `[WARN]` lines until the command exits with code `0` (`[PASS]`).

### 7. Present summary for approval
Report:
- Clickable paths to `02_characters.md` and `02_characters.json`.
- Counts of characters (reused from Series Bible vs newly created) and any missing-voice or tag warnings.
- Ask the user to approve character designs before locking locations/props or proceeding to **Stage 3 (Shot Breakdown & Prompts)** in [FLOW.md](../../FLOW.md).
