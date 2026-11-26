const $ = id => document.getElementById(id);

const load = key =>
  JSON.parse(localStorage.getItem(key) || "[]");

const save = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

let tasks = load("mlt_tasks");
let habits = load("mlt_habits");
let expenses = load("mlt_expenses");

const today = new Date().toISOString().slice(0, 10);

$("today").textContent =
  new Date().toLocaleDateString();

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab, .panel")
      .forEach(el => el.classList.remove("active"));

    btn.classList.add("active");
    $(btn.dataset.target).classList.add("active");
  });
});

function renderTasks() {
  $("taskList").innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");

    if (task.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;

    check.addEventListener("change", () => {
      tasks[i].done = check.checked;
      save("mlt_tasks", tasks);
      refresh();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    const del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = () => {
      tasks.splice(i, 1);
      save("mlt_tasks", tasks);
      refresh();
    };

    li.append(check, span, del);
    $("taskList").append(li);
  });
}

function renderHabits() {
  $("habitList").innerHTML = "";

  habits.forEach((habit, i) => {
    const li = document.createElement("li");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = habit.lastDone === today;

    check.addEventListener("change", () => {
      habits[i].lastDone = check.checked ? today : "";
      save("mlt_habits", habits);
      refresh();
    });

    const span = document.createElement("span");
    span.textContent = habit.name;

    const del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = () => {
      habits.splice(i, 1);
      save("mlt_habits", habits);
      refresh();
    };

    li.append(check, span, del);
    $("habitList").append(li);
  });
}

function renderExpenses() {
  $("expenseList").innerHTML = "";

  expenses.forEach((expense, i) => {
    const li = document.createElement("li");

    const span = document.createElement("span");

    span.textContent =
      `${expense.title} - ${expense.category} - ₹${Number(expense.amount).toFixed(2)}`;

    const del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = () => {
      expenses.splice(i, 1);
      save("mlt_expenses", expenses);
      refresh();
    };

    li.append(span, del);
    $("expenseList").append(li);
  });
}

function refresh() {
  renderTasks();
  renderHabits();
  renderExpenses();

  $("taskCount").textContent = tasks.length;

  $("doneCount").textContent =
    tasks.filter(t => t.done).length;

  $("habitCount").textContent =
    habits.filter(h => h.lastDone === today).length;

  const total = expenses.reduce(
    (sum, e) => sum + Number(e.amount), 0
  );

  $("expenseTotal").textContent =
    "₹" + total.toFixed(2);

  $("overview").textContent =
    `You have ${tasks.filter(t => !t.done).length} pending tasks, ${habits.filter(h => h.lastDone === today).length} habits completed today and ₹${total.toFixed(2)} in expenses.`;
}

$("taskForm").addEventListener("submit", e => {
  e.preventDefault();

  tasks.push({
    text: $("taskInput").value.trim(),
    done: false
  });

  save("mlt_tasks", tasks);
  $("taskInput").value = "";
  refresh();
});

$("habitForm").addEventListener("submit", e => {
  e.preventDefault();

  habits.push({
    name: $("habitInput").value.trim(),
    lastDone: ""
  });

  save("mlt_habits", habits);
  $("habitInput").value = "";
  refresh();
});

$("expenseForm").addEventListener("submit", e => {
  e.preventDefault();

  expenses.push({
    title: $("expenseTitle").value.trim(),
    amount: Number($("expenseAmount").value),
    category: $("expenseCategory").value
  });

  save("mlt_expenses", expenses);

  $("expenseTitle").value = "";
  $("expenseAmount").value = "";

  refresh();
});

refresh();
