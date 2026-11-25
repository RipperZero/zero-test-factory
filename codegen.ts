import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  // for better experience with the watcher
  ignoreNoDocuments: true,
  // common schema file URI
  // schema: "./graphql/dialysisCollaboration.graphql",
  hooks: {
    // Run after any output-specific repair hooks. Codegen appends the output path.
    afterOneFileWrite: ["oxfmt --write"],
  },
  generates: {
    "./src/@types/@api/graphQL.d.ts": {
      // typescript-operations 6.1.10 emits Incremental with a top-level export even
      // when noExport is true, turning the ambient module below into an augmentation.
      // Remove that export before the global Oxfmt hook formats the generated file.
      hooks: {
        afterOneFileWrite: ["node scripts/fix-graphql-codegen-no-export.mjs"],
      },
      // schema file URI
      schema: "./graphql/dialysisCollaboration.graphql",
      // gql file URI
      documents: "./src/test-factory/graphQL/operations/**/graphQL*.ts",
      // documents: "./src/app/@common/operations/gqls/dialysisCollaborationGqls.ts",
      // documents: [
      //   "./src/app/aaa/operations/queries/bbb.ts",
      //   "./src/app/aaa/operations/mutations/bbb.ts",
      //   "./src/app/@common/operations/bbb.ts",
      // ],

      plugins: [
        {
          add: {
            placement: "prepend",
            content: 'declare module "@api.graphQL" {',
          },
        },
        "typescript-operations",
        {
          add: {
            placement: "append",
            content: "}",
          },
        },
      ],
      config: {
        // #region typescript config ---start
        // @see https://the-guild.dev/graphql/codegen/plugins/typescript/typescript#avoidoptionals

        // without export modifier
        noExport: true,

        // Use `unknown` instead of `any`
        defaultScalarType: "unknown",

        // @see https://the-guild.dev/graphql/codegen/plugins/typescript/typescript#scalars
        scalars: {
          Byte: "number",
          Short: "number",
          Long: "number",
        },

        enumsAsTypes: true,
        futureProofUnions: true,
        useImplementingTypes: true,

        // __typename without "?"
        // nonOptionalTypename: true

        // avoid using TypeScript optionals (?)
        // avoidOptionals: {
        //   field: true,
        //   inputValue: true,
        //   object: true,
        //   defaultValue: true,
        // },

        // override the type value of Maybe
        // maybeValue: "T",
        // #endregion typescript config ---end

        // #region typescript-operations config ---start
        // @see https://www.graphql-code-generator.com/docs/plugins/typescript-operations

        // important!!!!
        onlyOperationTypes: true,

        // Since typescript-operations 6.x, `__typename` is generated only when
        // selected explicitly or when `nonOptionalTypename` is enabled.
        // Apollo Client automatically requests it for nested objects, but not
        // for root operation types, so keep the generated types consistent.
        // @see https://the-guild.dev/graphql/codegen/docs/migration/operations-and-client-preset-from-5-0#5-__typename-is-only-generated-when-used
        // @see https://github.com/dotansimha/graphql-code-generator/blob/master/website/content/docs/migration/operations-and-client-preset-from-5-0.mdx#5-__typename-is-only-generated-when-used
        skipTypeNameForRoot: true,
        nonOptionalTypename: true,

        // Preserve named Fragment references instead of expanding every spread.
        // `combine` restores the pre-v6 style: `{ __typename: ... } & SomeFragment`.
        // @see https://the-guild.dev/graphql/codegen/plugins/typescript/typescript-operations#inlinefragmenttypes
        inlineFragmentTypes: "combine",
        // #endregion typescript-operations config ---end
      },
    },
  },
};

export default config;
