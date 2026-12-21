// Tool 2: tạo nhân vật từ JSON handoff trong dự án hiện tại.
// Trạng thái ghi vào chrome.storage.local.tool2Status để popup hiển thị.
const log = [];
async function status(state, msg) {
  log.push(`${new Date().toLocaleTimeString()} ${msg}`);
  console.log('[tool2]', msg);
  await chrome.storage.local.set({ tool2Status: { state, log: log.slice(-30) } });
}

const visible = (el) => el && el.getClientRects().length > 0;

async function waitForFn(fn, timeout = 20000, what = '') {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    const r = fn();
    if (r) return r;
    await sleep(300);
  }
  throw new Error('Hết thời gian chờ: ' + what);
}

function setText(el, text) {
  el.focus();
  if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
    const proto = el.tagName === 'INPUT' ? HTMLInputElement : HTMLTextAreaElement;
    Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, text);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  document.execCommand('selectAll', false);
  document.execCommand('delete', false);
  document.execCommand('insertText', false, text);
}

function addButton() {
  const icons = [...document.querySelectorAll(SELECTORS.addIcon)].filter(
    (i) => i.textContent.trim() === 'add' && visible(i));
  return icons[0];
}

async function pickVoice(voiceName) {
  clickEl(await waitForFn(() => visible(document.querySelector(SELECTORS.voiceBtn)) && document.querySelector(SELECTORS.voiceBtn), 20000, 'nút Chọn giọng nói'));
  const title = await waitForFn(() => [...document.querySelectorAll(SELECTORS.voiceDialogTitle)]
    .find((h) => /chọn giọng nói/i.test(h.textContent)), 15000, 'hộp thoại Chọn giọng nói');

  // Ô nhập tên giọng nằm cùng khối với tiêu đề
  let root = title;
  let input = null;
  for (let i = 0; i < 6 && root && !input; i++) {
    root = root.parentElement;
    input = root && root.querySelector('input, textarea, [contenteditable="true"]');
  }
  if (!input) throw new Error('Không thấy ô nhập tên giọng nói');
  setText(input, voiceName);
  await sleep(1200);

  const items = await waitForFn(() => {
    const l = [...root.querySelectorAll(SELECTORS.voiceItem)].filter(visible);
    return l.length ? l : null;
  }, 10000, 'danh sách giọng nói');
  // luôn click phần tử đầu tiên của danh sách
  const first = items[0];
  const got = (first.querySelector(SELECTORS.voiceItemTitle) || {}).textContent;
  if (got && got.trim().toLowerCase() !== voiceName.toLowerCase()) {
    await status('running', `Cảnh báo: item đầu là "${got.trim()}" khác "${voiceName}"`);
  }
  first.click();
  await sleep(800);
}

async function finish() {
  const btn = await waitForFn(() => [...document.querySelectorAll('button')].find(
    (b) => visible(b) && !b.disabled && SELECTORS.finishBtnText.test(b.textContent.trim())), 10000, 'nút hoàn thành');
  btn.click();
  await sleep(1500);
}

async function createCharacter(c, idx, total) {
  const prompt = c.reference_image_prompt && c.reference_image_prompt.positive;
  if (!prompt) throw new Error(`${c.id}: thiếu reference_image_prompt.positive`);
  const vp = c.voice_profile || {};
  const voice = vp.flow_voice_name || vp.voice_id_hint;

  await status('running', `[${idx}/${total}] ${c.id}: mở tab Nhân vật`);
  const tab = await waitForFn(() => document.querySelector(SELECTORS.characterTab), 30000, 'tab Nhân vật');
  if (tab.getAttribute('aria-pressed') !== 'true') tab.click();
  await sleep(1000);

  await status('running', `${c.id}: bấm tạo nhân vật mới`);
  clickEl(await waitForFn(addButton, 15000, 'nút thêm nhân vật'));
  await sleep(1000);

  await status('running', `${c.id}: nhập prompt`);
  const box = await waitForFn(() => document.querySelector(SELECTORS.promptBox), 15000, 'ô prompt');
  box.click();
  const editor = await waitForFn(() => document.querySelector(SELECTORS.promptEditor), 10000, 'editor prompt');
  setText(editor, prompt);
  await sleep(800);

  const gen = await waitForFn(() => {
    const b = document.querySelector(SELECTORS.generateBtn);
    return b && !b.disabled && b;
  }, 10000, 'nút Bắt đầu tạo');
  gen.click();
  await status('running', `${c.id}: đang tạo nhân vật, chờ hoàn tất...`);

  if (voice) {
    await pickVoice(voice);   // chờ nút giọng nói xuất hiện = nhân vật đã tạo xong
    await status('running', `${c.id}: đã chọn giọng ${voice}`);
  } else {
    await status('running', `${c.id}: JSON không có flow_voice_name, bỏ qua chọn giọng`);
  }
  await finish();
  await status('running', `${c.id}: hoàn thành`);
}

async function runTool2(characters) {
  try {
    for (let i = 0; i < characters.length; i++) {
      await createCharacter(characters[i], i + 1, characters.length);
      await sleep(2000);
    }
    await status('done', `Xong ${characters.length} nhân vật`);
  } catch (e) {
    await status('error', 'Lỗi: ' + e.message);
  }
}

chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m.type === 'createCharacters') {
    log.length = 0;
    runTool2(m.characters);
    reply({ ok: true, started: true });
  }
});
