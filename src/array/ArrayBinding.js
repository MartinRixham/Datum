import Elements from "../element/Elements.js";
import TransientProperty from "../property/TransientProperty.js";
import Datum from "../tracking/Datum.js";
import Push from "./method/Push.js";
import Pop from "./method/Pop.js";
import Shift from "./method/Shift.js";
import Unshift from "./method/Unshift.js";
import Reverse from "./method/Reverse.js";
import Sort from "./method/Sort.js";
import Splice from "./method/Splice.js";

class ArrayBinding {

	#properties;

	#model;

	#propertyType;

	#boundElements;

	#methods;

	constructor(model, propertyType) {

		this.#properties = new Array(model.length);

		this.#model = model;

		this.#propertyType = propertyType;

		this.#boundElements = new Elements();

		this.#methods = [];

		for (let i = 0; i < model.length; i++) {

			this.#properties[i] = new TransientProperty(model[i], propertyType);
		}

		this.#createSubscribableLength();
		this.#createIndexOf();
	}

	#createSubscribableLength() {

		const model = this.#model;

		if (typeof model.subscribableLength !== "undefined") {

			return;
		}

		const length = new Datum(model.length);

		Object.defineProperty(model, "subscribableLength", {

			get: function() {

				return length();
			},
			set: function(value) {

				length(value);
			}
		});
	}

	#createIndexOf() {

		const model = this.#model;
		const flag = new Datum();
		const original = model.indexOf;

		model.indexOf = function() {

			if (arguments.length) {

				flag();
			}
			else {

				flag(true);
			}

			return original.apply(model, arguments);
		};
	}

	applyBinding(element, parentModel, name) {

		const removed = this.#boundElements.removeOld();
		this.#resetElements(removed);

		if (!this.#methods.length) {

			this.#methods = this.#createArrayMethods();
		}

		if (element.get()) {

			this.#bindElements(element, parentModel, name);
		}
	}

	#createArrayMethods() {

		const elements = this.#boundElements.get();

		return [
			new Push(this.#model, elements, this.#properties, this.#propertyType),
			new Pop(this.#model, elements, this.#properties),
			new Shift(this.#model, elements, this.#properties),
			new Unshift(this.#model, elements, this.#properties, this.#propertyType),
			new Reverse(this.#model, elements, this.#properties),
			new Sort(this.#model, elements, this.#properties),
			new Splice(this.#model, elements, this.#properties, this.#propertyType)
		];
	}

	#bindElements(element, parentModel, name) {

		if (!this.#boundElements.contains(element)) {

			this.#boundElements.add(element.toArrayElement(this.#model.length));
		}

		const arrayElement = this.#boundElements.getElementEqualTo(element);
		const value = parentModel[name];

		for (let i = 0; i < this.#properties.length; i++) {

			this.#properties[i].applyBinding(arrayElement.getChildAtIndex(i), value);
		}
	}

	removeBinding() {

		for (let i = 0; i < this.#methods.length; i++) {

			this.#methods[i].unbind();
		}

		this.#methods = [];

		const elements = this.#boundElements.empty();

		this.#resetElements(elements);
	}

	#resetElements(elements) {

		for (let i = 0; i < elements.length; i++) {

			elements[i].reset();
		}
	}
}

export default ArrayBinding;
