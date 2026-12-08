class ClassesBinding {

	constructor(callbacks) {

		this.callbacks = callbacks;
	}

	setUpElement() {}

	updateElement(parentModel, element) {

		var classes = this.#splitClasses(element);

		for (var key in this.callbacks) {

			var index = classes.indexOf(key);

			if (this.callbacks[key].call(parentModel, element)) {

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

		var classes;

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

		var classes = {

			classes: {}
		};

		for (var key in this.callbacks) {

			classes.classes[key] = this.callbacks[key].bind(parentModel);
		}

		return classes;
	}
}

export default ClassesBinding;
