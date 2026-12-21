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
| `sc_01_sh_05` | `sc_01` | `sc_01_bt_04` | 7 | `medium_wide` / `eye_level` | `dolly_in` (subtle) | `cut`→`cut` | `char_nam`, `bike`, `lamp` | `nam, road, bike, lamp` (4) | Narr 17w (2.43) |
| `sc_01_sh_06` | `sc_01` | `sc_01_bt_05` | 6 | `wide` / `low_angle` | `tracking` (subtle) | `cut`→`dissolve` | `char_nam`, `bike`, `lamp` | `nam, road, bike, lamp` (4) | — |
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

### Scene `sc_01` — Lạc giữa màn sương lúc 2 giờ sáng (`loc_misty_road_night` | **34s**, 6 shots)
- **Trục máy (180° axis):** Nam chạy trái → phải hướng về gốc đa; cú liếc gương chiếu hậu quay ngược phải → trái.
- **Nhấn thị giác:** `sc_01_sh_02` (bóng gầy trong gương chiếu hậu), `sc_01_sh_03` (quay lại trống không), `sc_01_sh_05` (đốm đèn dầu vàng đục dưới vòm rễ đa).

- **`sc_01_sh_01` (7s, `wide` / `eye_level`, `tracking` moderate, `fade_in`→`cut`):** Nam chạy xe xuyên sương trắng lúc 2h sáng. *Narr (`char_nam`):* “Hai giờ sáng, con đường đèo chìm trong sương lạnh, vắng đến mức nghe rõ tiếng tim đập.”
- **`sc_01_sh_02` (4s, `close_up` / `eye_level`, `static` subtle):** Cận gương chiếu hậu ố sương thoáng hiện bóng người khom lưng. *Narr:* “Trong gương chiếu hậu, thoáng có bóng người đứng bên vệ đường...”
- **`sc_01_sh_03` (3s, `over_the_shoulder` / `high_angle`, `pan_right` moderate):** Nam ngoái đầu nhìn lại — mặt đường trống không. *Narr:* “...quay lại thì trống không.”
- **`sc_01_sh_04` (7s, `medium` / `low_angle`, `handheld` moderate):** Xe tắt máy đột ngột, đèn pha chớp tắt hẳn, hơi thở trắng. *Dlg (`char_nam`):* “Gì vậy trời... sao tự nhiên lạnh buốt thế này?”
- **`sc_01_sh_05` (7s, `medium_wide` / `eye_level`, `dolly_in` subtle):** Gió rít tán đa, ánh đèn dầu vàng đục lập lòe dưới gốc cây. *Narr:* “Gió bỗng rít qua tán đa cổ thụ, ngay dưới gốc cây le lói một ngọn đèn dầu.”
- **`sc_01_sh_06` (6s, `wide` / `low_angle`, `tracking` subtle, `cut`→`dissolve`):** Nam lặng lẽ dắt xe trong sương dày cổ chân tiến về gốc đa, tiếng mõ gỗ xa. *(Im lặng)*

---

### Scene `sc_02` — Quán trà đèn dầu dưới gốc đa (`loc_banyan_tea_stall` | **56s**, 10 shots)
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
