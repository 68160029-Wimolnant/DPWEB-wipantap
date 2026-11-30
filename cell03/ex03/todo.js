const list = document.getElementById("ft_list");
const newButton = document.getElementById("new");

function saveTodos() {
	const todos = [];
	const items = list.querySelectorAll("div");
	for (let i = 0; i < items.length; i++) {
		todos.push(items[i].textContent);
	}
	const value = encodeURIComponent(JSON.stringify(todos));
	document.cookie = "todos=" + value + "; max-age=31536000";
}

function addTodo(text) {
	const item = document.createElement("div");
	item.textContent = text;
	item.addEventListener("click", function () {
		if (confirm("Do you want to remove this TO DO?")) {
			item.remove();
			saveTodos();
		}
	});
	list.prepend(item);
}

function loadTodos() {
	const cookies = document.cookie.split("; ");
	for (let i = 0; i < cookies.length; i++) {
		if (cookies[i].startsWith("todos=")) {
			try {
				const todos = JSON.parse(decodeURIComponent(cookies[i].substring(6)));
				for (let j = todos.length - 1; j >= 0; j--) {
					addTodo(todos[j]);
				}
			} catch (error) {
				console.log("Could not read the saved list");
			}
		}
	}
}

newButton.addEventListener("click", function () {
	const text = prompt("New TO DO:");
	if (text !== null && text.trim() !== "") {
		addTodo(text.trim());
		saveTodos();
	}
});

loadTodos();
