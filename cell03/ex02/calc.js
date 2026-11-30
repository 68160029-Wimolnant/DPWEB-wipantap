const form = document.getElementById("calculator");

function isPositiveInteger(value) {
	return /^[0-9]+$/.test(value);
}

form.addEventListener("submit", function (event) {
	event.preventDefault();

	const leftText = document.getElementById("left").value;
	const rightText = document.getElementById("right").value;
	const operator = document.getElementById("operator").value;

	if (!isPositiveInteger(leftText) || !isPositiveInteger(rightText)) {
		alert("Error :(");
		return;
	}

	const left = Number(leftText);
	const right = Number(rightText);

	if ((operator === "/" || operator === "%") && right === 0) {
		alert("It's over 9000!");
		return;
	}

	let result;
	if (operator === "+") {
		result = left + right;
	} else if (operator === "-") {
		result = left - right;
	} else if (operator === "*") {
		result = left * right;
	} else if (operator === "/") {
		result = left / right;
	} else if (operator === "%") {
		result = left % right;
	}

	alert(result);
	console.log(result);
});

setInterval(function () {
	alert("Please, use me...");
}, 30000);
