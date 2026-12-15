class Elements {

	#elements;

	constructor() {

		this.#elements = [];
	}

	add(element) {

		this.#elements.push(element);
	}

	removeOld() {

		const removed = [];

		for (let i = this.#elements.length - 1; i >= 0; i--) {

			const element = this.#elements[i];

			if (element.removedFromDocument()) {

				this.#elements.splice(i, 1);
				removed.push(element);
			}
		}

		return removed;
	}

	getElementEqualTo(element) {

		for (let i = 0; i < this.#elements.length; i++) {

			if (this.#elements[i].equals(element)) {

				return this.#elements[i];
			}
		}
	}

	contains(element) {

		for (let i = 0; i < this.#elements.length; i++) {

			if (this.#elements[i].equals(element)) {

				return true;
			}
		}

		return false;
	}

	empty() {

		const elements = this.#elements;

		this.#elements = [];

		return elements;
	}

	get() {

		return this.#elements;
	}
}

export default Elements;
