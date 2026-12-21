# Cấu Hình AI Agent (`.agents`)

Thư mục `.agents/` ở gốc repository `video-studio` chứa cấu hình tùy biến AI agent cấp dự án, được đồng bộ qua Git để cả nhóm dùng chung.

Khi mở workspace, các agent hỗ trợ chuẩn `.agents/` sẽ tự động đọc [`skills.json`](./skills.json) và áp dụng cơ chế **progressive disclosure**: chỉ nạp trước `name` và `description` của từng skill, và chỉ đọc toàn bộ nội dung `SKILL.md` khi yêu cầu của người dùng thực sự cần đến skill đó.

## Cấu trúc thư mục

| File | Mục đích |
| --- | --- |
| [`skills.json`](./skills.json) | Manifest khai báo các thư mục chứa skill theo đường dẫn tương đối trong workspace. |
| [`README.md`](./README.md) | Tài liệu hướng dẫn cấu hình và danh sách skill đang hoạt động (file này). |

Cấu hình hiện tại trong [`skills.json`](./skills.json):

```json
{
  "entries": [
    {
      "path": "cong-pro-max/skills"
    }
  ]
}
```

> Mỗi đường dẫn trong `entries` được quét **một cấp thư mục con** để tìm file `<ten-skill>/SKILL.md`.

## Danh sách Skills đang hoạt động

Tất cả skill hiện có phục vụ quy trình tiền kỳ video AI 4 bước trong [`../cong-pro-max/FLOW.md`](../cong-pro-max/FLOW.md) và tuân theo hợp đồng dữ liệu tại [`../data-contract/README.md`](../data-contract/README.md) ([`../data-contract/video-handoff.schema.json`](../data-contract/video-handoff.schema.json)):

| Skill | Vai trò / Bước | Đầu ra chính | Câu lệnh kích hoạt ví dụ |
| --- | --- | --- | --- |
| [`video-pipeline-orchestrator`](../cong-pro-max/skills/video-pipeline-orchestrator/SKILL.md) | Điều phối trọn quy trình 4 bước (Gated / Auto mode), resume từ checkpoint, đóng gói & validate handoff cuối | `<project_id>.handoff.json` | *"chạy pipeline video"*, *"chạy full flow"*, *"đóng gói handoff"* |
| [`video-script-writer`](../cong-pro-max/skills/video-script-writer/SKILL.md) | Bước 1 — Viết kịch bản & danh sách scene/beat | `01_script.md`, `01_script.json` | *"viết kịch bản"*, *"tạo kịch bản video AI"* |
| [`video-character-designer`](../cong-pro-max/skills/video-character-designer/SKILL.md) | Bước 2a — Khóa tạo hình nhân vật & `reference_image_prompt` | `02_characters.md`, `02_characters.json` | *"tạo nhân vật từ kịch bản"*, *"khóa tạo hình nhân vật"* |
| [`video-location-prop-designer`](../cong-pro-max/skills/video-location-prop-designer/SKILL.md) | Bước 2b — Khóa bối cảnh, đạo cụ & `reference_image_prompt` | `02_locations_props.md`, `02_locations_props.json` | *"tạo địa điểm và props"*, *"khóa bối cảnh"* |
| [`video-shot-prompt-director`](../cong-pro-max/skills/video-shot-prompt-director/SKILL.md) | Bước 3 — Phân shot 4–8s, continuity, `image_prompt` tĩnh & `video_prompt` động | `03_shots.md`, `03_shots.json` | *"phân shot"*, *"tạo storyboard"*, *"tạo image prompt và video prompt"* |

## Cách sử dụng nhanh

### Chạy trọn quy trình (khuyên dùng)
Gọi `video-pipeline-orchestrator` kèm ý tưởng, thời lượng mục tiêu và tỉ lệ khung hình:

> *"Chạy pipeline video cho ý tưởng: [mô tả ngắn], thời lượng 45s, khung hình 9:16."*

- **Gated Mode (mặc định)**: agent sẽ tạm dừng để bạn duyệt sau **Bước 1** (`01_script.md`) và sau **Bước 2** (`02_characters.md`, `02_locations_props.md`) trước khi sinh prompt ở Bước 3 và đóng gói ở Bước 4.
- **Auto Mode**: thêm yêu cầu *"chạy hết luôn"* hoặc *"auto"* nếu muốn chạy liền mạch `[1] → [2] → [3] → [4]` không dừng giữa chừng.

### Chạy từng bước lẻ
Nhắc trực tiếp tên skill hoặc câu lệnh kích hoạt tương ứng trong bảng trên (ví dụ: *"chạy video-script-writer..."*, *"tạo nhân vật từ kịch bản..."*).

### Kiểm tra tiến độ & đóng gói bằng CLI
Chạy trực tiếp bằng Node.js từ gốc workspace (không cần `npm install`):

```bash
# Kiểm tra trạng thái checkpoint của một dự án
node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id> --status

# Đóng gói và validate thành file <project_id>.handoff.json
node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id>
```

## Mở rộng & Thêm Skill mới

### Thêm skill trong `cong-pro-max/skills/`
Tạo thư mục `cong-pro-max/skills/<ten-skill>/` chứa `SKILL.md` (có YAML frontmatter gồm `name` và `description`), kèm thư mục phụ `references/` hoặc `scripts/` nếu cần.

Không cần sửa [`skills.json`](./skills.json) vì `cong-pro-max/skills` đã được đăng ký sẵn (agent tự quét một cấp thư mục con).

### Đăng ký thư mục skill cho module mới
Nếu bổ sung skill ở thư mục khác (ví dụ `tienmanhpro/skills`), thêm một mục mới vào mảng `entries` trong [`skills.json`](./skills.json) bằng đường dẫn tương đối theo gốc workspace:

```json
{
  "entries": [
    {
      "path": "cong-pro-max/skills"
    },
    {
      "path": "tienmanhpro/skills"
    }
  ]
}
```

Mỗi entry hỗ trợ thêm các trường tùy chọn `include_only` và `exclude` (khớp chuỗi chính xác, không dùng regex/wildcard), và ở cấp gốc hỗ trợ `inherits` để kế thừa từ file cấu hình JSON khác.

## Quy ước làm việc nhóm

- Luôn dùng **đường dẫn tương đối theo gốc workspace** trong [`skills.json`](./skills.json); không dùng đường dẫn tuyệt đối gắn với máy cá nhân.
- Không lưu file đầu ra của dự án trong `.agents/`; sản phẩm và checkpoint của pipeline nằm ở `cong-pro-max/outputs/<project_id>/`.
- Mọi thay đổi ảnh hưởng đến cấu trúc JSON bàn giao phải tương thích với [`../data-contract/video-handoff.schema.json`](../data-contract/video-handoff.schema.json) và pass kiểm tra bằng [`../data-contract/validate.mjs`](../data-contract/validate.mjs).
