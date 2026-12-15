import Datum from "../tracking/Datum.js";
import ObjectBinding from "../object/ObjectBinding.js";
import ArrayBinding from "../array/ArrayBinding.js";

class PropertyType {

	#createViewModelCallback;

	constructor(createViewModel) {

		this.#createViewModelCallback = createViewModel;
	}

	injectProperty(property, model, key) {

		const datum = new Datum(property);

		Object.defineProperty(model, key, {

			get: function() {

				return datum();
			},
			set: function(value) {

				datum(value);
			}
		});
	}

	createViewModel(model) {

		return this.#createViewModelCallback(model);
	}

	createObjectBinding(scope) {

		return new ObjectBinding(scope);
	}

	createArrayBinding(model) {

		return new ArrayBinding(model, this);
	}
}

export default PropertyType;
