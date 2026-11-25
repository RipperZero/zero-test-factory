# zero-test-factory

A playground for React 19 and TypeScript 7 experiments, built with Vite 8. It includes Storybook examples, Playwright tests, and GraphQL type generation.

## Getting started

Use Node.js 26.13.1 or later and pnpm. The `.node-version` file pins the project's Node.js version for version managers such as fnm.

```sh
pnpm install
pnpm run dev
```

Open the local URL printed by Vite. The development server is configured to use port 1234.

## Common commands

| Command                          | What it does                                               |
| -------------------------------- | ---------------------------------------------------------- |
| `pnpm run lint`                  | Run Oxlint.                                                |
| `pnpm run typecheck`             | Run the project's TypeScript 7 compiler in build mode.     |
| `pnpm exec oxfmt --check`        | Check formatting.                                          |
| `pnpm exec oxfmt --write <path>` | Format a file or directory in place.                       |
| `pnpm run build`                 | Type-check and build the Vite app.                         |
| `pnpm run preview`               | Preview the built app locally.                             |
| `pnpm run storybook`             | Start Storybook on port 6006.                              |
| `pnpm run build-storybook`       | Build static Storybook output.                             |
| `pnpm run test:e2e:install`      | Install Playwright's Chromium browser.                     |
| `pnpm run test:e2e`              | Run Playwright tests.                                      |
| `pnpm run generate`              | Regenerate GraphQL types and format the output with Oxfmt. |

## Linting and formatting

[Oxlint](.oxlintrc.json) runs the official `eslint-plugin-react-hooks` recommended rules under the `official-hooks/` prefix. It also runs selected native TypeScript and React rules. Type checking runs separately through `tsc`. The previous ESLint configuration is archived in [`_eslint.config.js`](_eslint.config.js).

[Oxfmt](.oxfmtrc.json) handles formatting, import grouping, and Tailwind class sorting. GraphQL Codegen runs the declaration repair hook first, then formats the generated file with Oxfmt.

Vite uses `@vitejs/plugin-react`. React Compiler checks are part of the Hooks lint preset. The Vite configuration leaves React Compiler transformation disabled.

## VS Code

Use the recommended **Oxc** and **TypeScript 7** extensions listed in [`.vscode/extensions.json`](.vscode/extensions.json). The workspace uses Oxc for formatting on save and points the native TypeScript language server at the project's `node_modules/typescript` package. If VS Code asks whether to use the workspace TypeScript version, select it to match the CLI.
