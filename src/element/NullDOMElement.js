class NullDOMElement {

	isInScope() {

		return true;
	}

	removedFromDocument() {

		return true;
	}

	getMatchingElements() {

		return [];
	}

	createRebinder() {}

	rebind() {}

	callBindingCallback() {}

	equals(other) {

		return other instanceof NullDOMElement;
	}

	hasEqual() {

		return false;
	}

	get() {

		return null;
	}
}

export default NullDOMElement;
