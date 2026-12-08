import TextBinding from "./binding/TextBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Text(text) {

	return new CallbackBinder(new TextBinding(text));
}

export default Text;
