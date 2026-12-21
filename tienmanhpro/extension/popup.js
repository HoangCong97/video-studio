const cur = document.getElementById('cur'), out = document.getElementById('o'), info = document.getElementById('info');
function show(p) { if (p) { cur.textContent = p.url; cur.href = p.url; } }
function showStatus(s) { if (s) out.textContent = `[${s.state}]\n` + s.log.join('\n'); }
function showHandoff(h) { if (h) info.textContent = `JSON: ${h.project.title} - ${h.characters.length} nhân vật`; }

chrome.storage.local.get(['currentProject', 'tool2Status', 'handoff']).then((r) => {
  show(r.currentProject); showStatus(r.tool2Status); showHandoff(r.handoff);
});
chrome.storage.onChanged.addListener((c) => {
  if (c.currentProject) show(c.currentProject.newValue);
  if (c.tool2Status) showStatus(c.tool2Status.newValue);
});

document.getElementById('new').onclick = async () => {
  out.textContent = 'Đang tạo dự án...';
  const r = await chrome.runtime.sendMessage({ type: 'createProject' });
  out.textContent = r && r.ok ? 'Xong!' : 'Lỗi: ' + (r && r.error);
};

document.getElementById('f').onchange = async (e) => {
  const h = JSON.parse(await e.target.files[0].text());
  await chrome.storage.local.set({ handoff: h });
  showHandoff(h);
};

document.getElementById('chars').onclick = async () => {
  const { handoff } = await chrome.storage.local.get('handoff');
  if (!handoff) { out.textContent = 'Hãy chọn file JSON trước'; return; }
  out.textContent = 'Đang khởi động...';
  const r = await chrome.runtime.sendMessage({ type: 'createCharacters', characters: handoff.characters });
  if (!r || !r.ok) out.textContent = 'Lỗi: ' + (r && r.error);
};
