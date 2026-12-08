import ValueBinding from "./binding/ValueBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Value(value) {

	return new CallbackBinder(new ValueBinding(value));
}

export default Value;
