/**
 * Design-token and class parity tests.
 *
 * These exist because the stylesheet used to be generated from a JS palette that
 * `:root` silently overwrote: every colour in the build came from somewhere other
 * than the file documented as the source of truth. The tests below make that class
 * of failure impossible without a build step.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Vitest runs from the repository root (pnpm test / pnpm build).
const repoRoot = process.cwd();
const cssPath = path.join(repoRoot, "src/theme/ia.css");
const cssSource = readFileSync(cssPath, "utf8");
const css = cssSource.replace(/\/\*[\s\S]*?\*\//g, "");

const rootBlockMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
const rootBlock = rootBlockMatch ? rootBlockMatch[1] : "";

const definedTokens = new Set(
	[...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]),
);

// Class selectors may be escaped (`.md\:flex-row`); normalise them back to the
// token a component would write in className.
const definedClasses = new Set(
	[...css.matchAll(/\.([A-Za-z_][\w-]*(?:\\:[\w-]+)*)/g)].map((match) =>
		match[1].replace(/\\:/g, ":"),
	),
);

function walk(dir) {
	return readdirSync(dir).flatMap((entry) => {
		const full = path.join(dir, entry);
		if (statSync(full).isDirectory()) {
			return entry === "__tests__" || entry === "__snapshots__"
				? []
				: walk(full);
		}
		return /\.(jsx?|tsx?)$/.test(entry) ? [full] : [];
	});
}

const sourceFiles = walk(path.join(repoRoot, "src")).filter(
	(file) => file !== cssPath && !file.endsWith("tokens.test.js"),
);

/**
 * Classes that intentionally have no rules: behaviour hooks read by JS, kbar's
 * own portal nodes, and conditional flags whose styling lives on a sibling class.
 */
const UNSTYLED_HOOKS = new Set([
	"kbar-backdrop",
	"kbar-icon",
	"kbar-section-header",
	"ia-topnav",
	"site-mobile-search",
	"radar-label",
	"radar-details",
	"compact",
	"project-timeline--compact",
]);

function classTokensIn(source) {
	const tokens = new Set();
	const attributePattern = /className=(?:"([^"]*)"|\{`([^`]*)`\}|\{([^}]*)\})/g;

	for (const match of source.matchAll(attributePattern)) {
		const raw = [match[1], match[2], match[3]].filter(Boolean).join(" ");

		// Quoted strings inside the expression: conditional class names such as
		// `active ? " is-active" : ""` are real tokens.
		const literals = [...raw.matchAll(/"([^"]*)"|'([^']*)'|`([^`]*)`/g)]
			.map((literal) => literal[1] ?? literal[2] ?? literal[3] ?? "")
			.join(" ");

		// Bare tokens outside the interpolations.
		const bare = raw.replace(/\$\{[^}]*\}/g, " ");

		for (const token of `${literals} ${bare}`.split(/\s+/)) {
			const clean = token.replace(/^["'`]+|["'`]+$/g, "");
			if (/^[a-z][\w:-]*$/.test(clean)) {
				tokens.add(clean);
			}
		}
	}

	return tokens;
}

const usedClasses = new Set();
for (const file of sourceFiles) {
	for (const token of classTokensIn(readFileSync(file, "utf8"))) {
		usedClasses.add(token);
	}
}

/** Values a component sets inline, not design tokens. Each has a CSS fallback. */
const COMPONENT_PROPERTIES = new Set([
	"--dot-color",
	"--ring-color",
	"--status-color",
	"--tag-color",
]);

/**
 * Instance values, not design tokens: a component sets --accent on one element
 * to carry a data-supplied colour. Each rule that reads it supplies its own
 * fallback, so it must not be declared on :root.
 */
const RUNTIME_VARS = new Set(["--accent"]);

const usedTokens = new Set();
for (const file of [...sourceFiles, cssPath]) {
	const source = readFileSync(file, "utf8");
	for (const match of source.matchAll(/var\(\s*(--[\w-]+)/g)) {
		usedTokens.add(match[1]);
	}
}

describe("design tokens", () => {
	it("declares every custom property the stylesheet and components consume", () => {
		const missing = [...usedTokens]
			.filter(
				(token) =>
					!definedTokens.has(token) &&
					!COMPONENT_PROPERTIES.has(token) &&
					!RUNTIME_VARS.has(token),
			)
			.sort();
		expect(missing).toEqual([]);
	});

	it("declares palette tokens on :root so components can read them", () => {
		const rootTokens = new Set(
			[...rootBlock.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]),
		);
		const colourTokens = [...usedTokens].filter((token) =>
			/^--ia-(ink|surface|page|rule|link|blue|category|book|yellow|green|danger|chrome|overlay|chart|status)/.test(
				token,
			),
		);

		for (const token of colourTokens) {
			expect(rootTokens.has(token), `${token} must be declared on :root`).toBe(
				true,
			);
		}
	});

	it("keeps every colour literal inside the :root token block", () => {
		const withoutRoot = css.replace(/:root\s*\{[\s\S]*?\n\}/, "");
		const literals = [
			...withoutRoot.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/g),
		].map((match) => {
			const line = withoutRoot.slice(0, match.index).split("\n").length;
			return `${match[0]} (ia.css:${line + 2})`;
		});

		expect(literals).toEqual([]);
	});

	it("keeps colour literals out of component source", () => {
		const offenders = [];
		for (const file of sourceFiles) {
			if (!file.endsWith(".jsx")) continue;
			const source = readFileSync(file, "utf8");
			for (const match of source.matchAll(
				/(?:fill|stroke|color|background|borderColor)\s*[:=]\s*["'](#[0-9a-fA-F]{3,8}|(?:rgba?)\([^)]*\))["']/g,
			)) {
				offenders.push(
					`${path.relative(repoRoot, file)}: ${match[0].slice(0, 60)}`,
				);
			}
		}
		expect(offenders).toEqual([]);
	});
});

describe("stylesheet coverage", () => {
	it("styles every class the components apply", () => {
		const unstyled = [...usedClasses]
			.filter(
				(token) =>
					!definedClasses.has(token) &&
					!UNSTYLED_HOOKS.has(token) &&
					!/^(is-|has-|js-)/.test(token),
			)
			.sort();
		expect(unstyled).toEqual([]);
	});

	it("keeps no rule for a class nothing applies", () => {
		const unused = [...definedClasses]
			.filter((token) => !usedClasses.has(token) && !UNSTYLED_HOOKS.has(token))
			.sort();
		expect(unused).toEqual([]);
	});
});
