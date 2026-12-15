import TransientProperty from "../../property/TransientProperty.js";

class Splice {

	#model;

	#originalSplice;

	constructor(model, elements, properties, propertyType) {

		this.#model = model;

		const originalSplice = model.splice;

		this.#originalSplice = originalSplice;

		model.splice = function(start, deleteCount) {

			start = normaliseStart(model.length, start);
			const newObjects = [].slice.call(arguments, 2);

			if (arguments.length === 1) {

				deleteCount = model.length - start;
			}

			removeObjects(model, elements, properties, start, deleteCount);
			insertObjects(model, elements, properties, propertyType, start, newObjects);

			const spliced = originalSplice.apply(this, arguments);
			model.subscribableLength = model.length;
			model.indexOf();

			return spliced;
		};
	}

	unbind() {

		this.#model.splice = this.#originalSplice;
	}
}

function normaliseStart(length, start) {

	if (start < 0) {

		start = length + start;
	}

	start = Math.min(length, start);
	start = Math.max(0, start);

	return start;
}

function removeObjects(model, elements, properties, start, deleteCount) {

	const removedEnd = Math.min(start + deleteCount, properties.length);

	for (let i = start; i < removedEnd; i++) {

		properties[i].removeBinding();
	}

	for (let i = 0; i < elements.length; i++) {

		const element = elements[i];
		const end = Math.min(start + deleteCount, model.length) - 1;

		for (let j = end; j >= start; j--) {

			element.removeAtIndex(j);
		}
	}

	properties.splice(start, deleteCount);
}

function insertObjects(model, elements, properties, propertyType, start, newObjects) {

	for (let i = newObjects.length - 1; i >= 0; i--) {

		const property = new TransientProperty(newObjects[i], propertyType);

		properties.splice(start, 0, property);

		for (let j = 0; j < elements.length; j++) {

			const element = elements[j];
			const child = element.insertAtIndex(start);

			property.applyBinding(child, model);
		}
	}
}

export default Splice;
