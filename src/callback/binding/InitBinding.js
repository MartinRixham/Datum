class InitBinding {

	#init;

	constructor(init) {

		this.#init = init;
	}

	setUpElement(model, element) {

		this.#init.call(model, element);
	}

	updateElement() {}

	resetElement() {}

	test(parentModel) {

		return {

			init: this.#init.bind(parentModel)
		};
	}
}

export default InitBinding;
