class VisibleBinding {

	#visible;

	constructor(visible) {

		this.#visible = visible;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		element.hidden = !this.#visible.call(parentModel, element);
	}

	resetElement(element) {

		element.hidden = false;
	}

	test(parentModel) {

		return {

			visible: this.#visible.bind(parentModel)
		};
	}
}

export default VisibleBinding;
