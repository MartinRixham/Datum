// ESLint flat configuration.
const js = require("@eslint/js");
const globals = require("globals");
const html = require("eslint-plugin-html");

module.exports = [
	js.configs.recommended,
	{
		files: ["**/*.js", "**/*.html"],
		plugins: { html },
		languageOptions: {
			ecmaVersion: 5,
			sourceType: "script",
			globals: { ...globals.browser, ...globals.qunit }
		},
		rules: {
			"array-bracket-newline": ["error", { "multiline": true }],
			"array-bracket-spacing": "error",
			"block-spacing": "error",
			"brace-style": ["error", "stroustrup", { "allowSingleLine": true }],
			"camelcase": "error",
			"comma-dangle": "error",
			"comma-spacing": "error",
			"comma-style": "error",
			"computed-property-spacing": "error",
			"eol-last": "error",
			"func-call-spacing": "error",
			"func-name-matching": "error",
			"func-style": ["error", "declaration"],
			"indent": ["error", "tab"],
			"key-spacing": "error",
			"keyword-spacing": "error",
			"line-comment-position": "error",
			"linebreak-style": "error",
			"lines-around-comment": "error",
			"max-len": ["error", { "code": 90, "tabWidth": 4 }],
			"max-lines": ["error", 200],
			"multiline-comment-style": ["error", "separate-lines"],
			"multiline-ternary": ["error", "never"],
			"new-cap": "error",
			"new-parens": "error",
			"no-continue": "error",
			"no-inline-comments": "error",
			"no-lonely-if": "error",
			"no-mixed-operators": "error",
			"no-multi-assign": "error",
			"no-multiple-empty-lines": ["error", { "max": 1, "maxBOF": 0, "maxEOF": 0 }],
			"no-negated-condition": "error",
			"no-nested-ternary": "error",
			"no-trailing-spaces": "error",
			"no-unneeded-ternary": "error",
			"no-unused-vars": ["error", { "vars": "local" }],
			"no-var": "error",
			"no-whitespace-before-property": "error",
			"object-curly-spacing": ["error", "always"],
			"object-property-newline": ["error", { "allowAllPropertiesOnSameLine": true }],
			"one-var": ["error", "never"],
			"operator-linebreak": ["error", "after"],
			"prefer-const": "error",
			"quote-props": ["error", "as-needed"],
			"quotes": "error",
			"semi": "error",
			"semi-spacing": "error",
			"semi-style": "error",
			"space-before-blocks": "error",
			"space-before-function-paren": ["error", "never"],
			"space-in-parens": "error",
			"space-infix-ops": "error",
			"space-unary-ops": ["error", { "words": false }],
			"spaced-comment": "error"
		}
	},
	{
		files: ["src/**/*.js", "example/**/*.js", "test/**/*.html"],
		languageOptions: { ecmaVersion: 2022, sourceType: "module" }
	},
	{
		files: ["test/**/*.html"],
		rules: { "max-lines": "off" }
	}
];
