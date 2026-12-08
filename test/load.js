// Loads modules from src by path, relative to the source root,
// and passes their default exports to the callback.
// Kept out of the HTML so that the dynamic import is the only syntax
// newer than the linter's configured ECMAScript version.
function load(dependencies, factory) {

	var modules = dependencies.map(function(dependency) {

		return import("../src/" + dependency + ".js");
	});

	Promise.all(modules)
		.then(function(loaded) {

			factory.apply(null, loaded.map(function(module) { return module.default; }));
		})
		.catch(function(error) {

			// Rethrow outside the promise so that QUnit reports the failure.
			setTimeout(function() { throw error; });
		});
}
