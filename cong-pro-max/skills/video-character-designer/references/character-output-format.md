# Stage 2 Output Format (`02_characters.json`)

This specification defines the JSON checkpoint produced by `video-character-designer`. Every object inside `characters[]` conforms **verbatim** to `#/$defs/character` in [video-handoff.schema.json](../../../../data-contract/video-handoff.schema.json), so Stage 4 (`project.json`) can copy `characters[]` straight over with zero renaming or restructuring.

## Root Structure

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `schema_version` | string | Yes | SemVer matching `data-contract` (currently `"1.0.0"`). |
| `stage` | string | Yes | Must be `"02_characters"`. |
| `project_id` | string | Yes | Must match `01_script.json`'s `project.id` (`^[a-z0-9_-]+$`). |
| `prompt_language` | string | Yes | Matches `project.prompt_language` (default `"en"`). |
| `style_bible` | object | Yes | Copied from `01_script.json`'s `project.style_bible` (validated against `#/$defs/style_bible`). |
| `characters` | array | Yes | Items conform strictly to `video-handoff.schema.json#/$defs/character`. |

## Item Schema: `characters[]`

Because `#/$defs/character` sets `additionalProperties: false`, **do not** add custom keys directly on a character object. Put workflow metadata such as `from_series_bible` inside `extensions`.

| Field | Type | Required | Contract Rule |
| --- | --- | --- | --- |
| `id` | string | Yes | `^char_[a-z0-9_]+$`, unique, reused verbatim from `01_script.json`. |
| `name` | string | Yes | Non-empty display name. |
| `role` | string | Yes | `"protagonist" | "supporting" | "antagonist" | "narrator" | "extra"`. |
| `visual_description` | string | Yes | Locked concrete appearance & outfit details. |
| `appearance_tags` | array of string | Recommended | 4–8 concise English anchor phrases for Stage 3 reuse. |
| `reference_image_prompt` | object | Yes | `{ view_type, positive, negative }` (`positive` required). |
| `voice_profile` | object or null | Optional | `{ gender, age_range, tone, language, voice_id_hint }`; populate for any speaking/narrating character. |
| `extensions` | object | Optional | Store `"from_series_bible": true/false` and any model-specific hints here. |

## Prompt Guidelines by `view_type`

| `view_type` | Best For | Composition Rules |
| --- | --- | --- |
| `character_sheet` | `protagonist`, `supporting`, `antagonist` | Front view, three-quarter view, and side profile turnaround on one clean neutral light-gray studio background; identical face, hair, and outfit across all views; even neutral studio lighting. |
| `full_body` | Outfit-distinct `extra` | Single full-body standing pose head-to-toe, arms relaxed, facing slightly three-quarter, clean neutral background. |
| `portrait` | Close-up only character or `narrator` | Head-and-shoulders neutral expression portrait, soft even studio lighting, clean neutral background. |

**Checklist for clean reference images (prevents poisoned references downstream):**
- Include the core render style from `style_bible.visual_style` (e.g., *cinematic photorealistic*, *3D animation*).
- Keep background completely plain/neutral — never put the story location behind the reference character.
- Do **not** put story action props in their hands (props are locked separately as `prop_*`).
- Keep recurring wearable accessories consistent: lock always-worn items (e.g., backpack, glasses, cap) in `visual_description`/`appearance_tags` and on the sheet; leave situational items (e.g., helmet, gloves) off-sheet or declare them as `prop_*` and track their state explicitly in Stage 3 `wearable_states`.
- Always include a `negative` prompt blocking `different people, inconsistent outfit, cropped head, cluttered background, text, watermark, deformed hands`.

## Example (continuous with `video-script-writer` sample `proj_demo_ep01`)

```json
{
  "schema_version": "1.0.0",
  "stage": "02_characters",
  "project_id": "proj_demo_ep01",
  "prompt_language": "en",
  "style_bible": {
    "visual_style": "cinematic photorealistic thriller, subtle 35mm film grain",
    "color_palette": "cool midnight blue and warm sodium streetlamp amber",
    "lighting": "high-contrast night lighting with soft rim light"
  },
  "characters": [
    {
      "id": "char_nam",
      "name": "Nam",
      "role": "protagonist",
      "visual_description": "Nam người Việt 27 tuổi, dáng người cân đối, gương mặt góc cạnh với ánh mắt cảnh giác, tóc đen cắt ngắn gọn hơi dựng ở mái, mặc áo khoác bomber vải dù màu xanh navy sẫm kéo khóa nửa ngực bên ngoài áo thun xám đậm, quần jean tối màu, giày sneaker đen cũ và đeo ba lô vải bố màu xám.",
      "appearance_tags": [
        "vietnamese man 27yo",
        "short dark black hair",
        "sharp jawline",
        "dark navy bomber jacket",
        "dark gray t-shirt",
        "gray canvas backpack"
      ],
      "reference_image_prompt": {
        "view_type": "character_sheet",
        "positive": "Character turnaround sheet of Nam, a 27-year-old Vietnamese man, lean athletic build, defined jawline, watchful tired eyes, short neat black hair slightly textured at the front, wearing a dark navy nylon bomber jacket half-zipped over a dark gray crew-neck t-shirt, dark slim jeans, worn black sneakers, and a muted gray canvas backpack, showing front view, three-quarter view, and side profile aligned cleanly on a plain neutral light-gray studio background, even soft neutral studio lighting, identical face, hair, and outfit across all angles, cinematic photorealistic texture, subtle 35mm film grain, high detail",
        "negative": "multiple different people, inconsistent outfit, missing backpack on back view, cropped head or feet, holding phone or props, dramatic colored lighting, cluttered background, text, watermark, deformed hands, extra limbs"
      },
      "voice_profile": {
        "gender": "male",
        "age_range": "25-30",
        "tone": "tense, quiet",
        "language": "vi-VN",
        "voice_id_hint": ""
      },
      "extensions": {
        "from_series_bible": false
      }
    }
  ]
}
```
