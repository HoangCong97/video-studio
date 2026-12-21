---
name: video-pipeline-orchestrator
description: >-
  Orchestrates the full 4-stage cong-pro-max AI video pre-production pipeline
  (Script -> Characters & Locations/Props -> Shots & Image/Video Prompts ->
  Deterministic Assembly & Final Data-Contract Validation) and resumes from
  existing checkpoints. Use this skill when the user asks to run the whole
  video pipeline end-to-end, resume a project, check pipeline status, or
  package/export the final handoff JSON ("chạy quy trình tạo video", "tạo video
  từ đầu đến cuối", "chạy full flow", "chạy pipeline video", "orchestrate video
  pipeline", "đóng gói handoff", "xuất file handoff").
---

# Video Pipeline Orchestrator (`cong-pro-max`)

Single entry point to coordinate Stages 1–3 and deterministically assemble + validate the final **`step-4/<project_id>.handoff.json`** deliverable for downstream production (`tienmanhpro`).

## Managed Stage Skills & Tools

- Pipeline specification: [FLOW.md](../../FLOW.md)
- Stage 1 (Script): [video-script-writer](../video-script-writer/SKILL.md)
- Stage 2a (Characters): [video-character-designer](../video-character-designer/SKILL.md)
- Stage 2b (Locations & Props): [video-location-prop-designer](../video-location-prop-designer/SKILL.md)
- Stage 3 (Shots & Prompts): [video-shot-prompt-director](../video-shot-prompt-director/SKILL.md)
- Stage 4 Assembler & Status Tool: [assemble_handoff.mjs](./scripts/assemble_handoff.mjs)
- Final Contract Validator: [validate.mjs](../../../data-contract/validate.mjs)

## Execution Modes

- **Gated Mode (default)**: Pause briefly for user approval after **Stage 1** (`01_script.md` — lock story) and after **Stage 2** (`02_characters.md` + `02_locations_props.md` — lock visual assets) before proceeding to Stage 3 and Stage 4.
- **Auto / End-to-End Mode**: Only when the user explicitly requests continuous execution (*"chạy hết luôn"*, *"auto"*, *"không cần dừng"*), run Stage 1 → 2 → 3 → 4 without intermediate pauses. Stop only if a required creative brief input is missing or a validator fails twice.

## Workflow

### Step 0 — Initialize or Inspect Existing State & Resume
- **New project**: Scaffold the 4 step folders (`step-1/`, `step-2/`, `step-3/`, `step-4/`):
  ```bash
  node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id> --init
  ```
- **Existing project**: Run:
  ```bash
  node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id> --status
  ```
- Resume from the **first missing stage** rather than overwriting approved checkpoints.
- If the user asks to revise an earlier stage (e.g., edit `step-1/01_script.json`), re-run that stage and **cascade** downstream stages whose inputs changed before re-running Stage 4.

### Step 1 — Stage 1: Script & Scenes
- Read and follow [video-script-writer/SKILL.md](../video-script-writer/SKILL.md) (passing optional `cong-pro-max/series-bibles/<series_id>.bible.json` if continuing a multi-episode series).
- Confirm `step-1/01_script.md` and `step-1/01_script.json` pass `validate_script.mjs`.
- *(Gated Mode)*: Present the script summary and ask the user to approve before Stage 2.

### Step 2 — Stage 2: Lock Characters, Locations & Props
- Read and follow [video-character-designer/SKILL.md](../video-character-designer/SKILL.md) → `step-2/02_characters.md` + `step-2/02_characters.json` (validated with `--script`).
- Read and follow [video-location-prop-designer/SKILL.md](../video-location-prop-designer/SKILL.md) → `step-2/02_locations_props.md` + `step-2/02_locations_props.json` (validated with `--script`).
- Stage 2a and Stage 2b are independent once Stage 1 is approved and may run sequentially or in parallel.
- *(Gated Mode)*: Present Character + World/Props summaries and ask the user to approve before Stage 3.

### Step 3 — Stage 3: Shot Breakdown & Image/Video Prompts
- Read and follow [video-shot-prompt-director/SKILL.md](../video-shot-prompt-director/SKILL.md) → `step-3/03_shots.md` + `step-3/03_shots.json` (validated with `--script`, `--characters`, `--world`).

### Step 4 — Stage 4: Deterministic Assembly & Final Contract Gate
Run the zero-LLM assembler & validator from workspace root:
```bash
node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id>
```
- **Never** hand-edit `step-4/<project_id>.handoff.json`.
- If any validator fails, fix the owning checkpoint (`step-1/01_script.json` → Stage 1, `step-2/02_characters.json` → Stage 2a, `step-2/02_locations_props.json` → Stage 2b, `step-3/03_shots.json` → Stage 3) and re-run `assemble_handoff.mjs`.

### Step 5 — Final Handoff Report
Present:
- Clickable link to **`step-4/<project_id>.handoff.json`** (the single file to hand off to `tienmanhpro`).
- Clickable links to the reviewable Markdown checkpoints (`step-1/01_script.md`, `step-2/02_characters.md`, `step-2/02_locations_props.md`, `step-3/03_shots.md`).
- Summary counts: characters, locations, props, scenes, shots, and total vs target duration.
