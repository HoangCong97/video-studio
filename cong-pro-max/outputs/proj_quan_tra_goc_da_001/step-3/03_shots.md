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
| `sc_01_sh_03` | `sc_01` | `sc_01_bt_02` | 3 | `over_the_shoulder` / `high_angle` | `pan_left` (moderate) | `cut`→`cut` | `char_nam`, `prop_old_motorbike` | `nam, road, bike` (3) | Narr 5w (1.67) |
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
| `sc_02_sh_08` | `sc_02` | `sc_02_bt_06` | 7 | `medium_wide` / `low_angle` | `tilt_down` (subtle) | `cut`→`cut` | `char_nam` | `nam, stall` (2) | — |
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

### Scene `sc_01` — Lạc giữa màn sương lúc 2 giờ sáng (`loc_misty_road_night` | **34s**, 6 shots) ✅ *Đã đồng bộ full card + vector hướng*
- **Trục máy (`axis_of_action`):** `Outbound travel axis is strictly screen-left to screen-right (left-to-right) leading directly into Scene 2's left-to-right stall entry; rear mirror and over-shoulder lookbacks reverse rearward toward screen-left.`
- **Khóa đạo cụ & phụ kiện:** `char_nam` đội **mũ bảo hiểm nửa đầu đen mờ không kính**, **tay trần không găng**, đeo ba lô đen ở toàn bộ 6 shot. Không vẽ cây đa/chòi trà/đèn dầu cận trong `loc_misty_road_night` (chỉ thấy đốm sáng vàng đục rất xa bên phải ở `sh_05`–`06`).

#### `sc_01_sh_01` (7s | `sc_01_bt_01` | `wide` / `eye_level` | `tracking` moderate | `fade_in`→`cut`)
- **Action:** Nam chạy chiếc xe máy số cũ từ trái sang phải xuyên qua màn sương trắng đặc quánh trên con đường đèo vắng lặng, hai bên rặng tre đen ngả bóng như vây kín.
- **Narration (`char_nam`, 18w = 2.57 w/s):** “Hai giờ sáng, con đường đèo chìm trong sương lạnh, vắng đến mức nghe rõ tiếng tim đập.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Wide shot at eye level of Nam, a 27-year-old Vietnamese man positioned on screen-left in three-quarter profile facing screen-right, wearing a dark navy nylon windbreaker, black fabric backpack, dark charcoal jeans, worn slate-gray running sneakers, and a matte-black open-face commuter helmet with no visor, bare hands gripping the handlebars, riding an older matte-black and dull-silver Vietnamese underbone motorbike left-to-right along an empty narrow rural mountain asphalt road in northern Vietnam at 2 AM, dim yellowed halogen headlight projecting toward screen-right into thick white and cold midnight-blue mist flanked by dense overhanging dark bamboo groves and wet wild grass, oppressive wet shadows and cold blue ambient light clinging to his jacket and damp asphalt, 35mm anamorphic lens with deep atmospheric perspective, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, riding right-to-left, facing screen-left, gloves, helmet visor, full-face helmet, streetlights, other vehicles, crowds, modern sportbike, banyan tree, tea stall, bright daylight, readable license plate, deformed hands, extra limbs, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam rides positioned on screen-left moving left-to-right into a fog-choked curve toward screen-right; dark overhanging bamboo groves frame both upper edges.
- **`video_prompt.motion_prompt`:**
  > `Smooth forward tracking moving left-to-right alongside Nam as he steers steadily left-to-right across the frame toward screen-right through the dense fog. The motorbike wheels kick up faint wet mist spray while the weak yellow headlight beam cuts shallow layers of drifting white haze toward screen-right. Overhanging bamboo tips sway subtly in the cold wind; Nam keeps a rigid forward posture facing screen-right with his bare knuckles tense on the grips.`
- **`video_prompt.negative`:** `morphing face, identity drift, reversing direction right-to-left, warping motorbike wheels, flickering headlight exposure, gloves appearing, helmet visor appearing, background smearing, bending bamboo, violent camera shake, temporal jitter, unnatural speed`
- **`audio_cues`:** SFX: `low motorbike engine hum`, `tires hissing on damp asphalt` | BGM: `deep oppressive sub-bass drone` | Ambience: `cold night wind moaning through dark bamboo`
- **`continuity`:** `screen_direction`: screen-left riding strictly left-to-right | `prop_states`: pointed left-to-right, running, headlight ON right | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam riding left-to-right positioned screen-left facing screen-right through dense mist; weak amber headlight projecting right.

#### `sc_01_sh_02` (4s | `sc_01_bt_02` | `close_up` / `eye_level` | `static` subtle | `cut`→`cut`)
- **Action:** Cận mặt gương chiếu hậu bên trái ố sương: phản chiếu đoạn đường phía sau bên trái, thoáng hiện một bóng người gầy gò khom lưng đứng bất động trong sương.
- **Narration (`char_nam`, 12w = 3.00 w/s):** “Trong gương chiếu hậu, thoáng có bóng người đứng bên vệ đường...”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Eye-level close-up of the round slightly hazy left side mirror positioned on the right-center foreground of the handlebar of an older matte-black and dull-silver Vietnamese underbone motorbike traveling left-to-right, Nam's dark navy nylon windbreaker cuff and bare cold left hand gripping the handlebar at bottom-right, the damp foggy glass mirror reflecting the trailing dark asphalt road receding toward screen-left behind him where a faint pale hunched human silhouette stands motionless on the left misty roadside beside dark bamboo shadows, cold midnight-blue ambient haze mixed with a faint red taillight reflection inside the mirror rim, 85mm anamorphic lens with shallow depth of field isolating the mirror surface, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, clear monster face, gore, blood, bright daylight, streetlights, sharp clear portrait in mirror, extra fingers, deformed hand, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Round left mirror anchored right-center; Nam's bare left hand grips bottom-right while the mirror reflection looks straight back toward screen-left.
- **`video_prompt.motion_prompt`:**
  > `Locked-off static camera. The round mirror vibrates faintly with the running engine as the reflected wet asphalt and cold mist recede steadily backward toward screen-left behind the forward-moving bike. On the left side of the reflection, the pale hunched silhouette remains dead still while fog curls over its shoulders, and Nam's bare left fingers stiffen slightly on the rubber grip at bottom-right before holding breathless.`
- **`video_prompt.negative`:** `morphing mirror shape, warping hand, gloves appearing, extra fingers appearing, flickering exposure, monster lunging, temporal jitter, sudden camera jump`
- **`audio_cues`:** SFX: `sharp faint static whoosh` | BGM: `sudden piercing low bowed sting` | Ambience: `creeping silence under wind`
- **`continuity`:** `screen_direction`: bike moves left-to-right; left mirror reflects trailing road receding toward screen-left | `prop_states`: idling low, left mirror misted | `wearable_states`: open-face helmet (off-frame), bare hands | `next_shot_handoff`: Pale hunched silhouette glimpsed motionless on the left side of the trailing reflection; Nam's bare left hand stiffened on grip.

#### `sc_01_sh_03` (3s | `sc_01_bt_02` | `over_the_shoulder` / `high_angle` | `pan_left` moderate | `cut`→`cut`)
- **Action:** Nam giật mình ngoái hẳn đầu ngược sang bên trái nhìn lại đoạn đường phía sau vừa đi qua, nhưng phía sau hoàn toàn trống không trong màn sương trắng.
- **Narration (`char_nam`, 5w = 1.67 w/s):** “...quay lại thì trống không.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `High-angle over-the-shoulder shot past Nam's dark navy nylon windbreaker right-rear shoulder, black fabric backpack strap, and side profile (27-year-old Vietnamese man, tense watchful gaze, wearing the matte-black open-face commuter helmet with no visor) anchored on screen-right, his head twisted sharply backward looking toward screen-left down the completely empty trailing narrow rural asphalt road receding diagonally toward upper-left into thick midnight-blue and white fog between dark bamboo groves, zero people or silhouettes anywhere on the wet glossy pavement, cold blue atmospheric night lighting highlighting damp mist on his jacket and subtle dim red glow on the rear fender, 35mm anamorphic lens with shallow foreground blur and deep misty road behind, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, looking toward screen-right, helmet visor, full-face helmet, ghostly figure, extra person, cars, streetlights, banyan tree, bright daylight, cheerful expression, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam's right-rear shoulder, backpack strap, and open-face helmet anchor screen-right; the empty trailing misty asphalt road recedes diagonally toward upper-left matching the left-to-right riding axis.
- **`video_prompt.motion_prompt`:**
  > `Gentle steady pan left following Nam's startled backward glance from screen-right toward screen-left across the completely empty trailing wet road. Thick wisps of cold fog drift slowly across the deserted pavement on screen-left where the silhouette stood a heartbeat earlier; his chest rises once with a sharp catch of breath as he freezes staring into the void toward screen-left.`
- **`video_prompt.negative`:** `phantom person popping into frame, panning right, morphing helmet, helmet visor appearing, warping road edges, background smearing, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `quick breath catch`, `jacket nylon rustle` | BGM: `piercing bowed sting trailing into silence` | Ambience: `cold night wind sweeping empty asphalt`
- **`continuity`:** `screen_direction`: anchored screen-right glancing rearward toward screen-left | `prop_states`: coasting slow facing right, rear taillight dim red | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam still twisted backward looking toward screen-left confirming trailing road behind is completely empty.

#### `sc_01_sh_04` (7s | `sc_01_bt_03` | `medium` / `low_angle` | `handheld` moderate | `cut`→`cut`)
- **Action:** Quay mặt lại phía trước bên phải, động cơ xe khựng giật rồi tắt lịm, đèn pha chớp hai cái rồi tắt ngấm vào bóng tối; hơi thở Nam phả khói trắng dày trong cái lạnh đột ngột sập xuống.
- **Dialogue (`char_nam`, 10w = 1.43 w/s):** “Gì vậy trời... sao tự nhiên lạnh buốt thế này?”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Low-angle medium shot of Nam (27-year-old Vietnamese man, angular tired face, short tousled black hair peeking beneath a matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker over heather-gray crew-neck t-shirt, dark charcoal jeans, black fabric backpack) positioned on screen-left in three-quarter profile facing screen-right with both sneakers planted flat on the damp grassy edge straddling the stalling older matte-black and dull-silver motorbike pointed left-to-right beside dark bamboo groves at night, bare right hand pressing the handlebar starter switch and bare left hand bracing the grip, the weak yellowed halogen headlight projecting toward screen-right flickering on its last faint glow against heavy cold blue-black night shadows, thick cold mist swirling around his knees, pale cold ambient rim light across his chilled tense face, 50mm anamorphic lens with shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, facing screen-left, pointing right-to-left, gloves, helmet visor, full-face helmet, bright headlights, streetlights, banyan tree, tea stall, crowds, warm sunny colors, relaxed smile, deformed hands, extra fingers, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam positioned on screen-left facing screen-right astride bike pointed left-to-right; vast oppressive dark bamboo mist stretches ahead on screen-right.
- **`video_prompt.motion_prompt`:**
  > `Subtle organic handheld breathing framing Nam on screen-left facing screen-right as the motorbike pointed left-to-right sputters once and the faint headlight beam projecting toward screen-right blinks twice before snapping completely dark. Nam glances anxiously down at the switches, presses the starter button repeatedly with his bare thumb to no effect, shivers visibly with white breath puffing toward screen-right in the cold air, and mutters nervously facing screen-right with subtle natural lip movement.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, facing screen-left, morphing face, identity drift, gloves appearing, helmet visor appearing, warping fingers, sudden strobe lighting, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `engine sputter and die abruptly`, `failed starter clicks`, `metal kickstand scrape` | BGM: `music drops sharply to suffocating void` | Ambience: `sudden plunging silence with faint distant owl`
- **`continuity`:** `screen_direction`: screen-left facing strictly screen-right; bike aimed left-to-right | `prop_states`: pointed left-to-right, stalled dead, headlight OFF, kickstand lowered | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Motorbike dead pointed left-to-right on side shoulder with headlight completely dark and kickstand lowered; Nam straddling bike facing screen-right.

#### `sc_01_sh_05` (7s | `sc_01_bt_04` | `medium_wide` / `eye_level` | `dolly_in` subtle | `cut`→`cut`)
- **Action:** Nam xuống xe đứng bên trái nhìn dọc màn sương dày về phía bên phải con đường đèo rợp tre; gió rít lạnh qua vòm cây mờ phía xa, nơi một đốm sáng vàng đục nhỏ bất ngờ le lói xuyên sương.
- **Narration (`char_nam`, 17w = 2.43 w/s):** “Gió bỗng rít qua tán đa cổ thụ, ngay dưới gốc cây le lói một ngọn đèn dầu.”
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Eye-level medium-wide shot framing Nam (27-year-old Vietnamese man, angular tired face, matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker, dark charcoal jeans, worn slate-gray running sneakers, black fabric backpack) dismounted on screen-left facing screen-right with bare hands resting on the handlebar of the stalled dark-and-silver motorbike pointed left-to-right at the damp left edge of the narrow misty rural road bordered by dense dark bamboo groves at midnight, staring steadily toward screen-right where a tiny distant pinprick of sickly flickering amber glow barely penetrates thick white and cold midnight-blue mist far down the right roadside bend, stark cold blue fog wrapping Nam on screen-left against that isolated speck of dim warm light on screen-right, 35mm anamorphic lens with deep focus falloff, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, facing screen-left, amber light on screen-left, gloves, helmet visor, close-up banyan tree, tea stall interior, oversized oil lamp, bright campfires, streetlights, visible old woman, crowds, glowing motorbike headlight, daylight, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam and dead bike frame screen-left facing screen-right toward the tiny distant amber light speck far down the foggy bamboo road on the far right third.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in moving left-to-right past Nam on screen-left toward the tiny amber pinprick glowing far ahead on screen-right. A sudden cold gust whips dark bamboo stalks left-to-right and sweeps ribbons of white fog across the damp asphalt while the faraway amber glow flickers unevenly on screen-right. Nam lifts his head slightly facing screen-right, mouth closed and breath held.`
- **`video_prompt.negative`:** `oil lamp popping up in foreground, tea stall appearing, moving right-to-left, extra people emerging, flickering global exposure, background smearing, gloves appearing, temporal jitter`
- **`audio_cues`:** SFX: `eerie wind gust through dry leaves`, `distant faint whisper in wind` | BGM: `unsettling dissonant chord fading in` | Ambience: `damp mist settling heavily`
- **`continuity`:** `screen_direction`: screen-left facing strictly screen-right toward amber pinprick | `prop_states`: pointed left-to-right, stalled dead, headlight OFF | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam dismounted on screen-left beside dead motorbike aimed left-to-right, staring toward screen-right amber pinprick.

#### `sc_01_sh_06` (6s | `sc_01_bt_05` | `wide` / `low_angle` | `tracking` subtle | `cut`→`dissolve`)
- **Action:** Nam lặng lẽ dắt chiếc xe chết máy đi dọc lề đường từ trái sang phải hướng về quầng sáng vàng mờ phía cuối màn sương bên phải; sương đêm cuộn đặc quanh cổ chân và từ xa vọng lại một tiếng mõ gỗ trầm đục.
- **Audio only (không lời thoại / narration)**
- **`reference_ids`:** `["char_nam", "loc_misty_road_night", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Low-angle wide shot trailing behind and slightly left of Nam (27-year-old Vietnamese man, matte-black open-face commuter helmet with no visor, dark navy nylon windbreaker, black fabric backpack, dark charcoal jeans, worn slate-gray running sneakers) positioned in the lower-left foreground walking diagonally left-to-right pushing his stalled older matte-black and dull-silver motorbike aimed from lower-left toward upper-right with bare hands gripping the handlebar and rear rail, thick pale white and cold midnight-blue fog swirling ankle-deep across wet dark asphalt and grass, heading into impenetrable darkness toward a faint blurred amber glow shimmering softly in the upper-right distance, 35mm anamorphic lens with expansive negative darkness, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, walking right-to-left, facing screen-left, gloves, helmet visor, close-up banyan tree, tea stall walls, oversized oil lamp, bright headlights, streetlights, modern buildings, extra people, running pose, cheerful colors, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam and dead bike occupy the lower-left foreground aimed diagonally left-to-right toward the soft amber haze in the distant upper-right, matching Scene 2's left-to-right stall entry.
- **`video_prompt.motion_prompt`:**
  > `Smooth slow forward tracking following Nam as he pushes the heavy dead motorbike steadily from lower-left toward upper-right (left-to-right) along the damp shoulder. Thick cold mist curls continuously around his sneakers and spoked wheels while the soft distant amber glow pulses weakly ahead on screen-right. His pace slows slightly toward the final beat before dissolving into Scene 2's left-to-right entrance.`
- **`video_prompt.negative`:** `morphing legs, walking right-to-left, warping motorbike spokes, gloves appearing, tea stall popping in early, extra people appearing, flickering sky, background smearing, violent camera shake, temporal jitter`
- **`audio_cues`:** SFX: `slow wet gravel footsteps`, `creaking motorbike chain`, `single distant hollow wooden clapper` | BGM: `slow suffocating horror tension pad` | Ambience: `dead cold forest air`
- **`continuity`:** `screen_direction`: moving strictly lower-left to upper-right (left-to-right) | `prop_states`: stalled dead, headlight OFF, pushed left-to-right by bare hands | `wearable_states`: open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam walking steadily left-to-right (lower-left to upper-right) pushing dead bike into mist toward amber haze, carrying directly into Scene 2's left-to-right stall entrance.

---

### Scene `sc_02` — Quán trà đèn dầu dưới gốc đa (`loc_banyan_tea_stall` | **56s**, 10 shots) ✅ *Đã đồng bộ full card + vector hướng + fix ref*
- **Trục máy (`axis_of_action`):** `Stall interior locked 180-degree axis: foggy doorway and parked motorbike stay strictly on screen-left; Nam enters left-to-right (matching sc_01_sh_06) and stays seated screen-left facing screen-right; single oil lamp sits center table; Bà Lão stays seated screen-right facing screen-left; Nam flees right-to-left out screen-left doorway.`
- **Khóa phụ kiện & reference:** `char_nam` tay trần không găng, mũ bảo hiểm nửa đầu không kính (đội ở `sh_01` → tháo ôm/hạ ngồi ở `sh_02` → đầu trần ở `sh_05–08`, mũ để cạnh chân ghế trái → chộp mũ lao ra trái ở `sh_09`). Riêng `sc_02_sh_08` (ống quần rỗng lơ lửng không chân) **bỏ `char_ba_lao` và `prop_oil_lamp` khỏi `reference_ids`** (còn 2 refs) để tránh AI kéo nhầm đôi dép vải từ sheet vào.

#### `sc_02_sh_01` (7s | `sc_02_bt_01` | `wide` / `eye_level` | `dolly_in` subtle | `dissolve`→`cut`)
- **Action:** Bên trong chòi tre tối tăm dưới gốc đa cổ thụ, Nam dừng lại ở cửa bên trái quay sang phải, nơi Bà Lão Quán Trà ngồi thẳng đơ bất động phía sau ngọn đèn dầu hắt ngược ánh sáng, đôi mắt đen sâu thẳm khóa chặt vào anh không hề chớp.
- **Narration (`char_nam`, 17w = 2.43 w/s):** “Bà lão ngồi im như tượng đá bên ngọn đèn dầu, đôi mắt mở trừng chẳng hề chớp.”
- **`reference_ids`:** `["char_nam", "char_ba_lao", "loc_banyan_tea_stall", "prop_oil_lamp"]`
- **`image_prompt.positive`:**
  > `Wide eye-level establishing shot inside the rustic weathered bamboo-and-thatch roadside tea stall tucked beneath the massive twisted gnarled trunk and hanging aerial roots of the ancient Vietnamese banyan tree at midnight, Nam (27-year-old Vietnamese man wearing dark navy nylon windbreaker, black fabric backpack, matte-black open-face commuter helmet with no visor) standing motionless silhouetted at the damp foggy open entrance on screen-left facing screen-right, looking across the bare worn low bamboo table toward the gaunt 70-year-old Vietnamese woman (tight silver hair bun with wooden pin, pale weathered wrinkled face, deep-set dark unblinking eyes, faded dark brown traditional ao ba ba, loose black silk trousers) sitting rigidly on screen-right facing screen-left, a single vintage soot-blackened ceramic oil lamp centered on the tabletop between them casting harsh upward amber underlighting across half her pale face against eerie cold teal mist crowding outside screen-left, 35mm anamorphic lens, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, second oil lamp, duplicate lamps, teacups on table, gloves, helmet visor, full-face helmet, Nam on screen-right, monster face, zombie, gore, blood, bright modern lighting, clean cafe, extra customers, daylight, deformed hands, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam anchors the foggy screen-left threshold facing screen-right; Bà Lão sits rigidly behind the single center oil lamp on screen-right facing screen-left, locking the 180-degree stall axis.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in moving left-to-right across the damp bamboo interior past Nam on screen-left toward the single glowing oil lamp and Bà Lão seated on screen-right. Cold midnight mist coils quietly across the open doorway on screen-left while the lamp flame crackles and flickers unevenly across her pale face. Bà Lão remains completely statue-still on screen-right facing screen-left without blinking a single time.`
- **`video_prompt.negative`:** `morphing faces, swapped identities, second oil lamp, blinking rapidly, flickering global brightness, warping bamboo walls, gloves appearing, extra characters appearing, temporal jitter`
- **`audio_cues`:** SFX: `sharp oil lamp wick crackle` | BGM: `high brittle violin harmonic over low rumble` | Ambience: `oppressive heavy air under banyan roots`
- **`continuity`:** `screen_direction`: Nam screen-left facing right; Bà Lão screen-right facing left | `prop_states`: single oil lamp centered | `wearable_states`: Nam wearing open-face helmet (no visor), bare hands, backpack | `next_shot_handoff`: Nam frozen at screen-left stall doorway wearing open-face helmet facing screen-right; Bà Lão seated statue-still screen-right behind single center oil lamp.

#### `sc_02_sh_02` (7s | `sc_02_bt_02` | `medium_wide` / `low_angle` | `pan_right` subtle | `cut`→`cut`)
- **Action:** Nam dựng xe ngoài hiên tối bên trái, tháo mũ bảo hiểm ôm trước tay trái rồi dè dặt bước từ trái sang phải qua bậc cửa tre kẽo kẹt để hỏi thăm và hạ người ngồi xuống ghế đẩu tre bên trái bàn.
- **Dialogue (`char_nam`, 17w = 2.43 w/s):** “Dạ bà ơi, xe cháu chết máy... cho cháu ghé nhờ một lát được không ạ?”
- **`reference_ids`:** `["char_nam", "char_ba_lao", "loc_banyan_tea_stall", "prop_old_motorbike"]`
- **`image_prompt.positive`:**
  > `Low-angle medium-wide shot inside the shadowed bamboo-and-thatch tea stall beneath the gnarled ancient banyan roots, the stalled older matte-black and dull-silver motorbike parked dark outside the foggy screen-left doorway, Nam (27-year-old Vietnamese man, bare-headed with short tousled black hair, angular tired face, dark navy nylon windbreaker over heather-gray crew-neck t-shirt, dark charcoal jeans, worn slate-gray running sneakers, black fabric backpack) positioned on screen-left stepping cautiously left-to-right over the damp bamboo threshold holding his unclipped matte-black open-face helmet tucked against his left hip with bare hands, looking uneasily toward screen-right at the partially shadowed seated silhouette of the gaunt elderly Vietnamese woman (tight silver hair bun, faded dark brown ao ba ba) seated on screen-right facing screen-left behind the low bamboo table with its bare edge visible, cold blue doorway mist on screen-left meeting warm dim amber glow from screen-right, 35mm anamorphic lens, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, wearing helmet on head, gloves, helmet visor, moving right-to-left, bright daylight, modern cafe interior, extra people, cheerful smile, deformed hands, extra fingers, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Dark parked motorbike stays outside the screen-left doorway; Nam advances left-to-right toward the screen-left bamboo stool facing Bà Lão seated on screen-right.
- **`video_prompt.motion_prompt`:**
  > `Gentle steady pan right tracking Nam as he steps cautiously left-to-right over the threshold on screen-left cradling the unclipped open-face helmet under his bare left arm. He pauses beside the low bamboo stool facing screen-right toward Bà Lão, speaks softly and hesitantly with subtle natural lip movement while lowering himself nervously onto the stool on screen-left. Bà Lão stays motionless on screen-right watching him.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, morphing face, helmet reappearing on head, gloves appearing, walking right-to-left, warped doorway, background smearing, motorbike moving, sudden camera jump, temporal jitter`
- **`audio_cues`:** SFX: `helmet buckle unclip`, `loud hollow bamboo floorboard creak` | BGM: `uneasy throbbing silence` | Ambience: `faint rustling leaves overhead`
- **`continuity`:** `screen_direction`: Nam moving left→stool screen-left facing right | `prop_states`: motorbike parked dark outside screen-left | `wearable_states`: bare-headed, open-face helmet under left arm then set beside left stool leg, bare hands | `next_shot_handoff`: Nam seated on screen-left bamboo stool bare-headed facing screen-right; motorbike parked outside screen-left doorway; Bà Lão still seated screen-right.

#### `sc_02_sh_03` (7s | `sc_02_bt_03` | `medium_close_up` / `eye_level` | `dolly_in` subtle | `cut`→`cut`)
- **Action:** Bên phải khung hình, khóe môi Bà Lão kéo giãn chậm rãi thành nụ cười đông cứng bất thường; đôi bàn tay trần tái nhợt cầm ấm đất nung rót dòng nước sẫm màu vào chén gốm men rạn sứt miệng cạnh đèn dầu.
- **Dialogue (`char_ba_lao`, 16w = 2.29 w/s):** “Vào đi con... đường đèo sương độc lắm, uống cạn chén trà này cho ấm ruột.”
- **`reference_ids`:** `["char_ba_lao", "loc_banyan_tea_stall", "prop_cracked_teacup", "prop_oil_lamp"]`
- **`image_prompt.positive`:**
  > `Eye-level medium close-up of Bà Lão Quán Trà (gaunt 70-year-old Vietnamese woman, tight silver hair bun with wooden pin, pale weathered wrinkled face, deep-set dark unblinking eyes, faded dark brown traditional ao ba ba) seated on screen-right facing screen-left behind the low worn bamboo table inside the shadowed bamboo-and-thatch stall, bare thin pale weathered fingers holding a dark soot-stained clay teapot poised over the single antique handleless ivory-white crackle-glaze ceramic teacup featuring a sharp crescent-shaped chip on the upper rim, the single vintage soot-blackened ceramic oil lamp positioned center-left beside the cup casting harsh upward amber underlighting across her sunken cheeks and thin unnaturally still smile, damp woven bamboo wall disappearing into cold teal darkness on screen-right behind her, 50mm anamorphic lens with shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, duplicate oil lamps, duplicate teacups, facing screen-right, Bà Lão on screen-left, gore, blood, monster teeth, deformed hands, extra fingers, bright flat lighting, cheerful warm cafe, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Bà Lão framed on screen-right facing screen-left; the single oil lamp sits center-left casting harsh upward amber light across her face and chipped teacup.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in moving toward Bà Lão seated on screen-right facing screen-left. Her bare pale thin fingers tilt the clay teapot steadily, pouring a dark shimmering stream into the chipped ivory cup as faint ghostly vapor curls upward in the amber light. Her lips curl slightly into a rigid unblinking smile while she speaks slowly toward screen-left with subtle natural lip movement, holding dead still afterward.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, morphing face, extra fingers appearing, duplicate teacups, duplicate oil lamps, spilling warped liquid, missing teacup chip, flickering brightness, temporal jitter`
- **`audio_cues`:** SFX: `thick muffled liquid pouring`, `sharp porcelain clink` | BGM: `creepy detuned minor lullaby note` | Ambience: `unnatural hushed night`
- **`continuity`:** `screen_direction`: Bà Lão screen-right facing screen-left | `prop_states`: chipped teacup filled right of center oil lamp | `wearable_states`: tight silver bun, ao ba ba, bare pale hands | `next_shot_handoff`: Chipped ivory teacup now filled with steaming dark liquid resting right of center oil lamp; Bà Lão's bare bony hand still near cup.

#### `sc_02_sh_04` (3s | `sc_02_bt_04` | `close_up` / `high_angle` | `static` subtle | `cut`→`cut`)
- **Action:** Cận cảnh bàn tay gầy guộc tái nhợt đưa từ phải sang đẩy chén trà men rạn bốc khói trượt chậm từ phải sang trái qua mặt bàn tre trong lúc ngọn lửa đèn dầu giật rạp xuống.
- **Audio only (không lời thoại / narration)**
- **`reference_ids`:** `["char_ba_lao", "loc_banyan_tea_stall", "prop_cracked_teacup", "prop_oil_lamp"]`
- **`image_prompt.positive`:**
  > `High-angle close-up on the damp weathered bamboo table inside the shadowed stall, Bà Lão's bare pale gaunt long-fingered hand extending from screen-right out of her faded dark brown ao ba ba sleeve touching the rim of the single antique ivory-white crackle-glaze ceramic teacup with its distinct crescent-shaped chip filled with dark steaming liquid positioned on the right side ready to slide right-to-left toward screen-left, sitting beside the single cracked dark-brown base and soot-blackened glass chimney of the vintage oil lamp on upper center-left, flickering dim amber light glinting off the chipped glaze and oily dark liquid surface against harsh cold shadows, 85mm lens with shallow depth of field isolating fingers and cup rim, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, duplicate teacups, duplicate oil lamps, sliding left-to-right, hand entering from screen-left, gloves, gore, blood, monster claws, extra fingers, deformed hand, modern table, bright flat light, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Hand enters from screen-right pushing the chipped teacup right-to-left across bare bamboo slats toward Nam on screen-left; single oil lamp glows upper center-left.
- **`video_prompt.motion_prompt`:**
  > `Locked-off static camera. Bà Lão's bare pale bony fingers push the chipped teacup slowly right-to-left across the rough bamboo slats toward screen-left, trailing faint drifting steam. Halfway across, the amber flame inside the single adjacent glass chimney ducks sharply sideways as a cold draft hits, plunging long shadows across the wood grain before the cup halts on screen-left.`
- **`video_prompt.negative`:** `morphing teacup, pushing left-to-right, duplicate cups, missing chip, extra fingers appearing, liquid teleporting, strobing exposure, temporal jitter, sudden camera jump`
- **`audio_cues`:** SFX: `flame violently fluttering`, `cup scraping slowly across bamboo` | BGM: `groaning low brass dread swell` | Ambience: `wind slamming softly against thatch wall`
- **`continuity`:** `screen_direction`: hand pushes cup strictly right-to-left toward screen-left | `prop_states`: teacup slid left, oil lamp flame bent low | `wearable_states`: ao ba ba sleeve, bare pale hand | `next_shot_handoff`: Steaming chipped teacup slid to screen-left side of bamboo table toward Nam; single oil lamp flame bent low in draft.

#### `sc_02_sh_05` (4s | `sc_02_bt_04` | `over_the_shoulder` / `low_angle` | `dolly_in` subtle | `cut`→`cut`)
- **Action:** Qua vai Nam đang ngồi bên trái nhìn sang phải: ngọn lửa đèn dầu giật nghiêng nhưng chiếc bóng đổ trên vách tre bên phải phía sau lại đứng thẳng lênh khênh lệch hẳn tư thế khom lưng của bà lão.
- **Dialogue (`char_ba_lao`, 12w = 3.00 w/s):** “Uống nhanh đi con... đêm nay ở khúc cua kia lạnh lắm.”
- **`reference_ids`:** `["char_nam", "char_ba_lao", "loc_banyan_tea_stall", "prop_oil_lamp"]`
- **`image_prompt.positive`:**
  > `Low-angle over-the-shoulder shot past seated bare-headed Nam's blurred dark navy nylon windbreaker shoulder, short tousled black hair edge, and black backpack strap on screen-left foreground facing screen-right, looking across the single flickering vintage soot-stained ceramic oil lamp toward the gaunt 70-year-old Vietnamese woman (tight silver hair bun with wooden pin, pale weathered wrinkled face, deep-set dark unblinking eyes, faded dark brown traditional ao ba ba) seated hunched forward on screen-right facing screen-left, while directly behind her on the damp woven-bamboo wall on screen-right her grotesque elongated shadow inexplicably stands straight upright and impossibly tall mismatched against her crouched body, harsh amber underlighting carving deep hollows under her eyes against cold teal night fog seeping between bamboo gaps, 35mm anamorphic lens, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, duplicate oil lamps, wearing helmet, reversed axis, Nam on screen-right, gore, literal second monster body, bright daylight, normal happy cafe, extra people, distorted faces, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Seated bare-headed Nam anchors screen-left facing right; Bà Lão sits crouched lower screen-right facing left while her looming upright cast shadow stretches straight up the upper-right bamboo wall.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in moving left-to-right gently past Nam's tense seated shoulder on screen-left toward Bà Lão on screen-right. As she leans slightly closer toward screen-left and whispers coldly with subtle natural lip movement, the single lamp flame flickers beneath her chin while the tall upright shadow on the right bamboo wall behind her remains ominously straight and towering without hunching down.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, morphing face, duplicate lamps, extra person replacing shadow, violent exposure strobe, background smearing, temporal jitter`
- **`audio_cues`:** SFX: `quiet wind groan against woven wall` | BGM: `groaning low brass dread swell intensifying` | Ambience: `cold night draft whistling through thatch`
- **`continuity`:** `screen_direction`: OTS over seated Nam screen-left facing Bà Lão screen-right | `prop_states`: single lamp burning low amber casting upright shadow | `wearable_states`: Nam bare-headed (helmet off-frame beside stool), bare hands, backpack | `next_shot_handoff`: Bà Lão hunched forward screen-right facing left past oil lamp; upright shadow looming behind; Nam seated bare-headed screen-left reaching hesitantly toward cup.

#### `sc_02_sh_06` (4s | `sc_02_bt_05` | `extreme_close_up` / `high_angle` | `static` subtle | `cut`→`cut`)
- **Action:** Cận cảnh đôi bàn tay trần của Nam nâng chén trà men rạn từ phía trái lên và đông cứng lại khi cảm nhận hơi lạnh buốt cùng vụn tro nhang xám lợn cợn trên mặt nước sẫm.
- **Narration (`char_nam`, 9w = 2.25 w/s):** “Chén trà bốc khói mà lạnh buốt như băng...”
- **`reference_ids`:** `["char_nam", "loc_banyan_tea_stall", "prop_cracked_teacup"]`
- **`image_prompt.positive`:**
  > `High-angle extreme close-up angled downward from screen-left onto Nam's bare pale trembling fingers (dark navy nylon windbreaker cuffs entering from lower-left edge) holding up the single antique handleless ivory-white crackle-glaze ceramic teacup with its distinct sharp crescent-shaped rim chip facing upper-left, thin eerie wisps of cold mist-like steam rising slowly off dark murky tea liquid heavily flecked with floating pale gray incense ash specks, dim amber light from screen-right catching condensation beads and fine brown craze lines across the freezing porcelain against murky shadowed bamboo below, 90mm macro lens with razor-shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, gloves, duplicate teacups, gore, blood, insects, extra fingers, deformed hand, missing rim chip, bright clean white cup, warm appetizing tea, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Nam's bare hands enter from lower-left holding the chipped teacup centered; crescent rim chip faces upper-left catching cold teal reflection beside the ash-specked liquid.
- **`video_prompt.motion_prompt`:**
  > `Locked-off static camera. Wispy cold vapor curls strangely downward across the dark liquid surface as tiny pale gray ash specks drift lazily in a slow swirl. Nam's bare fingertips entering from lower-left quiver almost imperceptibly against the cracked porcelain rim before going completely stiff and still from shock.`
- **`video_prompt.negative`:** `morphing fingers, gloves appearing, extra fingers appearing, missing rim chip, boiling bubbles, flickering brightness, warping ceramic, temporal jitter`
- **`audio_cues`:** SFX: `sharp panicked gasp` | BGM: `shrill rising terror harmonic` | Ambience: `night insects dying away`
- **`continuity`:** `screen_direction`: downward POV from screen-left | `prop_states`: chipped teacup lifted, steaming cold with gray ash | `wearable_states`: bare hands (no gloves), navy cuffs | `next_shot_handoff`: Nam's bare fingers frozen around steaming ice-cold chipped cup showing gray ash specks.

#### `sc_02_sh_07` (3s | `sc_02_bt_05` | `close_up` / `eye_level` | `handheld` subtle | `cut`→`cut`)
- **Action:** Gương mặt Nam bên trái trắng bệch kinh hãi nhìn xuống bên phải ngay phía trên làn khói lạnh từ chiếc chén men rạn đang nâng gần ngực.
- **Narration (`char_nam`, 10w = 3.33 w/s):** “...bên trong lợn cợn tro nhang và mùi đất ẩm.”
- **`reference_ids`:** `["char_nam", "loc_banyan_tea_stall", "prop_cracked_teacup"]`
- **`image_prompt.positive`:**
  > `Eye-level close-up of bare-headed Nam (27-year-old Vietnamese man, short tousled black hair damp with mist, angular tired face now pale with horror and wide frightened eyes, dark navy nylon windbreaker collar over heather-gray crew-neck t-shirt) positioned on screen-left staring downward toward screen-right frozen in revulsion above the blurred edge of the antique ivory-white crackle-glaze teacup held beneath his chin with faint cold vapor curling upward across his closed lips, harsh low amber oil-lamp side light from screen-right carving deep terror shadows on one cheek while cold midnight-blue mist glows faintly behind screen-left inside the dark bamboo stall, 85mm anamorphic lens with shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, wearing helmet, gloves, facing screen-left, Nam on screen-right, smiling, calm expression, drinking tea, bright flat light, extra people, distorted face, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Bare-headed Nam occupies screen-left looking downward toward screen-right over the held teacup rim peeking up from bottom-right.
- **`video_prompt.motion_prompt`:**
  > `Subtle organic handheld breathing tight on Nam's pale stunned face positioned on screen-left. His breath catches abruptly, nostrils flaring faintly from the foul incense stench while cold vapor curls past his closed lips. His wide eyes dart slowly further downward toward screen-right beneath the table in growing dread.`
- **`video_prompt.negative`:** `morphing face, identity drift, lip movement as if speaking, helmet appearing, exaggerated cartoon panic, flickering lighting, temporal jitter`
- **`audio_cues`:** SFX: `slow heavy muffled heartbeat` | BGM: `shrill rising terror harmonic peak` | Ambience: `night insects falling completely silent`
- **`continuity`:** `screen_direction`: Nam screen-left facing right-downward under table | `prop_states`: teacup held below chin, steaming cold | `wearable_states`: bare-headed, bare hands | `next_shot_handoff`: Nam's wide terrified eyes dropping further downward right toward the dark underside of the bamboo table.

#### `sc_02_sh_08` (7s | `sc_02_bt_06` | `medium_wide` / `low_angle` | `tilt_down` subtle | `cut`→`cut`)
- **Action:** Máy quay hạ thấp nhìn xuống gầm bàn tre tối om: giày của Nam bám chặt nền đất bên trái cạnh mũ bảo hiểm, còn bên phải hai ống quần lụa đen rỗng tuếch lơ lửng cách mặt đất ẩm một gang tay, tuyệt nhiên không hề có bàn chân.
- **Audio only (không lời thoại / narration)**
- **`reference_ids`:** `["char_nam", "loc_banyan_tea_stall"]` *(đã bỏ `char_ba_lao` & `prop_oil_lamp` để không kéo nhầm dép từ sheet!)*
- **`image_prompt.positive`:**
  > `Low-angle medium-wide shot inside the grim shadowed bamboo-and-thatch tea stall peering beneath the rough low bamboo table, on screen-left Nam's dark charcoal jeans and worn slate-gray sneakers stand grounded firmly on the damp dirt floor right beside his unclipped matte-black open-face helmet resting by the left bamboo stool leg, while across on screen-right beneath the dark faded brown ao ba ba lower hem two loose empty black silk trouser cuffs hang eerily limp hovering a full hand-span above the bare damp mud floor with zero feet, zero ankles, and zero slippers inside touching the ground, a faint sliver of flickering warm amber glow from above grazing the suspended hollow black fabric hems against impenetrable cold teal shadows and creeping ground mist, 35mm anamorphic lens, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, feet, ankles, toes, slippers, shoes under black trousers, socks, standing on floor, gore, blood, monster legs, bright floor lighting, clean tiled floor, reversed sides, oil lamp in frame, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Grounded sneakers + resting helmet on screen-left stark contrast against the empty suspended black silk trouser hems hovering mid-air above bare damp mud on screen-right.
- **`video_prompt.motion_prompt`:**
  > `Slow vertical tilt down from the dim underside edge of the bamboo tabletop to linger squarely on the empty gap of cold air beneath the black silk trouser cuffs on screen-right. Low ground mist drifts silently through that hollow gap directly under the gently swaying empty fabric hems; Nam's sneakers on screen-left recoil half an inch backward right-to-left on the damp dirt floor in frozen terror.`
- **`video_prompt.negative`:** `feet suddenly appearing inside cuffs, slippers appearing, shoes appearing, morphing trousers, extra legs, flickering exposure, warping bamboo stool legs, sudden camera jump, temporal jitter`
- **`audio_cues`:** SFX: `crickets abruptly cut dead silent`, `long mournful dog howl echoing far away` | BGM: `shearing screeching string tension peak` | Ambience: `vacuum-like dead silence`
- **`continuity`:** `screen_direction`: grounded sneakers screen-left; empty hovering black trouser hems strictly screen-right | `prop_states`: — | `wearable_states`: Nam sneakers grounded + matte-black open-face helmet beside left stool leg | `next_shot_handoff`: Nam recoiling back on screen-left dirt floor beside his resting helmet after seeing empty hovering black silk hems on screen-right.

#### `sc_02_sh_09` (7s | `sc_02_bt_07` | `medium` / `dutch_angle` | `handheld` moderate | `cut`→`cut`)
- **Action:** Mặt Nam trắng bệch đập vội chén trà xuống bàn tre, tay trái chộp lấy mũ bảo hiểm, hất đổ chiếc ghế tre phía sau và hoảng loạn lùi từ phải sang trái lao ra cửa chòi bên trái.
- **Dialogue (`char_nam`, 10w = 1.43 w/s):** “Cháu... cháu không uống đâu! Cháu phải đi ngay!”
- **`reference_ids`:** `["char_nam", "char_ba_lao", "loc_banyan_tea_stall", "prop_cracked_teacup"]`
- **`image_prompt.positive`:**
  > `Dutch-angle medium shot inside the oppressive shadowed bamboo-and-thatch tea stall, bare-headed Nam (27-year-old Vietnamese man, short tousled black hair, pale terrified angular face, dark navy nylon windbreaker over heather-gray crew-neck t-shirt, dark charcoal jeans, black fabric backpack) abruptly scrambling upward and lunging right-to-left toward the foggy open screen-left doorway, bare right hand slamming the untouched antique ivory-white crackle-glaze chipped teacup straight down onto the center worn bamboo table while his bare left hand snatches up his matte-black open-face helmet (no visor), a rough bamboo stool tipping sideways behind his leg, while in the shadowed screen-right background Bà Lão Quán Trà (tight silver hair bun, faded dark brown ao ba ba) stays chillingly seated motionless facing screen-left watching him flee, harsh amber glow colliding with cold midnight-blue fog flooding from screen-left doorway, 35mm anamorphic lens, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, wearing helmet on head, gloves, helmet visor, fleeing left-to-right, smiling, calm posture, old woman chasing him, spilled blood, modern cafe, deformed hands, extra limbs, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Tilted horizon heightens panic; Nam slams teacup center then lunges right-to-left toward the open misty exit on screen-left while Bà Lão stays rigid on screen-right.
- **`video_prompt.motion_prompt`:**
  > `Subtle organic handheld breathing surging with Nam's panic as his bare right hand drops the chipped teacup abruptly onto the bamboo table, his bare left hand grips the open-face helmet, his leg kicks the stool backward, and he stumbles hastily right-to-left straight toward the foggy doorway on screen-left. He stammers fearfully with rushed natural lip movement while Bà Lão stays eerily motionless on screen-right facing screen-left.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, fleeing left-to-right, helmet disappearing, gloves appearing, morphing limbs, teacup disappearing, violent camera shake, warped walls, temporal jitter`
- **`audio_cues`:** SFX: `teacup slammed on bamboo`, `bamboo stool toppling clatter`, `stumbling rushed footsteps` | BGM: `frantic pounding low pulse` | Ambience: `howling wind bursting in`
- **`continuity`:** `screen_direction`: Nam fleeing strictly right-to-left toward screen-left doorway; Bà Lão fixed screen-right | `prop_states`: chipped teacup left untouched on center bamboo table | `wearable_states`: Nam bare-headed clutching unclipped open-face helmet in bare left hand | `next_shot_handoff`: Chipped teacup left untouched on center bamboo table; bamboo stool knocked on dirt; Nam fleeing right-to-left out screen-left doorway clutching open-face helmet.

#### `sc_02_sh_10` (7s | `sc_02_bt_08` | `close_up` / `low_angle` | `dolly_in` subtle | `cut`→`cut`)
- **Action:** Bên phải khung hình, Bà Lão không đuổi theo, chỉ từ từ nghiêng đầu sang một góc lệch lạc thiếu tự nhiên nhìn về cửa bên trái; ngọn đèn dầu bùng sáng vàng vọt phản chiếu hai con ngươi sáng lạnh khi bà thì thầm vang vọng.
- **Dialogue (`char_ba_lao`, 13w = 1.86 w/s):** “Không uống cũng được... nhưng khúc cua phía trước đang chờ con đấy.”
- **`reference_ids`:** `["char_ba_lao", "loc_banyan_tea_stall", "prop_oil_lamp"]`
- **`image_prompt.positive`:**
  > `Low-angle close-up of Bà Lão Quán Trà (gaunt 70-year-old Vietnamese woman, tight silver hair bun with wooden pin, pale weathered wrinkled face, deep-set dark unblinking eyes, faint frozen thin smile, faded dark brown traditional ao ba ba collar) positioned on screen-right facing strictly screen-left inside the pitch-shadowed bamboo stall, her head tilted at a subtly uncanny unnatural side angle staring straight past the foreground soot-blackened glass chimney of the single vintage ceramic oil lamp blurred on lower screen-left, the lamp flame flaring amber right below her chin and sparking tiny cold glints inside her black unblinking pupils against oppressive wet teal shadows behind screen-right, 50mm anamorphic lens with razor-shallow depth of field, cinematic photorealistic Vietnamese folklore psychological horror, no gore, oppressive wet shadows, subtle 35mm film grain, natural skin texture`
- **`image_prompt.negative`:** `character sheet, turnaround layout, split screen, multiple views, neutral gray studio background, duplicate oil lamps, facing screen-right, Bà Lão on screen-left, monster face, glowing red demon eyes, gore, blood, deformed neck breakage, bright daylight, cheerful grin, extra people, text, subtitle, watermark, logo, blurry`
- **`composition_notes`:** Bà Lão framed screen-right staring screen-left toward the empty exit; single smoky oil lamp blurs lower-left casting harsh upward glare across her tilted face.
- **`video_prompt.motion_prompt`:**
  > `Slow smooth dolly in pushing gently straight toward Bà Lão seated on screen-right staring toward screen-left. Her head tilts slowly an unsettling few degrees further sideways while her thin lips remain nearly still as she whispers coldly toward screen-left with subtle natural lip movement. The single amber oil-lamp flame on lower-left flares tall for one beat, brightening the pinpoint reflections inside her dark pupils, then settles low.`
- **`video_prompt.negative`:** `distorted lip movement, hallucinated subtitles, duplicate oil lamps, morphing face, demon transformation, violent flickering strobe, temporal jitter, sudden camera jump`
- **`audio_cues`:** SFX: `lamp flame flaring loudly`, `subtle low neck-creak crack` | BGM: `dark ominous cello slide down` | Ambience: `eerie wind rushing through banyan roots`
- **`continuity`:** `screen_direction`: Bà Lão screen-right staring strictly screen-left | `prop_states`: single lamp flaring high amber then dimming low | `wearable_states`: tight silver bun, ao ba ba | `next_shot_handoff`: Scene end; Bà Lão staring unblinkingly screen-left with tilted head behind single flaring oil lamp.

---

### Scene `sc_03` — Khúc cua tử thần trong màn sương (`loc_foggy_curve_night` | **35s**, 6 shots) ⏳ *Chờ đồng bộ lượt tiếp theo*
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
