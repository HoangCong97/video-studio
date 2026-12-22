# Stage 2 Output Format (`02_locations_props.json`)

This specification defines the JSON checkpoint produced by `video-location-prop-designer`. Every object inside `locations[]` and `props[]` conforms **verbatim** to `#/$defs/location` and `#/$defs/prop` in [video-handoff.schema.json](../../../../data-contract/video-handoff.schema.json), so Stage 4 (`project.json`) can copy both arrays straight over with zero renaming or restructuring.

## Root Structure

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `schema_version` | string | Yes | SemVer matching `data-contract` (currently `"1.0.0"`). |
| `stage` | string | Yes | Must be `"02_locations_props"`. |
| `project_id` | string | Yes | Must match `01_script.json`'s `project.id` (`^[a-z0-9_-]+$`). |
| `prompt_language` | string | Yes | Matches `project.prompt_language` (default `"en"`). |
| `style_bible` | object | Yes | Copied from `01_script.json`'s `project.style_bible` (validated against `#/$defs/style_bible`). |
| `locations` | array | Yes | Items conform strictly to `video-handoff.schema.json#/$defs/location`. |
| `props` | array | Yes | Items conform strictly to `video-handoff.schema.json#/$defs/prop` (may be `[]` if script has no key props). |

## Item Schema: `locations[]` & `props[]`

Both `#/$defs/location` and `#/$defs/prop` enforce `additionalProperties: false`. Store workflow metadata such as `from_series_bible` inside `extensions`, **never** at the top level of an item.

### `locations[]`
| Field | Type | Required | Contract Rule |
| --- | --- | --- | --- |
| `id` | string | Yes | `^loc_[a-z0-9_]+$`, unique, reused verbatim from `01_script.json`. |
| `name` | string | Yes | Non-empty display name. |
| `time_of_day` | string | Recommended | `"dawn" | "morning" | "day" | "afternoon" | "sunset" | "dusk" | "night" | "unspecified"`. |
| `atmosphere` | string | Optional | Weather, air, mood cues. |
| `visual_description` | string | Yes | Concrete architecture, layout, materials, light sources. |
| `reference_image_prompt` | object | Yes | `{ positive, negative }` (`positive` required). |
| `extensions` | object | Optional | Store `"from_series_bible": true/false` and any model-specific hints here. |

### `props[]`
| Field | Type | Required | Contract Rule |
| --- | --- | --- | --- |
| `id` | string | Yes | `^prop_[a-z0-9_]+$`, unique, reused verbatim from `01_script.json`. |
| `name` | string | Yes | Non-empty display name. |
| `visual_description` | string | Yes | Shape, materials, colors, aging/wear, distinctive marks. |
| `reference_image_prompt` | object | Yes | `{ positive, negative }` (`positive` required). |
| `extensions` | object | Optional | Store `"from_series_bible": true/false` and any model-specific hints here. |

## Clean Reference Prompt Rules

### Locations (avoid character leakage into backgrounds)
- Always frame as a **wide establishing shot** showing clear spatial depth and recurring landmarks.
- Always keep the scene **empty** (no people, no silhouettes, no crowds).
- **No Hero-Prop Baking**: never draw an object that exists separately in `props[]` inside the location reference image (keep tables, altars, and shoulders bare, and block those hero props in `negative`) so combining `loc_*` + `prop_*` references in Stage 3 never spawns duplicate objects.
- Match `style_bible.visual_style`, `color_palette`, and `lighting` directly so Stage 3 keyframes drop characters in seamlessly.

### Props (avoid hand/background contamination)
- Frame as an **isolated studio/product-style close-up** resting flat or centered on a **plain neutral matte surface**.
- Use soft directional lighting that highlights material grain, cracks, reflections, or aging.
- Exclude hands, people, duplicate copies, cluttered scene backgrounds, and readable random text.

## Example (continuous with `video-script-writer` & `video-character-designer` sample `proj_demo_ep01`)

```json
{
  "schema_version": "1.0.0",
  "stage": "02_locations_props",
  "project_id": "proj_demo_ep01",
  "prompt_language": "en",
  "style_bible": {
    "visual_style": "cinematic photorealistic thriller, subtle 35mm film grain",
    "color_palette": "cool midnight blue and warm sodium streetlamp amber",
    "lighting": "high-contrast night lighting with soft rim light"
  },
  "locations": [
    {
      "id": "loc_train_station_night",
      "name": "Sân ga vắng lúc nửa đêm",
      "time_of_day": "night",
      "atmosphere": "Yên ắng, sương mỏng, ánh đèn vàng chập chờn giữa màn đêm xanh lạnh.",
      "visual_description": "Sân ga bê tông cũ hơi nứt ở một góc nhỏ tại Việt Nam, mái tôn dài nâng đỡ bởi cột thép xanh sẫm đã bong sơn nhẹ, hàng ghế sắt sơn xám dọc tường gạch ẩm, biển báo tên ga mờ cũ, đèn huỳnh quang và đèn đường vàng ấm hắt xuống đường ray phủ sương mỏng.",
      "reference_image_prompt": {
        "positive": "Wide establishing photograph of an empty weathered concrete train station platform in Vietnam at midnight, corrugated metal canopy supported by dark painted steel pillars with subtle chipped paint, a row of aged gray iron benches against a damp tiled wall, faded vintage station signage, wet concrete reflecting warm amber sodium overhead lamps contrasting against cool midnight blue mist drifting across empty railway tracks, cinematic photorealistic thriller aesthetic, subtle 35mm film grain, crisp architectural perspective, deep atmospheric depth",
        "negative": "people, passengers, crowds, silhouettes, moving train, bright daylight, modern sleek glass station, distorted perspective, readable text, watermark, blurry"
      },
      "extensions": {
        "from_series_bible": false
      }
    }
  ],
  "props": [
    {
      "id": "prop_old_phone",
      "name": "Chiếc điện thoại cũ nứt màn hình",
      "visual_description": "Điện thoại thông minh đời cũ màu đen nhám, ốp lưng silicon xám mờ hơi xước, mặt kính có một vết nứt chéo dài rõ ở góc trên bên phải màn hình, màn hình tắt tối nhẹ phản chiếu ánh sáng mờ.",
      "reference_image_prompt": {
        "positive": "Isolated studio reference close-up of an older matte-black smartphone fitted in a scuffed translucent dark-gray silicone case, resting flat at a slight three-quarter angle on a plain neutral dark-gray matte surface, distinct diagonal hairline crack across the upper-right corner of the dark unlit glass screen, soft directional studio lighting highlighting fine glass cracks and worn silicone texture, cinematic photorealistic texture, subtle 35mm film grain, high detail",
        "negative": "hands, fingers, person holding phone, glowing readable messages, cluttered table, train station background, duplicate phones, brand logo, watermark, blurry"
      },
      "extensions": {
        "from_series_bible": false
      }
    }
  ]
}
```
