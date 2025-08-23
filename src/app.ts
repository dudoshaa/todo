const input = document.querySelector(".todo__search") as HTMLInputElement;
const todoList = document.querySelector(".todo__list") as HTMLUListElement;
const todoCount = document.querySelector(
  ".todo__nav p"
) as HTMLParagraphElement;
const clearBtn = document.querySelector(".todo__clear") as HTMLParagraphElement;
const pages = document.querySelectorAll<HTMLParagraphElement>(".todo__pages p");
const toggleBtn = document.getElementById("themeToggle") as HTMLImageElement;
const body = document.body;

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};
let todos: Todo[] = [];
let filter: "all" | "active" | "completed" = "all";
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.src = body.classList.contains("dark")
    ? "./src/images/icon-sun.svg"
    : "./src/images/icon-moon.svg";
});

pages.forEach((page) => {
  page.addEventListener("click", () => {
    pages.forEach((p) => (p.style.color = ""));
    page.style.color = "#3a7cfd";

    const text = page.textContent?.trim().toLowerCase();
    if (text === "all" || text === "active" || text === "completed") {
      filter = text as "all" | "active" | "completed";
    }

    render();
  });
});

function render() {
  todoList.innerHTML = "";

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo__item";

    const div = document.createElement("div");
    div.className = "todo__item-body";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";
    checkbox.checked = todo.completed;

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = todo.completed
      ? "todo__item__complited-title"
      : "todo__item-title";

    const button = document.createElement("button");
    button.classList.add("todo__delete");

    button.addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== todo.id);
      render();
    });

    checkbox.addEventListener("change", () => {
      const targetTodo = todos.find((t) => t.id === todo.id);
      if (targetTodo) targetTodo.completed = checkbox.checked;
      render();
    });

    div.appendChild(checkbox);
    div.appendChild(span);
    div.appendChild(button);
    li.appendChild(div);
    todoList.appendChild(li);
  });

  todoCount.textContent = `${
    todos.filter((t) => !t.completed).length
  } items left`;
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  const newTodo: Todo = {
    id: Date.now(),
    text,
    completed: false,
  };
  todos.push(newTodo);
  input.value = "";
  render();
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

const initialItems = document.querySelectorAll<HTMLLIElement>(".todo__item");

clearBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  render();
});

initialItems.forEach((li) => {
  const span = li.querySelector<HTMLSpanElement>("span")!;
  const checkbox = li.querySelector<HTMLInputElement>(
    'input[type="checkbox"]'
  )!;
  todos.push({
    id: Date.now() + Math.random(),
    text: span.textContent || "",
    completed: checkbox.checked,
  });
});

todoList.innerHTML = "";

render();
