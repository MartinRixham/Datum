class Shift {

	constructor(model, elements, properties) {

		this.model = model;

		this.originalShift = model.shift;

		const self = this;

		model.shift = function() {

			const shifted = self.originalShift.apply(this, arguments);

			shift(model, elements, properties);

			return shifted;
		};
	}

	unbind() {

		this.model.shift = this.originalShift;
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
