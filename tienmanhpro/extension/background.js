chrome.runtime.onMessage.addListener((m) => { if (m.type === 'download') chrome.downloads.download({ url: m.url, filename: m.filename }); });
