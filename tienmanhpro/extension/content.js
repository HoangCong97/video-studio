// TODO: chọn selector thật trên Google Flow sau khi khảo sát DOM
chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m.type === 'ping') reply({ ok: true, url: location.href });
});
