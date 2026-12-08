import InitBinding from "./binding/InitBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Init(init) {

	return new CallbackBinder(new InitBinding(init));
}

export default Init;
