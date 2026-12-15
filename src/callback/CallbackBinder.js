import Elements from "../element/Elements.js";
import Dependant from "../tracking/Dependant.js";
import Registry from "../tracking/Registry.js";

function CallbackBinder(binding) {

	const boundElements = new Elements();

	function provider() {

		return binding.test(this);
	}

	provider.applyBinding = function(element, model) {

		removeOldBindings(binding, boundElements);
		bindElements(element, model, binding, boundElements);
	};

	provider.removeBinding = function() {

		remove(binding, boundElements);
	};

	return provider;
}

function removeOldBindings(binding, boundElements) {

	const removed = boundElements.removeOld();

	for (let i = 0; i < removed.length; i++) {

		const element = removed[i].get();

		if (element) {

			binding.resetElement(element);
		}
	}
}

function bindElements(element, model, binding, boundElements) {

	if (element.get() && !boundElements.contains(element)) {

		binding.setUpElement(model, element.get());
		new Registry().requestRegistrations();
		binding.updateElement(model, element.get());
		createCallback(model, element, binding);
		boundElements.add(element);
	}
}

function createCallback(model, element, binding) {

	let running = false;

	function callback(value) {

		if (!running) {

			running = true;

			try {

				binding.updateElement(model, element.get(), value);
			}
			finally {

				running = false;
			}
		}
	}

	new Registry().assignUpdater(new Dependant(callback, binding, element));
}

function remove(binding, boundElements) {

	const elements = boundElements.empty();

	for (let i = 0; i < elements.length; i++) {

		const element = elements[i].get();

		if (element) {

			binding.resetElement(element);
		}
	}
}

export default CallbackBinder;
