import TransientProperty from "../../property/TransientProperty.js";

class Push {

	#model;

	#originalPush;

	constructor(model, elements, properties, propertyType) {

		this.#model = model;

		const originalPush = model.push;

		this.#originalPush = originalPush;

		model.push = function() {

			originalPush.apply(this, arguments);

			for (let i = 0; i < arguments.length; i++) {

				const property = new TransientProperty(arguments[i], propertyType);

				push(model, properties, elements, property);
			}

			model.subscribableLength = model.length;
			model.indexOf();
		};
	}

	unbind() {

		this.#model.push = this.#originalPush;
	}
}

function push(model, properties, elements, property) {

	properties.push(property);

	for (let j = 0; j < elements.length; j++) {

		const element = elements[j];
		const child = element.append();

		property.applyBinding(child, model);
	}
}

export default Push;
