class Reverse {

	constructor(model, elements, properties) {

		this.model = model;

		this.originalReverse = model.reverse;

		const self = this;

		model.reverse = function() {

			self.originalReverse.apply(this, arguments);

			reverse(elements, properties);

			model.indexOf();
		};
	}

	unbind() {

		this.model.reverse = this.originalReverse;
	}
}

function reverse(elements, properties) {

	for (let i = 0; i < elements.length; i++) {

		const element = elements[i];
		const children = element.removeChildren();

		element.appendChildren(children.reverse());
	}

	properties.reverse();
}

export default Reverse;
