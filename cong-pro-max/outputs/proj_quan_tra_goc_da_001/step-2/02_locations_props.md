# World & Props Bible (Bước 2b) — Quán Trà Đêm Dưới Gốc Đa

- **Dự án:** `proj_quan_tra_goc_da_001`
- **Schema:** `1.1.0` (`#/$defs/location`, `#/$defs/prop`)
- **Ngôn ngữ Prompt:** `en`
- **Nguồn:** 0 từ Series Bible / 4 bối cảnh & 4 đạo cụ tạo mới

## Bảng tổng hợp bối cảnh (`locations`)

| ID | Tên bối cảnh | Thời điểm | Nguồn |
| --- | --- | --- | --- |
| `loc_misty_road_night` | Đoạn đường đèo phủ sương lúc nửa đêm | `night` | Tạo mới |
| `loc_banyan_tea_stall` | Quán trà đèn dầu dưới gốc đa cổ thụ | `night` | Tạo mới |
| `loc_foggy_curve_night` | Khúc cua tay áo phía trước gốc đa | `night` | Tạo mới |
| `loc_banyan_shrine_dawn` | Ngôi miếu hoang dưới gốc đa lúc rạng sáng | `dawn` | Tạo mới |

## Bảng tổng hợp đạo cụ (`props`)

| ID | Tên đạo cụ | Nguồn |
| --- | --- | --- |
| `prop_oil_lamp` | Chiếc đèn dầu cổ | Tạo mới |
| `prop_cracked_teacup` | Chén trà gốm men rạn | Tạo mới |
| `prop_old_motorbike` | Chiếc xe máy số cũ | Tạo mới |
| `prop_faded_portrait` | Tấm ảnh thờ ố vàng | Tạo mới |

> **Quy tắc continuity & No Hero-Prop Baking:**
> - `loc_banyan_tea_stall` và `loc_banyan_shrine_dawn` cùng khóa chung **một cây đa cổ thụ thân xoắn khổng lồ với vòm rễ phụ rủ xuống như rèm dây** để chuyển cảnh sáng – tối khớp tuyệt đối.
> - **Không vẽ sẵn đạo cụ `prop_*` vào ảnh ref bối cảnh (`loc_*`):** mặt bàn tre quán trà, bệ đá rêu và hốc thờ bên trong miếu đều để **trống**, đồng thời chặn rõ trong `negative` (`oil lamp, teacup, wooden picture frame, portrait photo, motorbike`) để khi Bước 3 truyền chung `loc_*` + `prop_*` không bị nhân đôi đồ vật.
> - `loc_misty_road_night` và `loc_foggy_curve_night` chặn rõ `banyan tree, tea stall, shrine, oil lamp` trong `negative` để không bị lộ landmark cảnh khác.

---

## Chi tiết bối cảnh (`locations`)

### `loc_misty_road_night` — Đoạn đường đèo phủ sương lúc nửa đêm (`night`)
- **Không khí:** Ngột ngạt, buốt lạnh, sương trắng đặc quánh như nuốt chửng mọi âm thanh và ánh sáng.
- **Mô tả khóa cứng:** Con đường nhựa nhỏ một làn rưỡi uốn lượn ven sườn đồi vùng quê miền Bắc Việt Nam, mặt đường đen bóng ẩm sương đêm không vạch kẻ mới, hai bên là rặng tre già cong rủ bóng đen kịt cùng cỏ dại ướt sũng. Không có cột đèn đường, màn sương trắng pha xanh đêm đặc quánh phủ kín tầm nhìn phía xa.
- **Reference Image Prompt (Wide Establishing Empty Shot):**
  - *Positive:* `Wide establishing photograph of an empty narrow rural mountain asphalt road in northern Vietnam at 2 AM, damp dark glossy road surface curving into the distance, flanked on both sides by dense overhanging dark bamboo groves and wet wild grass, zero streetlights, thick suffocating white and cold midnight-blue mist swallowing the horizon and creeping low over the asphalt, oppressive wet shadows, cinematic photorealistic Vietnamese folklore psychological horror aesthetic, subtle 35mm film grain, deep atmospheric perspective`
  - *Negative:* `people, pedestrians, silhouettes, motorbikes, cars, trucks, streetlights, modern buildings, banyan tree, tea stall, oil lamp, shrine, bright daylight, clear sky, distorted perspective, text, watermark, blurry`

### `loc_banyan_tea_stall` — Quán trà đèn dầu dưới gốc đa cổ thụ (`night`)
- **Không khí:** Quỷ dị, lạnh gáy, bóng tối đặc quánh ép sát quanh vệt sáng vàng đục hắt yếu ớt trong chòi.
- **Mô tả khóa cứng:** Chòi tre mái lá cọ xập xệ nép sát dưới thân xoắn khổng lồ và màn rễ phụ rủ xuống như rèm dây của một cây đa cổ thụ đặc trưng ven lề đất ẩm. Bên trong chòi có vách nứa ẩm mốc, một bàn tre thấp mặt trống không cũ mòn, hai ghế đẩu tre mộc và một ấm tích đất nung sẫm màu đặt gọn trên kệ tre phía sau (không vẽ sẵn đèn dầu, chén trà hay xe máy trong ảnh ref để tránh nhân đôi đạo cụ ở Bước 3); ánh sáng vàng hổ phách yếu từ góc bàn hắt bóng dài lên vách tre tương phản màn sương xanh lạnh bên ngoài.
- **Reference Image Prompt (Wide Establishing Empty Shot):**
  - *Positive:* `Wide establishing photograph of an empty rustic weathered bamboo-and-thatch roadside tea stall tucked directly beneath the massive twisted gnarled trunk and distinctive archway curtain of hanging aerial roots of an ancient Vietnamese banyan tree beside a damp bare dirt shoulder at midnight, rough woven-bamboo walls stained with damp moss, inside sits one worn low bamboo table with a completely bare empty tabletop, two rough bamboo stools, and a dark soot-stained clay teapot tucked back on a side bamboo shelf, dim ambient low-key warm amber bounce light softly grazing the interior bamboo walls against thick sickly cold midnight-blue and damp teal fog crowding outside, cinematic photorealistic Vietnamese folklore psychological horror aesthetic, subtle 35mm film grain, deep eerie atmosphere`
  - *Negative:* `people, old woman, characters, silhouettes, motorbike, crowds, oil lamp, lantern, teacup, porcelain cup, tea cups on table, bright modern lighting, neon signs, clean new cafe, daytime, text, watermark, blurry`

### `loc_foggy_curve_night` — Khúc cua tay áo phía trước gốc đa (`night`)
- **Không khí:** Ngạt thở, hiểm họa rình rập, tầm nhìn bị màn sương dày đặc bịt kín hoàn toàn.
- **Mô tả khóa cứng:** Khúc cua tay áo gấp men theo vách đồi đất đá tối đen một bên và mép vực sâu khuất sương bên kia trên đường đèo Việt Nam. Mặt đường nhựa đen ẩm ướt bóng loáng trơn trượt, hàng lan can thép gợn sóng hoen gỉ cong vênh mang nhiều vết va quẹt trầy xước cũ, cỏ dại mọc chen chân rào; sương mù xanh lạnh cuộn thấp bịt kín lối rẽ phía trước.
- **Reference Image Prompt (Wide Establishing Empty Shot):**
  - *Positive:* `Wide establishing photograph of an empty sharp blind hairpin curve on a steep dark mountain road in Vietnam at night, slick wet glossy black asphalt curving abruptly alongside a dark rocky hillside on one side and a fog-filled drop-off on the other, dented rusted corrugated steel guardrail scarred with old dark scrape marks and overgrown weeds along the outer edge, zero streetlights, oppressive cold midnight-blue and damp teal fog swirling low across the road and completely obscuring the bend ahead, cinematic photorealistic Vietnamese folklore psychological horror aesthetic, subtle 35mm film grain, tense claustrophobic depth`
  - *Negative:* `people, characters, trucks, cars, motorbikes, headlights, banyan tree, tea stall, shrine, oil lamp, daytime sky, clean new highway, bright modern signs, distorted perspective, text, watermark, blurry`

### `loc_banyan_shrine_dawn` — Ngôi miếu hoang dưới gốc đa lúc rạng sáng (`dawn`)
- **Không khí:** U ám, rợn ngợp, se lạnh đến tận xương tủy dưới ánh bình minh xám tro mờ đục.
- **Mô tả khóa cứng:** Cùng chính cây đa cổ thụ thân xoắn khổng lồ và màn rễ phụ rủ xuống ven lề đất ẩm như quán trà ban đêm, nhưng trong ánh bình minh xám tro mờ sương: chòi tre hoàn toàn biến mất, thay vào đó sâu trong hốc rễ tối là ngôi miếu gạch nhỏ cũ nát phủ kín rêu xanh ẩm ướt với hốc thờ trống tối sâu (chưa đặt khung ảnh thờ để tránh nhân đôi `prop_faded_portrait`), phía trước đặt bệ đá thấp rêu phong mặt trống (chưa đặt chén trà để tránh nhân đôi `prop_cracked_teacup`) và bát hương gốm cũ đầy tro xám cắm ba chân nhang đã tàn.
- **Reference Image Prompt (Wide Establishing Empty Shot):**
  - *Positive:* `Wide establishing photograph of an empty damp roadside beneath the exact same massive ancient Vietnamese banyan tree with a twisted gnarled trunk and distinctive archway curtain of hanging aerial roots, now in bleak ash-gray pale dawn light with clinging low mist, the bamboo tea stall completely gone, revealing nestled deep inside the dark shadowed root hollow a small weathered crumbling brick roadside spirit shrine heavily overgrown with damp dark-green moss featuring an empty dark shadowed recessed inner niche, a bare empty low mossy stone altar slab in front holding only an aged ceramic incense bowl heaped with pale gray ash and three burned-down incense stubs, oppressive melancholy stillness, diffused cold dawn haze, cinematic photorealistic Vietnamese folklore psychological horror aesthetic, subtle 35mm film grain, crisp architectural continuity`
  - *Negative:* `people, characters, silhouettes, bamboo tea stall, tea table, teacup, ceramic cup, wooden picture frame, portrait photo, oil lamp, motorbike, bright warm sunshine, blue sky, newly painted modern temple, flowers clutter, text, watermark, blurry`

---

## Chi tiết đạo cụ (`props`)

### `prop_oil_lamp` — Chiếc đèn dầu cổ
- **Mô tả khóa cứng:** Đèn dầu cổ Việt Nam thân gốm nâu sẫm có nhiều vết rạn men nhỏ, cổ đèn bằng đồng xỉn màu rỉ xanh nhẹ, bầu thủy tinh cao ám khói đen kịt một bên, bấc vải cũ cháy ngọn lửa vàng đục leo lét nhỏ.
- **Reference Image Prompt (Isolated Studio Close-up):**
  - *Positive:* `Isolated studio reference close-up of a vintage Vietnamese ceramic oil lamp, weathered dark-brown glazed clay reservoir base with fine aged craze cracks, tarnished oxidized brass wick collar, tall curved glass chimney heavily blackened with soot on one side, old cotton wick glowing softly with a small dim amber flame, centered at a slight three-quarter angle on a plain neutral dark-gray matte studio surface, soft directional lighting highlighting aged ceramic texture and smoky glass reflections, cinematic photorealistic texture, subtle 35mm film grain, high detail`
  - *Negative:* `hands, fingers, person holding lamp, tea stall, banyan tree, outdoor background, table clutter, duplicate lamps, text, watermark, blurry`

### `prop_cracked_teacup` — Chén trà gốm men rạn
- **Mô tả khóa cứng:** Chén trà không quai cỡ nhỏ bằng gốm men ngà ố bẩn kiểu cổ Việt Nam, bề mặt phủ mạng vết rạn chân chim nâu sẫm lâu năm, nổi bật với một vết sứt hình bán nguyệt sắc cạnh ở phần vành miệng chén.
- **Reference Image Prompt (Isolated Studio Close-up):**
  - *Positive:* `Isolated studio reference close-up of a small antique handleless Vietnamese ceramic teacup made of aged ivory-white crackle glaze covered in fine dark-brown craze lines and subtle tea stains, featuring one distinct sharp crescent-shaped chip on the upper rim, empty interior, resting centered at a slight three-quarter angle on a plain neutral medium-gray matte studio surface, soft directional studio lighting emphasizing glaze cracks and chipped ceramic edge, cinematic photorealistic texture, subtle 35mm film grain, high detail`
  - *Negative:* `hands, fingers, person, saucer, teapot, tea liquid, incense ash, leaf, shrine stone, table clutter, duplicate cups, text, watermark, blurry`

### `prop_old_motorbike` — Chiếc xe máy số cũ
- **Mô tả khóa cứng:** Xe máy số phổ thông Việt Nam đời cũ màu đen phối bạc xỉn bám bụi đường đèo ẩm, cặp gương chiếu hậu tròn hơi ố, kính đèn pha halogen ngả vàng nhẹ, yên da màu đen mòn bóng sương, bánh căm cổ điển, không logo thương hiệu hay biển số đọc được.
- **Reference Image Prompt (Isolated Studio Three-Quarter):**
  - *Positive:* `Isolated three-quarter studio reference photograph of an older weathered Vietnamese commuter underbone motorbike parked upright on its center stand, classic matte-black and dull-silver plastic body fairing with subtle road dust and light scuffs, round slightly hazy side mirrors, mildly yellowed halogen headlight lens, worn black vinyl seat with subtle sheen, classic spoked wheels, blank unbranded panels and no readable license plate, resting on a plain seamless neutral light-gray studio floor under soft even studio lighting, cinematic photorealistic texture, subtle 35mm film grain, high detail`
  - *Negative:* `rider, people, helmet, road, fog, night background, glowing headlights, modern sportbike, brand logo, readable license plate numbers, duplicate motorbikes, text, watermark, blurry`

### `prop_faded_portrait` — Tấm ảnh thờ ố vàng
- **Mô tả khóa cứng:** Khung ảnh thờ bằng gỗ nâu đen kiểu cũ phủ bụi mỏng và vết mốc trắng nhạt ở góc, bên trong lồng bức ảnh chân dung đen trắng ố vàng của một bà lão Việt Nam 70 tuổi gầy gò tóc bạc búi chặt mặc áo bà ba tối màu, ánh mắt tối nhìn thẳng không chớp với nụ cười mỏng đông cứng.
- **Reference Image Prompt (Isolated Studio Close-up):**
  - *Positive:* `Isolated studio reference close-up of a small antique dark-brown weathered wooden memorial picture frame lightly dusted with pale age patina and damp edge spots, holding a faded yellowed vintage black-and-white studio portrait photograph of a gaunt 70-year-old Vietnamese woman with silver-gray hair pulled back into a tight bun wearing a dark traditional ao ba ba blouse, staring straight forward with deep-set dark unblinking eyes and a faint still solemn expression, standing upright at a slight three-quarter angle on a plain neutral medium-gray matte studio surface, soft directional studio lighting highlighting aged wood grain and worn glass glare, cinematic photorealistic texture, subtle 35mm film grain, high detail`
  - *Negative:* `hands, fingers, shrine, incense sticks, smoke, altar, flowers, candles, gore, monster face, modern glossy frame, cluttered background, duplicate frames, text, watermark, blurry`
