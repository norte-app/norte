import jsdoc from "eslint-plugin-jsdoc";
import promise from "eslint-plugin-promise";
import tseslint from "typescript-eslint";

/** Edge-case ESLint only. Biome owns format, TS, React, a11y and security. */
export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "apps/api/**",
      "docs/**",
      "infra/**",
    ],
  },
  {
    files: ["apps/web/**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      jsdoc,
      promise,
    },
    rules: {
      "jsdoc/check-param-names": "error",
      "jsdoc/check-types": "error",
      "jsdoc/valid-types": "error",
      "jsdoc/no-undefined-types": "off",
      "jsdoc/require-jsdoc": "off",
      "promise/param-names": "error",
    },
  },
];
