// Bundles the ES modules in src into a UMD bundle, an ES module bundle
// and minified copies of each.
var path = require("path");
var esbuild = require("esbuild");

var entryPoint = path.resolve(__dirname, "../src/index.js");
var target = path.resolve(__dirname, "../target");

// The UMD wrapper exposes the library as a function which constructs a Datum
// and which also carries every export as a property.
var umdBanner = [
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
	"\t\tvar result = factory();",
	"",
	"\t\tfor (var key in result) {",
	"",
	"\t\t\tthis[key] = result[key];",
	"\t\t}",
	"\t}",
	"})(function() {",
	""
].join("\n");

var umdFooter = [
	"",
	"var context = function() { return datum.Datum.apply(this, arguments); };",
	"",
	"for (var key in datum) {",
	"",
	"\tcontext[key] = datum[key];",
	"}",
	"",
	"return context;",
	"});",
	""
].join("\n");

var common = {
	entryPoints: [entryPoint],
	bundle: true,
	target: "es5",
	logLevel: "warning"
};

function umd(outfile, minify) {

	return esbuild.build(Object.assign({}, common, {
		outfile: path.join(target, outfile),
		format: "iife",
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
		target: "es2015",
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
