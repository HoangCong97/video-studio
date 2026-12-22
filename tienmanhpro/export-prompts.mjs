// Xuất toàn bộ prompt từ handoff JSON thành file markdown để copy/dán nhanh.
// Dùng: node export-prompts.mjs <handoff.json> <out.md>
import fs from 'node:fs';
const [src, out] = process.argv.slice(2);
const h = JSON.parse(fs.readFileSync(src, 'utf8'));
const L = [];
const blk = (label, t) => { if (t) L.push(`**${label}**`, '```', t, '```', ''); };
const ref = (title, id, r, extra = '') => {
  L.push(`### ${title} — \`${id}\`${extra}`, '');
  blk('Positive', r.positive); blk('Negative', r.negative);
};
L.push(`# Prompt dán nhanh — ${h.project.title} (\`${h.project.id}\`)`, '',
  `Tỉ lệ ${h.project.aspect_ratio}, ${h.project.fps} fps. Style: ${h.project.style_bible.visual_style}`, '',
  `Negative toàn cục: \`${h.project.style_bible.negative_prompt_global}\``, '');
L.push('## 1. Nhân vật', '');
for (const c of h.characters) ref(c.name, c.id, c.reference_image_prompt, ` (giọng: ${c.voice_profile?.flow_voice_name || '-'})`);
L.push('## 2. Bối cảnh', '');
for (const x of h.locations) ref(x.name, x.id, x.reference_image_prompt);
L.push('## 3. Đạo cụ', '');
for (const x of h.props || []) ref(x.name, x.id, x.reference_image_prompt);
L.push('## 4. Shot', '');
for (const s of h.scenes) {
  L.push(`### Cảnh \`${s.scene_id}\` — ${s.title}`, '');
  for (const sh of s.shots) {
    L.push(`#### \`${sh.shot_id}\` (${sh.duration_sec}s)`, '', `*${sh.action_summary}*`, '',
      `Ảnh tham chiếu cần đính kèm: ${sh.image_prompt.reference_ids.map((i) => '`' + i + '`').join(', ')}`, '');
    blk('Image prompt', sh.image_prompt.positive); blk('Image negative', sh.image_prompt.negative);
    blk('Video prompt', sh.video_prompt.motion_prompt); blk('Video negative', sh.video_prompt.negative);
    const d = (sh.dialogue || []).map((x) => `${x.character_id}: ${x.text}`);
    if (sh.narration?.text) d.unshift(`Lời dẫn (${sh.narration.speaker_id}): ${sh.narration.text}`);
    if (d.length) L.push('**Thoại/lời dẫn:** ' + d.join(' | '), '');
  }
}
fs.writeFileSync(out, L.join('\n'), 'utf8');
console.log('OK', out, L.length, 'dòng');
