#!/usr/bin/env node
/**
 * Deterministic Stage 4 assembler, status checker, and final contract gate
 * for the cong-pro-max AI video pre-production pipeline.
 *
 * Usage:
 *   node assemble_handoff.mjs <project_dir> [--out <output_path>] [--status] [--init]
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../../../..");

const VALIDATORS = {
  script: path.join(REPO_ROOT, "cong-pro-max/skills/video-script-writer/scripts/validate_script.mjs"),
  characters: path.join(REPO_ROOT, "cong-pro-max/skills/video-character-designer/scripts/validate_characters.mjs"),
  world: path.join(REPO_ROOT, "cong-pro-max/skills/video-location-prop-designer/scripts/validate_locations_props.mjs"),
  shots: path.join(REPO_ROOT, "cong-pro-max/skills/video-shot-prompt-director/scripts/validate_shots.mjs"),
  contract: path.join(REPO_ROOT, "data-contract/validate.mjs"),
};

const CONTRACT_SCHEMA_PATH = path.join(REPO_ROOT, "data-contract/video-handoff.schema.json");

const STEP_DIRS = ["step-1", "step-2", "step-3", "step-4"];

const CHECKPOINTS = [
  { key: "script", file: "step-1/01_script.json", stage: "Stage 1 (Script)", skill: "video-script-writer" },
  { key: "characters", file: "step-2/02_characters.json", stage: "Stage 2a (Characters)", skill: "video-character-designer" },
  { key: "world", file: "step-2/02_locations_props.json", stage: "Stage 2b (Locations & Props)", skill: "video-location-prop-designer" },
  { key: "shots", file: "step-3/03_shots.json", stage: "Stage 3 (Shots & Prompts)", skill: "video-shot-prompt-director" },
];

function usage() {
  console.error("Cách dùng: node assemble_handoff.mjs <project_dir> [--out <output_path>] [--status] [--init]");
}

function parseArgs(argv) {
  let projectDir = null;
  let outPath = null;
  let statusOnly = false;
  let initOnly = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--status") {
      statusOnly = true;
    } else if (arg === "--init") {
      initOnly = true;
    } else if (arg === "--out") {
      if (i + 1 >= argv.length) throw new Error("Thiếu đường dẫn sau --out");
      outPath = argv[++i];
    } else if (!arg.startsWith("--") && !projectDir) {
      projectDir = arg;
    } else {
      throw new Error(`Tham số không hợp lệ: ${arg}`);
    }
  }

  return { projectDir, outPath, statusOnly, initOnly };
}

function initProjectDirs(projectDir) {
  const absDir = path.resolve(process.cwd(), projectDir);
  for (const stepDir of STEP_DIRS) {
    fs.mkdirSync(path.join(absDir, stepDir), { recursive: true });
  }
  console.log(`[INIT] Đã tạo khung 4 bước trong ${absDir}: ${STEP_DIRS.join(", ")}`);
}

function printStatus(projectDir) {
  const absDir = path.resolve(process.cwd(), projectDir);
  if (!fs.existsSync(absDir)) {
    console.log(`[STATUS] Thư mục chưa tồn tại: ${absDir}`);
    console.log(`  - Bước tiếp theo: chạy --init rồi chạy Stage 1 (video-script-writer)`);
    return;
  }

  console.log(`[STATUS] ${absDir}`);
  let nextStage = null;
  for (const cp of CHECKPOINTS) {
    const full = path.join(absDir, cp.file);
    const exists = fs.existsSync(full);
    console.log(`  - [${exists ? "DONE" : "MISSING"}] ${cp.stage}: ${cp.file}`);
    if (!exists && !nextStage) nextStage = cp;
  }

  const step4Dir = path.join(absDir, "step-4");
  const handoffFiles = fs.existsSync(step4Dir)
    ? fs.readdirSync(step4Dir).filter((name) => name.endsWith(".handoff.json"))
    : [];
  if (handoffFiles.length > 0) {
    for (const hf of handoffFiles) {
      console.log(`  - [DONE] Stage 4 (Handoff): step-4/${hf}`);
    }
  } else {
    console.log("  - [MISSING] Stage 4 (Handoff): step-4/<project_id>.handoff.json");
  }

  if (nextStage) {
    console.log(`  -> Bước tiếp theo: chạy ${nextStage.stage} (${nextStage.skill})`);
  } else if (handoffFiles.length === 0) {
    console.log(`  -> Bước tiếp theo: chạy Stage 4 (node assemble_handoff.mjs "${projectDir}")`);
  } else {
    console.log("  -> Hoàn tất cả 4 bước. Sẵn sàng bàn giao!");
  }
}

function runValidator(label, scriptPath, args, routeHint) {
  console.log(`\n--- Validating ${label} ---`);
  const res = spawnSync(process.execPath, [scriptPath, ...args], {
    encoding: "utf8",
  });
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
  if (res.error) {
    console.error(`[FAIL] Không thể chạy validator ${label}: ${res.error.message}`);
    process.exit(1);
  }
  if (res.status !== 0) {
    console.error(`\n[ABORT] ${label} thất bại (exit ${res.status}). Hãy sửa ở: ${routeHint}`);
    process.exit(1);
  }
}

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    usage();
    process.exit(1);
  }

  if (!args.projectDir) {
    usage();
    process.exit(1);
  }

  if (args.initOnly) {
    initProjectDirs(args.projectDir);
    process.exit(0);
  }

  if (args.statusOnly) {
    printStatus(args.projectDir);
    process.exit(0);
  }

  const absDir = path.resolve(process.cwd(), args.projectDir);
  if (!fs.existsSync(absDir)) {
    console.error(`[FAIL] Không tìm thấy thư mục dự án: ${absDir}`);
    process.exit(1);
  }

  // 1. Check required checkpoints exist
  const missing = [];
  const paths = {};
  for (const cp of CHECKPOINTS) {
    const full = path.join(absDir, cp.file);
    paths[cp.key] = full;
    if (!fs.existsSync(full)) missing.push(cp);
  }

  if (missing.length > 0) {
    console.error(`[FAIL] Thiếu ${missing.length} file checkpoint trong ${absDir}:`);
    for (const cp of missing) {
      console.error(`  - ${cp.file} (${cp.stage} -> chạy skill ${cp.skill})`);
    }
    process.exit(1);
  }

  // 2. Run all 4 stage validators in order
  runValidator(
    "Stage 1 (step-1/01_script.json)",
    VALIDATORS.script,
    [paths.script],
    "Stage 1 (video-script-writer -> step-1/01_script.json)"
  );
  runValidator(
    "Stage 2a (step-2/02_characters.json)",
    VALIDATORS.characters,
    [paths.characters, "--script", paths.script],
    "Stage 2a (video-character-designer -> step-2/02_characters.json)"
  );
  runValidator(
    "Stage 2b (step-2/02_locations_props.json)",
    VALIDATORS.world,
    [paths.world, "--script", paths.script],
    "Stage 2b (video-location-prop-designer -> step-2/02_locations_props.json)"
  );
  runValidator(
    "Stage 3 (step-3/03_shots.json)",
    VALIDATORS.shots,
    [
      paths.shots,
      "--script",
      paths.script,
      "--characters",
      paths.characters,
      "--world",
      paths.world,
    ],
    "Stage 3 (video-shot-prompt-director -> step-3/03_shots.json)"
  );

  // 3. Assemble final handoff JSON deterministically
  const scriptDoc = loadJson(paths.script);
  const charsDoc = loadJson(paths.characters);
  const worldDoc = loadJson(paths.world);
  const shotsDoc = loadJson(paths.shots);

  const projectId = scriptDoc.project.id;
  const outputPath = args.outPath
    ? path.resolve(process.cwd(), args.outPath)
    : path.join(absDir, "step-4", `${projectId}.handoff.json`);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const relativeSchema = path
    .relative(path.dirname(outputPath), CONTRACT_SCHEMA_PATH)
    .replace(/\\/g, "/");

  const project = { ...scriptDoc.project };
  if (!project.created_at) {
    project.created_at = new Date().toISOString();
  }

  const handoff = {
    $schema: relativeSchema,
    schema_version: "1.0.0",
    project,
    characters: charsDoc.characters,
    locations: worldDoc.locations,
    props: worldDoc.props,
    scenes: shotsDoc.scenes,
    extensions: {
      pipeline: "cong-pro-max",
      assembled_at: new Date().toISOString(),
    },
  };

  fs.writeFileSync(outputPath, `${JSON.stringify(handoff, null, 2)}\n`, "utf8");

  // 4. Final contract gate
  runValidator(
    "Stage 4 Final Contract (data-contract/validate.mjs)",
    VALIDATORS.contract,
    [outputPath],
    "Kiểm tra lại checkpoint nguồn tương ứng rồi chạy lại assemble_handoff.mjs"
  );

  console.log(`\n[READY FOR HANDOFF] ${outputPath}`);
  process.exit(0);
}

main();
