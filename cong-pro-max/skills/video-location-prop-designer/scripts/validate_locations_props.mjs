#!/usr/bin/env node
/**
 * Zero-dependency validator for Stage 2 locations & props output (02_locations_props.json).
 * Usage:
 *   node validate_locations_props.mjs <02_locations_props.json> [--script <01_script.json>]
 *
 * Loads data-contract/video-handoff.schema.json directly so every item is validated
 * verbatim against #/$defs/location, #/$defs/prop, and #/$defs/style_bible.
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

function collectScriptWorldUsage(scriptDoc) {
  const locIds = new Set();
  const propIds = new Set();

  if (Array.isArray(scriptDoc.locations)) {
    for (const loc of scriptDoc.locations) {
      if (typeof loc?.id === "string") locIds.add(loc.id);
    }
  }
  if (Array.isArray(scriptDoc.props)) {
    for (const pr of scriptDoc.props) {
      if (typeof pr?.id === "string") propIds.add(pr.id);
    }
  }

  if (Array.isArray(scriptDoc.scenes)) {
    for (const scene of scriptDoc.scenes) {
      if (typeof scene?.location_id === "string") {
        locIds.add(scene.location_id);
      }
      if (!Array.isArray(scene?.beats)) continue;
      for (const beat of scene.beats) {
        if (Array.isArray(beat?.prop_ids)) {
          for (const pid of beat.prop_ids) {
            if (typeof pid === "string") propIds.add(pid);
          }
        }
      }
    }
  }

  return { locIds, propIds };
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

function validateArray(items, defRef, label, jsonPath, contractSchema, errors, warnings, isLocation) {
  const idSet = new Set();
  let seriesBibleCount = 0;

  if (!Array.isArray(items)) {
    errors.push(`${jsonPath}: phải là mảng`);
    return { idSet, seriesBibleCount };
  }

  items.forEach((item, idx) => {
    const p = `${jsonPath}[${idx}]`;
    validateAgainstSchema(item, { $ref: defRef }, contractSchema, p, errors);

    if (typeof item?.id === "string") {
      if (idSet.has(item.id)) {
        errors.push(`${p}.id: trùng lặp ${label} ID "${item.id}"`);
      } else {
        idSet.add(item.id);
      }
    }

    if (item?.extensions?.from_series_bible === true) {
      seriesBibleCount++;
    }

    if (matchesType(item, "object")) {
      const pos = item.reference_image_prompt?.positive;
      if (typeof pos === "string" && pos.trim().length < 60) {
        warnings.push(
          `${p}.reference_image_prompt.positive: prompt khá ngắn (${pos.trim().length} ký tự), nên mô tả rõ chi tiết kiến trúc/chất liệu và ánh sáng`
        );
      }
      const neg = item.reference_image_prompt?.negative;
      if (typeof neg !== "string" || neg.trim().length === 0) {
        warnings.push(
          `${p}.reference_image_prompt.negative: khuyến nghị thêm negative prompt để giữ ảnh reference sạch`
        );
      }
      if (isLocation && item.time_of_day === undefined) {
        warnings.push(`${p}.time_of_day: khuyến nghị ghi rõ thời điểm trong ngày`);
      }
    }
  });

  return { idSet, seriesBibleCount };
}

function validateLocationsPropsDoc(doc, contractSchema, scriptDoc) {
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
  if (doc.stage !== "02_locations_props") {
    errors.push(`$.stage: phải là "02_locations_props" (nhận "${String(doc.stage)}")`);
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

  const locs = validateArray(
    doc.locations,
    "#/$defs/location",
    "location",
    "$.locations",
    contractSchema,
    errors,
    warnings,
    true
  );

  const props = validateArray(
    doc.props,
    "#/$defs/prop",
    "prop",
    "$.props",
    contractSchema,
    errors,
    warnings,
    false
  );

  if (scriptDoc) {
    const scriptProjectId = scriptDoc.project?.id;
    if (scriptProjectId && doc.project_id !== scriptProjectId) {
      errors.push(
        `$.project_id: "${doc.project_id}" không khớp với project.id trong script ("${scriptProjectId}")`
      );
    }

    const { locIds: scriptLocIds, propIds: scriptPropIds } = collectScriptWorldUsage(scriptDoc);

    for (const sid of scriptLocIds) {
      if (!locs.idSet.has(sid)) {
        errors.push(`$.locations: thiếu địa điểm "${sid}" có xuất hiện trong 01_script.json`);
      }
    }
    for (const lid of locs.idSet) {
      if (!scriptLocIds.has(lid)) {
        warnings.push(`$.locations: địa điểm "${lid}" chưa được tham chiếu trong 01_script.json`);
      }
    }

    for (const sid of scriptPropIds) {
      if (!props.idSet.has(sid)) {
        errors.push(`$.props: thiếu đạo cụ "${sid}" có xuất hiện trong 01_script.json`);
      }
    }
    for (const pid of props.idSet) {
      if (!scriptPropIds.has(pid)) {
        warnings.push(`$.props: đạo cụ "${pid}" chưa được tham chiếu trong 01_script.json`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      locations: locs.idSet.size,
      locsSeriesBible: locs.seriesBibleCount,
      props: props.idSet.size,
      propsSeriesBible: props.seriesBibleCount,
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
      "Cách dùng: node validate_locations_props.mjs <02_locations_props.json> [--script <01_script.json>]"
    );
    process.exit(1);
  }

  if (!args.targetFile) {
    console.error(
      "Cách dùng: node validate_locations_props.mjs <02_locations_props.json> [--script <01_script.json>]"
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

  const result = validateLocationsPropsDoc(doc, contractSchema, scriptDoc);
  if (result.ok) {
    const s = result.stats;
    console.log(
      `[PASS] ${args.targetFile} | locations=${s.locations} (series_bible=${s.locsSeriesBible}), props=${s.props} (series_bible=${s.propsSeriesBible})${s.checkedAgainstScript ? " | cross-checked with script" : ""}`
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
