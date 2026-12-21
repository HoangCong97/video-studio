#!/usr/bin/env node
/**
 * Zero-dependency validator for Stage 2 character output (02_characters.json).
 * Usage:
 *   node validate_characters.mjs <02_characters.json> [--script <01_script.json>]
 *
 * Loads data-contract/video-handoff.schema.json directly so every character item
 * is validated verbatim against #/$defs/character (and style_bible against #/$defs/style_bible).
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
};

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
    const passed = schema.anyOf.some((branch) => {
      const branchErrors = [];
      validateAgainstSchema(value, branch, rootSchema, jsonPath, branchErrors);
      return branchErrors.length === 0;
    });
    if (!passed) {
      errors.push(`${jsonPath}: không khớp với kiểu hợp lệ trong schema (anyOf)`);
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

  if (Array.isArray(value) && schema.items) {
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

function collectScriptCharacterUsage(scriptDoc) {
  const declared = new Set();
  const referenced = new Set();
  const speaking = new Set();

  if (Array.isArray(scriptDoc.characters)) {
    for (const ch of scriptDoc.characters) {
      if (typeof ch?.id === "string") declared.add(ch.id);
    }
  }

  if (Array.isArray(scriptDoc.scenes)) {
    for (const scene of scriptDoc.scenes) {
      if (!Array.isArray(scene?.beats)) continue;
      for (const beat of scene.beats) {
        if (Array.isArray(beat?.character_ids)) {
          for (const cid of beat.character_ids) {
            if (typeof cid === "string") referenced.add(cid);
          }
        }
        if (typeof beat?.narration?.speaker_id === "string") {
          referenced.add(beat.narration.speaker_id);
          speaking.add(beat.narration.speaker_id);
        }
        if (Array.isArray(beat?.dialogue)) {
          for (const line of beat.dialogue) {
            if (typeof line?.character_id === "string") {
              referenced.add(line.character_id);
              speaking.add(line.character_id);
            }
          }
        }
      }
    }
  }

  const all = new Set([...declared, ...referenced]);
  return { all, speaking };
}

function parseArgs(argv) {
  let targetFile = null;
  let scriptFile = null;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--script" && i + 1 < argv.length) {
      scriptFile = argv[++i];
    } else if (!arg.startsWith("--") && !targetFile) {
      targetFile = arg;
    } else {
      throw new Error(`Tham số không hợp lệ: ${arg}`);
    }
  }
  return { targetFile, scriptFile };
}

function validateCharactersDoc(doc, contractSchema, scriptDoc) {
  const errors = [];
  const warnings = [];

  if (!matchesType(doc, "object")) {
    return {
      ok: false,
      errors: ["$: root phải là JSON object"],
      warnings,
      stats: null,
    };
  }

  if (typeof doc.schema_version !== "string" || !PATTERNS.semver.test(doc.schema_version)) {
    errors.push(`$.schema_version: phải theo chuẩn SemVer (nhận "${String(doc.schema_version)}")`);
  }
  if (doc.stage !== "02_characters") {
    errors.push(`$.stage: phải là "02_characters" (nhận "${String(doc.stage)}")`);
  }
  if (typeof doc.project_id !== "string" || !PATTERNS.projectId.test(doc.project_id)) {
    errors.push(`$.project_id: "${String(doc.project_id)}" không khớp pattern ${PATTERNS.projectId}`);
  }
  if (typeof doc.prompt_language !== "string" || doc.prompt_language.length < 2) {
    errors.push('$.prompt_language: phải là mã ngôn ngữ hợp lệ (ví dụ: "en")');
  }

  if (!("style_bible" in doc)) {
    errors.push('$.style_bible: thiếu trường bắt buộc "style_bible"');
  } else {
    validateAgainstSchema(
      doc.style_bible,
      { $ref: "#/$defs/style_bible" },
      contractSchema,
      "$.style_bible",
      errors
    );
  }

  const charIds = new Set();
  const charMap = new Map();
  let fromSeriesBibleCount = 0;

  if (!Array.isArray(doc.characters)) {
    errors.push("$.characters: phải là mảng");
  } else {
    doc.characters.forEach((ch, idx) => {
      const p = `$.characters[${idx}]`;
      validateAgainstSchema(
        ch,
        { $ref: "#/$defs/character" },
        contractSchema,
        p,
        errors
      );

      if (typeof ch?.id === "string") {
        if (charIds.has(ch.id)) {
          errors.push(`${p}.id: trùng lặp character ID "${ch.id}"`);
        } else {
          charIds.add(ch.id);
          charMap.set(ch.id, ch);
        }
      }

      if (ch?.extensions?.from_series_bible === true) {
        fromSeriesBibleCount++;
      }

      if (matchesType(ch, "object")) {
        if (!Array.isArray(ch.appearance_tags) || ch.appearance_tags.length < 3) {
          warnings.push(
            `${p}.appearance_tags: khuyến nghị có 4–8 tag tiếng Anh để Bước [3] tái sử dụng nhất quán`
          );
        }
        const pos = ch.reference_image_prompt?.positive;
        if (typeof pos === "string" && pos.trim().length < 60) {
          warnings.push(
            `${p}.reference_image_prompt.positive: prompt khá ngắn (${pos.trim().length} ký tự), nên mô tả rõ mặt, tóc, trang phục và nền trung tính`
          );
        }
        const neg = ch.reference_image_prompt?.negative;
        if (typeof neg !== "string" || neg.trim().length === 0) {
          warnings.push(
            `${p}.reference_image_prompt.negative: khuyến nghị thêm negative prompt để tránh đổi mặt/đổi đồ/rối nền`
          );
        }
      }
    });
  }

  if (scriptDoc) {
    const scriptProjectId = scriptDoc.project?.id;
    if (scriptProjectId && doc.project_id !== scriptProjectId) {
      errors.push(
        `$.project_id: "${doc.project_id}" không khớp với project.id trong script ("${scriptProjectId}")`
      );
    }

    const { all: scriptCharIds, speaking } = collectScriptCharacterUsage(scriptDoc);
    for (const sid of scriptCharIds) {
      if (!charIds.has(sid)) {
        errors.push(
          `$.characters: thiếu nhân vật "${sid}" có xuất hiện trong 01_script.json`
        );
      }
    }
    for (const cid of charIds) {
      if (!scriptCharIds.has(cid)) {
        warnings.push(
          `$.characters: nhân vật "${cid}" chưa được tham chiếu trong 01_script.json`
        );
      }
    }
    for (const spId of speaking) {
      const ch = charMap.get(spId);
      if (ch && (ch.voice_profile === undefined || ch.voice_profile === null)) {
        warnings.push(
          `$.characters ("${spId}"): có thoại/narration trong script nhưng chưa có voice_profile`
        );
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      total: charIds.size,
      fromSeriesBible: fromSeriesBibleCount,
      newCount: charIds.size - fromSeriesBibleCount,
      checkedAgainstScript: Boolean(scriptDoc),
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
      "Cách dùng: node validate_characters.mjs <02_characters.json> [--script <01_script.json>]"
    );
    process.exit(1);
  }

  if (!args.targetFile) {
    console.error(
      "Cách dùng: node validate_characters.mjs <02_characters.json> [--script <01_script.json>]"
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
    doc = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), args.targetFile), "utf8"));
  } catch (err) {
    console.error(`[FAIL] ${args.targetFile}: Không thể đọc/parse JSON: ${err.message}`);
    process.exit(1);
  }

  let scriptDoc = null;
  if (args.scriptFile) {
    try {
      scriptDoc = JSON.parse(
        fs.readFileSync(path.resolve(process.cwd(), args.scriptFile), "utf8")
      );
    } catch (err) {
      console.error(`[FAIL] ${args.scriptFile}: Không thể đọc/parse script JSON: ${err.message}`);
      process.exit(1);
    }
  }

  const result = validateCharactersDoc(doc, contractSchema, scriptDoc);
  if (result.ok) {
    const s = result.stats;
    console.log(
      `[PASS] ${args.targetFile} | characters=${s.total} (series_bible=${s.fromSeriesBible}, new=${s.newCount})${s.checkedAgainstScript ? " | cross-checked with script" : ""}`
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
