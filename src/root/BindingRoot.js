import ViewModel from "../object/ViewModel.js";
import DOMWatcher from "./DOMWatcher.js";
import DOMElement from "../element/DOMElement.js";

let flag = false;

function BindingRoot(model) {

	(function checkModelType() {

		if (typeof model !== "object") {

			throw new Error("The binding root must be an object.");
		}

		if (model instanceof Array) {

			throw new Error("The binding root cannot be an array.");
		}
	})();

	(function assertUniqueness() {

		if (flag) {

			throw new Error(
				"The binding root is unique and " +
				"cannot be instantiated multiple times.");
		}
		else {

			flag = true;
		}
	})();

	const rootViewModel = new ViewModel(model);
	rootViewModel.applyBinding(new DOMElement(document.body));

	const domWatcher = new DOMWatcher(document.body);

	function disconnect() {

		rootViewModel.removeBinding();
		domWatcher.disconnect();
		flag = false;
	}

	return {

		disconnect: disconnect
	};
}

export default BindingRoot;
