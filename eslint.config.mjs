import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReact from "eslint-plugin-react";
import pluginJest from "eslint-plugin-jest";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ["**/*.{js,mjs,cjs,jsx}"]
  },
  {
    plugins: {
      jest: pluginJest,
      js: pluginJs,
      react: pluginReact,
    }
  },
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        },
      },
      globals: {
        ...globals.browser,
        ...globals.jest,
      }
    }
  },
  {
    settings: {
      react: {
        version: "detect"
      }
    }
  },
  {
    rules: {
      ...pluginJest.configs.recommended.rules,
      ...pluginJs.configs.recommended.rules,
      ...pluginReact.configs.flat.recommended.rules,
      "jest/expect-expect": [
        "warn",
        {
          assertFunctionNames: ["expect"]
        }
      ]
    }
  },
  {
    files: ["src/**/*.test.{js,jsx}"],
    rules: {
      "react/prop-types": "off",
      "react/display-name": "off",
    },
  }
];
