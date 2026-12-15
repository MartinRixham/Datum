import TransientProperty from "../../property/TransientProperty.js";

class Unshift {

	#model;

	#originalUnshift;

	constructor(model, elements, properties, propertyType) {

		this.#model = model;

		const originalUnshift = model.unshift;

		this.#originalUnshift = originalUnshift;

		model.unshift = function() {

			originalUnshift.apply(this, arguments);

			for (let i = arguments.length - 1; i >= 0; i--) {

				const property = new TransientProperty(arguments[i], propertyType);

				unshift(model, elements, properties, property);
			}

			model.subscribableLength = model.length;
			model.indexOf();
		};
	}

	unbind() {

		this.#model.unshift = this.#originalUnshift;
	}
}

function unshift(model, elements, properties, property) {

	properties.unshift(property);

	for (let j = 0; j < elements.length; j++) {

		const element = elements[j];
		const child = element.prepend();

		property.applyBinding(child, model);
	}
}

export default Unshift;
