# Stage 1 Output Format (`01_script.json`)

This specification defines the JSON checkpoint produced by `video-script-writer` (Stage 1). It aligns directly with [video-handoff.schema.json](../../../../data-contract/video-handoff.schema.json) so Stage 2, Stage 3, and Stage 4 can enrich it without renaming fields or IDs.

## Root Structure

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `schema_version` | string | Yes | SemVer matching `data-contract` (currently `"1.0.0"`). |
| `stage` | string | Yes | Must be `"01_script"`. |
| `project` | object | Yes | Identical to `project` in `video-handoff.schema.json` (including `style_bible`). |
| `characters` | array | Yes | Draft entities (no `reference_image_prompt` yet). |
| `locations` | array | Yes | Draft locations (no `reference_image_prompt` yet). |
| `props` | array | No | Draft key props (no `reference_image_prompt` yet). |
| `scenes` | array | Yes (≥ 1) | Scenes containing narrative `beats[]` (not yet split into camera `shots[]`). |

## Field Details & Constraints

### `project`
- Required: `id` (`^[a-z0-9_-]+$`), `title`, `language` (default `"vi"`), `prompt_language` (default `"en"`), `aspect_ratio` (`"16:9" | "9:16" | "1:1" | "4:5" | "21:9"`), `target_duration_sec` (number ≥ 1), `style_bible` (requires `visual_style`).
- Optional: `logline`, `fps` (12–60), `created_at` (ISO 8601), `style_bible.color_palette`, `style_bible.lighting`, `style_bible.camera_style`, `style_bible.negative_prompt_global`, `extensions`.

### `characters[]`
- Required: `id` (`^char_[a-z0-9_]+$`), `name`, `role` (`"protagonist" | "supporting" | "antagonist" | "narrator" | "extra"`), `visual_description`.
- Optional: `voice_profile` (`{ gender, age_range, tone, language, voice_id_hint }` or `null`), `from_series_bible` (boolean), `extensions`.

### `locations[]`
- Required: `id` (`^loc_[a-z0-9_]+$`), `name`, `visual_description`.
- Optional: `time_of_day` (`"dawn" | "morning" | "day" | "afternoon" | "sunset" | "dusk" | "night" | "unspecified"`), `atmosphere`, `from_series_bible` (boolean), `extensions`.

### `props[]`
- Required: `id` (`^prop_[a-z0-9_]+$`), `name`, `visual_description`.
- Optional: `from_series_bible` (boolean), `extensions`.

### `scenes[]`
- Required: `scene_id` (`^sc_[0-9]{2,3}$`), `order` (int ≥ 1), `title`, `location_id` (`^loc_[a-z0-9_]+$` or `null`), `summary`, `beats` (array, ≥ 1).
- Optional: `mood`, `extensions`.

### `scenes[].beats[]`
- Required:
  - `beat_id` (`^sc_[0-9]{2,3}_bt_[0-9]{2,3}$`)
  - `order` (int ≥ 1)
  - `estimated_duration_sec` (number, 1–60; target 4–8s)
  - `character_ids` (unique array of `char_*` IDs; may be `[]`)
  - `action_summary` (string, in `project.language`)
- Optional:
  - `prop_ids` (unique array of `prop_*` IDs)
  - `narration`: `null` or `{ "text": "...", "speaker_id": "char_*" | null, "emotion": "..." }`
  - `dialogue`: array of `{ "character_id": "char_*", "text": "...", "emotion": "..." }`
  - `audio_cues`: `{ "sfx": [], "bgm_mood": "...", "ambience": "..." }`
  - `extensions`

## Compact Example

```json
{
  "schema_version": "1.0.0",
  "stage": "01_script",
  "project": {
    "id": "proj_demo_ep01",
    "title": "Cuộc Gọi Nửa Đêm",
    "logline": "Một tin nhắn lúc nửa đêm buộc Nam quay lại ga tàu cũ.",
    "language": "vi",
    "prompt_language": "en",
    "aspect_ratio": "16:9",
    "fps": 24,
    "target_duration_sec": 12,
    "style_bible": {
      "visual_style": "cinematic photorealistic thriller, subtle 35mm film grain",
      "color_palette": "cool midnight blue and warm sodium streetlamp amber",
      "lighting": "high-contrast night lighting with soft rim light"
    }
  },
  "characters": [
    {
      "id": "char_nam",
      "name": "Nam",
      "role": "protagonist",
      "visual_description": "Nam người Việt 27 tuổi, tóc đen ngắn, áo khoác bomber xanh navy sẫm, ba lô vải xám.",
      "voice_profile": {
        "gender": "male",
        "age_range": "25-30",
        "tone": "tense, quiet",
        "language": "vi-VN"
      },
      "from_series_bible": false
    }
  ],
  "locations": [
    {
      "id": "loc_train_station_night",
      "name": "Sân ga vắng lúc nửa đêm",
      "time_of_day": "night",
      "atmosphere": "Yên ắng, sương mỏng, ánh đèn vàng chập chờn.",
      "visual_description": "Sân ga bê tông cũ với mái tôn, hàng ghế sắt dài và biển báo mờ dưới ánh đèn vàng.",
      "from_series_bible": false
    }
  ],
  "props": [
    {
      "id": "prop_old_phone",
      "name": "Chiếc điện thoại cũ nứt màn hình",
      "visual_description": "Điện thoại đen cũ có vết nứt chéo trên góc phải màn hình, ốp silicon mờ.",
      "from_series_bible": false
    }
  ],
  "scenes": [
    {
      "scene_id": "sc_01",
      "order": 1,
      "title": "Tin nhắn bất ngờ",
      "location_id": "loc_train_station_night",
      "summary": "Nam đứng chờ trên sân ga vắng thì nhận được tin nhắn lạ.",
      "mood": "suspenseful, lonely",
      "beats": [
        {
          "beat_id": "sc_01_bt_01",
          "order": 1,
          "estimated_duration_sec": 6,
          "character_ids": ["char_nam"],
          "prop_ids": ["prop_old_phone"],
          "action_summary": "Nam đứng dưới ánh đèn vàng trên sân ga vắng, cúi nhìn chiếc điện thoại vừa rung sáng.",
          "narration": {
            "text": "Đúng mười hai giờ đêm, màn hình điện thoại bỗng sáng lên một cái tên đã biến mất ba năm.",
            "speaker_id": "char_nam",
            "emotion": "low, startled"
          },
          "dialogue": [],
          "audio_cues": {
            "sfx": ["phone vibration"],
            "bgm_mood": "low suspenseful synth drone",
            "ambience": "distant wind across empty tracks"
          }
        },
        {
          "beat_id": "sc_01_bt_02",
          "order": 2,
          "estimated_duration_sec": 6,
          "character_ids": ["char_nam"],
          "prop_ids": ["prop_old_phone"],
          "action_summary": "Nam siết chặt điện thoại, ngước nhìn về cuối đường ray tối mịt và khẽ thì thầm.",
          "narration": null,
          "dialogue": [
            {
              "character_id": "char_nam",
              "text": "Không thể nào... sao lại là sân ga này?",
              "emotion": "whispered, uneasy"
            }
          ],
          "audio_cues": {
            "sfx": ["subtle fabric rustle"],
            "bgm_mood": "rising quiet tension pulse",
            "ambience": "distant train horn echo"
          }
        }
      ]
    }
  ]
}
```

## Mapping Across Pipeline Stages

| Stage 1 (`01_script.json`) | Stage 2 (`02_entities.json`) | Stage 3 (`03_shots.json`) | Stage 4 (`project.json` — `data-contract`) |
| --- | --- | --- | --- |
| `project` | carried over | carried over | `project` |
| `characters[]` (draft) | + `appearance_tags`, `reference_image_prompt` | locked reference | `characters[]` |
| `locations[]` (draft) | + `reference_image_prompt` | locked reference | `locations[]` |
| `props[]` (draft) | + `reference_image_prompt` | locked reference | `props[]` |
| `scenes[].beats[]` | unchanged | expanded into `shots[]` (`sc_XX_sh_YY`) + `image_prompt` + `video_prompt` + `reference_ids` | `scenes[].shots[]` |
