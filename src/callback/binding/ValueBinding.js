class ValueBinding {

	constructor(value) {

		this.value = value;

		this.listeners = [];
	}

	setUpElement(parentModel, element) {

		const self = this;

		function listener(event) {

			self.value.call(parentModel, event.target.value, element);
		}

		this.listeners.push({ element: element, listener: listener });
		element.addEventListener("change", listener);
	}

	updateElement(parentModel, element) {

		const value = this.value.call(parentModel, undefined, element);

		if (value !== undefined) {

			element.value = value;
		}
	}

	resetElement(element) {

		let i = 0;

		for (; i < this.listeners.length; i++) {

			const listener = this.listeners[i];

			if (listener.element === element) {

				element.removeEventListener("change", listener.listener);
				element.value = "";
				break;
			}
		}

		this.listeners.splice(i, 1);
	}

	test(parentModel) {

		return {

			value: this.value.bind(parentModel)
		};
	}
}

export default ValueBinding;
