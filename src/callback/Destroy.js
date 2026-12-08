import DestroyBinding from "./binding/DestroyBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Destroy(destroy) {

	return new CallbackBinder(new DestroyBinding(destroy));
}

export default Destroy;
