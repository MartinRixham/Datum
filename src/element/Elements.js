class Elements {

	constructor() {

		this.elements = [];
	}

	add(element) {

		this.elements.push(element);
	}

	removeOld() {

		var removed = [];

		for (var i = this.elements.length - 1; i >= 0; i--) {

			var element = this.elements[i];

			if (element.removedFromDocument()) {

				this.elements.splice(i, 1);
				removed.push(element);
			}
		}

		return removed;
	}

	getElementEqualTo(element) {

		for (var i = 0; i < this.elements.length; i++) {

			if (this.elements[i].equals(element)) {

				return this.elements[i];
			}
		}
	}

	contains(element) {

		for (var i = 0; i < this.elements.length; i++) {

			if (this.elements[i].equals(element)) {

				return true;
			}
		}

		return false;
	}

	empty() {

		var elements = this.elements;

		this.elements = [];

		return elements;
	}

	get() {

		return this.elements;
	}
}

export default Elements;
