// #!/usr/bin/env node
/**
 * Export every pi session into one flat folder.
 *
 * Filename: `<YYYYMMDD> <HHmm> <folder> <title>.<ext>`
 *   - date is the session's created timestamp (local time)
 *   - folder is the absolute cwd, slashes -> spaces, with FOLDER_STRIP_PATTERNS removed
 *   - title is the session name, else the first user message
 *
 * Usage: node export.js
 */
"use strict";

const { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { readdir } = require("node:fs/promises");
const { execFile } = require("node:child_process");
const { homedir } = require("node:os");
const { join } = require("node:path");
const { createInterface } = require("node:readline");
const { promisify } = require("node:util");

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const SESSIONS_DIR = process.env.PI_SESSION_DIR || join(homedir(), ".pi/agent/sessions");
const OUTPUT_DIR = "/home/fira/Documents/f/drafts";
// const OUTPUT_DIR = "/home/fira/Documents/tmp";

const EXPORT_JSONL = true;
const EXPORT_HTML = false;
// const EXPORT_HTML = true;
const OVERWRITE = true;
const PI_BIN = process.env.PI_BIN || "pi";

// Longest match wins. These are prefixes of the flattened absolute cwd.
const FOLDER_STRIP_PATTERNS = [
	"home fira Documents f",
	"home fira Projects",
	"home fira",
];

// Per-field limits, in characters.
const FOLDER_MAX = 60;
const TITLE_MAX = 80;
// Total stem limit, before the extension and collision suffix.
const FILENAME_MAX = 180;

const INVALID_FILENAME_CHARS = /[<>:"/\\|?*\u0000-\u001f]/g;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function walk(dir) {
	const out = [];
	for (const ent of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, ent.name);
		if (ent.isDirectory()) out.push(...(await walk(path)));
		else if (ent.isFile() && ent.name.endsWith(".jsonl")) out.push(path);
	}
	return out;
}

function textOf(content) {
	if (typeof content === "string") return content;
	if (!Array.isArray(content)) return "";
	return content
		.filter((block) => block && block.type === "text")
		.map((block) => block.text)
		.join(" ");
}

function clean(value) {
	return String(value ?? "")
		.replace(INVALID_FILENAME_CHARS, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function slice(value, max) {
	return value.length > max ? value.slice(0, max).trim() : value;
}

function withSuffix(base, suffix) {
	const room = Math.max(0, FILENAME_MAX - suffix.length - 1);
	return `${slice(base, room)} ${suffix}`.trim();
}
function formatDate(date) {
	const pad = (n) => String(n).padStart(2, "0");
	return [
		`${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`,
		`${pad(date.getHours())}${pad(date.getMinutes())}`,
	].join(" ");
}

function folderFromCwd(cwd) {
	let folder = clean(String(cwd).replace(/^\/+/, "").replace(/[\\/]+/g, " "));

	const patterns = [...FOLDER_STRIP_PATTERNS].sort((a, b) => b.length - a.length);
	for (const pattern of patterns) {
		if (folder === pattern) {
			folder = "";
			break;
		}
		if (folder.startsWith(`${pattern} `)) {
			folder = folder.slice(pattern.length).trim();
			break;
		}
	}

	return slice(folder, FOLDER_MAX);
}

async function readSession(path) {
	let header = null;
	let name = "";
	let firstUserMessage = "";
	let messageCount = 0;

	const rl = createInterface({ input: createReadStream(path, "utf8"), crlfDelay: Infinity });
	try {
		for await (const line of rl) {
			if (!line.trim()) continue;

			let entry;
			try {
				entry = JSON.parse(line);
			} catch {
				continue;
			}

			if (!header) {
				if (entry.type !== "session") return null;
				header = entry;
				continue;
			}

			if (entry.type === "session_info") {
				name = entry.name?.trim() || "";
			}

			if (entry.type !== "message") continue;
			messageCount++;

			if (!firstUserMessage && entry.message?.role === "user") {
				firstUserMessage = textOf(entry.message.content);
			}
		}
	} finally {
		rl.close();
	}

	if (!header) return null;

	const created = new Date(header.timestamp);
	return {
		path,
		id: header.id,
		cwd: header.cwd || "",
		name,
		firstUserMessage,
		messageCount,
		created: Number.isNaN(created.getTime()) ? null : created,
	};
}

function makeBaseName(session, used) {
	const date = session.created ? formatDate(session.created) : "00000000 0000";
	const folder = folderFromCwd(session.cwd);
	const title = slice(clean(session.name || session.firstUserMessage || "untitled"), TITLE_MAX);

	let base = [date, folder, title].filter(Boolean).join(" ");
	base = clean(base);
	if (!base) base = "session";
	base = slice(base, FILENAME_MAX);

	if (used.has(base.toLowerCase())) {
		base = withSuffix(base, String(session.id).slice(0, 8));
	}
	for (let n = 2; used.has(base.toLowerCase()); n++) {
		base = withSuffix(base, String(n));
	}

	used.add(base.toLowerCase());
	return base;
}

function runPiExport(input, output) {
	return promisify(execFile)(PI_BIN, ["--export", input, output]);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
	if (!existsSync(SESSIONS_DIR)) {
		throw new Error(`Sessions directory not found: ${SESSIONS_DIR}`);
	}

	mkdirSync(OUTPUT_DIR, { recursive: true });

	const files = await walk(SESSIONS_DIR);
	const sessions = [];
	for (const file of files) {
		const session = await readSession(file);
		if (session) sessions.push(session);
		else console.warn(`Skipping unreadable session: ${file}`);
	}

	sessions.sort((a, b) => (a.created?.getTime() ?? 0) - (b.created?.getTime() ?? 0));

	const used = new Set();
	let jsonlCount = 0;
	let htmlCount = 0;
	let htmlErrors = 0;

	for (let i = 0; i < sessions.length; i++) {
		const session = sessions[i];
		const base = makeBaseName(session, used);

		if (EXPORT_JSONL) {
			const output = join(OUTPUT_DIR, `${base}.jsonl`);
			if (OVERWRITE || !existsSync(output)) {
				writeFileSync(output, readFileSync(session.path));
				jsonlCount++;
			}
		}

		if (EXPORT_HTML) {
			const output = join(OUTPUT_DIR, `${base}.html`);
			if (OVERWRITE || !existsSync(output)) {
				try {
					await runPiExport(session.path, output);
					htmlCount++;
				} catch (error) {
					htmlErrors++;
					console.warn(`HTML export failed for ${session.path}: ${error.message}`);
				}
			}
		}

		process.stderr.write(`\rExported ${i + 1}/${sessions.length}`);
	}
	process.stderr.write("\n");

	console.log(
		`Done: ${sessions.length} sessions, ${jsonlCount} jsonl, ${htmlCount} html` +
			(htmlErrors ? `, ${htmlErrors} html errors` : ""),
	);
	console.log(`Output: ${OUTPUT_DIR}`);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});