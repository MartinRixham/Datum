import VisibleBinding from "./binding/VisibleBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Visible(visible) {

	return new CallbackBinder(new VisibleBinding(visible));
}

export default Visible;
