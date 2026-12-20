import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-config-next already registers the jsx-a11y plugin; raise its full
  // recommended rule set to errors (it only enables a few by default).
  { rules: jsxA11y.flatConfigs.recommended.rules },
  // Project rule: no file over 500 lines.
  {
    rules: {
      "max-lines": ["error", { max: 500, skipBlankLines: false, skipComments: false }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Test output and design scratch.
    "playwright-report/**",
    "test-results/**",
    "coverage/**",
    ".impeccable/**",
  ]),
]);

export default eslintConfig;
