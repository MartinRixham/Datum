import EventsBinding from "./binding/EventsBinding.js";
import CallbackBinder from "./CallbackBinder.js";

function Events(callbacks) {

	return new CallbackBinder(new EventsBinding(callbacks));
}

export default Events;
