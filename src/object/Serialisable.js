function Serialisable(model) {

	if (!model.toJSON) {

		model.toJSON = function() { return toJSON(model); };
	}
}

function toJSON(model) {

	let json = {};

	if (model instanceof Array) {

		json = [];
	}

	for (const key in model) {

		const property = model[key];

		if (property &&
			property.toJSON &&
			typeof(property) === "object" &&
			(!property.applyBinding || property instanceof Array)) {

			json[key] = property.toJSON();
		}
		else if (property instanceof Array) {

			json[key] = toJSON(property);
		}

		if (!property ||
			(typeof(property) !== "object" &&
				typeof(property) !== "function")) {

			json[key] = property;
		}
	}

	return json;
}

export default Serialisable;
