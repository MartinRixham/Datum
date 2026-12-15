class TransientProperty {

	#property;

	#binding;

	constructor(property, propertyType) {

		this.#property = property;

		if (property && this.#isBinding(property)) {

			this.#binding = property;
		}
		else if (property instanceof Array) {

			this.#binding = propertyType.createArrayBinding(property);
		}
		else if (property && typeof(property) === "object") {

			this.#binding = propertyType.createViewModel(property);
		}
	}

	#isBinding(object) {

		return object && object.applyBinding && object.removeBinding;
	}

	applyBinding(element, model, key) {

		if (this.#binding) {

			this.#binding.applyBinding(element, model, key);
		}
	}

	removeBinding() {

		if (this.#binding) {

			this.#binding.removeBinding();
		}
	}

	isOlderThan(other) {

		if (typeof this.#property === "object" || typeof other === "object") {

			return other && this.#property !== other;
		}
		else {

			return false;
		}
	}
}

export default TransientProperty;
