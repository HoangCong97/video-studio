// Selector các element trên Google Flow. Sửa ở đây khi web đổi.
self.SELECTORS = {
  // Tool 1
  openProjects: 'span.mat-focus-indicator',
  newProjectIcon: 'span.new-project-button-icon',

  // Tool 2: tạo nhân vật
  characterTab: 'button.filter-segment[aria-label="Nhân vật"]',
  addIcon: 'mat-icon.icon.fill',                       // lọc thêm theo text "add"
  promptBox: '.base-prompt-box',
  promptEditor: '.base-prompt-box .ProseMirror',
  generateBtn: '.base-prompt-box button[aria-label="Bắt đầu tạo"]',
  voiceBtn: 'button.voice-selector-empty-btn',         // xuất hiện khi nhân vật đã tạo xong
  voiceDialogTitle: '.header-title',                   // "Chọn giọng nói"
  voiceItem: 'button.asset-item[role="option"]',
  voiceItemTitle: '.asset-title',
  // Nút hoàn thành cuối (chưa có selector chính xác): tìm button theo text
  finishBtnText: /^(lưu|xong|hoàn tất|hoàn thành|tạo|done|save|create)$/i
};
self.FLOW_URL = 'https://flow.google.com/';
