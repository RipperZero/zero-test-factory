import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import configPrettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
// import storybook from "eslint-plugin-storybook";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
// import storybook from "eslint-plugin-storybook";

export default defineConfig(
  globalIgnores([
    "dist",
    "node_modules",
    "vite.config.mts",
    "public",
    "storybook-static",
  ]),
  // ...storybook.configs["flat/recommended"],
  {
    // files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      eslintReact.configs["recommended-typescript"],
    ],
    languageOptions: {
      ecmaVersion: "latest",
      parserOptions: {
        ecmaFeatures: {
          // Enable JSX parsing so ESLint can parse <Component /> syntax
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        // Tell ESLint React is globally available (for automatic JSX runtime)
        React: "readonly",
        // Tell ESLint NodeJS is globally available
        NodeJS: "readonly",
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      // #region ban [@eslint-react/eslint-plugin]'s hook check ---start
      /**
       * Use the official `eslint-plugin-react-hooks` for Hooks and
       * React Compiler checks to avoid duplicate diagnostics.
       *
       * After upgrading either plugin:
       * 1. Review overlapping rules using `eslint --print-config`.
       * 2. Add or remove overrides as rule coverage changes.
       * 3. Run `pnpm exec eslint . --no-quiet` to verify the results.
       */
      "@eslint-react/rules-of-hooks": "off",
      "@eslint-react/exhaustive-deps": "off",
      "@eslint-react/static-components": "off",
      "@eslint-react/use-memo": "off",
      "@eslint-react/error-boundaries": "off",
      "@eslint-react/purity": "off",
      "@eslint-react/set-state-in-effect": "off",
      "@eslint-react/set-state-in-render": "off",
      "@eslint-react/unsupported-syntax": "off",
      // #endregion ban [@eslint-react/eslint-plugin]'s hook check ---end
      "react-hooks/immutability": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/set-state-in-effect": "warn",

      "@eslint-react/no-missing-key": "warn",

      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],

      "no-restricted-imports": [
        "error",
        {
          patterns: [{ regex: "^@mui/[^/]+$" }],
        },
      ],
      "no-extra-boolean-cast": "off",
      "no-empty": "warn",
      "no-undef": "error",
      "no-irregular-whitespace": "warn",
      "no-useless-assignment": "off",
    },
  },
  configPrettier,
);
