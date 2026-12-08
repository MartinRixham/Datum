import ClassesBinding from "./binding/ClassesBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Classes(callbacks) {

	return new CallbackBinder(new ClassesBinding(callbacks));
}

export default Classes;
