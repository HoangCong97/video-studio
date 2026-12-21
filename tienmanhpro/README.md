# tienmanhpro - Tool crawl AI Drama

## Quy trình
1. Đồng nghiệp: kịch bản -> `project.json` (prompt ảnh, nhân vật, phân cảnh image-to-video).
2. Tôi (tool này): đọc JSON -> extension Chrome tự điền prompt trên Google Flow -> tải ảnh/video về, đặt tên theo ID.
3. Giai đoạn sau: gom extension thành app có giao diện điều khiển.

## Cấu trúc
- Dữ liệu đầu vào: `../data-contract/*.handoff.json` (schema v1.0.0 của đồng nghiệp)
- `extension/`: Chrome extension MV3 (khung ban đầu)

## Chạy thử extension
chrome://extensions -> bật Developer mode -> Load unpacked -> chọn thư mục `extension`.


## Checklist tool
- [x] 1. Tạo dự án mới (mở flow.google.com -> click dự án -> click nút add -> lưu URL vào chrome.storage.local.currentProject)
- Selector nằm ở extension/selectors.js
- [~] 2. Tạo nhân vật (đọc characters[] từ JSON; chọn giọng theo voice_profile.flow_voice_name). File test: test/3chars.handoff.json
