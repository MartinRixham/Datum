import Elements from "../element/Elements.js";
import Registry from "./Registry.js";

function Datum(datum) {

	const properties = {

		datum: datum,
		dependants: new Elements(),
		registry: new Registry()
	};

	function provider(value) {

		if (isNotValue(value)) {

			return get.call(properties);
		}
		else {

			set.call(properties, value);
		}
	}

	return provider;
}

function isNotValue(value) {

	return typeof value === "undefined" || isNode(value);
}

function isNode(value) {

	return value != null &&
		typeof value == "object" &&
		typeof value.nodeType == "number" &&
		typeof value.nodeName == "string";
}

function get() {

	const self = this;

	this.registry.registerUpdaterAssigner(function(dependant) {

		self.dependants.add(dependant);
	});

	return this.datum;
}

function set(value) {

	this.datum = value;

	this.dependants.removeOld();
	updateDependants.call(this, value);
}

function updateDependants(value) {

	const dependantArray = this.dependants.get();

	for (let i = 0; i < dependantArray.length; i++) {

		dependantArray[i].call(value);
	}
}

export default Datum;
