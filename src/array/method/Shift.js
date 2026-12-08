class Shift {

	constructor(model, elements, properties) {

		this.model = model;

		this.originalShift = model.shift;

		var self = this;

		model.shift = function() {

			var shifted = self.originalShift.apply(this, arguments);

			shift(model, elements, properties);

			return shifted;
		};
	}

	unbind() {

		this.model.shift = this.originalShift;
	}
}

function shift(model, elements, properties) {

	var property = properties.shift();

	if (property) {

		property.removeBinding();
	}

	for (var i = 0; i < elements.length; i++) {

		elements[i].removeFirst();
	}

	model.subscribableLength = model.length;
	model.indexOf();
}

export default Shift;
