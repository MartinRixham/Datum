// Concatenates the AMD modules in src into a single UMD bundle.
var fs = require("fs");
var path = require("path");
var concat = require("concat-define");

var sourceRoot = path.resolve(__dirname, "../src");
var outputFile = path.resolve(__dirname, "../target/Datum.js");

// Depth-first walk, so that modules keep a stable order in the bundle.
function listFiles(directory) {

	return fs.readdirSync(directory, { withFileTypes: true })
		.flatMap(function(entry) {

			var file = path.join(directory, entry.name);

			return entry.isDirectory() ? listFiles(file) : [file];
		});
}

var moduleFiles =
	listFiles(sourceRoot)
		.filter(function(file) { return file.endsWith(".js"); })
		.map(function(file) {

			return path.relative(sourceRoot, file).replace(/\.js$/, "");
		});

// concat-define resolves the source root relative to its own directory.
var concatDefineDirectory = path.dirname(require.resolve("concat-define"));
var relativeRoot = path.relative(concatDefineDirectory, sourceRoot);

var build = concat(relativeRoot, moduleFiles, { main: "Datum" });

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, build);
