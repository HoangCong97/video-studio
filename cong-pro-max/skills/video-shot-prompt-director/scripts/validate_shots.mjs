#!/usr/bin/env node
/**
 * Zero-dependency validator for Stage 3 shot & prompt output (03_shots.json).
 * Usage:
 *   node validate_shots.mjs <03_shots.json> [--script <01_script.json>] [--characters <02_characters.json>] [--world <02_locations_props.json>] [--storyboard <03_shots.md>]
 *
 * Validates:
 *   1. Root envelope (schema_version, stage: "03_shots", project_id, prompt_language, target_duration_sec, scenes[])
 *   2. Direct verbatim validation against data-contract/video-handoff.schema.json (#/$defs/scene & #/$defs/shot)
 *   3. Structural & ID integrity (unique IDs, sequential order, shot_id prefix matching scene_id, source_beat_id format)
 *   4. Cross-stage referential integrity (--script, --characters, --world) & split-aware dialogue/narration conservation
 *   5. Cinematography, timing, continuity, SFX sync, storyboard completeness & prompt quality warnings
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTRACT_SCHEMA_PATH = path.resolve(
  __dirname,
  "../../../../data-contract/video-handoff.schema.json"
);

const PATTERNS = {
  semver: /^\d+\.\d+\.\d+$/,
  projectId: /^[a-z0-9_-]+$/,
  beatId: /^sc_[0-9]{2,3}_bt_[0-9]{2,3}$/,
  staticConflict:
    /\b(handheld|pan\s+(left|right)|panning|dolly|tracking\s+shot|orbit|zoom\s+(in|out)|zooming|tilt\s+(up|down)|tilting|crane)\b/i,
  bareHands: /\bbare\s+(hands?|fingers?|fingertips?)\b/i,
  gloves: /\bgloves?\b|\bgloved\b/i,
  dirLTR: /\bleft-to-right\b/i,
  dirRTL: /\bright-to-left\b/i,
  anyDirCue:
    /\b(left-to-right|right-to-left|screen-left|screen-right|facing\s+(left|right)|looking\s+(left|right)|toward\s+(the\s+)?(left|right)|lower-left|lower-right|upper-left|upper-right)\b/i,
};

const ALLOWED_ROOT_KEYS = new Set([
  "schema_version",
  "stage",
  "project_id",
  "prompt_language",
  "target_duration_sec",
  "scenes",
  "extensions",
]);

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(path.resolve(process.cwd(), filePath), "utf8"));
}

function loadContractSchema() {
  return JSON.parse(fs.readFileSync(CONTRACT_SCHEMA_PATH, "utf8"));
}

function resolveRef(rootSchema, ref) {
  if (!ref.startsWith("#/")) {
    throw new Error(`Unsupported $ref: ${ref}`);
  }
  const parts = ref.slice(2).split("/");
  let current = rootSchema;
  for (const part of parts) {
    if (current == null || !(part in current)) {
      throw new Error(`Cannot resolve $ref: ${ref}`);
    }
    current = current[part];
  }
  return current;
}

function matchesType(value, typeName) {
  switch (typeName) {
    case "object":
      return typeof value === "object" && value !== null && !Array.isArray(value);
    case "array":
      return Array.isArray(value);
    case "string":
      return typeof value === "string";
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    default:
      return false;
  }
}

function validateAgainstSchema(value, schema, rootSchema, jsonPath, errors) {
  if (schema.$ref) {
    validateAgainstSchema(
      value,
      resolveRef(rootSchema, schema.$ref),
      rootSchema,
      jsonPath,
      errors
    );
    return;
  }

  if (schema.anyOf) {
    const nullBranch = schema.anyOf.find((b) => b.type === "null");
    const nonNullBranches = schema.anyOf.filter((b) => b.type !== "null");
    if (nullBranch && nonNullBranches.length === 1) {
      if (value === null) return;
      validateAgainstSchema(value, nonNullBranches[0], rootSchema, jsonPath, errors);
      return;
    }
    const passed = schema.anyOf.some((branch) => {
      const branchErrors = [];
      validateAgainstSchema(value, branch, rootSchema, jsonPath, branchErrors);
      return branchErrors.length === 0;
    });
    if (!passed) {
      errors.push(`${jsonPath}: không khớp với kiểu hợp lệ nào (anyOf)`);
    }
    return;
  }

  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!allowed.some((t) => matchesType(value, t))) {
      const actual =
        value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
      errors.push(
        `${jsonPath}: sai kiểu dữ liệu (nhận "${actual}", cần ${allowed.join(" | ")})`
      );
      return;
    }
  }

  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(
      `${jsonPath}: giá trị "${String(value)}" không hợp lệ (chỉ chấp nhận: ${schema.enum.join(", ")})`
    );
  }

  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${jsonPath}: độ dài tối thiểu là ${schema.minLength}`);
    }
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${jsonPath}: "${value}" không khớp pattern ${schema.pattern}`);
    }
  }

  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum) {
      errors.push(`${jsonPath}: giá trị ${value} nhỏ hơn mức tối thiểu (${schema.minimum})`);
    }
    if (schema.maximum !== undefined && value > schema.maximum) {
      errors.push(`${jsonPath}: giá trị ${value} lớn hơn mức tối đa (${schema.maximum})`);
    }
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${jsonPath}: cần tối thiểu ${schema.minItems} phần tử`);
    }
    if (schema.uniqueItems) {
      const seen = new Set();
      for (let i = 0; i < value.length; i++) {
        const key = JSON.stringify(value[i]);
        if (seen.has(key)) {
          errors.push(`${jsonPath}[${i}]: phần tử bị trùng lặp (${key})`);
        }
        seen.add(key);
      }
    }
    if (schema.items) {
      for (let i = 0; i < value.length; i++) {
        validateAgainstSchema(
          value[i],
          schema.items,
          rootSchema,
          `${jsonPath}[${i}]`,
          errors
        );
      }
    }
  }

  if (matchesType(value, "object")) {
    const props = schema.properties ?? {};
    if (schema.required) {
      for (const reqKey of schema.required) {
        if (!(reqKey in value)) {
          errors.push(`${jsonPath}: thiếu trường bắt buộc "${reqKey}"`);
        }
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!(key in props)) {
          errors.push(
            `${jsonPath}.${key}: trường không được phép trong video-handoff.schema.json (đặt metadata riêng vào "extensions")`
          );
        }
      }
    }
    for (const [key, propSchema] of Object.entries(props)) {
      if (key in value) {
        validateAgainstSchema(
          value[key],
          propSchema,
          rootSchema,
          `${jsonPath}.${key}`,
          errors
        );
      }
    }
  }
}

function normText(s) {
  if (typeof s !== "string") return "";
  return s.replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase();
}

function countWords(s) {
  const n = normText(s);
  return n ? n.split(/\s+/).length : 0;
}

function parseArgs(argv) {
  let targetFile = null;
  let scriptFile = null;
  let charsFile = null;
  let worldFile = null;
  let storyboardFile = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--script") {
      if (i + 1 >= argv.length) throw new Error("Thiếu giá trị cho --script");
      scriptFile = argv[++i];
    } else if (arg === "--characters") {
      if (i + 1 >= argv.length) throw new Error("Thiếu giá trị cho --characters");
      charsFile = argv[++i];
    } else if (arg === "--world") {
      if (i + 1 >= argv.length) throw new Error("Thiếu giá trị cho --world");
      worldFile = argv[++i];
    } else if (arg === "--storyboard") {
      if (i + 1 >= argv.length) throw new Error("Thiếu giá trị cho --storyboard");
      storyboardFile = argv[++i];
    } else if (!arg.startsWith("--") && !targetFile) {
      targetFile = arg;
    } else {
      throw new Error(`Tham số không hợp lệ: ${arg}`);
    }
  }

  return { targetFile, scriptFile, charsFile, worldFile, storyboardFile };
}

function checkSpeechConservation(scriptScene, shotScene, warnings) {
  const sp = `Scene ${scriptScene.scene_id}`;
  const scriptNarrs = [];
  const scriptDialogs = [];

  for (const beat of scriptScene.beats ?? []) {
    if (typeof beat?.narration?.text === "string" && normText(beat.narration.text)) {
      scriptNarrs.push(normText(beat.narration.text));
    }
    for (const d of beat?.dialogue ?? []) {
      if (typeof d?.text === "string" && normText(d.text)) {
        scriptDialogs.push({ charId: d.character_id, text: normText(d.text) });
      }
    }
  }

  const shotNarrs = [];
  const shotDialogs = [];
  const shotDialogsByChar = new Map();

  for (const sh of shotScene.shots ?? []) {
    if (typeof sh?.narration?.text === "string" && normText(sh.narration.text)) {
      shotNarrs.push(normText(sh.narration.text));
    }
    for (const d of sh?.dialogue ?? []) {
      if (typeof d?.text === "string" && normText(d.text)) {
        const nt = normText(d.text);
        shotDialogs.push({ charId: d.character_id, text: nt });
        if (!shotDialogsByChar.has(d.character_id)) {
          shotDialogsByChar.set(d.character_id, []);
        }
        shotDialogsByChar.get(d.character_id).push(nt);
      }
    }
  }

  const joinedShotNarr = shotNarrs.join(" ");
  const shotNarrCounts = new Map();
  for (const t of shotNarrs) shotNarrCounts.set(t, (shotNarrCounts.get(t) ?? 0) + 1);
  const scriptNarrCounts = new Map();
  for (const t of scriptNarrs) scriptNarrCounts.set(t, (scriptNarrCounts.get(t) ?? 0) + 1);

  for (const t of scriptNarrs) {
    if (!shotNarrCounts.has(t) && !joinedShotNarr.includes(t)) {
      warnings.push(`${sp}: lời narration trong script chưa xuất hiện đủ ở các shot ("${t.slice(0, 60)}")`);
    }
  }
  for (const [t, cnt] of shotNarrCounts.entries()) {
    const allowed = scriptNarrCounts.get(t) ?? 0;
    if (cnt > 1 && cnt > allowed) {
      warnings.push(`${sp}: lời narration bị lặp lại ${cnt} lần trong các shot ("${t.slice(0, 60)}")`);
    }
  }

  const shotDlgCounts = new Map();
  for (const d of shotDialogs) {
    const k = `${d.charId}::${d.text}`;
    shotDlgCounts.set(k, (shotDlgCounts.get(k) ?? 0) + 1);
  }
  const scriptDlgCounts = new Map();
  for (const d of scriptDialogs) {
    const k = `${d.charId}::${d.text}`;
    scriptDlgCounts.set(k, (scriptDlgCounts.get(k) ?? 0) + 1);
  }

  for (const d of scriptDialogs) {
    const k = `${d.charId}::${d.text}`;
    const joinedChar = (shotDialogsByChar.get(d.charId) ?? []).join(" ");
    if (!shotDlgCounts.has(k) && !joinedChar.includes(d.text)) {
      warnings.push(`${sp}: thoại của ${d.charId} chưa xuất hiện đủ ở các shot ("${d.text.slice(0, 60)}")`);
    }
  }
  for (const [k, cnt] of shotDlgCounts.entries()) {
    const allowed = scriptDlgCounts.get(k) ?? 0;
    if (cnt > 1 && cnt > allowed) {
      const [cid, txt] = k.split("::");
      warnings.push(`${sp}: thoại của ${cid} bị lặp lại ${cnt} lần trong các shot ("${txt.slice(0, 60)}")`);
    }
  }
}

function checkStoryboardCompleteness(storyboardText, seenShotIds, doc, warnings) {
  let missingIds = 0;
  let missingPrompts = 0;
  for (const sid of seenShotIds) {
    if (!storyboardText.includes(sid)) {
      missingIds++;
      warnings.push(`Storyboard (.md): thiếu shot_id "${sid}"`);
    }
  }
  for (const scene of doc.scenes ?? []) {
    for (const shot of scene.shots ?? []) {
      const imgPrefix = (shot.image_prompt?.positive ?? "").trim().slice(0, 48);
      const vidPrefix = (shot.video_prompt?.motion_prompt ?? "").trim().slice(0, 40);
      const hasImg = imgPrefix.length > 0 && storyboardText.includes(imgPrefix);
      const hasVid = vidPrefix.length > 0 && storyboardText.includes(vidPrefix);
      if (!hasImg || !hasVid) {
        missingPrompts++;
      }
    }
  }
  if (missingPrompts > 0) {
    warnings.push(
      `Storyboard (.md): ${missingPrompts}/${seenShotIds.size} shot thiếu nội dung image_prompt/video_prompt nguyên văn (tránh rút gọn thành 1 dòng)`
    );
  }
  return missingIds === 0 && missingPrompts === 0;
}

function validateShotsDoc(doc, contractSchema, { scriptDoc, charsDoc, worldDoc, storyboardText }) {
  const errors = [];
  const warnings = [];

  if (!matchesType(doc, "object")) {
    return { ok: false, errors: ["$: root phải là JSON object"], warnings, stats: null };
  }

  // Root envelope
  if (typeof doc.schema_version !== "string" || !PATTERNS.semver.test(doc.schema_version)) {
    errors.push(`$.schema_version: phải theo chuẩn SemVer (nhận "${String(doc.schema_version)}")`);
  }
  if (doc.stage !== "03_shots") {
    errors.push(`$.stage: phải là "03_shots" (nhận "${String(doc.stage)}")`);
  }
  if (typeof doc.project_id !== "string" || !PATTERNS.projectId.test(doc.project_id)) {
    errors.push(`$.project_id: "${String(doc.project_id)}" không khớp pattern ${PATTERNS.projectId}`);
  }
  if (typeof doc.prompt_language !== "string" || doc.prompt_language.length < 2) {
    errors.push('$.prompt_language: phải là mã ngôn ngữ hợp lệ (ví dụ: "en")');
  }
  if (
    typeof doc.target_duration_sec !== "number" ||
    !Number.isFinite(doc.target_duration_sec) ||
    doc.target_duration_sec < 1
  ) {
    errors.push("$.target_duration_sec: phải là số >= 1");
  }
  if (doc.extensions !== undefined && !matchesType(doc.extensions, "object")) {
    errors.push("$.extensions: phải là object");
  }
  for (const key of Object.keys(doc)) {
    if (!ALLOWED_ROOT_KEYS.has(key)) {
      errors.push(`$.${key}: trường root không được phép (đặt metadata riêng vào "extensions")`);
    }
  }

  // Build cross-stage ID sets
  const checkedLabels = [];
  let lockedCharIds = null;
  let lockedLocIds = null;
  let lockedPropIds = null;

  if (scriptDoc) {
    checkedLabels.push("script");
    if (scriptDoc.project?.id && doc.project_id !== scriptDoc.project.id) {
      errors.push(
        `$.project_id: "${doc.project_id}" không khớp với project.id trong script ("${scriptDoc.project.id}")`
      );
    }
    if (
      typeof scriptDoc.project?.target_duration_sec === "number" &&
      doc.target_duration_sec !== scriptDoc.project.target_duration_sec
    ) {
      warnings.push(
        `$.target_duration_sec (${doc.target_duration_sec}s) khác với script (${scriptDoc.project.target_duration_sec}s)`
      );
    }
    if (
      typeof scriptDoc.project?.prompt_language === "string" &&
      doc.prompt_language !== scriptDoc.project.prompt_language
    ) {
      warnings.push(
        `$.prompt_language ("${doc.prompt_language}") khác với script ("${scriptDoc.project.prompt_language}")`
      );
    }
  }

  if (charsDoc) {
    checkedLabels.push("characters");
    if (charsDoc.project_id && doc.project_id !== charsDoc.project_id) {
      errors.push(
        `$.project_id: "${doc.project_id}" không khớp với 02_characters.json ("${charsDoc.project_id}")`
      );
    }
    lockedCharIds = new Set(
      (charsDoc.characters ?? []).map((c) => c?.id).filter((id) => typeof id === "string")
    );
  } else if (scriptDoc) {
    lockedCharIds = new Set(
      (scriptDoc.characters ?? []).map((c) => c?.id).filter((id) => typeof id === "string")
    );
  }

  if (worldDoc) {
    checkedLabels.push("world");
    if (worldDoc.project_id && doc.project_id !== worldDoc.project_id) {
      errors.push(
        `$.project_id: "${doc.project_id}" không khớp với 02_locations_props.json ("${worldDoc.project_id}")`
      );
    }
    lockedLocIds = new Set(
      (worldDoc.locations ?? []).map((l) => l?.id).filter((id) => typeof id === "string")
    );
    lockedPropIds = new Set(
      (worldDoc.props ?? []).map((p) => p?.id).filter((id) => typeof id === "string")
    );
  } else if (scriptDoc) {
    lockedLocIds = new Set(
      (scriptDoc.locations ?? []).map((l) => l?.id).filter((id) => typeof id === "string")
    );
    lockedPropIds = new Set(
      (scriptDoc.props ?? []).map((p) => p?.id).filter((id) => typeof id === "string")
    );
  }

  const scriptSceneMap = new Map();
  const scriptBeatIds = new Set();
  if (scriptDoc && Array.isArray(scriptDoc.scenes)) {
    for (const sc of scriptDoc.scenes) {
      if (typeof sc?.scene_id === "string") scriptSceneMap.set(sc.scene_id, sc);
      for (const bt of sc?.beats ?? []) {
        if (typeof bt?.beat_id === "string") scriptBeatIds.add(bt.beat_id);
      }
    }
  }

  // Scenes & Shots validation
  const seenSceneIds = new Set();
  const seenShotIds = new Set();
  const coveredBeatIds = new Set();
  let anySourceBeatIdUsed = false;
  let totalShots = 0;
  let totalDuration = 0;

  if (!Array.isArray(doc.scenes) || doc.scenes.length === 0) {
    errors.push("$.scenes: phải là mảng có tối thiểu 1 scene");
  } else {
    doc.scenes.forEach((scene, sIdx) => {
      const sp = `$.scenes[${sIdx}]`;
      validateAgainstSchema(scene, { $ref: "#/$defs/scene" }, contractSchema, sp, errors);
      if (!matchesType(scene, "object")) return;

      if (typeof scene.scene_id === "string") {
        if (seenSceneIds.has(scene.scene_id)) {
          errors.push(`${sp}.scene_id: trùng lặp scene ID "${scene.scene_id}"`);
        }
        seenSceneIds.add(scene.scene_id);
      }

      if (scene.order !== sIdx + 1) {
        errors.push(`${sp}.order: phải liên tiếp bắt đầu từ 1 (nhận ${scene.order}, cần ${sIdx + 1})`);
      }

      if (scene.location_id !== null && scene.location_id !== undefined && lockedLocIds) {
        if (!lockedLocIds.has(scene.location_id)) {
          errors.push(
            `${sp}.location_id: không tìm thấy location "${scene.location_id}" trong dữ liệu đã khóa`
          );
        }
      }

      if (scriptDoc && typeof scene.scene_id === "string") {
        const scRef = scriptSceneMap.get(scene.scene_id);
        if (!scRef) {
          warnings.push(`${sp}.scene_id: scene "${scene.scene_id}" không có trong 01_script.json`);
        } else {
          if (scRef.location_id !== scene.location_id) {
            warnings.push(
              `${sp}.location_id: "${scene.location_id}" khác với script ("${scRef.location_id}")`
            );
          }
          checkSpeechConservation(scRef, scene, warnings);
        }
      }

      if (!Array.isArray(scene.shots)) return;

      if (
        scene.shots.length >= 3 &&
        (typeof scene.extensions?.axis_of_action !== "string" ||
          scene.extensions.axis_of_action.trim().length === 0)
      ) {
        warnings.push(
          `${sp}.extensions.axis_of_action: khuyến nghị khóa trục 180° (nhân vật + mốc không gian cố định) cho scene có ≥ 3 shot`
        );
      }

      scene.shots.forEach((shot, shIdx) => {
        const shp = `${sp}.shots[${shIdx}]`;
        if (!matchesType(shot, "object")) return;
        totalShots++;

        if (typeof shot.duration_sec === "number" && Number.isFinite(shot.duration_sec)) {
          totalDuration += shot.duration_sec;
          if (shot.duration_sec < 3 || shot.duration_sec > 10) {
            warnings.push(
              `${shp}.duration_sec (${shot.duration_sec}s): ngoài khoảng khuyến nghị 3–10s (chuẩn đẹp: 4–8s)`
            );
          }
        }

        if (typeof shot.shot_id === "string") {
          if (seenShotIds.has(shot.shot_id)) {
            errors.push(`${shp}.shot_id: trùng lặp shot ID "${shot.shot_id}"`);
          }
          seenShotIds.add(shot.shot_id);

          if (
            typeof scene.scene_id === "string" &&
            !shot.shot_id.startsWith(`${scene.scene_id}_sh_`)
          ) {
            errors.push(
              `${shp}.shot_id: "${shot.shot_id}" phải bắt đầu bằng prefix "${scene.scene_id}_sh_"`
            );
          } else {
            const m = shot.shot_id.match(/_sh_(\d+)$/);
            if (m && Number(m[1]) !== shot.order) {
              warnings.push(
                `${shp}.shot_id: hậu tố số (${Number(m[1])}) không khớp với order (${shot.order})`
              );
            }
          }
        }

        if (shot.order !== shIdx + 1) {
          errors.push(
            `${shp}.order: phải liên tiếp bắt đầu từ 1 trong scene (nhận ${shot.order}, cần ${shIdx + 1})`
          );
        }

        // Cross-stage ID checks
        if (lockedCharIds) {
          (shot.character_ids ?? []).forEach((cid, i) => {
            if (!lockedCharIds.has(cid)) {
              errors.push(`${shp}.character_ids[${i}]: không tìm thấy character "${cid}"`);
            }
          });
          (shot.dialogue ?? []).forEach((line, i) => {
            if (line?.character_id && !lockedCharIds.has(line.character_id)) {
              errors.push(`${shp}.dialogue[${i}].character_id: không tìm thấy character "${line.character_id}"`);
            }
          });
          if (
            typeof shot.narration?.speaker_id === "string" &&
            !lockedCharIds.has(shot.narration.speaker_id)
          ) {
            errors.push(`${shp}.narration.speaker_id: không tìm thấy character "${shot.narration.speaker_id}"`);
          }
        }

        if (lockedPropIds) {
          (shot.prop_ids ?? []).forEach((pid, i) => {
            if (!lockedPropIds.has(pid)) {
              errors.push(`${shp}.prop_ids[${i}]: không tìm thấy prop "${pid}"`);
            }
          });
        }

        const refs = Array.isArray(shot.image_prompt?.reference_ids)
          ? shot.image_prompt.reference_ids
          : [];
        const refSet = new Set(refs);

        refs.forEach((rid, i) => {
          if (rid.startsWith("char_") && lockedCharIds && !lockedCharIds.has(rid)) {
            errors.push(`${shp}.image_prompt.reference_ids[${i}]: không tìm thấy character "${rid}"`);
          } else if (rid.startsWith("loc_") && lockedLocIds && !lockedLocIds.has(rid)) {
            errors.push(`${shp}.image_prompt.reference_ids[${i}]: không tìm thấy location "${rid}"`);
          } else if (rid.startsWith("prop_") && lockedPropIds && !lockedPropIds.has(rid)) {
            errors.push(`${shp}.image_prompt.reference_ids[${i}]: không tìm thấy prop "${rid}"`);
          }
        });

        // Bijective reference sync warnings
        const charSet = new Set(shot.character_ids ?? []);
        const propSet = new Set(shot.prop_ids ?? []);

        if (typeof scene.location_id === "string" && !refSet.has(scene.location_id)) {
          warnings.push(
            `${shp}.image_prompt.reference_ids: thiếu location "${scene.location_id}" của scene`
          );
        }
        for (const cid of charSet) {
          if (!refSet.has(cid)) {
            warnings.push(`${shp}.image_prompt.reference_ids: thiếu character "${cid}" trong shot`);
          }
        }
        for (const pid of propSet) {
          if (!refSet.has(pid)) {
            warnings.push(`${shp}.image_prompt.reference_ids: thiếu prop "${pid}" trong shot`);
          }
        }
        for (const rid of refSet) {
          if (rid.startsWith("char_") && !charSet.has(rid)) {
            warnings.push(
              `${shp}.image_prompt.reference_ids: "${rid}" có trong reference_ids nhưng không có trong character_ids`
            );
          } else if (rid.startsWith("prop_") && !propSet.has(rid)) {
            warnings.push(
              `${shp}.image_prompt.reference_ids: "${rid}" có trong reference_ids nhưng không có trong prop_ids`
            );
          } else if (rid.startsWith("loc_") && rid !== scene.location_id) {
            warnings.push(
              `${shp}.image_prompt.reference_ids: "${rid}" không khớp scene.location_id ("${scene.location_id}")`
            );
          }
        }

        if (refs.length > 4) {
          warnings.push(
            `${shp}.image_prompt.reference_ids: có ${refs.length} refs (> 4 có thể làm giảm độ chính xác trên Google Flow/Flux)`
          );
        }

        // source_beat_id check
        const sbId = shot.extensions?.source_beat_id;
        if (sbId !== undefined) {
          anySourceBeatIdUsed = true;
          if (typeof sbId !== "string" || !PATTERNS.beatId.test(sbId)) {
            warnings.push(`${shp}.extensions.source_beat_id: "${String(sbId)}" không khớp pattern ${PATTERNS.beatId}`);
          } else {
            if (typeof scene.scene_id === "string" && !sbId.startsWith(`${scene.scene_id}_bt_`)) {
              warnings.push(`${shp}.extensions.source_beat_id: "${sbId}" không khớp scene "${scene.scene_id}"`);
            }
            if (scriptDoc && !scriptBeatIds.has(sbId)) {
              errors.push(`${shp}.extensions.source_beat_id: không tìm thấy beat "${sbId}" trong 01_script.json`);
            } else {
              coveredBeatIds.add(sbId);
            }
          }
        }

        // Speech density & overlap warnings
        let spokenWords = 0;
        const hasNarr = Boolean(shot.narration && typeof shot.narration.text === "string");
        const hasDlg = Array.isArray(shot.dialogue) && shot.dialogue.length > 0;
        if (hasNarr) spokenWords += countWords(shot.narration.text);
        if (hasDlg) {
          for (const d of shot.dialogue) spokenWords += countWords(d?.text);
        }
        if (hasNarr && hasDlg) {
          warnings.push(`${shp}: vừa có narration vừa có dialogue trong cùng 1 shot (nguy cơ chồng tiếng)`);
        }
        if (spokenWords > 0 && typeof shot.duration_sec === "number" && shot.duration_sec > 0) {
          const wps = spokenWords / shot.duration_sec;
          if (wps > 3.5) {
            warnings.push(
              `${shp}: mật độ lời nói cao (${spokenWords} từ / ${shot.duration_sec}s = ${wps.toFixed(2)} từ/s > 3.5)`
            );
          }
        }

        // Prompt length & negative prompt warnings
        const imgPos = shot.image_prompt?.positive ?? "";
        const imgNeg = shot.image_prompt?.negative ?? "";
        const vidPos = shot.video_prompt?.motion_prompt ?? "";
        const vidNeg = shot.video_prompt?.negative ?? "";

        if (typeof imgPos === "string" && imgPos.trim().length < 60) {
          warnings.push(`${shp}.image_prompt.positive: khá ngắn (${imgPos.trim().length} ký tự < 60)`);
        }
        if (typeof imgNeg !== "string" || imgNeg.trim().length === 0) {
          warnings.push(`${shp}.image_prompt.negative: nên bổ sung negative prompt`);
        }
        if (typeof vidPos === "string" && vidPos.trim().length < 40) {
          warnings.push(`${shp}.video_prompt.motion_prompt: khá ngắn (${vidPos.trim().length} ký tự < 40)`);
        }
        if (typeof vidNeg !== "string" || vidNeg.trim().length === 0) {
          warnings.push(`${shp}.video_prompt.negative: nên bổ sung anti-morphing negative prompt`);
        }

        // Enum vs text contradiction warning (static)
        if (
          shot.video_prompt?.camera_movement === "static" &&
          typeof vidPos === "string" &&
          PATTERNS.staticConflict.test(vidPos)
        ) {
          warnings.push(
            `${shp}.video_prompt: camera_movement="static" nhưng motion_prompt chứa từ khóa chuyển động camera`
          );
        }

        // Image-to-video lateral screen-direction sync check
        if (typeof vidPos === "string" && typeof imgPos === "string") {
          const vidLTR = PATTERNS.dirLTR.test(vidPos);
          const vidRTL = PATTERNS.dirRTL.test(vidPos);
          const imgLTR = PATTERNS.dirLTR.test(imgPos);
          const imgRTL = PATTERNS.dirRTL.test(imgPos);
          if ((vidLTR && imgRTL && !imgLTR) || (vidRTL && imgLTR && !imgRTL)) {
            warnings.push(
              `${shp}: mâu thuẫn hướng di chuyển giữa image_prompt.positive và video_prompt.motion_prompt (left-to-right vs right-to-left)`
            );
          } else if ((vidLTR || vidRTL) && !PATTERNS.anyDirCue.test(imgPos)) {
            warnings.push(
              `${shp}.image_prompt.positive: thiếu ghi chú hướng/vị trí khung hình trực tiếp (video_prompt có left-to-right/right-to-left — đừng chỉ ghi trong composition_notes)`
            );
          }
        }

        // Audio-visual bare-hand vs glove contradiction warning
        const sfxText = Array.isArray(shot.audio_cues?.sfx)
          ? shot.audio_cues.sfx.join(" ")
          : "";
        if (typeof imgPos === "string" && sfxText.length > 0) {
          if (PATTERNS.bareHands.test(imgPos) && PATTERNS.gloves.test(sfxText)) {
            warnings.push(
              `${shp}: mâu thuẫn hình–âm (image_prompt ghi tay trần nhưng audio_cues.sfx có "glove/gloves")`
            );
          } else if (PATTERNS.gloves.test(imgPos) && PATTERNS.bareHands.test(sfxText)) {
            warnings.push(
              `${shp}: mâu thuẫn hình–âm (image_prompt ghi đeo găng tay nhưng audio_cues.sfx có tay trần)`
            );
          }
        }

        // Continuity block completeness warning
        const cont = shot.extensions?.continuity;
        if (!cont || !matchesType(cont, "object")) {
          warnings.push(`${shp}.extensions.continuity: khuyến nghị khai báo đầy đủ metadata continuity`);
        } else {
          for (const key of ["screen_direction", "lighting_anchor", "next_shot_handoff"]) {
            if (typeof cont[key] !== "string" || cont[key].trim().length === 0) {
              warnings.push(`${shp}.extensions.continuity.${key}: nên ghi rõ để giữ nhất quán giữa các shot`);
            }
          }
        }

        // Continuity transition warnings
        const usePrev = cont?.use_prev_last_frame === true;
        if (usePrev && shot.video_prompt?.transition_in !== "none") {
          warnings.push(
            `${shp}: use_prev_last_frame=true nên đi kèm transition_in="none"`
          );
        }
        if (shIdx > 0) {
          const prev = scene.shots[shIdx - 1];
          if (
            prev?.video_prompt?.transition_out === "none" &&
            shot.video_prompt?.transition_in !== "none"
          ) {
            warnings.push(
              `${shp}: shot trước có transition_out="none" nhưng shot này không có transition_in="none"`
            );
          }

          // Consecutive shot monotony (allow OTS + eye_level reverse-shot)
          const sameSize = prev?.image_prompt?.shot_size === shot.image_prompt?.shot_size;
          const sameAngle = prev?.image_prompt?.camera_angle === shot.image_prompt?.camera_angle;
          const isOtsReverse =
            shot.image_prompt?.shot_size === "over_the_shoulder" &&
            shot.image_prompt?.camera_angle === "eye_level";
          if (sameSize && sameAngle && !isOtsReverse) {
            warnings.push(
              `${shp}: lặp lại cùng (shot_size="${shot.image_prompt.shot_size}", camera_angle="${shot.image_prompt.camera_angle}") với shot liền trước`
            );
          }
        }
      });
    });
  }

  // Script scene & beat coverage checks
  if (scriptDoc) {
    for (const scId of scriptSceneMap.keys()) {
      if (!seenSceneIds.has(scId)) {
        errors.push(`$.scenes: thiếu scene "${scId}" có trong 01_script.json`);
      }
    }
    if (anySourceBeatIdUsed) {
      for (const btId of scriptBeatIds) {
        if (!coveredBeatIds.has(btId)) {
          warnings.push(`$.scenes: beat "${btId}" trong 01_script.json chưa được tham chiếu bởi source_beat_id nào`);
        }
      }
    }
  }

  // Optional storyboard (.md) completeness check
  if (typeof storyboardText === "string") {
    checkedLabels.push("storyboard");
    checkStoryboardCompleteness(storyboardText, seenShotIds, doc, warnings);
  }

  // Global duration drift warning
  const target =
    typeof scriptDoc?.project?.target_duration_sec === "number"
      ? scriptDoc.project.target_duration_sec
      : doc.target_duration_sec;
  if (typeof target === "number" && target > 0 && totalShots > 0) {
    const diffRatio = Math.abs(totalDuration - target) / target;
    if (diffRatio > 0.2) {
      warnings.push(
        `Tổng thời lượng các shot (${totalDuration}s) lệch ${Math.round(diffRatio * 100)}% so với target_duration_sec (${target}s)`
      );
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      scenes: seenSceneIds.size,
      shots: totalShots,
      durationSec: Number(totalDuration.toFixed(2)),
      targetSec: target ?? null,
      checkedLabels,
    },
  };
}

function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    console.error(
      "Cách dùng: node validate_shots.mjs <03_shots.json> [--script <01_script.json>] [--characters <02_characters.json>] [--world <02_locations_props.json>]"
    );
    process.exit(1);
  }

  if (args.targetFile === undefined || !args.targetFile) {
    console.error(
      "Cách dùng: node validate_shots.mjs <03_shots.json> [--script <01_script.json>] [--characters <02_characters.json>] [--world <02_locations_props.json>] [--storyboard <03_shots.md>]"
    );
    process.exit(1);
  }

  let contractSchema;
  try {
    contractSchema = loadContractSchema();
  } catch (err) {
    console.error(`Lỗi tải contract schema (${CONTRACT_SCHEMA_PATH}): ${err.message}`);
    process.exit(1);
  }

  let doc;
  try {
    doc = loadJson(args.targetFile);
  } catch (err) {
    console.error(`[FAIL] ${args.targetFile}: Không thể đọc/parse JSON: ${err.message}`);
    process.exit(1);
  }

  let scriptDoc = null;
  let charsDoc = null;
  let worldDoc = null;
  let storyboardText = null;
  try {
    if (args.scriptFile) scriptDoc = loadJson(args.scriptFile);
    if (args.charsFile) charsDoc = loadJson(args.charsFile);
    if (args.worldFile) worldDoc = loadJson(args.worldFile);
    if (args.storyboardFile) {
      storyboardText = fs.readFileSync(path.resolve(process.cwd(), args.storyboardFile), "utf8");
    }
  } catch (err) {
    console.error(`[FAIL] Không thể đọc file đối chiếu: ${err.message}`);
    process.exit(1);
  }

  const result = validateShotsDoc(doc, contractSchema, {
    scriptDoc,
    charsDoc,
    worldDoc,
    storyboardText,
  });
  if (result.ok) {
    const s = result.stats;
    const cross = s.checkedLabels.length > 0 ? ` | cross-checked: [${s.checkedLabels.join(", ")}]` : "";
    console.log(
      `[PASS] ${args.targetFile} | scenes=${s.scenes}, shots=${s.shots}, duration=${s.durationSec}s (target=${s.targetSec ?? "?"}s)${cross}`
    );
  } else {
    console.error(`[FAIL] ${args.targetFile} (${result.errors.length} lỗi)`);
    for (const err of result.errors) {
      console.error(`  - ERROR: ${err}`);
    }
  }
  for (const warn of result.warnings) {
    console.warn(`  - WARN: ${warn}`);
  }

  process.exit(result.ok ? 0 : 1);
}

main();
