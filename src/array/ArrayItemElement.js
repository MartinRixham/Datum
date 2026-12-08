class ArrayItemElement {

	constructor(element) {

		this.element = element;

		this.index = 0;
	}

	clone() {

		var clone = this.element.cloneNode(true);

		this.number(clone, this.index++);

		return clone;
	}

	number(element, index) {

		if (element.id) {

			element.id = element.id + "_" + index;
		}

		if (element.hasAttribute("name")) {

			var name = element.getAttribute("name") + "_" + index;

			element.setAttribute("name", name);
		}

		for (var i = 0; i < element.children.length; i++) {

			this.number(element.children[i], index);
		}
	}

	get() {

		return this.element;
	}
}

export default ArrayItemElement;
