const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
const minSize = 200;
const maxSize = 420;
let size = minSize;
let colorIndex = 0;

function updateBalloon() {
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", function () {
	size += 10;
	if (size > maxSize) {
		size = minSize;
	}
	colorIndex = (colorIndex + 1) % colors.length;
	updateBalloon();
});

balloon.addEventListener("mouseleave", function () {
	size -= 5;
	if (size < minSize) {
		size = minSize;
	}
	colorIndex = (colorIndex - 1 + colors.length) % colors.length;
	updateBalloon();
});
