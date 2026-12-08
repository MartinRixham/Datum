// Runs every QUnit test page under test/ in headless Chrome.
// Set PUPPETEER_EXECUTABLE_PATH to use a locally installed browser.
var fs = require("fs");
var path = require("path");
var url = require("url");
var puppeteer = require("puppeteer");

var testRoot = path.resolve(__dirname, "../test");
var timeout = 30000;

var testFiles =
	fs.readdirSync(testRoot, { recursive: true })
		.filter(function(file) { return file.endsWith(".html"); })
		.sort()
		.map(function(file) { return path.join(testRoot, file); });

// Hook QUnit as soon as the page defines it, before any tests start.
function bridge() {

	var qunit;

	Object.defineProperty(window, "QUnit", {

		configurable: true,
		get: function() { return qunit; },
		set: function(value) {

			qunit = value;
			qunit.config.reorder = false;

			qunit.log(function(details) {

				if (!details.result) {

					window.__qunitFailure__({
						module: details.module,
						name: details.name,
						message: details.message || "",
						actual: String(details.actual),
						expected: String(details.expected),
						source: details.source || ""
					});
				}
			});

			qunit.done(function(details) {

				window.__qunitDone__({
					total: details.total,
					failed: details.failed,
					passed: details.passed,
					runtime: details.runtime
				});
			});
		}
	});
}

async function runFile(browser, file) {

	var page = await browser.newPage();
	var failures = [];
	var errors = [];

	var done = new Promise(function(resolve, reject) {

		var timer = setTimeout(function() {

			reject(new Error("Timed out after " + timeout + "ms"));
		}, timeout);

		page.exposeFunction("__qunitDone__", function(result) {

			clearTimeout(timer);
			resolve(result);
		});
	});

	await page.exposeFunction("__qunitFailure__", function(failure) {

		failures.push(failure);
	});

	page.on("pageerror", function(error) { errors.push(error.message); });

	await page.evaluateOnNewDocument(bridge);
	await page.goto(url.pathToFileURL(file).href);

	try {

		var result = await done;

		return { result: result, failures: failures, errors: errors };
	}
	finally {

		await page.close();
	}
}

async function main() {

	var browser = await puppeteer.launch({ args: ["--allow-file-access-from-files"] });
	var total = 0;
	var failed = 0;

	try {

		for (var i = 0; i < testFiles.length; i++) {

			var file = testFiles[i];
			var name = path.relative(process.cwd(), file);

			try {

				var run = await runFile(browser, file);

				total += run.result.total;
				failed += run.result.failed;

				var status = run.result.failed ? "FAIL" : "ok";

				console.log(
					status + "  " + name + " (" +
					run.result.passed + "/" + run.result.total + ")");

				run.failures.forEach(function(failure) {

					console.log("    " + failure.module + " > " + failure.name);
					console.log("      " + failure.message);
					console.log("      expected: " + failure.expected);
					console.log("      actual:   " + failure.actual);
				});

				run.errors.forEach(function(error) {

					console.log("    page error: " + error);
				});
			}
			catch (error) {

				failed++;
				console.log("FAIL  " + name + ": " + error.message);
			}
		}
	}
	finally {

		await browser.close();
	}

	console.log("\n" + (total - failed) + "/" + total + " assertions passed.");

	if (failed) {

		process.exitCode = 1;
	}
}

main().catch(function(error) {

	console.error(error);
	process.exitCode = 1;
});
