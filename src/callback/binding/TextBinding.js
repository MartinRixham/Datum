class TextBinding {

	#text;

	constructor(text) {

		this.#text = text;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		element.textContent = this.#text.call(parentModel, element);
	}

	resetElement(element) {

		element.textContent = "";
	}

	test(parentModel) {

		return {

			text: this.#text.bind(parentModel)
		};
	}
}

export default TextBinding;
