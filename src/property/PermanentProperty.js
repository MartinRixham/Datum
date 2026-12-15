class PermanentProperty {

	#scope;

	#property;

	#propertyType;

	#propertyInjected;

	#objectBinding;

	constructor(property, propertyType, scope) {

		this.#scope = scope;

		this.#property = property;

		this.#propertyType = propertyType;

		this.#propertyInjected = false;

		if (typeof(property) === "object" && !this.#isBinding(property)) {

			this.#objectBinding = propertyType.createObjectBinding(scope);
		}
	}

	applyBinding(element, model, key) {

		if (typeof(this.#property) !== "function" &&
			!this.#isBinding(this.#property) &&
			!this.#propertyInjected) {

			this.#propertyType.injectProperty(this.#property, model, key);
			this.#propertyInjected = true;
		}

		if (this.#objectBinding) {

			this.#objectBinding.applyBinding(element, model, key);
		}
	}

	#isBinding(object) {

		return object && object.applyBinding && object.removeBinding;
	}

	removeBinding() {

		if (this.#objectBinding) {

			this.#objectBinding.removeBinding();
		}
	}

	hasScope(element) {

		return this.#scope.equals(element);
	}
}

export default PermanentProperty;
