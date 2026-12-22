# Character Bible (Bước 2a) — Quán Trà Đêm Dưới Gốc Đa

- **Dự án:** `proj_quan_tra_goc_da_001`
- **Schema:** `1.1.0` (`#/$defs/character`)
- **Ngôn ngữ Prompt:** `en`
- **Nguồn:** 0 nhân vật từ Series Bible / 3 nhân vật tạo mới

## Bảng tổng hợp nhân vật

| ID | Tên | Vai trò | `view_type` | Flow Voice | Nguồn |
| --- | --- | --- | --- | --- | --- |
| `char_nam` | Nam | `protagonist` | `character_sheet` | `Charon` | Tạo mới |
| `char_ba_lao` | Bà Lão Quán Trà | `supporting` | `character_sheet` | `Gacrux` | Tạo mới |
| `char_ong_tu` | Ông Tư | `supporting` | `character_sheet` | `Algenib` | Tạo mới |

> **Lưu ý:** Ảnh tham chiếu nhân vật luôn đặt trên nền studio xám sáng trung tính, đủ sáng, không cầm đạo cụ và không áp hiệu ứng bóng tối/ma mị. Mọi quy tắc phụ kiện mặc lặp lại (`wearable_policy`) đã được khóa ngay trong `extensions` của từng nhân vật để Bước 3 không bị nhảy trạng thái mũ/găng tay giữa các cảnh.

## Chính sách phụ kiện khóa cứng (`wearable_policy`)
- **`char_nam`:** Luôn đeo ba lô đen; **tay trần không găng** ở toàn bộ 4 cảnh; dùng **mũ bảo hiểm nửa đầu đen mờ (không kính chắn gió)** để tránh lỗi nhảy đóng/mở kính — đội có quai ở `sc_01` và `sc_03`, tháo ôm/giữ tay ở `sc_02`, cầm tay/để trên xe ở `sc_04`.
- **`char_ba_lao`:** Áo bà ba nâu gụ, quần lụa đen rủ dài chấm mắt cá, trâm gỗ cài búi tóc bạc, tay trần. Ảnh ref giữ dép vải chạm đất bình thường — **riêng shot kinh dị ống quần lơ lửng không chân (`sc_02_sh_08`) bắt buộc bỏ `char_ba_lao` khỏi `character_ids` và `reference_ids`** để tránh AI kéo nhầm dép từ sheet vào.
- **`char_ong_tu`:** Luôn đội mũ lưỡi trai kaki nâu bạc màu, tay trần không cầm nông cụ.

---

## `char_nam` — Nam (`protagonist`)

- **Mô tả ngoại hình khóa cứng:** Nam người Việt 27 tuổi, dáng cao vừa mảnh khảnh (~1m74), gương mặt góc cạnh hơi hốc hác mệt mỏi với đôi mắt đen cảnh giác, tóc đen cắt ngắn hơi rối tự nhiên. Mặc áo khoác gió vải dù khóa kéo màu xanh navy sẫm bên ngoài áo thun cổ tròn màu xám tro, quần jeans dáng gọn màu xám than tối, đi giày thể thao vải xám cũ và đeo ba lô vải bố đen trơn.
- **Appearance Tags:** `vietnamese man 27yo`, `lean medium-tall build`, `short tousled black hair`, `angular tired face`, `dark navy nylon windbreaker`, `heather gray crew-neck t-shirt`, `dark charcoal jeans`, `black fabric backpack`
- **Voice Profile:** Nam | `25-30` | `low, breathless, increasingly terrified` | `vi-VN` | `flow_voice_name: Charon`
- **Reference Image Prompt (`character_sheet`):**
  - *Positive:* `Character turnaround sheet of Nam, a 27-year-old Vietnamese man, medium-tall lean build, angular tired face with dark watchful eyes, short slightly tousled black hair, wearing a dark navy zip-up nylon windbreaker jacket over a heather-gray crew-neck t-shirt, dark charcoal slim jeans, worn slate-gray running sneakers, and a plain matte-black fabric backpack, showing front view, three-quarter view, and side profile aligned head-to-toe on a plain neutral light-gray studio background, soft even neutral studio lighting, identical face, hair, and outfit across all views, empty relaxed hands, natural skin texture, cinematic photorealistic Vietnamese drama aesthetic, subtle 35mm film grain, high detail`
  - *Negative:* `multiple different people, inconsistent outfit, missing backpack on back or side view, helmet, holding props or phone, fog or outdoor background, dramatic colored lighting, cropped head or feet, text, watermark, deformed hands, extra limbs, cartoon, anime`

---

## `char_ba_lao` — Bà Lão Quán Trà (`supporting`)

- **Mô tả ngoại hình khóa cứng:** Bà lão người Việt khoảng 70 tuổi, dáng nhỏ gầy khẳng khiu (~1m52), gương mặt tái nhợt nhiều nếp nhăn sâu, mái tóc bạc búi chặt gọn gàng sau gáy cài trâm gỗ sẫm, đôi mắt đen sâu thẳm nghiêm nghị ít chớp và đôi môi mỏng khép kín hơi trầm tĩnh. Mặc áo bà ba truyền thống tay dài màu nâu gụ cũ sờn cài nút dọc phía trước, quần lụa đen ống rộng rủ dài chấm mắt cá và đôi dép vải tối màu cũ (nền sheet đứng chân chạm đất; cảnh `sc_02_sh_08` bỏ `char_ba_lao` khỏi `reference_ids`).
- **Appearance Tags:** `elderly vietnamese woman 70yo`, `gaunt petite frame`, `tight silver hair bun with wooden pin`, `pale weathered wrinkled face`, `deep-set dark unblinking eyes`, `faded dark brown traditional ao ba ba`, `loose black silk trousers`
- **Voice Profile:** Nữ | `65-75` | `icy slow, softly raspy, hauntingly hollow whisper` | `vi-VN` | `flow_voice_name: Gacrux`
- **Reference Image Prompt (`character_sheet`):**
  - *Positive:* `Character turnaround sheet of an elderly Vietnamese woman around 70 years old, petite gaunt build, pale weathered wrinkled face with realistic elderly proportions, deep-set dark solemn eyes, thin lips set in a faint still expression, silver-gray hair pulled tightly back into a neat low bun secured with a dark carved wooden hairpin, wearing a faded dark mahogany-brown traditional Vietnamese ao ba ba button-front long-sleeve blouse, loose black silk trousers, and simple worn dark cloth slippers, standing grounded head-to-toe showing front view, three-quarter view, and side profile aligned cleanly on a plain neutral light-gray studio background, soft even neutral studio lighting, identical face, hair, and outfit across all views, empty relaxed thin weathered hands, natural skin texture, cinematic photorealistic aesthetic, subtle 35mm film grain, high detail`
  - *Negative:* `different people, inconsistent clothing, monster, zombie, ghost distortion, floating feet, gore, blood, holding teacup or oil lamp, dramatic dark shadow or fog background, tea stall background, cropped head or feet, text, watermark, deformed hands, extra limbs, cartoon, anime`

---

## `char_ong_tu` — Ông Tư (`supporting`)

- **Mô tả ngoại hình khóa cứng:** Người đàn ông nông thôn Việt Nam khoảng 58 tuổi, dáng chắc khỏe đậm người (~1m68), da rám nắng phong sương có nếp nhăn quanh mắt, tóc điểm muối tiêu cắt ngắn dưới chiếc mũ lưỡi trai vải kaki nâu bạc màu. Mặc áo sơ mi dài tay kẻ sọc nâu be sờn cổ xắn nhẹ tay áo, quần vải lao động màu xám đậm xắn gấu nhẹ và ủng cao su thấp tối màu dính bụi.
- **Appearance Tags:** `rural vietnamese man 58yo`, `sturdy weathered build`, `sun-tanned lined face`, `faded khaki baseball cap`, `short salt-and-pepper hair`, `worn brown plaid collared shirt`, `dark slate work trousers`
- **Voice Profile:** Nam | `55-62` | `urgent, gravelly, frightened and solemn` | `vi-VN` | `flow_voice_name: Algenib`
- **Reference Image Prompt (`character_sheet`):**
  - *Positive:* `Character turnaround sheet of a 58-year-old rural Vietnamese man, sturdy weather-beaten build, sun-tanned lined face with solemn weary eyes, short salt-and-pepper hair beneath a faded khaki-brown cotton baseball cap, wearing a worn brown-and-beige plaid collared long-sleeve shirt with cuffs slightly rolled, dark slate-gray work trousers lightly rolled at the ankles, and dusty dark low rubber sandals, showing front view, three-quarter view, and side profile aligned head-to-toe on a plain neutral light-gray studio background, soft even neutral studio lighting, identical face, cap, and outfit across all views, empty relaxed hands, natural skin texture, cinematic photorealistic aesthetic, subtle 35mm film grain, high detail`
  - *Negative:* `different people, inconsistent outfit, missing cap on any view, holding tools or props, countryside or outdoor background, dramatic colored lighting, cropped head or feet, text, watermark, deformed hands, extra limbs, cartoon, anime`
