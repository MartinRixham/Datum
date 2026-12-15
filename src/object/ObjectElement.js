class ObjectElement {

	#element;

	#children;

	constructor(element) {

		this.#element = element;

		this.#children = [].slice.call(element.childNodes);
	}

	removeChildren() {

		const children = this.#element.childNodes;

		for (let i = children.length - 1; i >= 0; i--) {

			this.#element.removeChild(children[i]);
		}
	}

	replaceChildren() {

		for (let i = 0; i < this.#children.length; i++) {

			this.#element.appendChild(this.#children[i]);
		}
	}

	removedFromDocument() {

		return !document.contains(this.#element);
	}

	equals(other) {

		return other.hasEqual(this.#element);
	}

	hasEqual(otherElement) {

		return this.#element === otherElement;
	}
}

export default ObjectElement;
