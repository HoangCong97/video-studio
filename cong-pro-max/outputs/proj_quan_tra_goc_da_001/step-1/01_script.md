# Kịch Bản Tiền Kỳ — Quán Trà Đêm Dưới Gốc Đa *(Bản Kinh Dị Tăng Độ Rợn)*

## Thông tin dự án

| Trường | Giá trị |
| --- | --- |
| **Mã dự án (`project.id`)** | `proj_quan_tra_goc_da_001` |
| **Phiên bản schema** | `1.1.0` |
| **Tỉ lệ khung hình** | `16:9` (24 fps) |
| **Ngôn ngữ kịch bản / Prompt** | `vi` / `en` |
| **Thời lượng mục tiêu / Ước tính** | **180s** (3 phút 00 giây) / **180s** (3 phút 00 giây) |
| **Số cảnh / Số beat** | 4 cảnh / 26 beat (6–7 giây/beat) |

**Logline:** Giữa đêm sương dày lúc 2 giờ sáng, xe máy của Nam chết máy ngay trước một quán trà đèn dầu dưới gốc đa cổ thụ; kinh hãi tháo chạy trước khi kịp uống cạn chén trà lạnh buốt, anh suýt mất mạng ở khúc cua tử thần — để rồi rạng sáng quay lại phát hiện sự thật rợn người ẩn sau ngôi miếu hoang.

### Style Bible
- **Visual style:** Cinematic photorealistic Vietnamese folklore psychological horror, không máu me, bóng tối ẩm nặng, film grain 35mm nhẹ, kết cấu da tự nhiên.
- **Color palette:** Sương mù xanh đêm / teal lạnh ngột ngạt tương phản ánh đèn dầu vàng đục chập chờn và sắc bình minh xám tro ở cảnh cuối.
- **Lighting:** Low-key horror lighting đầy bóng tối đặc quánh, ánh đèn dầu hắt ngược dưới cằm (underlighting), bóng đổ lệch dáng ma mị; ánh bình minh xám lạnh ở `sc_04`.
- **Camera style:** Ống kính anamorphic 35mm & 50mm, độ sâu trường ảnh nông, chuyển động đẩy chậm rờn rợn, khung tĩnh kéo dài tạo cảm giác bất an và cú liếc nhanh vào gương chiếu hậu.
- **Negative global:** `text, subtitle, watermark, logo, gore, blood, mutilated body, grotesque demon monster, cartoon, anime, blurry, deformed hands, extra fingers, oversaturated`

---

## Thực thể dự thảo (Entities — sẽ khóa tạo hình ở Bước 2)

### Nhân vật (`characters`)

| ID | Tên | Vai trò | Mô tả ngoại hình cố định | Hồ sơ giọng nói |
| --- | --- | --- | --- | --- |
| `char_nam` | Nam | `protagonist` | Nam người Việt 27 tuổi, dáng cao vừa, tóc đen ngắn hơi rối ẩm sương, gương mặt góc cạnh dễ nhìn, áo khoác gió xanh navy sẫm bên ngoài áo thun xám, quần jeans tối màu, ba lô vải đen, giày thể thao xám. | Nam, 25–30, trầm, hụt hơi, ngày càng hoảng loạn (`vi-VN`) |
| `char_ba_lao` | Bà Lão Quán Trà | `supporting` | Bà lão người Việt ~70 tuổi, dáng gầy khẳng khiu, tóc bạc búi chặt cài trâm gỗ sẫm, áo bà ba nâu gụ cũ sờn, quần lụa đen rủ dài, da nhăn tái nhợt, ngón tay thon dài gầy guộc, mắt đen sâu mở trừng không chớp và nụ cười mỏng đông cứng trong bóng tối. | Nữ, 65–75, chậm lạnh, khàn nhẹ, thì thầm rỗng vang (`vi-VN`) |
| `char_ong_tu` | Ông Tư | `supporting` | Đàn ông trung niên vùng quê ~58 tuổi, dáng chắc khỏe, da rám nắng, tóc điểm bạc cắt ngắn, áo sơ mi kẻ sọc nâu sờn cổ, quần vải tối màu, mũ lưỡi trai kaki cũ. | Nam, 55–62, khàn, gấp gáp, hoảng sợ và nghiêm trọng (`vi-VN`) |

### Bối cảnh (`locations`)

| ID | Tên bối cảnh | Thời điểm | Không khí |
| --- | --- | --- | --- |
| `loc_misty_road_night` | Đoạn đường đèo phủ sương lúc nửa đêm | `night` | Ngột ngạt, buốt lạnh, sương trắng đặc quánh nuốt chửng âm thanh và ánh sáng. |
| `loc_banyan_tea_stall` | Quán trà đèn dầu dưới gốc đa cổ thụ | `night` | Quỷ dị, lạnh gáy, bóng tối đặc ép sát quanh vệt đèn dầu vàng vọt chập chờn. |
| `loc_foggy_curve_night` | Khúc cua tay áo phía trước gốc đa | `night` | Ngạt thở, hiểm họa rình rập, tầm nhìn bị sương đặc bịt kín hoàn toàn. |
| `loc_banyan_shrine_dawn` | Ngôi miếu hoang dưới gốc đa lúc rạng sáng | `dawn` | U ám, rợn ngợp, lạnh buốt đến tận xương tủy dưới ánh bình minh xám tro. |

### Đạo cụ chủ chốt (`props`)

| ID | Tên đạo cụ | Mô tả nhất quán |
| --- | --- | --- |
| `prop_oil_lamp` | Chiếc đèn dầu cổ | Thân gốm nâu sẫm nứt chân chim, bầu thủy tinh ám khói đen kịt một bên, bấc cháy lửa vàng đục hắt bóng ngược. |
| `prop_cracked_teacup` | Chén trà gốm men rạn | Chén nhỏ men ngà rạn chân chim ố bẩn kiểu cũ, vết sứt bán nguyệt sắc cạnh trên vành miệng chén. |
| `prop_old_motorbike` | Chiếc xe máy số cũ | Xe máy số màu đen bạc bám bụi ẩm, gương chiếu hậu tròn hơi ố, đèn pha vàng yếu, yên xe bóng sương đêm. |
| `prop_faded_portrait` | Tấm ảnh thờ ố vàng | Khung gỗ nâu đen đầy bụi mốc trong hốc miếu tối, ảnh đen trắng ố vàng của bà lão tóc búi chặt nhìn thẳng không chớp. |

---

## Phân cảnh chi tiết (Scenes & Beats)

### Scene `sc_01` — Lạc giữa màn sương lúc 2 giờ sáng
- **Bối cảnh:** `loc_misty_road_night` | **Mood:** oppressive, eerie, foreboding dread | **Thời lượng:** **34s** (5 beats)
- **Tóm tắt:** Trên đường đèo ngột ngạt sương mù lúc 2 giờ sáng, Nam thoáng thấy bóng người kỳ dị trong gương chiếu hậu trước khi xe đột ngột chết máy ngay gần đốm lửa đèn dầu dưới gốc đa cổ thụ.

1. **`sc_01_bt_01` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Nam chạy chiếc xe máy số cũ xuyên qua màn sương trắng đặc quánh trên con đường đèo vắng lặng, rặng tre đen hai bên như vây kín.
   - *Lời dẫn (`char_nam`, low/tense/uneasy):* “Hai giờ sáng, con đường đèo chìm trong sương lạnh, vắng đến mức nghe rõ tiếng tim đập.”
   - *Âm thanh:* SFX tiếng máy xe trầm, lốp rít mặt đường ẩm | BGM sub-bass drone ngột ngạt | Ambience gió lạnh rên qua rặng tre.

2. **`sc_01_bt_02` (6s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Cận mặt gương chiếu hậu ố sương: trong tích tắc thoáng hiện một bóng người gầy gò khom lưng đứng bất động bên vệ đường; Nam giật mình ngoái lại thì trống không.
   - *Lời dẫn (`char_nam`, startled/hushed/chilled):* “Trong gương chiếu hậu, thoáng có bóng người đứng bên vệ đường... quay lại thì trống không.”
   - *Âm thanh:* SFX tiếng gió nhiễu thoáng qua, nhịp hít hơi gấp | BGM sting dây trầm buốt | Ambience im lặng rình rập.

3. **`sc_01_bt_03` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Động cơ xe khựng giật mạnh rồi tắt lịm, đèn pha chớp hai cái rồi tắt ngấm vào bóng tối; hơi thở Nam phả khói trắng dày trong cái lạnh đột ngột sập xuống.
   - *Thoại (`char_nam`, nervous/shivering/muttered):* “Gì vậy trời... sao tự nhiên lạnh buốt thế này?”
   - *Âm thanh:* SFX xe tắt máy đột ngột, đề trượt, chân chống cạ đường | BGM rơi xuống khoảng lặng ngạt thở | Ambience cú đêm vọng xa.

4. **`sc_01_bt_04` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`, `prop_oil_lamp`
   - *Hành động:* Gió rít ngược qua tán đa cổ thụ rủ đầy rễ khô; sâu giữa màn tối đặc quánh dưới gốc cây, một ngọn đèn dầu vàng đục đột ngột sáng lên chập chờn.
   - *Lời dẫn (`char_nam`, wary/breathless/ominous):* “Gió bỗng rít qua tán đa cổ thụ, ngay dưới gốc cây le lói một ngọn đèn dầu.”
   - *Âm thanh:* SFX gió rít lá khô, tiếng thì thầm mờ ảo lẫn trong gió | BGM hợp âm nghịch bất an.

5. **`sc_01_bt_05` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`, `prop_oil_lamp`
   - *Hành động:* Nam lặng lẽ dắt xe tiến về phía chòi tre xập xệ nép dưới rễ đa; sương đêm cuộn đặc quanh cổ chân và từ đâu vọng lại một tiếng mõ gỗ trầm đục. *(Beat không khí kinh dị)*
   - *Âm thanh:* SFX bước chân sỏi ướt, tiếng tre khô kẽo kẹt, một tiếng mõ gỗ xa | BGM pad căng thẳng ngột ngạt.

---

### Scene `sc_02` — Quán trà đèn dầu dưới gốc đa
- **Bối cảnh:** `loc_banyan_tea_stall` | **Mood:** uncanny, suffocating terror, ghostly stillness | **Thời lượng:** **56s** (8 beats)
- **Tóm tắt:** Nam bước vào chòi trà của một bà lão không chớp mắt với những dấu hiệu quỷ dị rợn gáy: bóng hắt ngược lệch dáng, chén trà lạnh buốt lẫn tro nhang và gấu quần lơ lửng không chạm đất.

1. **`sc_02_bt_01` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_oil_lamp`
   - *Hành động:* Trong chòi tre tối, Bà Lão ngồi thẳng đơ bất động phía sau ngọn đèn dầu hắt ngược lên nửa khuôn mặt, đôi mắt đen sâu thẳm khóa chặt vào Nam không hề chớp.
   - *Lời dẫn (`char_nam`, creeped out/hushed/rigid):* “Bà lão ngồi im như tượng đá bên ngọn đèn dầu, đôi mắt mở trừng chẳng hề chớp.”
   - *Âm thanh:* SFX bấc đèn dầu nổ lách tách | BGM harmonic violin lạnh gáy trên nền rầm trầm.

2. **`sc_02_bt_02` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Nam dựng xe ngoài hiên tối, ôm chặt mũ bảo hiểm trước ngực rồi dè dặt bước qua bậc cửa tre kẽo kẹt hỏi thăm.
   - *Thoại (`char_nam`, polite/nervous/shaky breath):* “Dạ bà ơi, xe cháu chết máy... cho cháu ghé nhờ một lát được không ạ?”
   - *Âm thanh:* SFX chốt mũ bảo hiểm, sàn tre kêu rỗng kẽo kẹt | BGM khoảng lặng đập thình thịch bất an.

3. **`sc_02_bt_03` (7s)** — NV: `char_ba_lao` | Đạo cụ: `prop_cracked_teacup`, `prop_oil_lamp`
   - *Hành động:* Khóe môi Bà Lão kéo giãn chậm rãi thành nụ cười đông cứng bất thường; đôi tay tái nhợt ngón dài rót dòng nước sẫm màu vào chén gốm men rạn sứt miệng.
   - *Thoại (`char_ba_lao`, slow/hollow/eerily coaxing):* “Vào đi con... đường đèo sương độc lắm, uống cạn chén trà này cho ấm ruột.”
   - *Âm thanh:* SFX rót nước đục đặc, chạm gốm sắc lạnh | BGM giai điệu ru thứ lệch tông rờn rợn.

4. **`sc_02_bt_04` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_cracked_teacup`, `prop_oil_lamp`
   - *Hành động:* Bà đẩy chén trà bốc khói về phía Nam; lửa đèn dầu giật mạnh rạp xuống, nhưng chiếc bóng đổ trên vách tre phía sau lại **đứng thẳng lênh khênh và cao vọt lệch hẳn tư thế khom lưng** của bà.
   - *Thoại (`char_ba_lao`, low/cold/ominous whisper):* “Uống nhanh đi con... đêm nay ở khúc cua kia lạnh lắm.”
   - *Âm thanh:* SFX lửa đèn chao dữ dội, chén cọ chậm trên mặt tre | BGM kèn đồng trầm rền gở.

5. **`sc_02_bt_05` (7s)** — NV: `char_nam` | Đạo cụ: `prop_cracked_teacup`
   - *Hành động:* Nam nâng chén trà vẫn bốc khói lên nhưng lập tức đông cứng: gốm **lạnh buốt như đá**, trên mặt nước sẫm lợn cợn **vụn tro xám**, xộc lên mùi đất ẩm hòa hương trầm khét.
   - *Lời dẫn (`char_nam`, horrified/whispered/trembling):* “Chén trà bốc khói mà lạnh buốt như băng... bên trong lợn cợn tro nhang và mùi đất ẩm.”
   - *Âm thanh:* SFX tiếng hít ngược hoảng loạn, nhịp tim trầm nặng | BGM harmonic kinh dị rít cao.

6. **`sc_02_bt_06` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_oil_lamp`
   - *Hành động:* Ánh mắt Nam run rẩy hạ xuống dưới gầm bàn tre tối om: hai ống quần lụa đen rủ thõng **lơ lửng cách mặt đất ẩm một gang tay, tuyệt nhiên không hề có bàn chân**, khẽ đung đưa trong gió lạnh. *(Cao trào hình ảnh rợn người)*
   - *Âm thanh:* SFX tiếng dế tắt ngấm hoàn toàn, tiếng chó tru dài vang từ xa | BGM dây réo căng cực độ | Ambience chân không câm lặng.

7. **`sc_02_bt_07` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_cracked_teacup`
   - *Hành động:* Mặt Nam cắt không còn giọt máu, anh đập vội chén trà còn nguyên vẹn xuống bàn tre, hất đổ ghế tre và lắp bắp lùi ra cửa.
   - *Thoại (`char_nam`, panicked/choking/terrified):* “Cháu... cháu không uống đâu! Cháu phải đi ngay!”
   - *Âm thanh:* SFX đập chén xuống tre, ghế đổ loảng xoảng, bước chạy vấp váp | BGM nhịp trầm dồn dập.

8. **`sc_02_bt_08` (7s)** — NV: `char_nam`, `char_ba_lao` | Đạo cụ: `prop_oil_lamp`
   - *Hành động:* Bà Lão không đuổi theo, chỉ **nghiêng đầu sang một góc lệch lạc thiếu tự nhiên**; ngọn đèn dầu bùng vàng phản chiếu hai con ngươi sáng lạnh khi bà thì thầm vang vọng.
   - *Thoại (`char_ba_lao`, icy whispered echo/chillingly calm):* “Không uống cũng được... nhưng khúc cua phía trước đang chờ con đấy.”
   - *Âm thanh:* SFX lửa đèn bùng mạnh, tiếng khớp cổ khẽ kêu lạnh gáy | BGM cello trầm trượt xuống tối tăm.

---

### Scene `sc_03` — Khúc cua tử thần trong màn sương
- **Bối cảnh:** `loc_foggy_curve_night` | **Mood:** frantic terror, breathless climax, false relief | **Thời lượng:** **35s** (5 beats)
- **Tóm tắt:** Tháo chạy trong kinh hãi khỏi bóng đen giữa đường, Nam phanh gấp sát mép vực và suýt bị xe tải mất lái nuốt chửng — khiến anh thoáng ngộ nhận lời nói lạnh gáy đêm qua đã cứu mạng mình.

1. **`sc_03_bt_01` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Nam hoảng loạn đạp máy nổ giòn rồi rồ ga bỏ chạy; liếc nhanh gương chiếu hậu thấy đèn dầu dưới gốc đa đã tắt ngấm và một **bóng người đen kịt đứng sững giữa lòng đường nhìn theo**.
   - *Lời dẫn (`char_nam`, breathless/frantic/terrified):* “Tôi rồ ga tháo chạy, liếc gương chỉ thấy bóng đen đứng sững giữa đường nhìn theo.”
   - *Âm thanh:* SFX đạp máy hoảng loạn, lốp văng sỏi ướt | BGM nhịp tim dồn gấp.

2. **`sc_03_bt_02` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Lao vào khúc cua tay áo mù đặc sương trắng, giọng bà lão dội vang trong mũ bảo hiểm; mồ hôi lạnh chảy ròng, Nam theo bản năng bóp chặt hai tay phanh hết cỡ.
   - *Thoại (`char_nam`, gasped/desperate/panicked):* “Chết tiệt... chậm lại! Phanh lại!”
   - *Âm thanh:* SFX tiếng phanh rít gắt, lốp trượt đường ướt, tiếng thì thầm vang nhẹ | BGM riser kinh dị lao vút.

3. **`sc_03_bt_03` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Bánh xe Nam rê sát lan can thép gỉ ngay khoảnh khắc hai luồng đèn pha trắng lóa xé sương; một chiếc xe tải lớn mất lái sượt ngang mũi xe trong tiếng còi hơi méo mó chát chúa. *(Cao trào hành động & SFX)*
   - *Âm thanh:* SFX còi hơi xe tải méo tiếng đinh tai, lốp rít dữ dội, sóng gió quét ngang | BGM nổ hit lớn rồi ngắt phựt.

4. **`sc_03_bt_04` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Tiếng gầm xe tải biến mất nhanh đến phi lý vào sự im lặng chết chóc; Nam run lẩy bẩy chống chân xuống đường ướt, thoáng ngộ nhận lời cảnh báo quái dị vừa cứu mạng mình.
   - *Lời dẫn (`char_nam`, shaken/panting/uneasy relief):* “Thoát chết trong gang tấc... tôi tưởng bà lão đêm qua đã cố tình giữ chân cứu mình.”
   - *Âm thanh:* SFX thở hổn hển run rẩy, tiếng máy nóng lách tách | BGM nốt piano rỗng bất an.

5. **`sc_03_bt_05` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Trời dần chuyển xám tro lạnh lẽo; Nam cúi nhìn bàn tay còn vương **vết tro nhang xám** từ chén trà đêm qua rồi quay xe trở lại gốc đa tìm câu trả lời. *(Beat chuyển cảnh)*
   - *Âm thanh:* SFX găng tay miết nhẹ, tiếng máy xe quay đầu trầm buồn | BGM dây trầm bò chậm.

---

### Scene `sc_04` — Sự thật dưới ngôi miếu hoang
- **Bối cảnh:** `loc_banyan_shrine_dawn` | **Mood:** bleak horror twist, spine-chilling final stinger | **Thời lượng:** **55s** (8 beats)
- **Tóm tắt:** Quay lại gốc đa lúc rạng sáng, Nam phát hiện sự thật rợn người phía sau chén trà chưa uống cạn — và lạnh sống lưng khi hơi lạnh cùng dấu tay tro nhang bám chặt trên vai áo.

1. **`sc_04_bt_01` (7s)** — NV: `char_nam` | Đạo cụ: `prop_old_motorbike`
   - *Hành động:* Dưới ánh rạng sáng xám đục lạnh lẽo, Nam dừng xe đúng vị trí đêm qua nhưng máu như đông cứng: chòi tre quán trà hoàn toàn không tồn tại.
   - *Lời dẫn (`char_nam`, stunned/dread-filled/hushed):* “Trời hửng sáng, tôi quay lại gốc đa cũ... nhưng chòi trà đã biến mất không dấu vết.”
   - *Âm thanh:* SFX tắt máy xe, gió lạnh buổi sớm | BGM drone rỗng ảm đạm | Ambience rạng sáng không một tiếng chim.

2. **`sc_04_bt_02` (7s)** — NV: `char_nam`
   - *Hành động:* Gió lạnh thổi dạt màn sương quanh bộ rễ đa đen đúa, phơi bày ngôi miếu gạch đổ nát phủ đầy rêu xanh ẩm nép sâu trong hốc cây tối. *(Beat lộ bối cảnh)*
   - *Âm thanh:* SFX lá khô cào đá, cành đa kẽo kẹt | BGM tiếng chuông đền trầm vang lạnh.

3. **`sc_04_bt_03` (7s)** — NV: `char_nam` | Đạo cụ: `prop_cracked_teacup`
   - *Hành động:* Nam bước tới bệ đá rêu xanh, sững sờ thấy đúng chiếc chén gốm men rạn sứt miệng nằm trơ trọi, bên trong đục ngầu nước mưa pha tro nhang và chiếc lá đa khô.
   - *Lời dẫn (`char_nam`, chilled/horrified/hushed):* “Trên bệ đá là đúng chén trà sứt miệng, đầy nước mưa đục ngầu tro nhang và lá khô.”
   - *Âm thanh:* SFX bước chân sỏi dừng hẳn, lá khô khẽ cuộn | BGM dây kéo bất an.

4. **`sc_04_bt_04` (7s)** — NV: `char_nam` | Đạo cụ: `prop_faded_portrait`
   - *Hành động:* Anh run rẩy ngước nhìn vào hốc miếu tối đen: ba nén nhang mới vừa cháy dở còn tỏa sợi khói trắng mảnh uốn lượn thẳng trước khung ảnh gỗ đầy bụi mốc. *(Beat dẫn cao trào)*
   - *Âm thanh:* SFX tàn nhang rơi khẽ | BGM hợp âm nín thở dâng dần.

5. **`sc_04_bt_05` (7s)** — NV: `char_nam` | Đạo cụ: `prop_faded_portrait`
   - *Hành động:* Máy quay đẩy chậm sát vào tấm ảnh thờ đen trắng ố vàng: đúng gương mặt bà lão tóc bạc búi chặt, ánh mắt tối không chớp và nụ cười đông cứng như nhìn thẳng ra khỏi khung gỗ. *(Đỉnh điểm hình ảnh kinh dị)*
   - *Âm thanh:* SFX hit hợp âm kinh dị trầm buốt, tiếng rót trà vang vọng mờ ảo | BGM harmonic băng giá.

6. **`sc_04_bt_06` (7s)** — NV: `char_nam`, `char_ong_tu`
   - *Hành động:* Tiếng bước chân sỏi dồn dập dừng lại sau lưng; Ông Tư tái mặt khi thấy Nam đứng ngay trước miếu, vội hỏi bằng giọng hoảng hốt.
   - *Thoại (`char_ong_tu`, alarmed/frightened/urgent):* “Trời đất ơi! Đêm qua cậu ghé đây... cậu có uống chén trà nào không?!”
   - *Âm thanh:* SFX bước chân gấp dừng trên sỏi | BGM nhịp giật mình căng thẳng.

7. **`sc_04_bt_07` (7s)** — NV: `char_nam`, `char_ong_tu` | Đạo cụ: `prop_faded_portrait`
   - *Hành động:* Ông Tư liếc trộm tấm ảnh thờ đầy sợ hãi rồi hạ giọng run rẩy nói ra sự thật khiến Nam đông cứng toàn thân.
   - *Thoại (`char_ong_tu`, trembling whisper/horrified/urgent):* “Bà ấy mất ở khúc cua kia... ai lỡ uống cạn sẽ mụ mị tay lái mà lao xuống vực thế mạng!”
   - *Âm thanh:* SFX hít hơi run rẩy | BGM hợp âm cú twist nặng nề | Ambience gió đột ngột im bặt.

8. **`sc_04_bt_08` (6s)** — NV: `char_nam` | Đạo cụ: `prop_faded_portrait`
   - *Hành động:* *(FINAL STINGER)* Một luồng gió buốt phả sát sau gáy khiến Nam chết lặng; máy quay hạ nhanh xuống vai áo khoác xanh navy lộ rõ **vệt tro nhang xám in hằn dấu năm ngón tay gầy guộc** trước khi cắt đen đột ngột.
   - *Thoại ngoài hình (`char_ba_lao`, icy whisper right behind ear/eerie haunting):* “Lần sau... nhớ uống cạn nhé con...”
   - *Âm thanh:* SFX hơi thở lạnh thì thầm sát tai, tiếng sub-boom đập mạnh cắt thẳng về im lặng tuyệt đối.

---

## Tổng hợp thời lượng

| Scene | Tiêu đề | Bối cảnh | Số beat | Thời lượng |
| --- | --- | --- | ---: | ---: |
| `sc_01` | Lạc giữa màn sương lúc 2 giờ sáng | `loc_misty_road_night` | 5 | 34s |
| `sc_02` | Quán trà đèn dầu dưới gốc đa | `loc_banyan_tea_stall` | 8 | 56s |
| `sc_03` | Khúc cua tử thần trong màn sương | `loc_foggy_curve_night` | 5 | 35s |
| `sc_04` | Sự thật dưới ngôi miếu hoang | `loc_banyan_shrine_dawn` | 8 | 55s |
| **Tổng cộng** | | | **26** | **180s (3:00)** |
