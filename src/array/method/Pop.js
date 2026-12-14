class Pop {

	constructor(model, elements, properties) {

		this.model = model;

		this.originalPop = model.pop;

		const self = this;

		model.pop = function() {

			const popped = self.originalPop.apply(this, arguments);

			pop(model, elements, properties);

			return popped;
		};
	}

	unbind() {

		this.model.pop = this.originalPop;
	}
}

function pop(model, elements, properties) {

	const property = properties.pop();

	if (property) {

		property.removeBinding();
	}

	for (let i = 0; i < elements.length; i++) {

		elements[i].removeLast();
	}

	model.subscribableLength = model.length;
	model.indexOf();
}

export default Pop;
