// Bundles the ES modules in src into a UMD bundle, an ES module bundle
// and minified copies of each.
const path = require("path");
const esbuild = require("esbuild");

const entryPoint = path.resolve(__dirname, "../src/index.js");
const target = path.resolve(__dirname, "../target");

// The UMD wrapper exposes the library as a function which constructs a Datum
// and which also carries every export as a property.
const umdBanner = [
	"(function(factory) {",
	"",
	"\tif (typeof define === \"function\" && define.amd) {",
	"",
	"\t\tdefine([], factory);",
	"\t}",
	"\telse if (typeof module === \"object\" && module.exports) {",
	"",
	"\t\tmodule.exports = factory();",
	"\t}",
	"\telse {",
	"",
	"\t\tconst result = factory();",
	"",
	"\t\tfor (const key in result) {",
	"",
	"\t\t\tthis[key] = result[key];",
	"\t\t}",
	"\t}",
	"})(function() {",
	""
].join("\n");

const umdFooter = [
	"",
	"const context = function() { return datum.Datum.apply(this, arguments); };",
	"",
	"for (const key in datum) {",
	"",
	"\tcontext[key] = datum[key];",
	"}",
	"",
	"return context;",
	"});",
	""
].join("\n");

const common = {
	entryPoints: [entryPoint],
	bundle: true,
	logLevel: "warning"
};

function umd(outfile, minify) {

	return esbuild.build(Object.assign({}, common, {
		outfile: path.join(target, outfile),
		format: "iife",
		target: "es2015",
		globalName: "datum",
		minify: minify,
		banner: { js: umdBanner },
		footer: { js: umdFooter }
	}));
}

function esm(outfile, minify) {

	return esbuild.build(Object.assign({}, common, {
		outfile: path.join(target, outfile),
		format: "esm",
		target: "es2022",
		minify: minify
	}));
}

Promise.all([
	umd("Datum.js", false),
	umd("Datum.min.js", true),
	esm("Datum.mjs", false),
	esm("Datum.min.mjs", true)
]).catch(function() {

	process.exitCode = 1;
});
