class Reverse {

	constructor(model, elements, properties) {

		this.model = model;

		this.originalReverse = model.reverse;

		var self = this;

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

	for (var i = 0; i < elements.length; i++) {

		var element = elements[i];
		var children = element.removeChildren();

		element.appendChildren(children.reverse());
	}

	properties.reverse();
}

export default Reverse;
