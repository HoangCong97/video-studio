// Bước 1-3: tạo dự án mới trên Flow và lưu URL dự án hiện tại.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(selector, timeout = 20000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    const el = document.querySelector(selector);
    if (el) return el;
    await sleep(300);
  }
  throw new Error('Không tìm thấy element: ' + selector);
}

function clickEl(el) {
  const target = el.closest('button, a, [role="button"]') || el;
  target.click();
}

async function createNewProject() {
  const startUrl = location.href;

  // Bước 1: click vào dự án
  clickEl(await waitFor(SELECTORS.openProjects));
  await sleep(800);

  // Bước 2: click nút tạo dự án mới
  clickEl(await waitFor(SELECTORS.newProjectIcon));

  // Bước 3: chờ URL đổi (đã vào dự án mới) rồi lưu làm dự án của phiên hiện tại
  const t0 = Date.now();
  while (location.href === startUrl && Date.now() - t0 < 30000) await sleep(300);
  if (location.href === startUrl) throw new Error('URL không đổi sau khi tạo dự án');
  await sleep(1000);

  const currentProject = { url: location.href, createdAt: new Date().toISOString() };
  await chrome.storage.local.set({ currentProject });
  return currentProject;
}

chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m.type === 'ping') reply({ ok: true, url: location.href });
  if (m.type === 'createProject') {
    createNewProject().then((p) => reply({ ok: true, project: p }), (e) => reply({ ok: false, error: e.message }));
    return true;
  }
});
