#!/usr/bin/env node
/**
 * Zero-dependency validator for AI Video Pre-Production Handoff JSON files.
 * Usage: node validate.mjs <file1.json> [file2.json ...]
 *
 * Validates:
 *   1. JSON syntax
 *   2. Structural & constraint rules loaded directly from ./video-handoff.schema.json
 *   3. Cross-entity referential integrity (ID uniqueness & foreign keys)
 *   4. Non-fatal warnings (e.g., total shot duration vs target_duration_sec > 20%)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.join(__dirname, "video-handoff.schema.json");

function loadSchema() {
  const raw = fs.readFileSync(SCHEMA_PATH, "utf8");
  return JSON.parse(raw);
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

function isIsoDateTime(value) {
  const isoRegex =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  if (!isoRegex.test(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

function validateAgainstSchema(value, schema, rootSchema, jsonPath, errors) {
  if (schema.$ref) {
    const resolved = resolveRef(rootSchema, schema.$ref);
    validateAgainstSchema(value, resolved, rootSchema, jsonPath, errors);
    return;
  }

  if (schema.anyOf) {
    const passed = schema.anyOf.some((branch) => {
      const branchErrors = [];
      validateAgainstSchema(value, branch, rootSchema, jsonPath, branchErrors);
      return branchErrors.length === 0;
    });
    if (!passed) {
      errors.push(`${jsonPath}: không khớp với bất kỳ kiểu hợp lệ nào (anyOf)`);
    }
    return;
  }

  if (schema.type) {
    const allowedTypes = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!allowedTypes.some((t) => matchesType(value, t))) {
      const actual =
        value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
      errors.push(
        `${jsonPath}: sai kiểu dữ liệu (nhận "${actual}", cần ${allowedTypes.join(" | ")})`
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
    if (schema.pattern) {
      const re = new RegExp(schema.pattern);
      if (!re.test(value)) {
        errors.push(`${jsonPath}: "${value}" không khớp pattern ${schema.pattern}`);
      }
    }
    if (schema.format === "date-time" && !isIsoDateTime(value)) {
      errors.push(`${jsonPath}: "${value}" không đúng định dạng ISO 8601 date-time`);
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
            `${jsonPath}.${key}: trường không được định nghĩa trong schema (hãy đặt trong "extensions" nếu là dữ liệu mở rộng)`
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

function collectUniqueIds(items, idField, label, jsonPath, errors) {
  const idSet = new Set();
  if (!Array.isArray(items)) return idSet;
  items.forEach((item, index) => {
    const id = item?.[idField];
    if (typeof id !== "string") return;
    if (idSet.has(id)) {
      errors.push(`${jsonPath}[${index}].${idField}: trùng lặp ${label} ID "${id}"`);
    } else {
      idSet.add(id);
    }
  });
  return idSet;
}

function validateReferencesAndStats(doc, errors, warnings) {
  const charIds = collectUniqueIds(
    doc.characters,
    "id",
    "character",
    "$.characters",
    errors
  );
  const locIds = collectUniqueIds(
    doc.locations,
    "id",
    "location",
    "$.locations",
    errors
  );
  const propIds = collectUniqueIds(doc.props, "id", "prop", "$.props", errors);
  const sceneIds = collectUniqueIds(
    doc.scenes,
    "scene_id",
    "scene",
    "$.scenes",
    errors
  );
  const allRefIds = new Set([...charIds, ...locIds, ...propIds]);
  const shotIds = new Set();

  let shotCount = 0;
  let totalDuration = 0;

  if (Array.isArray(doc.scenes)) {
    doc.scenes.forEach((scene, sIdx) => {
      const sPath = `$.scenes[${sIdx}]`;
      if (scene?.location_id !== null && scene?.location_id !== undefined) {
        if (!locIds.has(scene.location_id)) {
          errors.push(
            `${sPath}.location_id: không tìm thấy location "${scene.location_id}" trong $.locations`
          );
        }
      }

      if (Array.isArray(scene?.shots)) {
        scene.shots.forEach((shot, shIdx) => {
          const shPath = `${sPath}.shots[${shIdx}]`;
          shotCount++;
          if (typeof shot?.duration_sec === "number") {
            totalDuration += shot.duration_sec;
          }

          if (typeof shot?.shot_id === "string") {
            if (shotIds.has(shot.shot_id)) {
              errors.push(`${shPath}.shot_id: trùng lặp shot ID "${shot.shot_id}"`);
            } else {
              shotIds.add(shot.shot_id);
            }
          }

          if (Array.isArray(shot?.character_ids)) {
            shot.character_ids.forEach((cid, cIdx) => {
              if (!charIds.has(cid)) {
                errors.push(
                  `${shPath}.character_ids[${cIdx}]: không tìm thấy character "${cid}" trong $.characters`
                );
              }
            });
          }

          if (Array.isArray(shot?.prop_ids)) {
            shot.prop_ids.forEach((pid, pIdx) => {
              if (!propIds.has(pid)) {
                errors.push(
                  `${shPath}.prop_ids[${pIdx}]: không tìm thấy prop "${pid}" trong $.props`
                );
              }
            });
          }

          if (
            shot?.narration &&
            typeof shot.narration === "object" &&
            shot.narration.speaker_id !== null &&
            shot.narration.speaker_id !== undefined
          ) {
            if (!charIds.has(shot.narration.speaker_id)) {
              errors.push(
                `${shPath}.narration.speaker_id: không tìm thấy character "${shot.narration.speaker_id}" trong $.characters`
              );
            }
          }

          if (Array.isArray(shot?.dialogue)) {
            shot.dialogue.forEach((line, dIdx) => {
              if (line?.character_id && !charIds.has(line.character_id)) {
                errors.push(
                  `${shPath}.dialogue[${dIdx}].character_id: không tìm thấy character "${line.character_id}" trong $.characters`
                );
              }
            });
          }

          if (Array.isArray(shot?.image_prompt?.reference_ids)) {
            shot.image_prompt.reference_ids.forEach((rid, rIdx) => {
              if (!allRefIds.has(rid)) {
                errors.push(
                  `${shPath}.image_prompt.reference_ids[${rIdx}]: không tìm thấy entity "${rid}" trong characters/locations/props`
                );
              }
            });
          }
        });
      }
    });
  }

  const target = doc.project?.target_duration_sec;
  if (typeof target === "number" && target > 0 && shotCount > 0) {
    const diffRatio = Math.abs(totalDuration - target) / target;
    if (diffRatio > 0.2) {
      const pct = Math.round(diffRatio * 100);
      warnings.push(
        `Tổng thời lượng shot (${totalDuration}s) lệch ${pct}% so với target_duration_sec (${target}s)`
      );
    }
  }

  return {
    characters: charIds.size,
    locations: locIds.size,
    props: propIds.size,
    scenes: sceneIds.size,
    shots: shotCount,
    totalDurationSec: Number(totalDuration.toFixed(2)),
    targetDurationSec: target ?? null,
  };
}

function validateFile(filePath, schema) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  const errors = [];
  const warnings = [];

  let doc;
  try {
    const raw = fs.readFileSync(absolutePath, "utf8");
    doc = JSON.parse(raw);
  } catch (err) {
    return {
      filePath,
      ok: false,
      errors: [`Không thể đọc/parse JSON: ${err.message}`],
      warnings: [],
      stats: null,
    };
  }

  validateAgainstSchema(doc, schema, schema, "$", errors);
  const stats = validateReferencesAndStats(doc, errors, warnings);

  return {
    filePath,
    ok: errors.length === 0,
    errors,
    warnings,
    stats,
  };
}

function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error("Cách dùng: node validate.mjs <file1.json> [file2.json ...]");
    process.exit(1);
  }

  let schema;
  try {
    schema = loadSchema();
  } catch (err) {
    console.error(`Lỗi tải schema (${SCHEMA_PATH}): ${err.message}`);
    process.exit(1);
  }

  let hasFailure = false;
  for (const file of files) {
    const result = validateFile(file, schema);
    if (result.ok) {
      const s = result.stats;
      console.log(
        `[PASS] ${result.filePath} | chars=${s.characters}, locs=${s.locations}, props=${s.props}, scenes=${s.scenes}, shots=${s.shots}, duration=${s.totalDurationSec}s (target=${s.targetDurationSec ?? "?"}s)`
      );
    } else {
      hasFailure = true;
      console.error(`[FAIL] ${result.filePath} (${result.errors.length} lỗi)`);
      for (const err of result.errors) {
        console.error(`  - ERROR: ${err}`);
      }
    }
    for (const warn of result.warnings) {
      console.warn(`  - WARN: ${warn}`);
    }
  }

  process.exit(hasFailure ? 1 : 0);
}

main();
