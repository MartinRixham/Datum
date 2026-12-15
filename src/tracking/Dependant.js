class Dependant {

	#callback;

	#binding;

	#element;

	constructor(callback, binding, element) {

		this.#callback = callback;

		this.#binding = binding;

		this.#element = element;
	}

	call(value) {

		this.#callback(value);
	}

	removedFromDocument() {

		return this.#element.removedFromDocument();
	}

	equals(other) {

		return other.hasEqual(this.#binding, this.#element);
	}

	hasEqual(otherBinding, otherElement) {

		return this.#binding === otherBinding && this.#element.equals(otherElement);
	}
}

export default Dependant;
