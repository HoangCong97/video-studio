# tienmanhpro - Tool crawl AI Drama

## Quy trình
1. Đồng nghiệp: kịch bản -> `project.json` (prompt ảnh, nhân vật, phân cảnh image-to-video).
2. Tôi (tool này): đọc JSON -> extension Chrome tự điền prompt trên Google Flow -> tải ảnh/video về, đặt tên theo ID.
3. Giai đoạn sau: gom extension thành app có giao diện điều khiển.

## Cấu trúc
- `schema/project.schema.json`, `schema/sample.project.json`: schema tạm (cần chốt với đồng nghiệp)
- `extension/`: Chrome extension MV3 (khung ban đầu)

## Chạy thử extension
chrome://extensions -> bật Developer mode -> Load unpacked -> chọn thư mục `extension`.
