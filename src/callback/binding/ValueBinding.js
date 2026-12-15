class ValueBinding {

	#value;
	#listeners;

	constructor(value) {

		this.#value = value;

		this.#listeners = [];
	}

	setUpElement(parentModel, element) {

		const listener = (event) => {

			this.#value.call(parentModel, event.target.value, element);
		};

		this.#listeners.push({ element: element, listener: listener });
		element.addEventListener("change", listener);
	}

	updateElement(parentModel, element) {

		const value = this.#value.call(parentModel, undefined, element);

		if (value !== undefined) {

			element.value = value;
		}
	}

	resetElement(element) {

		this.#listeners = this.#listeners.filter(function(listener) {

			if (listener.element !== element) {

				return true;
			}

			element.removeEventListener("change", listener.listener);
			element.value = "";

			return false;
		});
	}

	test(parentModel) {

		return {

			value: this.#value.bind(parentModel)
		};
	}
}

export default ValueBinding;
