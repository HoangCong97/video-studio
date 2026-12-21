#!/usr/bin/env node
/**
 * Zero-dependency validator for Stage 1 script output (01_script.json).
 * Usage: node validate_script.mjs <file1.json> [file2.json ...]
 *
 * Ensures Stage 1 script JSON stays aligned with data-contract/video-handoff.schema.json
 * enums, ID regex patterns, and referential integrity rules.
 */

import fs from "node:fs";
import path from "node:path";

const PATTERNS = {
  semver: /^\d+\.\d+\.\d+$/,
  projectId: /^[a-z0-9_-]+$/,
  charId: /^char_[a-z0-9_]+$/,
  locId: /^loc_[a-z0-9_]+$/,
  propId: /^prop_[a-z0-9_]+$/,
  sceneId: /^sc_[0-9]{2,3}$/,
  beatId: /^sc_[0-9]{2,3}_bt_[0-9]{2,3}$/,
  isoDateTime:
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/,
};

const ENUMS = {
  aspectRatio: ["16:9", "9:16", "1:1", "4:5", "21:9"],
  characterRole: ["protagonist", "supporting", "antagonist", "narrator", "extra"],
  timeOfDay: [
    "dawn",
    "morning",
    "day",
    "afternoon",
    "sunset",
    "dusk",
    "night",
    "unspecified",
  ],
};

function isObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isNonEmptyString(v) {
  return typeof v === "string" && v.length > 0;
}

function isFiniteNumber(v) {
  return typeof v === "number" && Number.isFinite(v);
}

function checkRequiredString(obj, key, jsonPath, errors, pattern = null) {
  if (!(key in obj)) {
    errors.push(`${jsonPath}: thiếu trường bắt buộc "${key}"`);
    return;
  }
  if (!isNonEmptyString(obj[key])) {
    errors.push(`${jsonPath}.${key}: phải là chuỗi khác rỗng`);
    return;
  }
  if (pattern && !pattern.test(obj[key])) {
    errors.push(`${jsonPath}.${key}: "${obj[key]}" không khớp pattern ${pattern}`);
  }
}

function checkUniqueArrayOfIds(arr, jsonPath, pattern, errors) {
  if (!Array.isArray(arr)) {
    errors.push(`${jsonPath}: phải là mảng`);
    return;
  }
  const seen = new Set();
  arr.forEach((item, idx) => {
    if (typeof item !== "string" || !pattern.test(item)) {
      errors.push(`${jsonPath}[${idx}]: "${String(item)}" không khớp pattern ${pattern}`);
      return;
    }
    if (seen.has(item)) {
      errors.push(`${jsonPath}[${idx}]: ID bị trùng lặp "${item}"`);
    }
    seen.add(item);
  });
}

function validateProject(project, errors) {
  if (!isObject(project)) {
    errors.push("$.project: phải là object");
    return;
  }
  checkRequiredString(project, "id", "$.project", errors, PATTERNS.projectId);
  checkRequiredString(project, "title", "$.project", errors);
  checkRequiredString(project, "language", "$.project", errors);
  checkRequiredString(project, "prompt_language", "$.project", errors);

  if (!("aspect_ratio" in project)) {
    errors.push('$.project: thiếu trường bắt buộc "aspect_ratio"');
  } else if (!ENUMS.aspectRatio.includes(project.aspect_ratio)) {
    errors.push(
      `$.project.aspect_ratio: giá trị "${String(project.aspect_ratio)}" không hợp lệ (${ENUMS.aspectRatio.join(", ")})`
    );
  }

  if (project.fps !== undefined) {
    if (!Number.isInteger(project.fps) || project.fps < 12 || project.fps > 60) {
      errors.push("$.project.fps: phải là số nguyên từ 12 đến 60");
    }
  }

  if (!("target_duration_sec" in project)) {
    errors.push('$.project: thiếu trường bắt buộc "target_duration_sec"');
  } else if (!isFiniteNumber(project.target_duration_sec) || project.target_duration_sec < 1) {
    errors.push("$.project.target_duration_sec: phải là số >= 1");
  }

  if (project.created_at !== undefined) {
    if (
      typeof project.created_at !== "string" ||
      !PATTERNS.isoDateTime.test(project.created_at) ||
      Number.isNaN(Date.parse(project.created_at))
    ) {
      errors.push(`$.project.created_at: "${String(project.created_at)}" không đúng chuẩn ISO 8601 date-time`);
    }
  }

  if (!isObject(project.style_bible)) {
    errors.push("$.project.style_bible: phải là object");
  } else {
    checkRequiredString(project.style_bible, "visual_style", "$.project.style_bible", errors);
  }
}

function validateScriptDoc(doc) {
  const errors = [];
  const warnings = [];

  if (!isObject(doc)) {
    return {
      ok: false,
      errors: ["$: root phải là JSON object"],
      warnings,
      stats: null,
    };
  }

  checkRequiredString(doc, "schema_version", "$", errors, PATTERNS.semver);
  if (doc.stage !== "01_script") {
    errors.push(`$.stage: phải là "01_script" (nhận "${String(doc.stage)}")`);
  }

  validateProject(doc.project, errors);

  // Characters
  const charIds = new Set();
  if (!Array.isArray(doc.characters)) {
    errors.push("$.characters: phải là mảng");
  } else {
    doc.characters.forEach((c, idx) => {
      const p = `$.characters[${idx}]`;
      if (!isObject(c)) {
        errors.push(`${p}: phải là object`);
        return;
      }
      checkRequiredString(c, "id", p, errors, PATTERNS.charId);
      if (typeof c.id === "string") {
        if (charIds.has(c.id)) {
          errors.push(`${p}.id: trùng lặp character ID "${c.id}"`);
        }
        charIds.add(c.id);
      }
      checkRequiredString(c, "name", p, errors);
      if (!("role" in c)) {
        errors.push(`${p}: thiếu trường bắt buộc "role"`);
      } else if (!ENUMS.characterRole.includes(c.role)) {
        errors.push(
          `${p}.role: giá trị "${String(c.role)}" không hợp lệ (${ENUMS.characterRole.join(", ")})`
        );
      }
      checkRequiredString(c, "visual_description", p, errors);
      if ("reference_image_prompt" in c) {
        warnings.push(`${p}.reference_image_prompt: nên để dành cho Bước [2] (Entity Locking)`);
      }
    });
  }

  // Locations
  const locIds = new Set();
  if (!Array.isArray(doc.locations)) {
    errors.push("$.locations: phải là mảng");
  } else {
    doc.locations.forEach((l, idx) => {
      const p = `$.locations[${idx}]`;
      if (!isObject(l)) {
        errors.push(`${p}: phải là object`);
        return;
      }
      checkRequiredString(l, "id", p, errors, PATTERNS.locId);
      if (typeof l.id === "string") {
        if (locIds.has(l.id)) {
          errors.push(`${p}.id: trùng lặp location ID "${l.id}"`);
        }
        locIds.add(l.id);
      }
      checkRequiredString(l, "name", p, errors);
      checkRequiredString(l, "visual_description", p, errors);
      if (l.time_of_day !== undefined && !ENUMS.timeOfDay.includes(l.time_of_day)) {
        errors.push(
          `${p}.time_of_day: giá trị "${String(l.time_of_day)}" không hợp lệ (${ENUMS.timeOfDay.join(", ")})`
        );
      }
      if ("reference_image_prompt" in l) {
        warnings.push(`${p}.reference_image_prompt: nên để dành cho Bước [2] (Entity Locking)`);
      }
    });
  }

  // Props (optional)
  const propIds = new Set();
  if (doc.props !== undefined) {
    if (!Array.isArray(doc.props)) {
      errors.push("$.props: phải là mảng");
    } else {
      doc.props.forEach((pr, idx) => {
        const p = `$.props[${idx}]`;
        if (!isObject(pr)) {
          errors.push(`${p}: phải là object`);
          return;
        }
        checkRequiredString(pr, "id", p, errors, PATTERNS.propId);
        if (typeof pr.id === "string") {
          if (propIds.has(pr.id)) {
            errors.push(`${p}.id: trùng lặp prop ID "${pr.id}"`);
          }
          propIds.add(pr.id);
        }
        checkRequiredString(pr, "name", p, errors);
        checkRequiredString(pr, "visual_description", p, errors);
        if ("reference_image_prompt" in pr) {
          warnings.push(`${p}.reference_image_prompt: nên để dành cho Bước [2] (Entity Locking)`);
        }
      });
    }
  }

  // Scenes & Beats
  const sceneIds = new Set();
  const beatIds = new Set();
  let totalDuration = 0;

  if (!Array.isArray(doc.scenes) || doc.scenes.length === 0) {
    errors.push("$.scenes: phải là mảng có tối thiểu 1 scene");
  } else {
    doc.scenes.forEach((scene, sIdx) => {
      const sp = `$.scenes[${sIdx}]`;
      if (!isObject(scene)) {
        errors.push(`${sp}: phải là object`);
        return;
      }
      checkRequiredString(scene, "scene_id", sp, errors, PATTERNS.sceneId);
      if (typeof scene.scene_id === "string") {
        if (sceneIds.has(scene.scene_id)) {
          errors.push(`${sp}.scene_id: trùng lặp scene ID "${scene.scene_id}"`);
        }
        sceneIds.add(scene.scene_id);
      }
      if (!Number.isInteger(scene.order) || scene.order < 1) {
        errors.push(`${sp}.order: phải là số nguyên >= 1`);
      }
      checkRequiredString(scene, "title", sp, errors);

      if (!("location_id" in scene)) {
        errors.push(`${sp}: thiếu trường bắt buộc "location_id" (chuỗi loc_* hoặc null)`);
      } else if (scene.location_id !== null) {
        if (typeof scene.location_id !== "string" || !PATTERNS.locId.test(scene.location_id)) {
          errors.push(
            `${sp}.location_id: "${String(scene.location_id)}" không khớp pattern ${PATTERNS.locId}`
          );
        } else if (!locIds.has(scene.location_id)) {
          errors.push(
            `${sp}.location_id: không tìm thấy location "${scene.location_id}" trong $.locations`
          );
        }
      }

      checkRequiredString(scene, "summary", sp, errors);

      if (!Array.isArray(scene.beats) || scene.beats.length === 0) {
        errors.push(`${sp}.beats: phải là mảng có tối thiểu 1 beat`);
        return;
      }

      scene.beats.forEach((beat, bIdx) => {
        const bp = `${sp}.beats[${bIdx}]`;
        if (!isObject(beat)) {
          errors.push(`${bp}: phải là object`);
          return;
        }
        checkRequiredString(beat, "beat_id", bp, errors, PATTERNS.beatId);
        if (typeof beat.beat_id === "string") {
          if (beatIds.has(beat.beat_id)) {
            errors.push(`${bp}.beat_id: trùng lặp beat ID "${beat.beat_id}"`);
          }
          beatIds.add(beat.beat_id);
        }
        if (!Number.isInteger(beat.order) || beat.order < 1) {
          errors.push(`${bp}.order: phải là số nguyên >= 1`);
        }

        if (
          !isFiniteNumber(beat.estimated_duration_sec) ||
          beat.estimated_duration_sec < 1 ||
          beat.estimated_duration_sec > 60
        ) {
          errors.push(`${bp}.estimated_duration_sec: phải là số từ 1 đến 60`);
        } else {
          totalDuration += beat.estimated_duration_sec;
          if (beat.estimated_duration_sec > 10) {
            warnings.push(
              `${bp}.estimated_duration_sec (${beat.estimated_duration_sec}s > 10s): Bước [3] nên tách beat này thành nhiều shot 4–8s`
            );
          }
        }

        if (!("character_ids" in beat)) {
          errors.push(`${bp}: thiếu trường bắt buộc "character_ids"`);
        } else {
          checkUniqueArrayOfIds(beat.character_ids, `${bp}.character_ids`, PATTERNS.charId, errors);
          if (Array.isArray(beat.character_ids)) {
            beat.character_ids.forEach((cid, cIdx) => {
              if (typeof cid === "string" && PATTERNS.charId.test(cid) && !charIds.has(cid)) {
                errors.push(
                  `${bp}.character_ids[${cIdx}]: không tìm thấy character "${cid}" trong $.characters`
                );
              }
            });
          }
        }

        if (beat.prop_ids !== undefined) {
          checkUniqueArrayOfIds(beat.prop_ids, `${bp}.prop_ids`, PATTERNS.propId, errors);
          if (Array.isArray(beat.prop_ids)) {
            beat.prop_ids.forEach((pid, pIdx) => {
              if (typeof pid === "string" && PATTERNS.propId.test(pid) && !propIds.has(pid)) {
                errors.push(
                  `${bp}.prop_ids[${pIdx}]: không tìm thấy prop "${pid}" trong $.props`
                );
              }
            });
          }
        }

        checkRequiredString(beat, "action_summary", bp, errors);

        if (beat.narration !== undefined && beat.narration !== null) {
          if (!isObject(beat.narration)) {
            errors.push(`${bp}.narration: phải là object hoặc null`);
          } else {
            checkRequiredString(beat.narration, "text", `${bp}.narration`, errors);
            if (
              beat.narration.speaker_id !== undefined &&
              beat.narration.speaker_id !== null
            ) {
              if (
                typeof beat.narration.speaker_id !== "string" ||
                !PATTERNS.charId.test(beat.narration.speaker_id)
              ) {
                errors.push(
                  `${bp}.narration.speaker_id: "${String(beat.narration.speaker_id)}" không khớp pattern ${PATTERNS.charId}`
                );
              } else if (!charIds.has(beat.narration.speaker_id)) {
                errors.push(
                  `${bp}.narration.speaker_id: không tìm thấy character "${beat.narration.speaker_id}" trong $.characters`
                );
              }
            }
          }
        }

        if (beat.dialogue !== undefined) {
          if (!Array.isArray(beat.dialogue)) {
            errors.push(`${bp}.dialogue: phải là mảng`);
          } else {
            beat.dialogue.forEach((line, dIdx) => {
              const dp = `${bp}.dialogue[${dIdx}]`;
              if (!isObject(line)) {
                errors.push(`${dp}: phải là object`);
                return;
              }
              checkRequiredString(line, "character_id", dp, errors, PATTERNS.charId);
              if (
                typeof line.character_id === "string" &&
                PATTERNS.charId.test(line.character_id) &&
                !charIds.has(line.character_id)
              ) {
                errors.push(
                  `${dp}.character_id: không tìm thấy character "${line.character_id}" trong $.characters`
                );
              }
              checkRequiredString(line, "text", dp, errors);
            });
          }
        }

        if ("image_prompt" in beat || "video_prompt" in beat) {
          warnings.push(`${bp}: image_prompt/video_prompt nên để dành cho Bước [3] (Shot Breakdown)`);
        }
      });
    });
  }

  const target = doc.project?.target_duration_sec;
  if (isFiniteNumber(target) && target > 0 && beatIds.size > 0) {
    const diffRatio = Math.abs(totalDuration - target) / target;
    if (diffRatio > 0.2) {
      const pct = Math.round(diffRatio * 100);
      warnings.push(
        `Tổng thời lượng ước tính (${totalDuration}s) lệch ${pct}% so với target_duration_sec (${target}s)`
      );
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      characters: charIds.size,
      locations: locIds.size,
      props: propIds.size,
      scenes: sceneIds.size,
      beats: beatIds.size,
      totalDurationSec: Number(totalDuration.toFixed(2)),
      targetDurationSec: target ?? null,
    },
  };
}

function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error("Cách dùng: node validate_script.mjs <01_script.json> [file2.json ...]");
    process.exit(1);
  }

  let hasFailure = false;
  for (const file of files) {
    const absPath = path.resolve(process.cwd(), file);
    let doc;
    try {
      doc = JSON.parse(fs.readFileSync(absPath, "utf8"));
    } catch (err) {
      hasFailure = true;
      console.error(`[FAIL] ${file}: Không thể đọc/parse JSON: ${err.message}`);
      continue;
    }

    const result = validateScriptDoc(doc);
    if (result.ok) {
      const s = result.stats;
      console.log(
        `[PASS] ${file} | chars=${s.characters}, locs=${s.locations}, props=${s.props}, scenes=${s.scenes}, beats=${s.beats}, duration=${s.totalDurationSec}s (target=${s.targetDurationSec ?? "?"}s)`
      );
    } else {
      hasFailure = true;
      console.error(`[FAIL] ${file} (${result.errors.length} lỗi)`);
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
