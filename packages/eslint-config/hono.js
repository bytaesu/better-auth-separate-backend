import js from "@eslint/js";
import honoBaseConfig from "@hono/eslint-config";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

import { config as baseConfig } from "./base.js";

export const config = tseslint.config(
  ...baseConfig,
  js.configs.recommended,
  eslintConfigPrettier,
  // for TypeScript
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  // for JavaScript
  {
    files: ["**/*.js", "**/*.jsx", "**/*.mjs", "**/*.cjs"],
    ...tseslint.configs.disableTypeChecked,
  },
  ...honoBaseConfig,
  {
    rules: {
      "import-x/order": "off",
    },
  },
);
