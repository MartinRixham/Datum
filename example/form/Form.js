import Datum from "../../src/tracking/Datum.js";
import Binding from "../../src/callback/Binding.js";
import Text from "../../src/callback/Text.js";
import Value from "../../src/callback/Value.js";
import Click from "../../src/callback/Click.js";
import BindingRoot from "../../src/root/BindingRoot.js";

function Form() {

	const firstQuestion = new Datum("answer");
	const secondQuestion = new Datum("another answer");
	const newQuestion = new Datum("");

	this.date = new DatePicker();

	this.firstQuestion =
		new Binding({

			value: firstQuestion,
			text: firstQuestion
		});

	this.secondQuestion =
		new Binding({

			value: secondQuestion,
			text: secondQuestion
		});

	this.yesnos =
		[
			new YesNoQuestion("Is this the first question?"),
			new YesNoQuestion("Is this the second question?")
		];

	this.hideDate =
		new Binding({

			click: function() {

				if (this.date) {

					this.date = null;
				}
				else {

					this.date = new DatePicker();
				}
			},
			text: function() {

				if (this.date) {

					return "Hide";
				}
				else {

					return "Show";
				}
			}
		});

	this.newQuestion = new Value(newQuestion);

	this.addQuestion =
		new Click(function() {

			this.yesnos.push(new YesNoQuestion(newQuestion() + "?"));
			newQuestion("");
		});

	this.sort =
		new Click(function() {

			this.yesnos.sort(function(a, b) {

				return a.compareTo(b);
			});
		});

	this.go =
		new Click(function() {

			const request = new XMLHttpRequest();

			request.open("GET", "readonly.html");
			request.onload = function() {

				document.body.innerHTML = request.responseText;
			};
			request.send();
		});

	function DatePicker() {

		const date = new Date();
		const day = new Datum(date.getDate());
		const month = new Datum(date.getMonth() + 1);
		const year = new Datum(date.getFullYear());

		this.day =
			new Binding({

				value: day,
				text: day
			});

		this.month =
			new Binding({

				value: month,
				text: month
			});

		this.year =
			new Binding({

				value: year,
				text: year
			});
	}

	const getNumber = (function(yesnos) {

		return function(item) {

			return yesnos.indexOf(item) + 1 + ".";
		};
	})(this.yesnos);

	function YesNoQuestion(question) {

		question = new Datum(question);
		const answer = new Datum("no answer given");

		this.number =
			new Text(function() {

				return getNumber(this);
			});

		this.question = new Text(question);

		this.yesno =
			new Binding({

				value: function(value, element) {

					if (value) {

						answer(value);
					}

					return element.value;
				},
				text: answer
			});

		this.compareTo = function(other) {

			return -other.compareQuestion(question());
		};

		this.compareQuestion = function(otherQuestion) {

			const language = window.navigator.language;
			const options = { sensitivity: "base" };

			return question().localeCompare(otherQuestion, language, options);
		};
	}
}

new BindingRoot(new Form());
