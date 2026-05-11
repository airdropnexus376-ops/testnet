import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

const reactJsxUsage = {
  rules: {
    "jsx-uses-vars": {
      meta: {
        type: "problem",
        schema: [],
      },
      create(context) {
        const sourceCode = context.sourceCode;

        function markJsxNameAsUsed(node) {
          if (!node) return;
          if (node.type === "JSXIdentifier" && /^[A-Z]/u.test(node.name)) {
            sourceCode.markVariableAsUsed(node.name, node);
            return;
          }
          if (node.type === "JSXMemberExpression") {
            markJsxNameAsUsed(node.object);
          }
        }

        return {
          JSXOpeningElement(node) {
            markJsxNameAsUsed(node.name);
          },
        };
      },
    },
  },
};

export default [
  { ignores: ["dist"] },
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    plugins: {
      "react-jsx-usage": reactJsxUsage,
      "react-hooks": reactHooks,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      "react-jsx-usage/jsx-uses-vars": "error",
      "react-hooks/exhaustive-deps": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
];
