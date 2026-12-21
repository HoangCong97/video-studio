const cur = document.getElementById('cur'), out = document.getElementById('o');
function show(p) { if (p) { cur.textContent = p.url; cur.href = p.url; } }
chrome.storage.local.get('currentProject').then((r) => show(r.currentProject));
chrome.storage.onChanged.addListener((c) => c.currentProject && show(c.currentProject.newValue));

document.getElementById('new').onclick = async () => {
  out.textContent = 'Đang tạo dự án...';
  const r = await chrome.runtime.sendMessage({ type: 'createProject' });
  out.textContent = r && r.ok ? 'Xong!' : 'Lỗi: ' + (r && r.error);
};
