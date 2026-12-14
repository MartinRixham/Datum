// Runs every QUnit test page under test/ in headless Chrome, served over HTTP
// exactly as they are when opened in a browser with npm run test:browser.
// Set PUPPETEER_EXECUTABLE_PATH to use a locally installed browser.
const fs = require("fs");
const path = require("path");
const httpServer = require("http-server");
const puppeteer = require("puppeteer");

const root = path.resolve(__dirname, "..");
const testRoot = path.join(root, "test");

const timeout = 30000;

function testPages() {

	return fs.readdirSync(testRoot, { recursive: true })
		.filter(function(file) { return file.endsWith(".html"); })
		.map(function(file) { return file.split(path.sep).join("/"); })
		.sort();
}

// Resolves with the server once it is listening on a free port.
function serve() {

	return new Promise(function(resolve, reject) {

		const server = httpServer.createServer({ root: root, cache: -1 }).server;

		server.on("error", reject);
		server.listen(0, "127.0.0.1", function() { resolve(server); });
	});
}

// Hook QUnit as soon as the page defines it, before any tests start.
function bridge() {

	let qunit;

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

async function runPage(browser, pageUrl) {

	const page = await browser.newPage();
	const failures = [];
	const errors = [];

	const done = new Promise(function(resolve, reject) {

		const timer = setTimeout(function() {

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
	await page.goto(pageUrl);

	try {

		const result = await done;

		return { result: result, failures: failures, errors: errors };
	}
	finally {

		await page.close();
	}
}

async function main() {

	const server = await serve();
	const base = "http://localhost:" + server.address().port + "/test/";
	const browser = await puppeteer.launch();
	let total = 0;
	let failed = 0;

	try {

		const pages = testPages();

		for (let i = 0; i < pages.length; i++) {

			const name = "test/" + pages[i];

			try {

				const run = await runPage(browser, base + pages[i]);

				total += run.result.total;
				failed += run.result.failed;

				const status = run.result.failed ? "FAIL" : "ok";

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
		server.close();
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
