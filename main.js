const todoForm = document.querySelector(".todo-form");
const taskName = document.querySelector("#task-name");
const tasksList = document.querySelector("#task-list");

// Mảng lưu danh sách công việc. Step 2
const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

// Xử lý khi form submit
todoForm.onsubmit = (e) => {
    e.preventDefault();
    
    // Lấy ra công việc mới từ input
    const newTask = {
        name: taskName.value.trim(), //loại bỏ khoảng trắng thừa (đầu & cuối chuỗi)
        isCompleted: false,
    };

    //Không thêm công việc nếu để trống
    if (!newTask.name) {
        alert("Tên công việc không được để trống!");
        return;
    }

    //Check trùng tên
    const existTask = tasks.find((task) => task.name === newTask.name);

    if (existTask) {
        alert(`Tên công việc ${newTask.name} đã tồn tại!`);
        return;
    }
    
    // Thêm công việc mới vào danh sách tasks
    tasks.unshift(newTask);

    //Lưu lại. Step 1
    localStorage.setItem("tasks", JSON.stringify(tasks));

    //Step 4
    // Render tasks ra UI
    renderTasks();

    // Clear input
    taskName.value = "";
};

//Step 3
function renderTasks() {
    //Kiểm tra để hiển thị danh sách trống
    if (!tasks.length) {
        tasksList.innerHTML = `<li>Danh sách trống</li>`;
        return; // Thoát hàm
    }

    // Có dữ liệu "task" thì render
    const html = tasks
        .map((task) => {
            return `<li class="task-item">
                    <span class="task-title">${task.name}</span>
                    <div class="task-action">
                        <button class="task-btn edit">Edit</button>
                        <button class="task-btn done">Mark as done</button>
                        <button class="task-btn delete">Delete</button>
                    </div>
                </li>`;   
        })
        .join("");

    tasksList.innerHTML = html;
}

//Render lần đầu khi mới tải trang Step 5
renderTasks();

