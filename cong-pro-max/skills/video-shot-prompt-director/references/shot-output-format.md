# Stage 3 Output Format (`03_shots.json` & `03_shots.md`)

Specifies the JSON checkpoint and human-readable storyboard produced by `video-shot-prompt-director`. Every object inside `scenes[]` and `scenes[].shots[]` conforms **100% verbatim** to `#/$defs/scene` and `#/$defs/shot` in [video-handoff.schema.json](../../../../data-contract/video-handoff.schema.json), so Stage 4 (`project.json`) copies `scenes[]` straight through with zero transformation.

## 1. Root Envelope (`03_shots.json`)

| Field | Type | Required | Rule |
| --- | --- | --- | --- |
| `schema_version` | `string` | Yes | SemVer `^\d+\.\d+\.\d+$` (currently `"1.0.0"`). |
| `stage` | `string` | Yes | Exact literal `"03_shots"`. |
| `project_id` | `string` | Yes | `^[a-z0-9_-]+$`, matches `01_script.json` & Stage 2 files. |
| `prompt_language` | `string` | Yes | `minLength: 2` (matches `project.prompt_language`, default `"en"`). |
| `target_duration_sec` | `number` | Yes | Finite number `>= 1` (copied from `01_script.json`). |
| `scenes` | `array` | Yes (`minItems: 1`) | Conforms verbatim to `#/$defs/scene`. |
| `extensions` | `object` | No | Optional root workflow metadata (`additionalProperties: true`). |

*(No other root keys are allowed.)*

## 2. Verbatim Contract Fields (`additionalProperties: false`)

- **`#/$defs/scene`** — Required: `scene_id` (`^sc_[0-9]{2,3}$`), `order` (int `>= 1`, sequential), `title`, `location_id` (`^loc_[a-z0-9_]+$` or `null`), `summary`, `shots` (`minItems: 1`). Optional: `mood`, `extensions`.
- **`#/$defs/shot`** — Required: `shot_id` (`^sc_[0-9]{2,3}_sh_[0-9]{2,3}$`, matching parent `scene_id` prefix), `order` (int `>= 1`, sequential per scene), `duration_sec` (`1..60`, sweet spot `4..8`), `character_ids` (unique `char_*[]`), `action_summary`, `image_prompt`, `video_prompt`. Optional: `prop_ids` (unique `prop_*[]`), `narration` (`null` or `{ text, speaker_id?, emotion? }`), `dialogue` (`{ character_id, text, emotion? }[]`), `audio_cues` (`{ sfx?, bgm_mood?, ambience? }`), `extensions`.
- **`image_prompt`** — Required: `positive`, `shot_size`, `camera_angle`, `reference_ids` (unique `^(char|loc|prop)_[a-z0-9_]+$[]`). Optional: `negative` (recommended), `composition_notes`.
  - `shot_size` (9): `extreme_wide | wide | medium_wide | medium | medium_close_up | close_up | extreme_close_up | over_the_shoulder | pov`
  - `camera_angle` (5): `eye_level | low_angle | high_angle | birds_eye | dutch_angle`
- **`video_prompt`** — Required: `motion_prompt`, `camera_movement`, `motion_intensity`, `transition_out`. Optional: `negative` (recommended), `transition_in`.
  - `camera_movement` (14): `static | pan_left | pan_right | tilt_up | tilt_down | dolly_in | dolly_out | tracking | orbit | handheld | zoom_in | zoom_out | crane_up | crane_down`
  - `motion_intensity` (3): `subtle | moderate | dynamic`
  - `transition_in` (6): `cut | fade_in | dissolve | match_cut | whip_pan | none`
  - `transition_out` (6): `cut | fade_out | dissolve | match_cut | whip_pan | none` *(asymmetry: `fade_in` vs `fade_out`!)*

### Traceability & Continuity inside `shot.extensions`
Never put `source_beat_id` or `continuity` at the top level of `shot`. Store them strictly inside `shot.extensions`:
```json
"extensions": {
  "source_beat_id": "sc_01_bt_01",
  "continuity": {
    "prev_shot_end_state": null,
    "next_shot_handoff": "Nam holding glowing cracked phone in right hand, gaze down.",
    "screen_direction": "char_nam screen-left facing right-three-quarter toward tracks on screen-right",
    "lighting_anchor": "warm amber sodium overhead key, cool midnight-blue track mist rim",
    "prop_states": {
      "prop_old_phone": "held in right hand, screen lit dim cool blue, upper-right crack visible"
    },
    "wearable_states": {
      "char_nam": "backpack on both shoulders; bare hands (no gloves); no helmet"
    },
    "use_prev_last_frame": false
  }
}
```

## 3. Human-Readable Storyboard Layout (`03_shots.md`)

Save at `cong-pro-max/outputs/<project_id>/step-3/03_shots.md` in clean Vietnamese (keeping English prompts verbatim for one-click copy-paste):
1. **Header & Metadata Table**: `project_id`, `aspect_ratio`/`fps`, `prompt_language`, `target_duration_sec` vs total shot duration (% drift), scene/shot counts, average shot duration, `Style Bible` summary.
2. **Master Shot List & Pacing Table**: `Shot ID | Scene | Beat nguồn | Thời lượng | Shot Size / Angle | Camera Move (Intensity) | Transition | Entities | Ref IDs | Lời (từ/s)`.
3. **Scene-by-Scene Storyboard Cards — Full Prompt Cards Mandatory (No 1-Line Summaries)**: Scene banner (`location_id`, `mood`, `summary`, `axis_of_action`/lighting notes) + **one full card per shot** containing: `action_summary`, `narration`/`dialogue` with word rate, **verbatim** `image_prompt` (`positive`, `negative`, `composition_notes`, `reference_ids`), **verbatim** `video_prompt` (`motion_prompt`, `negative`), `audio_cues`, and `continuity` (`prop_states`, `wearable_states`, `screen_direction`, `next_shot_handoff`). Do **not** collapse shots into 1-line bullet summaries — reviewers must be able to audit prompt-to-script fidelity directly in `03_shots.md`.
4. **Pre-Assembly Audit Footer**: Scene duration breakdown, entity coverage matrix (`char_*`, `loc_*`, `prop_*` → shots), validator output summary, approval prompt before Stage 4.

## 4. Complete Continuous Example (`03_shots.json` — `proj_demo_ep01`)

Continues directly from Stage 1 (`01_script.json`: `sc_01`, 2 beats = 12s) and Stage 2 (`char_nam`, `loc_train_station_night`, `prop_old_phone`). Beat 1's 20-word narration is split cleanly into `sc_01_sh_01` (4s, 12w = 3.0 w/s) + `sc_01_sh_02` (4s, 8w = 2.0 w/s); Beat 2's 9-word dialogue maps to `sc_01_sh_03` (4s, 9w = 2.25 w/s). Total = **12s** (0% drift), 3 distinct `(shot_size, camera_angle)` pairs.

```json
{
  "schema_version": "1.0.0",
  "stage": "03_shots",
  "project_id": "proj_demo_ep01",
  "prompt_language": "en",
  "target_duration_sec": 12,
  "scenes": [
    {
      "scene_id": "sc_01",
      "order": 1,
      "title": "Tin nhắn bất ngờ",
      "location_id": "loc_train_station_night",
      "summary": "Nam đứng chờ trên sân ga vắng thì nhận được tin nhắn lạ.",
      "mood": "suspenseful, lonely",
      "shots": [
        {
          "shot_id": "sc_01_sh_01",
          "order": 1,
          "duration_sec": 4,
          "character_ids": [
            "char_nam"
          ],
          "prop_ids": [
            "prop_old_phone"
          ],
          "action_summary": "Nam đứng một mình dưới ánh đèn vàng trên sân ga vắng phủ sương, hơi cúi đầu khi chiếc điện thoại cũ trong tay phải bất ngờ rung sáng.",
          "narration": {
            "text": "Đúng mười hai giờ đêm, màn hình điện thoại bỗng sáng lên...",
            "speaker_id": "char_nam",
            "emotion": "low, hushed"
          },
          "dialogue": [],
          "image_prompt": {
            "positive": "Wide shot at eye level of Nam (27-year-old Vietnamese man, short dark black hair, dark navy bomber jacket over dark gray t-shirt, dark slim jeans, worn black sneakers, gray canvas backpack) standing alone on a weathered concrete train station platform at midnight, holding an older matte-black smartphone in a scuffed dark-gray silicone case down in his right hand, corrugated metal canopy, dark painted steel pillars, and aged gray iron benches receding into cool midnight blue mist across empty railway tracks, warm amber sodium overhead lamp casting high-contrast key light and soft rim glow on his shoulders with wet concrete reflections, 35mm anamorphic lens, deep atmospheric depth, cinematic photorealistic thriller, subtle 35mm film grain",
            "negative": "character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, crowds, other passengers, moving train, bright daylight, cheerful expression, readable text on screen or signs, deformed hands, extra fingers, duplicate phones, watermark, blurry",
            "shot_size": "wide",
            "camera_angle": "eye_level",
            "composition_notes": "Nam anchored on the left vertical third under a warm sodium lamp facing slightly right; empty misty railway tracks extend toward the dark right background.",
            "reference_ids": [
              "char_nam",
              "loc_train_station_night",
              "prop_old_phone"
            ]
          },
          "video_prompt": {
            "motion_prompt": "Slow smooth dolly in toward Nam. Thin midnight mist drifts steadily across the empty tracks behind him while the overhead lamp flickers faintly. The phone in his right hand vibrates and casts a faint cool glow upward as his head tilts slightly downward, holding still for the final beat.",
            "negative": "morphing face, identity drift, warping limbs, flickering exposure spikes, jittering hands, people appearing in background, sudden camera jump",
            "camera_movement": "dolly_in",
            "motion_intensity": "subtle",
            "transition_in": "fade_in",
            "transition_out": "cut"
          },
          "audio_cues": {
            "sfx": [
              "phone vibration in quiet air"
            ],
            "bgm_mood": "low suspenseful synth drone",
            "ambience": "distant wind across empty railway tracks, faint overhead lamp hum"
          },
          "extensions": {
            "source_beat_id": "sc_01_bt_01",
            "continuity": {
              "prev_shot_end_state": null,
              "next_shot_handoff": "Nam still on left third under sodium lamp; right hand gripping older matte-black phone whose screen just lit pale blue; gaze angled down toward screen.",
              "screen_direction": "char_nam screen-left facing right-three-quarter toward empty tracks on screen-right",
              "lighting_anchor": "warm amber sodium overhead key from top-left, cool midnight-blue track mist rim from right",
              "prop_states": {
                "prop_old_phone": "held in right hand, upper-right diagonal crack present, screen faintly glowing cool blue"
              },
              "use_prev_last_frame": false
            }
          }
        },
        {
          "shot_id": "sc_01_sh_02",
          "order": 2,
          "duration_sec": 4,
          "character_ids": [
            "char_nam"
          ],
          "prop_ids": [
            "prop_old_phone"
          ],
          "action_summary": "Cận cảnh bàn tay Nam giữ chiếc điện thoại cũ có vết nứt chéo trên góc phải màn hình vừa bật sáng lạnh giữa bóng tối sân ga.",
          "narration": {
            "text": "...một cái tên đã biến mất ba năm.",
            "speaker_id": "char_nam",
            "emotion": "low, startled"
          },
          "dialogue": [],
          "image_prompt": {
            "positive": "High-angle close-up shot of Nam's right hand (dark navy bomber jacket cuff visible at the wrist) gripping an older matte-black smartphone in a scuffed translucent dark-gray silicone case, a distinct diagonal hairline crack cutting across the upper-right corner of the softly glowing bluish-white screen showing blurred unreadable notification shapes, warm amber sodium light reflecting off the cracked glass edge against the out-of-focus wet concrete platform and midnight blue shadows below, 85mm lens, shallow depth of field, cinematic photorealistic thriller, subtle 35mm film grain",
            "negative": "character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, readable text on screen, crisp UI typography, modern bezel-less phone, missing diagonal crack, extra fingers, deformed hand, bright daylight, watermark",
            "shot_size": "close_up",
            "camera_angle": "high_angle",
            "composition_notes": "Phone angled diagonally across lower-center frame so the upper-right glass crack catches both the cool screen glow and amber edge reflection.",
            "reference_ids": [
              "char_nam",
              "loc_train_station_night",
              "prop_old_phone"
            ]
          },
          "video_prompt": {
            "motion_prompt": "Locked-off static camera. The phone buzzes softly once more in Nam's grip; his thumb hesitates just above the cracked corner, then his fingers tighten slightly around the worn case as the faint cool glow pulses gently across the glass fracture before settling still.",
            "negative": "morphing screen crack, extra fingers appearing, legible text popping up, flickering lighting, temporal jitter, warping prop",
            "camera_movement": "static",
            "motion_intensity": "subtle",
            "transition_in": "cut",
            "transition_out": "cut"
          },
          "audio_cues": {
            "sfx": [
              "second brief phone vibration",
              "soft notification chime"
            ],
            "bgm_mood": "low suspenseful synth drone swelling slightly",
            "ambience": "distant wind across empty tracks"
          },
          "extensions": {
            "source_beat_id": "sc_01_bt_01",
            "continuity": {
              "prev_shot_end_state": "Nam standing left-third lowering his gaze to the buzzing phone in his right hand from sc_01_sh_01.",
              "next_shot_handoff": "Right hand tightened firmly around the lit cracked phone at chest level; cool glow reflecting off knuckles.",
              "screen_direction": "angled down-right matching Nam's downward eyeline from screen-left",
              "lighting_anchor": "cool phone screen glow upward on knuckles with warm amber overhead rim on glass edge",
              "prop_states": {
                "prop_old_phone": "held tightly in right hand, screen glowing pale blue, upper-right diagonal crack illuminated"
              },
              "use_prev_last_frame": false
            }
          }
        },
        {
          "shot_id": "sc_01_sh_03",
          "order": 3,
          "duration_sec": 4,
          "character_ids": [
            "char_nam"
          ],
          "prop_ids": [
            "prop_old_phone"
          ],
          "action_summary": "Nam siết chặt chiếc điện thoại cũ trong tay, từ từ ngước ánh mắt cảnh giác nhìn về cuối đường ray tối mịt và khẽ thì thầm.",
          "narration": null,
          "dialogue": [
            {
              "character_id": "char_nam",
              "text": "Không thể nào... sao lại là sân ga này?",
              "emotion": "whispered, uneasy"
            }
          ],
          "image_prompt": {
            "positive": "Low-angle medium close-up of Nam (27-year-old Vietnamese man, sharp jawline, short dark black hair, watchful uneasy eyes, dark navy bomber jacket half-zipped over dark gray t-shirt, gray canvas backpack straps over both shoulders) clutching the older matte-black cracked smartphone near chest level in his right hand while staring tensely down toward the glowing screen, pale cool phone light illuminating his jaw from below contrasted with warm amber sodium rim light along his shoulder and corrugated station canopy bokeh against midnight blue mist behind him, 50mm anamorphic lens, shallow depth of field, cinematic photorealistic thriller, subtle 35mm film grain",
            "negative": "character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, smiling, relaxed posture, different face or hairstyle, missing backpack straps, bright fluorescent light, extra people, readable text, deformed hands, watermark",
            "shot_size": "medium_close_up",
            "camera_angle": "low_angle",
            "composition_notes": "Nam positioned on the left third with open dark negative space on the right third anticipating his gaze down the misty tracks.",
            "reference_ids": [
              "char_nam",
              "loc_train_station_night",
              "prop_old_phone"
            ]
          },
          "video_prompt": {
            "motion_prompt": "Slow subtle tilt up following Nam as he tightens his grip on the phone, lifts his head steadily off the screen to peer down the dark tracks off-frame right, his brow furrowing while he whispers softly with subtle natural lip movement. Thin mist drifts gently behind the platform lamps as he holds his uneasy stare.",
            "negative": "distorted lip movement, hallucinated subtitles, morphing face, identity drift, sudden camera jump, flickering bokeh, stiff mannequin eyes",
            "camera_movement": "tilt_up",
            "motion_intensity": "subtle",
            "transition_in": "cut",
            "transition_out": "fade_out"
          },
          "audio_cues": {
            "sfx": [
              "subtle jacket fabric rustle"
            ],
            "bgm_mood": "rising quiet tension pulse",
            "ambience": "distant train horn echo across misty tracks"
          },
          "extensions": {
            "source_beat_id": "sc_01_bt_02",
            "continuity": {
              "prev_shot_end_state": "Right hand firmly gripping lit cracked phone from sc_01_sh_02.",
              "next_shot_handoff": "Scene end; Nam frozen looking tense off-frame right down empty tracks, phone held chest-high.",
              "screen_direction": "char_nam screen-left facing right-three-quarter toward empty tracks on screen-right",
              "lighting_anchor": "cool phone underlight on jaw, warm amber sodium shoulder rim, cool midnight-blue background mist",
              "prop_states": {
                "prop_old_phone": "clenched chest-high in right hand, screen lit dim cool blue, diagonal crack visible"
              },
              "use_prev_last_frame": false
            }
          }
        }
      ],
      "extensions": {
        "axis_of_action": "Platform left-to-right axis facing down the dark tracks on screen right."
      }
    }
  ]
}
```
