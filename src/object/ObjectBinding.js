import Elements from "../element/Elements.js";
import Registry from "../tracking/Registry.js";
import Dependant from "../tracking/Dependant.js";

class ObjectBinding {

	#scope;

	#removed;

	#boundElements;

	constructor(scope) {

		this.#scope = scope;

		this.#removed = false;

		this.#boundElements = new Elements();
	}

	applyBinding(element, model, name) {

		const removed = this.#boundElements.removeOld();

		for (let i = 0; i < removed.length; i++) {

			removed[i].replaceChildren();
		}

		if (element.get()) {

			this.#bindElements(element, model, name);
		}
	}

	#bindElements(element, model, name) {

		if (this.#boundElements.contains(element)) {

			this.#updateElement(element, model && model[name]);
		}
		else {

			this.#boundElements.add(element.toObjectElement());
			new Registry().requestRegistrations();
			this.#updateElement(element, model && model[name]);
			this.#createCallback(this.#scope, element);
		}
	}

	#updateElement(element, model) {

		const objectElement = this.#boundElements.getElementEqualTo(element);

		if (model) {

			if (this.#removed) {

				this.#removed = false;
				objectElement.replaceChildren();
			}
		}
		else {

			this.#removed = true;
			objectElement.removeChildren();
		}
	}

	#createCallback(scope, element) {

		let running = false;

		function callback() {

			if (!running) {

				running = true;

				try {

					scope.rebind();
				}
				finally {

					running = false;
				}
			}
		}

		new Registry().assignUpdater(new Dependant(callback, this, element));
	}

	removeBinding() {

		const elements = this.#boundElements.empty();

		for (let i = 0; i < elements.length; i++) {

			elements[i].replaceChildren();
		}
	}
}

export default ObjectBinding;
