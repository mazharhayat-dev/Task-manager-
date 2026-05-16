// Step 1: Elements ko Select karna
const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");
const doneCount = document.querySelector("#done-count");

// Step 2: Tasks ko Save karne ke liye Array (Local Storage se uthayenge)
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Step 3: Tasks ko Screen par dikhane ka function
function renderTasks() {
    taskList.innerHTML = ""; // Purani list saaf karein
    let completedCount = 0;

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) {
            li.style.opacity = "0.5";
            li.style.textDecoration = "line-through";
            completedCount++;
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button onclick="toggleTask(${index})" class="done-btn">✓</button>
                <button onclick="deleteTask(${index})" class="delete-btn">×</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    // Stats update karein
    doneCount.innerText = completedCount;
    // Local Storage mein save karein
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Step 4: Naya Task Add karna
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text !== "") {
        tasks.push({ text: text, completed: false });
        taskInput.value = ""; // Input khali karein
        renderTasks();
    }
});

// Enter key se task add karna
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBtn.click();
});

// Step 5: Task ko Complete mark karna
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

// Step 6: Task Delete karna
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Page load hote hi tasks dikhayen
renderTasks();
