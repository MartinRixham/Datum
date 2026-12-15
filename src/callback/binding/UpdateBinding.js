class UpdateBinding {

	#update;

	constructor(update) {

		this.#update = update;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		this.#update.call(parentModel, element);
	}

	resetElement() {}

	test(parentModel) {

		return {

			update: this.#update.bind(parentModel)
		};
	}
}

export default UpdateBinding;
