import { config } from "@workspace/eslint-config/hono";

/** @type {import("eslint").Linter.Config} */
export default [
  {
    ignores: ["eslint.config.mjs", "worker-configuration.d.ts"],
  },
  ...config,
];
