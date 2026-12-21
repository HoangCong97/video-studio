// Mở Flow, chờ content script sẵn sàng rồi gửi lệnh.
const FLOW_URL = 'https://flow.google.com/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sendWithRetry(tabId, msg, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await chrome.tabs.sendMessage(tabId, msg);
      if (r) return r;
    } catch (_) {}
    await sleep(1000);
  }
  throw new Error('Content script không phản hồi (đã đăng nhập Google chưa?)');
}

async function createProject() {
  const tab = await chrome.tabs.create({ url: FLOW_URL });
  await sleep(2000);
  return sendWithRetry(tab.id, { type: 'createProject' });
}

// Tool 2: mở URL dự án hiện tại (lưu bởi tool 1) và tạo nhân vật
async function createCharacters(characters) {
  const { currentProject } = await chrome.storage.local.get('currentProject');
  if (!currentProject) throw new Error('Chưa có dự án hiện tại. Hãy chạy tool 1 trước.');
  await chrome.storage.local.set({ tool2Status: { state: 'running', log: ['Mở ' + currentProject.url] } });
  const tab = await chrome.tabs.create({ url: currentProject.url });
  await sleep(3000);
  return sendWithRetry(tab.id, { type: 'createCharacters', characters });
}

chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m.type === 'download') chrome.downloads.download({ url: m.url, filename: m.filename });
  if (m.type === 'createProject') {
    createProject().then(reply, (e) => reply({ ok: false, error: e.message }));
    return true;
  }
  if (m.type === 'createCharacters') {
    createCharacters(m.characters).then(reply, (e) => reply({ ok: false, error: e.message }));
    return true;
  }
});
