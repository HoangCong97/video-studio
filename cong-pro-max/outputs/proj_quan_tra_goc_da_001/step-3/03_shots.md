# Storyboard Đạo Diễn (Bước 3) — Quán Trà Đêm Dưới Gốc Đa

## Thông tin dự án

| Trường | Giá trị |
| --- | --- |
| **Mã dự án (`project_id`)** | `proj_quan_tra_goc_da_001` |
| **Schema / Stage** | `1.1.0` / `03_shots` |
| **Khung hình / FPS** | `16:9` / `24 fps` |
| **Ngôn ngữ prompt** | `en` |
| **Thời lượng mục tiêu / Thực tế** | **180s** / **180s** (độ lệch **0%**) |
| **Tổng số cảnh / shot** | **4 scenes** / **32 shots** (trung bình **5.63s/shot**, dải 3–7s) |
| **Giới hạn `reference_ids`** | Tối đa **4 refs/shot** (100% đồng bộ bijective với thực thể visible ở Frame 0) |

**Style Bible:** `cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`  
**Color & Lighting:** Sương mù xanh đêm / teal ẩm ngột ngạt tương phản ánh đèn dầu vàng đục hắt ngược (low-key underlighting) và bình minh xám tro ở `sc_04`.

---

## Bảng tổng hợp nhịp & cú máy (Master Shot List)

| Shot ID | Scene | Beat nguồn | s | Shot Size / Angle | Camera Move (Intensity) | Trans | Entities | Ref IDs | Lời (từ/s) |
| --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| `sc_01_sh_01` | `sc_01` | `sc_01_bt_01` | 7 | `wide` / `eye_level` | `tracking` (moderate) | `fade_in`→`cut` | `char_nam`, `prop_old_motorbike` | `nam, road, bike` (3) | Narr 18w (2.57) |
| `sc_01_sh_02` | `sc_01` | `sc_01_bt_02` | 4 | `close_up` / `eye_level` | `static` (subtle) | `cut`→`cut` | `char_nam`, `prop_old_motorbike` | `nam, road, bike` (3) | Narr 12w (3.00) |
| `sc_01_sh_03` | `sc_01` | `sc_01_bt_02` | 3 | `over_the_shoulder` / `high_angle` | `pan_right` (moderate) | `cut`→`cut` | `char_nam`, `prop_old_motorbike` | `nam, road, bike` (3) | Narr 5w (1.67) |
| `sc_01_sh_04` | `sc_01` | `sc_01_bt_03` | 7 | `medium` / `low_angle` | `handheld` (moderate) | `cut`→`cut` | `char_nam`, `prop_old_motorbike` | `nam, road, bike` (3) | Dlg 10w (1.43) |
| `sc_01_sh_05` | `sc_01` | `sc_01_bt_04` | 7 | `medium_wide` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `char_nam`, `bike` | `nam, road, bike` (3) | Narr 17w (2.43) |
| `sc_01_sh_06` | `sc_01` | `sc_01_bt_05` | 6 | `wide` / `low_angle` | `tracking` (subtle) | `cut`→`dissolve` | `char_nam`, `bike` | `nam, road, bike` (3) | — |
| `sc_02_sh_01` | `sc_02` | `sc_02_bt_01` | 7 | `wide` / `eye_level` | `dolly_in` (subtle) | `dissolve`→`cut` | `char_nam`, `char_ba_lao`, `lamp` | `nam, ba_lao, stall, lamp` (4) | Narr 17w (2.43) |
| `sc_02_sh_02` | `sc_02` | `sc_02_bt_02` | 7 | `medium_wide` / `low_angle` | `pan_right` (subtle) | `cut`→`cut` | `char_nam`, `char_ba_lao`, `bike` | `nam, ba_lao, stall, bike` (4) | Dlg 17w (2.43) |
| `sc_02_sh_03` | `sc_02` | `sc_02_bt_03` | 7 | `medium_close_up` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `char_ba_lao`, `cup`, `lamp` | `ba_lao, stall, cup, lamp` (4) | Dlg 16w (2.29) |
| `sc_02_sh_04` | `sc_02` | `sc_02_bt_04` | 3 | `close_up` / `high_angle` | `static` (subtle) | `cut`→`cut` | `char_ba_lao`, `cup`, `lamp` | `ba_lao, stall, cup, lamp` (4) | — |
| `sc_02_sh_05` | `sc_02` | `sc_02_bt_04` | 4 | `over_the_shoulder` / `low_angle` | `dolly_in` (subtle) | `cut`→`cut` | `char_nam`, `char_ba_lao`, `lamp` | `nam, ba_lao, stall, lamp` (4) | Dlg 12w (3.00) |
| `sc_02_sh_06` | `sc_02` | `sc_02_bt_05` | 4 | `extreme_close_up` / `high_angle` | `static` (subtle) | `cut`→`cut` | `char_nam`, `cup` | `nam, stall, cup` (3) | Narr 9w (2.25) |
| `sc_02_sh_07` | `sc_02` | `sc_02_bt_05` | 3 | `close_up` / `eye_level` | `handheld` (subtle) | `cut`→`cut` | `char_nam`, `cup` | `nam, stall, cup` (3) | Narr 10w (3.33) |
| `sc_02_sh_08` | `sc_02` | `sc_02_bt_06` | 7 | `medium_wide` / `low_angle` | `tilt_down` (subtle) | `cut`→`cut` | `char_nam`, `char_ba_lao`, `lamp` | `nam, ba_lao, stall, lamp` (4) | — |
| `sc_02_sh_09` | `sc_02` | `sc_02_bt_07` | 7 | `medium` / `dutch_angle` | `handheld` (moderate) | `cut`→`cut` | `char_nam`, `char_ba_lao`, `cup` | `nam, ba_lao, stall, cup` (4) | Dlg 10w (1.43) |
| `sc_02_sh_10` | `sc_02` | `sc_02_bt_08` | 7 | `close_up` / `low_angle` | `dolly_in` (subtle) | `cut`→`cut` | `char_ba_lao`, `lamp` | `ba_lao, stall, lamp` (3) | Dlg 13w (1.86) |
| `sc_03_sh_01` | `sc_03` | `sc_03_bt_01` | 4 | `medium_wide` / `eye_level` | `tracking` (dynamic) | `cut`→`cut` | `char_nam`, `bike` | `nam, curve, bike` (3) | Narr 9w (2.25) |
| `sc_03_sh_02` | `sc_03` | `sc_03_bt_01` | 3 | `close_up` / `eye_level` | `handheld` (moderate) | `cut`→`cut` | `char_nam`, `bike` | `nam, curve, bike` (3) | Narr 8w (2.67) |
| `sc_03_sh_03` | `sc_03` | `sc_03_bt_02` | 7 | `medium_close_up` / `dutch_angle` | `handheld` (moderate) | `cut`→`cut` | `char_nam`, `bike` | `nam, curve, bike` (3) | Dlg 6w (0.86) |
| `sc_03_sh_04` | `sc_03` | `sc_03_bt_03` | 7 | `wide` / `low_angle` | `pan_left` (dynamic) | `cut`→`cut` | `char_nam`, `bike` | `nam, curve, bike` (3) | — |
| `sc_03_sh_05` | `sc_03` | `sc_03_bt_04` | 7 | `medium` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `char_nam`, `bike` | `nam, curve, bike` (3) | Narr 18w (2.57) |
| `sc_03_sh_06` | `sc_03` | `sc_03_bt_05` | 7 | `medium_wide` / `high_angle` | `dolly_out` (subtle) | `cut`→`dissolve` | `char_nam`, `bike` | `nam, curve, bike` (3) | — |
| `sc_04_sh_01` | `sc_04` | `sc_04_bt_01` | 7 | `wide` / `eye_level` | `dolly_out` (subtle) | `dissolve`→`cut` | `char_nam`, `bike` | `nam, shrine, bike` (3) | Narr 17w (2.43) |
| `sc_04_sh_02` | `sc_04` | `sc_04_bt_02` | 7 | `medium_wide` / `low_angle` | `dolly_in` (subtle) | `cut`→`cut` | `char_nam` | `nam, shrine` (2) | — |
| `sc_04_sh_03` | `sc_04` | `sc_04_bt_03` | 4 | `close_up` / `high_angle` | `static` (subtle) | `cut`→`cut` | `cup` | `shrine, cup` (2) | Narr 9w (2.25) |
| `sc_04_sh_04` | `sc_04` | `sc_04_bt_03` | 3 | `medium_close_up` / `eye_level` | `handheld` (subtle) | `cut`→`cut` | `char_nam` | `nam, shrine` (2) | Narr 10w (3.33) |
| `sc_04_sh_05` | `sc_04` | `sc_04_bt_04` | 7 | `medium` / `low_angle` | `tilt_up` (subtle) | `cut`→`cut` | `char_nam`, `portrait` | `nam, shrine, portrait` (3) | — |
| `sc_04_sh_06` | `sc_04` | `sc_04_bt_05` | 7 | `extreme_close_up` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `portrait` | `shrine, portrait` (2) | — |
| `sc_04_sh_07` | `sc_04` | `sc_04_bt_06` | 7 | `over_the_shoulder` / `eye_level` | `handheld` (subtle) | `cut`→`cut` | `char_nam`, `char_ong_tu` | `nam, ong_tu, shrine` (3) | Dlg 16w (2.29) |
| `sc_04_sh_08` | `sc_04` | `sc_04_bt_07` | 7 | `medium_close_up` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `char_ong_tu`, `portrait` | `ong_tu, shrine, portrait` (3) | Dlg 21w (3.00) |
| `sc_04_sh_09` | `sc_04` | `sc_04_bt_08` | 3 | `close_up` / `eye_level` | `static` (subtle) | `cut`→`cut` | `char_nam` *(thoại VO `char_ba_lao`)* | `nam, shrine` (2) | Dlg 7w (2.33) |
| `sc_04_sh_10` | `sc_04` | `sc_04_bt_08` | 3 | `extreme_close_up` / `high_angle` | `zoom_in` (subtle) | `cut`→`fade_out` | `char_nam` | `nam, shrine` (2) | — |

---

## Chi tiết từng Scene & Shot Card

> Toàn bộ `image_prompt` (Frame 0 tĩnh) và `video_prompt` (chuyển động delta I2V) chi tiết đầy đủ từng ký tự nằm tại [`03_shots.json`](./03_shots.json). Dưới đây là tóm tắt đạo diễn và prompt copy-paste nhanh theo từng cảnh.

### Scene `sc_01` — Lạc giữa màn sương lúc 2 giờ sáng (`loc_misty_road_night` | **34s**, 6 shots) ✅ *Đã đồng bộ full card*
- **Trục máy (`axis_of_action`):** `Road travels screen-left to screen-right into dark bamboo fog; Nam rides left-to-right; side-mirror and over-shoulder glances reverse rearward right-to-left along the trailing road.`
- **Khóa đạo cụ & phụ kiện:** `char_nam` đội **mũ bảo hiểm nửa đầu đen mờ không kính**, **tay trần không găng**, đeo ba lô đen ở toàn bộ 6 shot. Không vẽ cây đa/chòi trà/đèn dầu cận trong `loc_misty_road_night` (chỉ thấy đốm sáng vàng đục rất xa ở `sh_05`–`06`).

#### `sc_01_sh_01` (7s | `sc_01_bt_01` | `wide` / `eye_level` | `tracking` moderate | `fade_in`→`cut`)
- **Action:** Nam chạy chiếc xe máy số cũ xuyên qua màn sương trắng đặc quánh trên con đường đèo vắng lặng, hai bên rặng tre đen ngả bóng như vây kín.
- **Narration (`char_nam`, 18w = 2.57 w/s):** “Hai giờ sáng, con đường đèo chìm trong sương lạnh, vắng đến mức nghe rõ tiếng tim đập.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Wide shot at eye level of Nam, a 27-year-old Vietnamese man wearing a dark navy nylon windbreaker, black fabric backpack, dark charcoal jeans, worn slate-gray running sneakers, and a matte-black open-face commuter helmet with no visor, bare hands gripping the handlebars, riding an older matte-black and dull-silver Vietnamese underbone motorbike along an empty narrow rural mountain asphalt road in northern Vietnam at 2 AM, dim yellowed halogen headlight cutting weakly into thick white and cold midnight-blue mist flanked by dense overhanging dark bamboo groves and wet wild grass, oppressive wet shadows and cold blue ambient light clinging to his jacket and damp asphalt, 35mm anamorphic lens with deep atmospheric perspective, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, helmet visor, full-face helmet, streetlights, other vehicles, crowds, modern sportbike, banyan tree, tea stall, bright daylight, readable license plate, deformed hands, extra limbs, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam rides along the left-center vertical third moving left-to-right into a fog-choked curve on the right; dark overhanging bamboo groves frame both upper edges.
- **`video_prompt.motion_prompt`:**
  > `Smooth forward tracking alongside Nam as he steers steadily left-to-right through the dense fog. The motorbike wheels kick up faint wet mist spray while the weak yellow headlight beam cuts shallow layers of drifting white haze. Overhanging bamboo tips sway subtly in the cold wind; Nam keeps a rigid forward posture with his bare knuckles tense on the grips as the shot settles steadily forward.`
- **`video_prompt.negative`:** `morphing face, identity drift, warping motorbike wheels, flickering headlight exposure, gloves appearing, helmet visor appearing, background smearing, bending bamboo, violent camera shake, temporal jitter, unnatural speed`
- **`audio_cues`:** SFX: `low motorbike engine hum`, `tires hissing on damp asphalt` | BGM: `deep oppressive sub-bass drone` | Ambience: `cold night wind moaning through dark bamboo`
- **`continuity`:** `screen_direction`: left→right | `prop_states`: motorbike running, headlight ON | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam riding slowly left-to-right through dense mist; weak amber headlight beam illuminated ahead.

#### `sc_01_sh_02` (4s | `sc_01_bt_02` | `close_up` / `eye_level` | `static` subtle | `cut`→`cut`)
- **Action:** Cận mặt gương chiếu hậu ố sương: trong tích tắc thoáng hiện một bóng người gầy gò khom lưng đứng bất động bên vệ đường.
- **Narration (`char_nam`, 12w = 3.00 w/s):** “Trong gương chiếu hậu, thoáng có bóng người đứng bên vệ đường...”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Eye-level close-up of the round slightly hazy side mirror on the left handlebar of an older matte-black and dull-silver Vietnamese underbone motorbike, Nam's dark navy nylon windbreaker cuff and bare cold hand gripping the rubber handlebar in the soft foreground edge, the damp foggy glass mirror reflecting an empty dark asphalt lane behind where a faint pale hunched human silhouette stands motionless in thick white mist beside dark bamboo shadows, cold midnight-blue ambient haze mixed with a faint red taillight reflection inside the mirror rim, 85mm anamorphic lens with shallow depth of field isolating the mirror surface, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, clear monster face, gore, blood, bright daylight, streetlights, sharp clear portrait in mirror, extra fingers, deformed hand, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Round left mirror framed slightly right of center; Nam's shoulder edge and bare hand blur softly on the far left to maintain forward riding orientation.
- **`video_prompt.motion_prompt`:**
  > `Locked-off static camera. The round mirror vibrates faintly with the running engine as cold mist drifts across the reflected road. For a brief uncanny moment, the pale hunched silhouette remains dead still while fog curls over its shoulders, and Nam's bare fingers stiffen slightly on the rubber grip before holding breathless.`
- **`video_prompt.negative`:** `morphing mirror shape, warping hand, gloves appearing, extra fingers appearing, flickering exposure, monster lunging, temporal jitter, sudden camera jump`
- **`audio_cues`:** SFX: `sharp faint static whoosh` | BGM: `sudden piercing low bowed sting` | Ambience: `creeping silence under wind`
- **`continuity`:** `screen_direction`: rearward over left handlebar | `prop_states`: idling low, left mirror misted | `wearable_states`: open-face helmet (off-frame), bare hands | `next_shot_handoff`: Pale hunched silhouette glimpsed motionless in left round side mirror; Nam's bare left hand stiffened on grip.

#### `sc_01_sh_03` (3s | `sc_01_bt_02` | `over_the_shoulder` / `high_angle` | `pan_right` moderate | `cut`→`cut`)
- **Action:** Nam giật mình ngoái hẳn đầu ra sau vai nhìn lại đoạn đường vừa đi qua, nhưng phía sau hoàn toàn trống không trong màn sương trắng.
- **Narration (`char_nam`, 5w = 1.67 w/s):** “...quay lại thì trống không.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `High-angle over-the-shoulder shot past the dark navy nylon windbreaker shoulder, black fabric backpack strap, and side profile of Nam (27-year-old Vietnamese man, tense watchful gaze, wearing the matte-black open-face commuter helmet with no visor) sitting astride the older matte-black and dull-silver motorbike looking sharply back down an empty narrow rural asphalt road swallowed by thick midnight-blue and white fog between dark bamboo groves, zero people or silhouettes anywhere on the wet glossy pavement, cold blue atmospheric night lighting highlighting damp mist on his jacket and subtle dim red glow on the rear fender, 35mm anamorphic lens with shallow foreground blur and deep misty road behind, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, helmet visor, full-face helmet, ghostly figure, extra person, cars, streetlights, banyan tree, bright daylight, cheerful expression, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam's back shoulder, backpack strap, and open-face helmet anchor the lower-left foreground; the empty misty asphalt road recedes diagonally to the upper-right.
- **`video_prompt.motion_prompt`:**
  > `Gentle steady pan right following Nam's swift glance back over his shoulder across the empty wet road. Thick wisps of cold fog drift slowly where the silhouette stood a heartbeat earlier; his chest rises once with a sharp catch of breath as he freezes staring into the void.`
- **`video_prompt.negative`:** `phantom person popping into frame, morphing helmet, helmet visor appearing, warping road edges, background smearing, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `quick breath catch`, `jacket nylon rustle` | BGM: `piercing bowed sting trailing into silence` | Ambience: `cold night wind sweeping empty asphalt`
- **`continuity`:** `screen_direction`: rearward right→left | `prop_states`: coasting slow, rear taillight dim red | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam still twisted slightly backward confirming trailing road behind is completely empty.

#### `sc_01_sh_04` (7s | `sc_01_bt_03` | `medium` / `low_angle` | `handheld` moderate | `cut`→`cut`)
- **Action:** Động cơ xe khựng giật rồi tắt lịm, đèn pha chớp hai cái rồi tắt ngấm vào bóng tối; hơi thở Nam phả khói trắng dày trong cái lạnh đột ngột sập xuống.
- **Dialogue (`char_nam`, 10w = 1.43 w/s):** “Gì vậy trời... sao tự nhiên lạnh buốt thế này?”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Low-angle medium shot of Nam (27-year-old Vietnamese man, angular tired face, short tousled black hair peeking beneath a matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker over heather-gray crew-neck t-shirt, dark charcoal jeans, black fabric backpack) planted with both sneakers flat on the damp grassy edge straddling the stalling older matte-black and dull-silver motorbike beside dark bamboo groves at night, bare right hand pressing the handlebar starter switch and bare left hand bracing the grip, the weak yellowed halogen headlight flickering on its last faint glow against heavy cold blue-black night shadows, thick cold mist swirling around his knees, pale cold ambient rim light across his chilled tense face, 50mm anamorphic lens with shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, helmet visor, full-face helmet, bright headlights, streetlights, banyan tree, tea stall, crowds, warm sunny colors, relaxed smile, deformed hands, extra fingers, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam centered slightly left facing right; kickstand side angled toward camera with vast oppressive dark bamboo mist pressing behind him.
- **`video_prompt.motion_prompt`:**
  > `Subtle organic handheld breathing framing Nam as the motorbike sputters once and the faint headlight blinks twice before snapping completely dark. Nam glances anxiously down at the switches, presses the starter button repeatedly with his bare thumb to no effect, shivers visibly with white breath puffing into the cold air, and mutters nervously with subtle natural lip movement before lowering his shoulders in dread.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, morphing face, identity drift, gloves appearing, helmet visor appearing, warping fingers, sudden strobe lighting, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `engine sputter and die abruptly`, `failed starter clicks`, `metal kickstand scrape` | BGM: `music drops sharply to suffocating void` | Ambience: `sudden plunging silence with faint distant owl`
- **`continuity`:** `screen_direction`: left facing right | `prop_states`: stalled dead, headlight OFF, kickstand lowered | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Motorbike dead on side shoulder with headlight completely dark and kickstand lowered; Nam straddling bike looking forward anxiously.

#### `sc_01_sh_05` (7s | `sc_01_bt_04` | `medium_wide` / `eye_level` | `dolly_in` subtle | `cut`→`cut`)
- **Action:** Nam xuống xe nhìn dọc màn sương dày đặc trên con đường đèo rợp tre; gió bỗng rít lạnh qua vòm cây mờ phía xa, nơi một đốm sáng vàng đục nhỏ bất ngờ le lói xuyên qua màn sương.
- **Narration (`char_nam`, 17w = 2.43 w/s):** “Gió bỗng rít qua tán đa cổ thụ, ngay dưới gốc cây le lói một ngọn đèn dầu.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Eye-level medium-wide shot framing Nam (27-year-old Vietnamese man, angular tired face, matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker, dark charcoal jeans, worn slate-gray running sneakers, black fabric backpack) standing rigidly with bare hands resting on the handlebar of the stalled dark-and-silver motorbike at the damp left edge of the narrow misty rural road bordered by dense dark bamboo groves at midnight, staring straight ahead toward a tiny distant pinprick of sickly flickering amber glow barely penetrating thick white and cold midnight-blue mist deep down the shadowed roadside bend far ahead, stark cold blue fog wrapping Nam against that isolated speck of dim warm light, 35mm anamorphic lens with deep focus falloff, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, helmet visor, close-up banyan tree, tea stall interior, oversized oil lamp, bright campfires, streetlights, visible old woman, crowds, glowing motorbike headlight, daylight, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam and dead bike frame the lower-left third facing toward the tiny distant amber light speck far down the foggy bamboo road on the right third.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in past Nam's shoulder down the mist-choked road toward the distant amber pinprick. A sudden cold gust whips dark bamboo stalks and sweeps ribbons of white fog across the damp asphalt while the tiny faraway amber glow flickers unevenly through the haze. Nam lifts his head slightly, mouth closed and breath held, fixing intently on the eerie light.`
- **`video_prompt.negative`:** `oil lamp popping up in foreground, tea stall appearing, extra people emerging, flickering global exposure, background smearing, gloves appearing, temporal jitter`
- **`audio_cues`:** SFX: `eerie wind gust through dry leaves`, `distant faint whisper in wind` | BGM: `unsettling dissonant chord fading in` | Ambience: `damp mist settling heavily`
- **`continuity`:** `screen_direction`: left facing right toward distant amber pinprick | `prop_states`: stalled dead, headlight OFF | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam dismounted beside dead motorbike staring right toward the faint flickering amber light deep down the misty road.

#### `sc_01_sh_06` (6s | `sc_01_bt_05` | `wide` / `low_angle` | `tracking` subtle | `cut`→`dissolve`)
- **Action:** Nam lặng lẽ dắt chiếc xe chết máy đi dọc lề đường ẩm ướt rợp bóng tre hướng về quầng sáng vàng mờ phía cuối màn sương; sương đêm cuộn đặc quanh cổ chân và từ xa vọng lại một tiếng mõ gỗ trầm đục.
- **Audio only (không lời thoại / narration)**
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Low-angle wide shot trailing behind and slightly left of Nam (27-year-old Vietnamese man, matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker, black fabric backpack, dark charcoal jeans, worn slate-gray running sneakers) walking slowly down the damp misty bamboo-lined roadside pushing the stalled older matte-black and dull-silver motorbike with bare hands gripping the handlebar and rear rail, thick pale white and cold midnight-blue fog swirling ankle-deep across wet dark asphalt and grass, heading into impenetrable darkness toward a faint blurred amber glow shimmering softly far down the shadowed bend ahead, 35mm anamorphic lens with expansive negative darkness, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, helmet visor, close-up banyan tree, tea stall walls, oversized oil lamp, bright headlights, streetlights, modern buildings, extra people, running pose, cheerful colors, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam and dead bike occupy the lower-left foreground angled diagonally away along the misty road toward the soft amber haze in the distant upper-right.
- **`video_prompt.motion_prompt`:**
  > `Smooth slow forward tracking low behind Nam as he trudges cautiously forward pushing the heavy dead motorbike along the damp shoulder. Thick cold mist curls continuously around his sneakers and spoked wheels while the soft distant amber glow pulses weakly through the dark fog ahead. His pace slows slightly toward the final beat before dissolving into Scene 2.`
- **`video_prompt.negative`:** `morphing legs, warping motorbike spokes, gloves appearing, tea stall popping in early, extra people appearing, flickering sky, background smearing, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `slow wet gravel footsteps`, `creaking motorbike chain`, `single distant hollow wooden clapper` | BGM: `slow suffocating horror tension pad` | Ambience: `dead cold forest air`
- **`continuity`:** `screen_direction`: moving away left→upper-right amber haze | `prop_states`: stalled dead, headlight OFF, pushed by bare hands | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam walking slowly forward pushing the dead bike into the dense mist toward the faint amber glow.

---

### Scene `sc_02` — Quán trà đèn dầu dưới gốc đa (`loc_banyan_tea_stall` | **56s**, 10 shots) ⏳ *Chờ đồng bộ lượt tiếp theo*
- **Trục máy (180° axis):** Nam đứng/thoát bên **trái**, Bà Lão ngồi bất động bên **phải** sau ngọn đèn dầu.
- **Cao trào kinh dị:**
  - `sc_02_sh_05`: Bóng đổ trên vách tre **đứng thẳng lênh khênh lệch hẳn tư thế khom lưng**.
  - `sc_02_sh_06`: Chén trà bốc khói **lạnh buốt lẫn tro nhang xám**.
  - `sc_02_sh_08`: Gầm bàn tre — **hai ống quần lụa đen lơ lửng không có bàn chân**.
  - `sc_02_sh_10`: Đầu Bà Lão **nghiêng góc lệch lạc thiếu tự nhiên**, lửa đèn bùng phản chiếu con ngươi.

- **`sc_02_sh_01` (7s, `wide` / `eye_level`, `dolly_in` subtle, `dissolve`→`cut`):** Establishing chòi trà; Bà Lão bất động không chớp mắt. *Narr (`char_nam`):* “Bà lão ngồi im như tượng đá bên ngọn đèn dầu, đôi mắt mở trừng chẳng hề chớp.”
- **`sc_02_sh_02` (7s, `medium_wide` / `low_angle`, `pan_right` subtle):** Nam dựng xe ngoài hiên trái, ôm mũ bước vào hỏi thăm. *Dlg (`char_nam`):* “Dạ bà ơi, xe cháu chết máy... cho cháu ghé nhờ một lát được không ạ?”
- **`sc_02_sh_03` (7s, `medium_close_up` / `eye_level`, `dolly_in` subtle):** Bà Lão mỉm cười đông cứng rót nước sẫm vào chén sứt miệng. *Dlg (`char_ba_lao`):* “Vào đi con... đường đèo sương độc lắm, uống cạn chén trà này cho ấm ruột.”
- **`sc_02_sh_04` (3s, `close_up` / `high_angle`, `static` subtle):** Insert bàn tay tái nhợt đẩy chén trượt trên mặt tre khi lửa đèn rạp xuống. *(Im lặng)*
- **`sc_02_sh_05` (4s, `over_the_shoulder` / `low_angle`, `dolly_in` subtle):** OTS qua vai Nam lộ chiếc bóng đứng thẳng lệch dáng trên vách tre. *Dlg (`char_ba_lao`):* “Uống nhanh đi con... đêm nay ở khúc cua kia lạnh lắm.”
- **`sc_02_sh_06` (4s, `extreme_close_up` / `high_angle`, `static` subtle):** Macro chén trà bốc khói lạnh lẫn tro xám trên tay Nam. *Narr (`char_nam`):* “Chén trà bốc khói mà lạnh buốt như băng...”
- **`sc_02_sh_07` (3s, `close_up` / `eye_level`, `handheld` subtle):** Cận mặt Nam trắng bệch kinh hãi trên làn khói lạnh. *Narr:* “...bên trong lợn cợn tro nhang và mùi đất ẩm.”
- **`sc_02_sh_08` (7s, `medium_wide` / `low_angle`, `tilt_down` subtle):** Tilt xuống gầm bàn lộ hai ống quần đen lơ lửng không chạm đất, không có bàn chân; dế tắt ngấm, chó tru xa. *(Im lặng)*
- **`sc_02_sh_09` (7s, `medium` / `dutch_angle`, `handheld` moderate):** Nam đập chén trà, hất ghế đổ, hoảng loạn lùi ra cửa trái. *Dlg (`char_nam`):* “Cháu... cháu không uống đâu! Cháu phải đi ngay!”
- **`sc_02_sh_10` (7s, `close_up` / `low_angle`, `dolly_in` subtle):** Bà Lão nghiêng đầu lệch lạc thì thầm sau ngọn đèn bùng vàng. *Dlg (`char_ba_lao`):* “Không uống cũng được... nhưng khúc cua phía trước đang chờ con đấy.”

---

### Scene `sc_03` — Khúc cua tử thần trong màn sương (`loc_foggy_curve_night` | **35s**, 6 shots)
- **Trục máy (180° axis):** Nam tháo chạy trái → phải; xe tải lao ngược phải → trái sượt ngang mũi xe; cuối cảnh quay đầu phải → trái về gốc đa.

- **`sc_03_sh_01` (4s, `medium_wide` / `eye_level`, `tracking` dynamic):** Nam rồ ga lao xuyên sương vào khúc cua. *Narr (`char_nam`):* “Tôi rồ ga tháo chạy, liếc gương chỉ thấy...”
- **`sc_03_sh_02` (3s, `close_up` / `eye_level`, `handheld` moderate):** Gương chiếu hậu rung lắc lộ bóng đen đứng sững giữa đường, đèn dầu đã tắt. *Narr:* “...bóng đen đứng sững giữa đường nhìn theo.”
- **`sc_03_sh_03` (7s, `medium_close_up` / `dutch_angle`, `handheld` moderate):** Mồ hôi lạnh, Nam bóp cứng hai tay phanh. *Dlg (`char_nam`):* “Chết tiệt... chậm lại! Phanh lại!”
- **`sc_03_sh_04` (7s, `wide` / `low_angle`, `pan_left` dynamic):** Đèn pha trắng lóa xé sương, xe tải mất lái sượt sát mũi xe Nam cùng còi hơi méo tiếng. *(Cao trào SFX)*
- **`sc_03_sh_05` (7s, `medium` / `eye_level`, `dolly_in` subtle):** Im lặng đột ngột; Nam run rẩy chống chân ngộ nhận vừa được cứu mạng. *Narr (`char_nam`):* “Thoát chết trong gang tấc... tôi tưởng bà lão đêm qua đã cố tình giữ chân cứu mình.”
- **`sc_03_sh_06` (7s, `medium_wide` / `high_angle`, `dolly_out` subtle, `cut`→`dissolve`):** Rạng sáng xám tro; Nam nhìn vết tro nhang trên ngón tay và quay xe lại gốc đa. *(Chuyển cảnh)*

---

### Scene `sc_04` — Sự thật dưới ngôi miếu hoang (`loc_banyan_shrine_dawn` | **55s**, 10 shots)
- **Trục máy (180° axis):** Trùng khớp `sc_02` — cùng cây đa cổ thụ, Nam đứng bên **trái**, ngôi miếu/Ông Tư bên **phải**; cú kết đánh vào **vai trái sau gáy**.
- **Final Stinger (`sc_04_sh_09` → `sc_04_sh_10`):** Hơi thở lạnh sát tai ngoài hình (*“Lần sau... nhớ uống cạn nhé con...”*) + zoom cận **dấu năm ngón tay tro nhang xám** trên vai áo khoác xanh navy rồi `fade_out` đen đột ngột.

- **`sc_04_sh_01` (7s, `wide` / `eye_level`, `dolly_out` subtle, `dissolve`→`cut`):** Bình minh xám tro, chòi trà biến mất hoàn toàn dưới gốc đa cũ. *Narr (`char_nam`):* “Trời hửng sáng, tôi quay lại gốc đa cũ... nhưng chòi trà đã biến mất không dấu vết.”
- **`sc_04_sh_02` (7s, `medium_wide` / `low_angle`, `dolly_in` subtle):** Gió lạnh tán sương lộ ngôi miếu gạch rêu phong trong hốc rễ tối. *(Reveal)*
- **`sc_04_sh_03` (4s, `close_up` / `high_angle`, `static` subtle):** Insert chén trà sứt miệng trên bệ đá đựng nước mưa tro nhang và lá đa khô. *Narr (`char_nam`):* “Trên bệ đá là đúng chén trà sứt miệng...”
- **`sc_04_sh_04` (3s, `medium_close_up` / `eye_level`, `handheld` subtle):** Nam tái mặt cúi nhìn trân trân xuống bệ đá. *Narr:* “...đầy nước mưa đục ngầu tro nhang và lá khô.”
- **`sc_04_sh_05` (7s, `medium` / `low_angle`, `tilt_up` subtle):** Tilt lên theo sợi khói ba nén nhang mới lượn trước khung ảnh gỗ cũ. *(Suspense)*
- **`sc_04_sh_06` (7s, `extreme_close_up` / `eye_level`, `dolly_in` subtle):** Push-in vào tấm ảnh thờ đen trắng ố vàng đúng khuôn mặt bà lão. *(Twist reveal)*
- **`sc_04_sh_07` (7s, `over_the_shoulder` / `eye_level`, `handheld` subtle):** Ông Tư dừng gấp trên đường sỏi hỏi hoảng hốt. *Dlg (`char_ong_tu`):* “Trời đất ơi! Đêm qua cậu ghé đây... cậu có uống chén trà nào không?!”
- **`sc_04_sh_08` (7s, `medium_close_up` / `eye_level`, `dolly_in` subtle):** Ông Tư liếc hốc miếu run rẩy tiết lộ sự thật thế mạng. *Dlg (`char_ong_tu`):* “Bà ấy mất ở khúc cua kia... ai lỡ uống cạn sẽ mụ mị tay lái mà lao xuống vực thế mạng!”
- **`sc_04_sh_09` (3s, `close_up` / `eye_level`, `static` subtle):** Nam chết lặng khi gió buốt phả sát gáy. *Dlg ngoài hình (`char_ba_lao`):* “Lần sau... nhớ uống cạn nhé con...”
- **`sc_04_sh_10` (3s, `extreme_close_up` / `high_angle`, `zoom_in` subtle, `cut`→`fade_out`):** Zoom cận dấu năm ngón tay tro nhang xám in hằn trên vai áo xanh navy rồi cắt đen. *(Final Stinger)*

---

## Kiểm toán trước đóng gói (Pre-Assembly Audit)

### Thời lượng theo Scene
| Scene | Số beat nguồn | Số shot | Thời lượng |
| --- | ---: | ---: | ---: |
| `sc_01` | 5 | 6 | 34s |
| `sc_02` | 8 | 10 | 56s |
| `sc_03` | 5 | 6 | 35s |
| `sc_04` | 8 | 10 | 55s |
| **Tổng cộng** | **26** | **32** | **180s / 180s (0% drift)** |

### Ma trận phủ thực thể (Entity Coverage)
- **Nhân vật (`3/3`):** `char_nam` (25 shots), `char_ba_lao` (8 shots visible + 1 thoại VO ở `sc_04_sh_09`), `char_ong_tu` (2 shots).
- **Bối cảnh (`4/4`):** `loc_misty_road_night` (`sc_01`), `loc_banyan_tea_stall` (`sc_02`), `loc_foggy_curve_night` (`sc_03`), `loc_banyan_shrine_dawn` (`sc_04`).
- **Đạo cụ (`4/4`):** `prop_old_motorbike` (13 shots), `prop_oil_lamp` (8 shots), `prop_cracked_teacup` (6 shots), `prop_faded_portrait` (3 shots).
- **Kiểm tra chéo bằng script:** `validate_shots.mjs` đối chiếu đủ `--script`, `--characters`, `--world`.
