$(function () {
	const $balloon = $("#balloon");
	const colors = ["red", "green", "blue"];
	const minSize = 200;
	const maxSize = 420;
	let size = minSize;
	let colorIndex = 0;

	function updateBalloon() {
		$balloon.css({
			"width": size + "px",
			"height": size + "px",
			"background-color": colors[colorIndex]
		});
	}

	$balloon.on("click", function () {
		size += 10;
		if (size > maxSize) {
			size = minSize;
		}
		colorIndex = (colorIndex + 1) % colors.length;
		updateBalloon();
	});

	$balloon.on("mouseleave", function () {
		size -= 5;
		if (size < minSize) {
			size = minSize;
		}
		colorIndex = (colorIndex - 1 + colors.length) % colors.length;
		updateBalloon();
	});
});
