import { v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BKVfs3HG.js
var import_jsx_runtime = require_jsx_runtime();
var PROJECTS = [
	"tiger-pixel-reef-palm",
	"blend-palm-coral-delta",
	"terra-branch-ruby-coral",
	"timber-cinder-blend-craft"
];
function projectUrl(slug) {
	return `https://rowlandshepard.github.io/${slug}/`;
}
function displayName(slug) {
	return slug.replaceAll("-", " ");
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-dvh overflow-hidden px-5 py-16 sm:px-8 sm:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklab,var(--color-fg)_6%,transparent)_0%,_transparent_55%)]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto w-full max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.22em] text-subtle uppercase",
					children: "rowlandshepard.github.io"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl font-medium leading-tight tracking-tight text-fg sm:text-5xl",
					children: "Project menu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-pretty text-base leading-relaxed text-muted",
					children: "Choose a project to open it on GitHub Pages."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Projects",
					className: "mt-10 flex flex-col gap-3",
					children: PROJECTS.map((slug, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: projectUrl(slug),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "group flex min-h-14 items-center gap-4 rounded-xl border border-border bg-surface px-4 py-4 transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out-soft)] hover:border-accent-line hover:bg-surface-hover active:scale-[0.99] sm:px-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs tabular-nums text-subtle",
								children: String(index + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-display text-lg font-medium capitalize leading-snug tracking-tight text-fg",
									children: displayName(slug)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block truncate font-mono text-xs text-subtle",
									children: projectUrl(slug)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "size-5 shrink-0 text-muted transition-transform duration-150 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg",
								"aria-hidden": "true"
							})
						]
					}, slug))
				})
			]
		})]
	});
}
//#endregion
export { Home as component };
