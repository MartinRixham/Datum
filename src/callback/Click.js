import EventsBinding from "./binding/EventsBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Click(click) {

	return new CallbackBinder(new EventsBinding({ click: click }));
}

export default Click;
