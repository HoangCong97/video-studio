---
name: video-location-prop-designer
description: >-
  Designs and locks consistent AI video locations, environments, and key props
  with clean reference image prompts (Stage 2 of the cong-pro-max pipeline) from
  a script, conforming verbatim to data-contract/video-handoff.schema.json
  (#/$defs/location and #/$defs/prop). Use this skill when the user asks to
  create location or prop prompts, design environments, or lock world assets
  from a script ("tạo địa điểm và props", "tạo bối cảnh và đạo cụ", "location
  prompt", "prop prompt", "khóa bối cảnh", "step 2 locations props").
---

# Video Location & Prop Designer (Stage 2 — Locations & Props)

Reads the Stage 1 script (`01_script.json`) and produces a **human-reviewable World & Props Bible** (`02_locations_props.md`) plus **contract-ready JSON** (`02_locations_props.json`) whose `locations[]` and `props[]` arrays conform verbatim to [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json) (`#/$defs/location` and `#/$defs/prop`).

## References & Tools

- Output format & prompt guidelines: [location-prop-output-format.md](./references/location-prop-output-format.md)
- Target handoff contract: [video-handoff.schema.json](../../../data-contract/video-handoff.schema.json)
- Locations & props validator: [validate_locations_props.mjs](./scripts/validate_locations_props.mjs)

## Workflow

### 1. Load inputs
- Read `cong-pro-max/outputs/<project_id>/step-1/01_script.json` (preferred). If Stage 1 was not run yet, accept a user-provided script/text and confirm `project_id`, `prompt_language` (default `"en"`), and `style_bible`.
- Optionally read `step-1/01_script.md` for mood/atmosphere cues, `step-2/02_characters.json` to keep palette/lighting cohesive with locked characters, and `cong-pro-max/series-bibles/<series_id>.bible.json` if writing an episode of a recurring series.
- Read [location-prop-output-format.md](./references/location-prop-output-format.md) before authoring `02_locations_props.json`.

### 2. Audit every location and prop in the script
- Collect all entries from `01_script.json`'s `locations[]` and `props[]`.
- Cross-check every non-null `scenes[].location_id` and every `scenes[].beats[].prop_ids[]` so **zero locations or props are missed**.
- Never rename an existing `loc_*` or `prop_*` ID from `01_script.json` or `series-bible.json`.

### 3. Lock Series Bible items verbatim
- For any location or prop marked `from_series_bible: true` (or matching an ID in `series-bible.json`):
  - Copy its locked fields verbatim.
  - Record `"from_series_bible": true` inside **`extensions`** (never at the top level of the location/prop object, because `video-handoff.schema.json` enforces `additionalProperties: false`).

### 4. Design locked visuals & clean reference prompts for new items
- **Locations (`loc_*`)**:
  - Lock concrete architecture, spatial layout, materials, key landmarks, practical light sources, `time_of_day` enum (`"dawn" | "morning" | "day" | "afternoon" | "sunset" | "dusk" | "night" | "unspecified"`), and `atmosphere`.
  - Author `reference_image_prompt.positive` in `project.prompt_language` (default `"en"`) as a **wide establishing shot of the EMPTY location**, inheriting `project.style_bible` (`visual_style`, `color_palette`, `lighting`), with **no people, no crowds, no characters**.
  - **No Hero-Prop Baking**: whenever an object is locked separately in `props[]` (e.g., oil lamp, teacup, portrait, motorbike), do **NOT** bake that hero prop into any `loc_*` `reference_image_prompt.positive`. Leave the table, altar, or roadside shoulder empty where the prop will sit and exclude the hero prop in `negative` so T2I never duplicates it when Stage 3 passes both `loc_*` and `prop_*` in `reference_ids`.
  - Author `reference_image_prompt.negative` excluding `people, crowds, characters, distorted perspective, text, watermark, blurry` (plus any hero `prop_*` items).
- **Props (`prop_*`)**:
  - Lock exact shape, relative scale feel, materials, colors, wear/aging, and distinctive visual details.
  - Author `reference_image_prompt.positive` in `project.prompt_language` as an **isolated studio/product-style close-up** on a **plain neutral matte surface/background** with soft directional lighting highlighting texture, inheriting `style_bible.visual_style`, with **no hands holding it and no cluttered background**.
  - Author `reference_image_prompt.negative` excluding `hands, fingers, person holding object, cluttered background, duplicate objects, readable text, watermark`.
- **Boundary discipline**: Do **NOT** generate `characters` or shot-level `image_prompt` / `video_prompt` here.

### 5. Write Stage 2 location & prop outputs
Save both files under `cong-pro-max/outputs/<project_id>/step-2/`:
1. **`02_locations_props.md`** — Clean Vietnamese World & Props Bible for user review:
   - Summary tables for Locations (`id`, `name`, `time_of_day`, source) and Props (`id`, `name`, source).
   - Detailed cards per `loc_*` and `prop_*` with `visual_description`, `atmosphere` (for locations), and `reference_image_prompt.positive` / `negative`.
2. **`02_locations_props.json`** — Machine-readable JSON matching [location-prop-output-format.md](./references/location-prop-output-format.md), with every item strictly valid against `#/$defs/location` and `#/$defs/prop`.

### 6. Validate `02_locations_props.json`
Run from workspace root (include `--script` whenever `01_script.json` exists):
```bash
node cong-pro-max/skills/video-location-prop-designer/scripts/validate_locations_props.mjs cong-pro-max/outputs/<project_id>/step-2/02_locations_props.json --script cong-pro-max/outputs/<project_id>/step-1/01_script.json
```
Fix all `[ERROR]` lines and review any `[WARN]` lines until the command exits with code `0` (`[PASS]`).

### 7. Present summary for approval
Report:
- Clickable paths to `02_locations_props.md` and `02_locations_props.json`.
- Counts of locations and props (reused from Series Bible vs newly created).
- Ask the user to approve before proceeding to **Stage 3 (Shot Breakdown & Image/Video Prompts)** in [FLOW.md](../../FLOW.md).
