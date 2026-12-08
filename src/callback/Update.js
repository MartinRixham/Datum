import UpdateBinding from "./binding/UpdateBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Update(update) {

	return new CallbackBinder(new UpdateBinding(update));
}

export default Update;
