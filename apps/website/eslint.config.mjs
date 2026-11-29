import { nextJsConfig } from "@repo/eslint-config/next-js";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,
  {
    // `.next-*` covers per-session dist dirs (NEXT_DIST_DIR), so a second
    // agent's dev server output is never linted.
    ignores: [".next/**", ".next-*/**", "next-env.d.ts"],
  },
];
