# Series Bibles (`cong-pro-max/series-bibles/`)

Thư mục này lưu các file **Series Bible** dùng chung cho nhiều tập (tùy chọn — Bước `0` trong [FLOW.md](../FLOW.md)).

## Quy ước đặt tên
- `<series_id>.bible.json` (ví dụ: `rainy_city.bible.json`)

## Nội dung khuyến nghị trong một Series Bible
- `style_bible`: phong cách hình ảnh, bảng màu, ánh sáng, ống kính cố định của cả series.
- `characters[]`: dàn nhân vật chính đã khóa `id` (`char_*`), `visual_description`, `appearance_tags`, `reference_image_prompt`, `voice_profile`.
- `locations[]`: các bối cảnh cố định xuất hiện lặp lại qua nhiều tập (`loc_*`).
- `props[]` *(tùy chọn)*: đạo cụ đặc trưng xuyên suốt series (`prop_*`).

Khi tạo tập mới, đưa file `series-bibles/<series_id>.bible.json` vào Bước `[1]` (`video-script-writer`) và Bước `[2]` (`video-character-designer`, `video-location-prop-designer`) để tái sử dụng nguyên ID cũ và đánh dấu `extensions.from_series_bible: true`.
