class DestroyBinding {

	#destroy;

	#parentModel;

	constructor(destroy) {

		this.#destroy = destroy;
	}

	setUpElement(model) {

		this.#parentModel = model;
	}

	updateElement() {}

	resetElement(element) {

		this.#destroy.call(this.#parentModel, element);
	}

	test(parentModel) {

		return {

			destroy: this.#destroy.bind(parentModel)
		};
	}
}

export default DestroyBinding;
