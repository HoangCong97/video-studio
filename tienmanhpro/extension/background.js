// Mở Flow, chờ content script sẵn sàng rồi gửi lệnh tạo dự án.
const FLOW_URL = 'https://flow.google.com/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sendWithRetry(tabId, msg, tries = 30) {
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

chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m.type === 'download') chrome.downloads.download({ url: m.url, filename: m.filename });
  if (m.type === 'createProject') {
    createProject().then(reply, (e) => reply({ ok: false, error: e.message }));
    return true;
  }
});
