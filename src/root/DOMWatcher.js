class DOMWatcher {

	#observer;

	constructor(scope) {

		this.#observer = new MutationObserver((mutations) => this.#callback(mutations));

		this.#observer.observe(scope, { childList: true, subtree: true });
	}

	#callback(mutations) {

		for (let i = 0; i < mutations.length; i++) {

			const mutation = mutations[i];
			const notTextMutation = mutation.target.children.length;

			if (notTextMutation) {

				const element = mutation.target;

				this.#rebindElement(element);
			}
		}
	}

	#rebindElement(element) {

		if (element && element.__DATUM__REBIND) {

			element.__DATUM__REBIND();
		}
		else if (element) {

			this.#rebindElement(element.parentElement);
		}
	}

	disconnect() {

		this.#observer.disconnect();
	}
}

export default DOMWatcher;
