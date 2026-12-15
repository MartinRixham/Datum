import ObjectElement from "../object/ObjectElement.js";
import ArrayElement from "../array/ArrayElement.js";

class DOMElement {

	#element;

	constructor(element) {

		this.#element = element;
	}

	isInScope(scope) {

		return isInScope(this.#element, scope);
	}

	removedFromDocument() {

		return !document.body.contains(this.#element);
	}

	getMatchingElements(key) {

		const elements = this.#element.querySelectorAll("[data-bind=" + key + "]");
		const elementsArray = [];

		for (let i = 0; i < elements.length; i++) {

			const newElement = new DOMElement(elements[i]);

			if (newElement.isInScope(this.#element)) {

				elementsArray.push(newElement);
			}
		}

		if (this.#element.dataset.bind === key) {

			elementsArray.push(new DOMElement(this.#element));
		}

		return elementsArray;
	}

	createRebinder(rebinder) {

		this.#element.__DATUM__REBIND = rebinder;
	}

	rebind() {

		this.#element.__DATUM__REBIND();
	}

	callBindingCallback(model) {

		if (model.onBind) {

			model.onBind(this.#element);
		}
	}

	equals(other) {

		return other.hasEqual(this.#element);
	}

	hasEqual(otherElement) {

		return this.#element === otherElement;
	}

	toObjectElement() {

		return new ObjectElement(this.#element);
	}

	toArrayElement(initialLength) {

		return new ArrayElement(this, initialLength);
	}

	get() {

		return this.#element;
	}

	createElement(element) {

		return new DOMElement(element);
	}
}

function isInScope(element, scope) {

	const currentElement = element.parentElement;

	if (!currentElement) {

		return false;
	}
	else if (currentElement === scope) {

		return true;
	}
	else if (currentElement.__DATUM__REBIND) {

		return false;
	}
	else {

		return isInScope(currentElement, scope);
	}
}

export default DOMElement;
