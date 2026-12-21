document.getElementById('f').onchange = async (e) => {
  const p = JSON.parse(await e.target.files[0].text());
  await chrome.storage.local.set({ project: p });
  document.getElementById('o').textContent = `Loaded: ${p.title} (${p.scenes.length} scenes)`;
};
