// Serves the repository over HTTP so that the test pages can load ES modules,
// which browsers refuse to do from file:// URLs.
// Run directly to open the tests in a browser: node scripts/serve.js [port]
var fs = require("fs");
var http = require("http");
var path = require("path");

var root = path.resolve(__dirname, "..");
var testRoot = path.join(root, "test");

var types = {
	".css": "text/css",
	".html": "text/html",
	".js": "text/javascript",
	".mjs": "text/javascript"
};

function testPages() {

	return fs.readdirSync(testRoot, { recursive: true })
		.filter(function(file) { return file.endsWith(".html"); })
		.map(function(file) { return file.split(path.sep).join("/"); })
		.sort();
}

function index() {

	var links = testPages().map(function(page) {

		return "    <li><a href=\"/test/" + page + "\">" + page + "</a></li>";
	});

	return [
		"<!DOCTYPE html>",
		"<html>",
		"  <head>",
		"    <meta charset=\"utf-8\">",
		"    <title>Datum Tests</title>",
		"  </head>",
		"  <body>",
		"    <h1>Datum Tests</h1>",
		"    <ul>"
	].concat(links, ["    </ul>", "  </body>", "</html>", ""]).join("\n");
}

function handle(request, response) {

	var pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);

	if (pathname === "/" || pathname === "/test" || pathname === "/test/") {

		response.writeHead(200, { "Content-Type": "text/html" });
		response.end(index());

		return;
	}

	var file = path.join(root, pathname);

	if (!file.startsWith(root + path.sep)) {

		response.writeHead(403);
		response.end();

		return;
	}

	fs.readFile(file, function(error, content) {

		if (error) {

			response.writeHead(404);
			response.end("Not found: " + pathname);

			return;
		}

		var type = types[path.extname(file)] || "application/octet-stream";

		response.writeHead(200, { "Content-Type": type });
		response.end(content);
	});
}

// Resolves with the server once it is listening. Port 0 picks a free port.
function serve(port) {

	return new Promise(function(resolve, reject) {

		var server = http.createServer(handle);

		server.on("error", reject);
		server.listen(port, "127.0.0.1", function() { resolve(server); });
	});
}

module.exports = { serve: serve, testPages: testPages };

if (require.main === module) {

	var port = Number(process.argv[2]) || 8080;

	serve(port).then(function(server) {

		console.log("Tests at http://localhost:" + server.address().port + "/test/");
	});
}
