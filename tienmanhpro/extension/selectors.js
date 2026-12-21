// Selector các element trên Google Flow. Sửa ở đây khi web đổi.
self.SELECTORS = {
  // Bước 1: click vào "dự án" (span rỗng nằm trong nút; sẽ click phần tử cha tương tác được)
  openProjects: 'span.mat-focus-indicator',
  // Bước 2: nút tạo dự án mới
  newProjectIcon: 'span.new-project-button-icon'
};
self.FLOW_URL = 'https://flow.google.com/';
