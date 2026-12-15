class VisibleBinding {

	#visible;

	constructor(visible) {

		this.#visible = visible;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		if (this.#visible.call(parentModel, element)) {

			element.style.display = null;
		}
		else {

			element.style.display = "none";
		}
	}

	resetElement(element) {

		element.style.display = null;
	}

	test(parentModel) {

		return {

			visible: this.#visible.bind(parentModel)
		};
	}
}

export default VisibleBinding;
