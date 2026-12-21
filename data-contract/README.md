# Data Contract v1.0.0 — Bàn Giao Tiền Kỳ Video AI

Thư mục này định nghĩa **hợp đồng dữ liệu JSON (Data Contract)** làm đầu mối trao đổi giữa bước **Tiền kỳ AI** (kịch bản, nhân vật, bối cảnh, đạo cụ, image prompt, video prompt) và bước **Sản xuất phía sau** (tạo ảnh, tạo video I2V/T2V, TTS, âm thanh và dựng).

## Cấu trúc thư mục

| File | Mục đích |
| --- | --- |
| [video-handoff.schema.json](./video-handoff.schema.json) | Chuẩn JSON Schema (Draft 2020-12) mô tả đầy đủ kiểu dữ liệu, enum, regex ID và ràng buộc bắt buộc. |
| [template.handoff.json](./template.handoff.json) | Khung mẫu tối giản để điền dữ liệu hoặc làm mẫu sinh JSON từ LLM/code. |
| [example.handoff.json](./example.handoff.json) | Ví dụ thực tế hoàn chỉnh (*Cuộc Hẹn Dưới Mưa* — 2 cảnh, 3 shot, 15 giây). |
| [validate.mjs](./validate.mjs) | Script kiểm tra (không cần cài package ngoài) cả schema lẫn toàn vẹn tham chiếu ID. |

## Nguyên tắc thiết kế

1. **Chuẩn hóa theo Entity-Reference ID**:
   - Nhân vật: `char_<tên>` (ví dụ: `char_minh`)
   - Bối cảnh: `loc_<tên>` (ví dụ: `loc_cafe_rain`)
   - Đạo cụ: `prop_<tên>` (ví dụ: `prop_old_letter`)
   - Cảnh: `sc_01`, `sc_02`...
   - Shot: `sc_01_sh_01`, `sc_01_sh_02`...
   - Mọi ID dùng trong `scenes` / `shots` đều phải tồn tại trong danh sách gốc để dễ tự động map ảnh tham chiếu (reference image).
2. **Tách riêng `image_prompt` (tĩnh) và `video_prompt` (động)**:
   - `image_prompt`: mô tả keyframe/khung hình đầu (cỡ cảnh, góc máy, bố cục, ánh sáng, `reference_ids`).
   - `video_prompt`: mô tả chuyển động (hành động, chuyển động camera, cường độ chuyển động, transition).
3. **Quy ước ngôn ngữ**:
   - `project.language` (mặc định `"vi"`): dùng cho `title`, `logline`, `action_summary`, `narration.text`, `dialogue[].text`, `summary`.
   - `project.prompt_language` (mặc định `"en"`): dùng cho `reference_image_prompt`, `image_prompt.positive/negative`, `video_prompt.motion_prompt/negative`.
4. **Mở rộng an toàn bằng `extensions`**:
   - Các object chính đều có trường tùy chọn `extensions` cho tham số riêng của từng team/model (ví dụ: `seed`, `cfg_scale`, `model_name`, `lora`) mà không phá vỡ contract chung.
5. **Quản lý phiên bản (SemVer)**:
   - Dùng `schema_version` theo chuẩn `MAJOR.MINOR.PATCH` (hiện tại: `"1.0.0"`). Thêm trường optional sẽ tăng `MINOR`; đổi tên/xóa trường hoặc đổi kiểu dữ liệu bắt buộc sẽ tăng `MAJOR`.

## Tóm tắt các khối dữ liệu chính

| Khối | Bắt buộc | Trường quan trọng |
| --- | --- | --- |
| Root | Có | `schema_version`, `project`, `characters`, `locations`, `scenes` (tùy chọn: `$schema`, `props`, `extensions`) |
| `project` | Có | `id`, `title`, `language`, `prompt_language`, `aspect_ratio`, `target_duration_sec`, `style_bible` |
| `characters[]` | Có | `id`, `name`, `role`, `visual_description`, `reference_image_prompt` (tùy chọn: `appearance_tags`, `voice_profile`) |
| `locations[]` | Có | `id`, `name`, `visual_description`, `reference_image_prompt` (tùy chọn: `time_of_day`, `atmosphere`) |
| `props[]` | Không | `id`, `name`, `visual_description`, `reference_image_prompt` |
| `scenes[]` | Có (≥ 1) | `scene_id`, `order`, `title`, `location_id`, `summary`, `shots[]` |
| `shots[]` | Có (≥ 1) | `shot_id`, `order`, `duration_sec`, `character_ids`, `action_summary`, `image_prompt`, `video_prompt` (tùy chọn: `prop_ids`, `narration`, `dialogue`, `audio_cues`) |

## Cách kiểm tra nhanh & dùng trong IDE

- **Tự động gợi ý & bắt lỗi trong VS Code**: giữ dòng `"$schema": "./video-handoff.schema.json"` ở đầu file JSON.
- **Chạy validator bằng Node.js** (không cần `npm install`):

```bash
cd data-contract
node validate.mjs template.handoff.json example.handoff.json
```

`validate.mjs` sẽ kiểm tra:
1. Cú pháp JSON và toàn bộ ràng buộc trong [video-handoff.schema.json](./video-handoff.schema.json) (trường bắt buộc, kiểu dữ liệu, enum, regex ID, trường lạ ngoài `extensions`).
2. Toàn vẹn tham chiếu ID (không trùng ID, `location_id`, `character_ids`, `prop_ids`, `narration.speaker_id`, `dialogue[].character_id`, `image_prompt.reference_ids`).
3. Cảnh báo (không fail) nếu tổng thời lượng các shot lệch > 20% so với `project.target_duration_sec`.

## Checklist cần đồng nghiệp review & chốt

- [ ] **Pipeline & model đầu nhận**: Khâu sau chạy **Text-to-Image → Image-to-Video** hay **Text-to-Video** trực tiếp? Dự kiến dùng model nào (Flux, Midjourney, Imagen, Veo, Kling, Runway...)?
- [ ] **Ảnh tham chiếu (Reference)**: Có cần `reference_image_prompt` cho đủ cả 3 nhóm (`characters`, `locations`, `props`) không? Kiểu `view_type` của nhân vật nên ưu tiên `character_sheet`, `portrait` hay `full_body`?
- [ ] **Giới hạn thời lượng shot**: `duration_sec` hiện để `1–60s` (khuyến nghị `4–8s`). Model video của bạn nhận các mốc thời lượng cố định nào (ví dụ: 4s/5s/8s/10s)?
- [ ] **Âm thanh & TTS**: Cấu trúc `narration`, `dialogue[]`, `voice_profile` và `audio_cues` đã đủ để nối sang bước TTS/âm thanh chưa? Có cần thêm timestamp hoặc tốc độ đọc không?
- [ ] **Ngôn ngữ prompt**: Xác nhận xuất prompt ảnh/video bằng **tiếng Anh** (`prompt_language: "en"`) và kịch bản/thoại bằng **tiếng Việt** (`language: "vi"`).
- [ ] **Trường còn thiếu hoặc dư thừa**: Pipeline đầu nhận có cần thêm trường cố định nào (ví dụ: `style_ref`, `first_frame_notes`, `last_frame_prompt`, `aspect_ratio` riêng từng shot) hay muốn đưa vào `extensions`?
