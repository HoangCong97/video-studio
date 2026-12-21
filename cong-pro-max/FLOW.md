# Quy Trình Sản Xuất Tiền Kỳ Video AI (`cong-pro-max`)

Tài liệu này lưu lại luồng chuẩn 4 bước để tạo dữ liệu tiền kỳ video AI và bàn giao sang khâu sản xuất theo chuẩn [data-contract](../data-contract/video-handoff.schema.json).

## Sơ đồ tổng quan

```text
(Tùy chọn: Series Bible có sẵn)
        │
        ▼
[1] Kịch bản (Script / Scenes)      ← Chốt nội dung câu chuyện
        │
        ▼
[2] Nhân vật / Địa điểm / Props     ← Khóa tạo hình & ID + reference_image_prompt
        │
        ▼
[3] Phân Shot + Image/Video Prompt  ← Tham chiếu ngược lại ID từ bước [2]
        │
        ▼
[4] Validate & Xuất <project_id>.handoff.json  ← Bàn giao cho đồng nghiệp
```

> **Điều hành toàn bộ luồng bằng 1 skill duy nhất:** dùng **[video-pipeline-orchestrator](./skills/video-pipeline-orchestrator/SKILL.md)** để chạy trọn quy trình `[1] → [2] → [3] → [4]`, kiểm tra tiến độ (`--status`), chạy tiếp từ checkpoint dở dang và đóng gói tự động bằng script.

## Cấu trúc thư mục lưu trữ

```text
cong-pro-max/
├── FLOW.md
├── series-bibles/                       # (Tùy chọn) Series Bible dùng chung nhiều tập
│   └── <series_id>.bible.json
├── outputs/
│   ├── _template/                       # Khung thư mục mẫu 4 step
│   │   ├── step-1/
│   │   ├── step-2/
│   │   ├── step-3/
│   │   └── step-4/
│   └── <project_id>/                    # Đầu ra của từng dự án / tập
│       ├── step-1/                      # 01_script.md, 01_script.json
│       ├── step-2/                      # 02_characters.md/.json, 02_locations_props.md/.json
│       ├── step-3/                      # 03_shots.md, 03_shots.json
│       └── step-4/                      # <project_id>.handoff.json (file bàn giao cuối)
└── skills/                              # Các skill chạy từng bước & orchestrator
```

> Khởi tạo nhanh khung 4 bước cho dự án mới:
> ```bash
> node cong-pro-max/skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs cong-pro-max/outputs/<project_id> --init
> ```

## Chi tiết từng bước & file trung gian (Checkpoint)

Mỗi dự án/tập lưu riêng trong `cong-pro-max/outputs/<project_id>/`:

| Bước | Tên bước | Đầu vào | Đầu ra checkpoint | Skill / Công cụ |
| --- | --- | --- | --- | --- |
| **0 (Tùy chọn)** | **Series Bible** | Thông tin tổng thể series nhiều tập | `series-bibles/<series_id>.bible.json` (Style Bible, nhân vật chính & bối cảnh cố định) | Quản lý thủ công / tái sử dụng |
| **1** | **Kịch bản (Script / Scenes)** | Ý tưởng, thời lượng mục tiêu, tỉ lệ khung hình, tone/style (+ `series-bibles/<series_id>.bible.json` nếu có) | `step-1/01_script.md` (duyệt nội dung) + `step-1/01_script.json` (cấu trúc scene/beat/entity nháp) | [video-script-writer](./skills/video-script-writer/SKILL.md) |
| **2** | **Nhân vật / Địa điểm / Props** | `step-1/01_script.json` (+ `series-bibles/<series_id>.bible.json` nếu có) | `step-2/02_characters.md/.json` + `step-2/02_locations_props.md/.json` (khóa ngoại hình, ID và `reference_image_prompt`) | [video-character-designer](./skills/video-character-designer/SKILL.md), [video-location-prop-designer](./skills/video-location-prop-designer/SKILL.md) |
| **3** | **Phân Shot + Image/Video Prompt** | `step-1/01_script.json` + `step-2/02_characters.json` + `step-2/02_locations_props.json` | `step-3/03_shots.md` + `step-3/03_shots.json` (tách `beats` thành `shots` 4–8s, continuity, `image_prompt` tĩnh, `video_prompt` động, gắn `reference_ids`) | [video-shot-prompt-director](./skills/video-shot-prompt-director/SKILL.md) |
| **4** | **Validate & Xuất bàn giao** | `step-1/01_script.json` + `step-2/02_characters.json` + `step-2/02_locations_props.json` + `step-3/03_shots.json` | `step-4/<project_id>.handoff.json` (đạt chuẩn [video-handoff.schema.json](../data-contract/video-handoff.schema.json)) | [assemble_handoff.mjs](./skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs) + [validate.mjs](../data-contract/validate.mjs) |

## Hai chế độ vận hành

### 1. Video lẻ (Standalone)
Chạy tuần tự `[1] → [2] → [3] → [4]`: viết kịch bản trước, trích xuất toàn bộ nhân vật/địa điểm/props ở bước `[2]`, sau đó mới phân shot và sinh prompt ở bước `[3]`.

### 2. Series / AI Drama nhiều tập (Hybrid)
- Khởi tạo **1 lần** file `cong-pro-max/series-bibles/<series_id>.bible.json` (khóa `style_bible`, dàn `characters` chính và `locations` dùng lại xuyên suốt).
- Với mỗi tập mới:
  1. Đưa `series-bibles/<series_id>.bible.json` làm ngữ cảnh vào bước `[1]` — **tái sử dụng nguyên ID** đã có, đánh dấu `from_series_bible: true`.
  2. Ở bước `[2]`, chỉ bổ sung và khóa tạo hình cho nhân vật phụ / bối cảnh / đạo cụ **mới phát sinh** trong tập này.
  3. Ở bước `[3]`, sinh prompt cho từng shot dựa trên danh sách entity đầy đủ (cũ + mới).
  4. Ở bước `[4]`, đóng gói & validate toàn vẹn tham chiếu bằng [assemble_handoff.mjs](./skills/video-pipeline-orchestrator/scripts/assemble_handoff.mjs) + [validate.mjs](../data-contract/validate.mjs) rồi xuất `step-4/<project_id>.handoff.json` bàn giao cho đồng nghiệp.

## Quy tắc bắt buộc
- **Không** sinh `reference_image_prompt`, `image_prompt`, hoặc `video_prompt` ở bước `[1]`.
- **Không** sinh `image_prompt` / `video_prompt` ở bước `[3]` trước khi khóa ID và mô tả ngoại hình ở bước `[2]`.
- Mọi ID xuyên suốt pipeline đều tuân theo chuẩn của [data-contract](../data-contract/video-handoff.schema.json): `char_*`, `loc_*`, `prop_*`, `sc_01`, `sc_01_sh_01`.
- Chỉ gửi **1 file thành phẩm cuối cùng** (`step-4/<project_id>.handoff.json`) cho đồng nghiệp sau khi pass kiểm tra schema & tham chiếu ID.
