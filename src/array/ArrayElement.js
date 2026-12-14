import ArrayItemElement from "./ArrayItemElement.js";

class ArrayElement {

	constructor(domElement, initialLength) {

		(function createRebinder() {

			domElement.createRebinder(function() {});
		})();

		this.domElement = domElement;

		this.element = domElement.get();

		// There is a performance advantage
		// to keeping the children in an array
		// instead of retrieving children from
		// the element's children property
		// which is not an array
		this.children = new Array(initialLength);

		(function createChildElements(self) {

			const childCount = self.element.children.length;

			if (childCount == 1) {

				const childElement = self.element.children[0];

				self.element.removeChild(childElement);

				self.child = new ArrayItemElement(childElement);

				for (let i = 0; i < initialLength; i++) {

					const child = self.child.clone();

					self.children[i] = child;

					self.element.appendChild(child);
				}
			}
			else if (childCount == initialLength) {

				self.child = new ArrayItemElement(self.element.children[0]);

				for (let j = 0; j < initialLength; j++) {

					self.children[j] = self.child.clone();
					self.element.children[j].__DATUM__REBIND = function() {};
				}
			}
			else {

				const message =
					"Cannot bind array of length " + initialLength +
					" to " + childCount + " elements.";
				throw new Error(message);
			}
		})(this);
	}

	append() {

		const child = this.child.clone();

		this.children.push(child);

		this.element.appendChild(child);

		return this.domElement.createElement(child);
	}

	prepend() {

		const child = this.child.clone();

		this.children.unshift(child);

		this.element.insertBefore(child, this.element.firstChild);

		return this.domElement.createElement(child);
	}

	insertAtIndex(index) {

		const child = this.child.clone();

		this.element.insertBefore(child, this.children[index]);

		this.children.splice(index, 0, child);

		return this.domElement.createElement(child);
	}

	removeFirst() {

		if (this.element.firstElementChild) {

			this.children.shift();

			this.element.removeChild(this.element.firstElementChild);
		}
	}

	removeLast() {

		if (this.element.lastElementChild) {

			this.children.pop();

			this.element.removeChild(this.element.lastElementChild);
		}
	}

	removeAtIndex(index) {

		const removed = this.children.splice(index, 1);

		this.element.removeChild(removed[0]);
	}

	removeChildren() {

		const children = this.children;

		this.children = [];

		while (this.element.lastChild) {

			this.element.removeChild(this.element.lastChild);
		}

		return children;
	}

	appendChildren(children) {

		for (let i = 0; i < children.length; i++) {

			const child = children[i];

			this.children.push(child);

			this.element.appendChild(child);
		}
	}

	appendChild(child) {

		this.children.push(child);

		this.element.appendChild(child);
	}

	reset() {

		this.children = [];

		while (this.element.lastChild) {

			this.element.removeChild(this.element.lastChild);
		}

		this.element.appendChild(this.child.get());
	}

	getChildAtIndex(i) {

		return this.domElement.createElement(this.children[i]);
	}

	removedFromDocument() {

		return this.domElement.removedFromDocument();
	}

	equals(other) {

		return other.hasEqual(this.element);
	}

	hasEqual(otherElement) {

		return this.element === otherElement;
	}

	get() {

		return this.domElement;
	}
}

export default ArrayElement;
