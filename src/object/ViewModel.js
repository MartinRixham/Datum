import Elements from "../element/Elements.js";
import Serialisable from "./Serialisable.js";
import TransientProperty from "../property/TransientProperty.js";
import PermanentProperty from "../property/PermanentProperty.js";
import PropertyType from "../property/PropertyType.js";
import NullDOMElement from "../element/NullDOMElement.js";

class ViewModel {

	#model;

	#boundElements;

	#transientProperties;

	#permanentProperties;

	constructor(model) {

		this.#model = model;

		this.#boundElements = new Elements();

		this.#transientProperties = {};

		this.#permanentProperties = {};

		new Serialisable(model);
	}

	applyBinding(element) {

		this.#boundElements.removeOld();
		this.#unbindOldProperties();

		if (!this.#boundElements.contains(element)) {

			this.#boundElements.add(element);
			this.#createRebinder(element);
			element.callBindingCallback(this.#model);
		}

		this.#createPermanentProperties(element);
		this.#createTransientProperties();
		this.#bindProperties(element);
	}

	#createRebinder(element) {

		element.createRebinder(() => this.applyBinding(element));
	}

	#unbindOldProperties() {

		for (const key in this.#transientProperties) {

			if (!this.#model[key]) {

				this.#transientProperties[key].removeBinding();
				delete this.#transientProperties[key];
			}
		}
	}

	#createPermanentProperties(element) {

		for (const key in this.#model) {

			if (!this.#permanentProperties[key] ||
				!this.#permanentProperties[key].hasScope(element)) {

				this.#permanentProperties[key] =
					new PermanentProperty(
						this.#model[key],
						this.#createPropertyType(),
						element);
			}
		}
	}

	#createTransientProperties() {

		for (const key in this.#model) {

			if (this.#isNew(key)) {

				if (this.#transientProperties[key]) {

					this.#transientProperties[key].removeBinding();
				}

				this.#transientProperties[key] =
					new TransientProperty(this.#model[key], this.#createPropertyType());
			}
		}
	}

	#isNew(key) {

		const property = this.#transientProperties[key];

		return !property || property.isOlderThan(this.#model[key]);
	}

	#createPropertyType() {

		return new PropertyType(function(model) { return new ViewModel(model); });
	}

	#bindProperties(scope) {

		for (const key in this.#permanentProperties) {

			const elements = this.#getElements(scope, key);

			for (let i = 0; i < elements.length; i++) {

				const element = elements[i];

				this.#permanentProperties[key].applyBinding(element, this.#model, key);
				this.#transientProperties[key].applyBinding(element, this.#model, key);
			}
		}
	}

	#getElements(scope, name) {

		const elements = scope.getMatchingElements(name);

		return elements.length ? elements : [new NullDOMElement()];
	}

	removeBinding() {

		for (const key in this.#permanentProperties) {

			this.#permanentProperties[key].removeBinding();
			this.#transientProperties[key].removeBinding();
		}
	}
}

export default ViewModel;
