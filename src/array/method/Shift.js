class Shift {

	#model;

	#originalShift;

	constructor(model, elements, properties) {

		this.#model = model;

		const originalShift = model.shift;

		this.#originalShift = originalShift;

		model.shift = function() {

			const shifted = originalShift.apply(this, arguments);

			shift(model, elements, properties);

			return shifted;
		};
	}

	unbind() {

		this.#model.shift = this.#originalShift;
	}
}

function shift(model, elements, properties) {

	const property = properties.shift();

	if (property) {

		property.removeBinding();
	}

	for (let i = 0; i < elements.length; i++) {

		elements[i].removeFirst();
	}

	model.subscribableLength = model.length;
	model.indexOf();
}

export default Shift;
