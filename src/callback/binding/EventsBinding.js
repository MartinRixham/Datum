class EventsBinding {

	constructor(callbacks) {

		this.callbacks = callbacks;

		this.listeners = [];
	}

	setUpElement(model, element) {

		for (const key in this.callbacks) {

			const callback = this.callbacks[key];

			const listener = this.#createListener(model, element, callback);

			this.listeners.push({ key: key, element: element, listener: listener });
			element.addEventListener(key, listener);
		}
	}

	#createListener(model, element, callback) {

		return function(event) {

			callback.call(model, event, element);
		};
	}

	updateElement() {}

	resetElement(element) {

		let i = 0;

		for (; i < this.listeners.length; i++) {

			const listener = this.listeners[i];

			if (listener.element === element) {

				element.removeEventListener(listener.key, listener.listener);
				break;
			}
		}

		this.listeners.splice(i, 1);
	}

	test(parentModel) {

		const events = {

			events: {}
		};

		for (const key in this.callbacks) {

			events.events[key] = this.callbacks[key].bind(parentModel);
		}

		if (this.callbacks.click) {

			events.click = this.callbacks.click.bind(parentModel);
		}

		return events;
	}
}

export default EventsBinding;
