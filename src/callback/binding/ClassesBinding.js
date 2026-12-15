class ClassesBinding {

	#callbacks;

	constructor(callbacks) {

		this.#callbacks = callbacks;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		const classes = this.#splitClasses(element);

		for (const key in this.#callbacks) {

			const index = classes.indexOf(key);

			if (this.#callbacks[key].call(parentModel, element)) {

				if (index < 0) {

					classes.push(key);
				}
			}
			else if (index + 1) {

				classes.splice(index, 1);
			}
		}

		element.className = classes.join(" ");
	}

	#splitClasses(element) {

		let classes;

		if (element.className) {

			classes = element.className.split(" ");
		}
		else {

			classes = [];
		}

		return classes;
	}

	resetElement() {}

	test(parentModel) {

		const classes = {

			classes: {}
		};

		for (const key in this.#callbacks) {

			classes.classes[key] = this.#callbacks[key].bind(parentModel);
		}

		return classes;
	}
}

export default ClassesBinding;
