// Load messages from LocalStorage
let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

// Render messages
function renderMessages() {
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("message", msg.type);
    div.innerHTML = `
      ${msg.text}
      <span class="timestamp">${msg.time}</span>
    `;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight; // auto-scroll
}

// Send message
function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  const msg = {
    text,
    time: new Date().toLocaleTimeString(),
    type: "sent"
  };

  messages.push(msg);
  localStorage.setItem("chatMessages", JSON.stringify(messages));
  renderMessages();
  input.value = "";

  // Simulate receiving a reply after 1 second
  setTimeout(receiveMessage, 1000);
}

// Simulated received message
function receiveMessage() {
  const msg = {
    text: "This is a reply!",
    time: new Date().toLocaleTimeString(),
    type: "received"
  };

  messages.push(msg);
  localStorage.setItem("chatMessages", JSON.stringify(messages));
  renderMessages();
}

// Event listener
sendBtn.addEventListener("click", sendMessage);

// Initial render
renderMessages();

// mp-2
const dropArea = document.getElementById("drop-area");
const fileInfo = document.getElementById("file-info");
const preview = document.getElementById("preview");
const progressBar = document.getElementById("progress-bar");

// Prevent default behaviors
["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
  dropArea.addEventListener(eventName, e => e.preventDefault());
  dropArea.addEventListener(eventName, e => e.stopPropagation());
});

// Highlight drop area
["dragenter", "dragover"].forEach(eventName => {
  dropArea.addEventListener(eventName, () => dropArea.classList.add("highlight"));
});
["dragleave", "drop"].forEach(eventName => {
  dropArea.addEventListener(eventName, () => dropArea.classList.remove("highlight"));
});

// Handle dropped files
dropArea.addEventListener("drop", e => {
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

function handleFile(file) {
  // Display file info
  fileInfo.textContent = `File: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;

  // Preview if image
  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = e => {
      preview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    preview.src = "";
  }

  simulateUpload();
}

function simulateUpload() {
  progressBar.style.width = "0";
  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(interval);
      alert("Upload complete!");
    }
  }, 300);
}

// mp-4
const slides = document.querySelectorAll("#slides img");
const thumbnails = document.querySelectorAll("#thumbnails img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;
let slideInterval = setInterval(nextSlide, 3000); // auto slide every 3s

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    thumbnails[i].classList.toggle("active", i === index);
  });
  currentIndex = index;
}

// Next & Previous
function nextSlide() {
  let newIndex = (currentIndex + 1) % slides.length;
  showSlide(newIndex);
}
function prevSlide() {
  let newIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(newIndex);
}

// Thumbnail click
thumbnails.forEach(thumb => {
  thumb.addEventListener("click", () => {
    clearInterval(slideInterval); // stop auto when manually clicked
    showSlide(parseInt(thumb.dataset.index));
  });
});

// Button events
nextBtn.addEventListener("click", () => {
  clearInterval(slideInterval);
  nextSlide();
});
prevBtn.addEventListener("click", () => {
  clearInterval(slideInterval);
  prevSlide();
});

// Initialize
showSlide(currentIndex);

// mp-5
function calculateEMI() {
  const amount = parseFloat(document.getElementById("amount").value);
  const annualRate = parseFloat(document.getElementById("interest").value);
  const years = parseInt(document.getElementById("years").value);

  if (!amount || !annualRate || !years) {
    document.getElementById("result").innerText = "Please enter all values.";
    return;
  }

  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayable = emi * months;

  document.getElementById("result").innerHTML = `
    Monthly EMI: ₹${emi.toFixed(2)} <br>
    Total Payable Amount: ₹${totalPayable.toFixed(2)}
  `;
}

// mp-6
const body = document.body;
const toggleBtn = document.getElementById("toggle-btn");

// Load saved preference
const savedMode = localStorage.getItem("theme");
if (savedMode) {
  body.classList.add(savedMode);
} else {
  body.classList.add("light"); // default
}

// Toggle function
toggleBtn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.replace("dark", "light");
    localStorage.setItem("theme", "light");
  }
});

// mp-7
let students = JSON.parse(localStorage.getItem("students")) || [];
const tableBody = document.querySelector("#studentTable tbody");

// Render table
function renderTable(data = students) {
  tableBody.innerHTML = "";
  data.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.class}</td>
      <td>${student.grade}</td>
      <td>
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add student
function addStudent() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const studentClass = document.getElementById("class").value.trim();
  const grade = document.getElementById("grade").value.trim();

  if (!name || !age || !studentClass || !grade) {
    alert("Please fill all fields!");
    return;
  }

  students.push({ name, age, class: studentClass, grade });
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("class").value = "";
  document.getElementById("grade").value = "";
}

// Edit student
function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("class").value = student.class;
  document.getElementById("grade").value = student.grade;

  deleteStudent(index); // remove old record, will re-add updated
}

// Delete student
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

// Search student
function searchStudent() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = students.filter(s => s.name.toLowerCase().includes(query));
  renderTable(filtered);
}

// Initial render
renderTable();

// mp-8
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const tableBodys = document.querySelector("#taskTable tbody");

function renderTasks(data = tasks) {
  data.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  tableBodys.innerHTML = "";
  data.forEach((task, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="${task.completed ? 'completed' : ''}">${task.name}</td>
      <td>${task.category}</td>
      <td>${task.dueDate}</td>
      <td>
        <input type="checkbox" ${task.completed ? "checked" : ""} 
          onclick="toggleComplete(${index})">
      </td>
      <td>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    tableBodys.appendChild(row);
  });
}

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const category = document.getElementById("category").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!name || !dueDate) {
    alert("Please enter task name and due date!");
    return;
  }

  tasks.push({ name, category, dueDate, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();

  document.getElementById("taskName").value = "";
  document.getElementById("dueDate").value = "";
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById("taskName").value = task.name;
  document.getElementById("category").value = task.category;
  document.getElementById("dueDate").value = task.dueDate;

  deleteTask(index); 
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function filterTasks() {
  const filter = document.getElementById("filter").value;
  let filtered = tasks;

  if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  } else if (filter === "pending") {
    filtered = tasks.filter(t => !t.completed);
  }

  renderTasks(filtered);
}


renderTasks();

// mp-9
let books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 300, category: "Fiction" },
  { title: "A Brief History of Time", author: "Stephen Hawking", price: 500, category: "Science" },
  { title: "Sapiens", author: "Yuval Noah Harari", price: 450, category: "History" },
  { title: "Atomic Habits", author: "James Clear", price: 350, category: "Non-Fiction" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const tableBod = document.querySelector("#bookTable tbody");
const cartList = document.getElementById("cart");


function renderBooks(data = books) {
  tableBod.innerHTML = "";
  data.forEach((book, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>₹${book.price}</td>
      <td>${book.category}</td>
      <td><button onclick="addToCart(${index})">Add to Cart</button></td>
    `;
    tableBod.appendChild(row);
  });
}


function searchBooks() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)
  );
  renderBooks(filtered);
}

function filterBooks() {
  const category = document.getElementById("categoryFilter").value;
  const minPrice = parseFloat(document.getElementById("minPrice").value) || 0;
  const maxPrice = parseFloat(document.getElementById("maxPrice").value) || Infinity;

  const filtered = books.filter(b =>
    (category === "all" || b.category === category) &&
    b.price >= minPrice && b.price <= maxPrice
  );
  renderBooks(filtered);
}


function addToCart(index) {
  cart.push(books[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


function renderCart() {
  cartList.innerHTML = "";
  cart.forEach((item, i) => {
    const li = document.createElement("li");
    li.textContent = `${item.title} - ₹${item.price}`;
    cartList.appendChild(li);
  });
}

renderBooks();
renderCart();

// mp-10
let employees = JSON.parse(localStorage.getItem("employees")) || [];
const tableBo = document.querySelector("#employeeTable tbody");

function renderEmployees(data = employees) {
  tableBo.innerHTML = "";
  data.forEach((emp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.id}</td>
      <td>${emp.department}</td>
      <td>${emp.status}</td>
      <td>${emp.attendanceCount}</td>
      <td>
        <button onclick="markAttendance(${index}, 'Present')">Present</button>
        <button onclick="markAttendance(${index}, 'Absent')">Absent</button>
        <button onclick="deleteEmployee(${index})">Delete</button>
      </td>
    `;
    tableBo.appendChild(row);
  });
}

function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("id").value.trim();
  const department = document.getElementById("department").value.trim();

  if (!name || !id || !department) {
    alert("Please fill all fields!");
    return;
  }

  employees.push({ name, id, department, status: "Absent", attendanceCount: 0 });
  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();

  document.getElementById("name").value = "";
  document.getElementById("id").value = "";
  document.getElementById("department").value = "";
}

function markAttendance(index, status) {
  employees[index].status = status;
  if (status === "Present") employees[index].attendanceCount++;
  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();
}

function filterEmployees() {
  const dept = document.getElementById("deptFilter").value;
  const status = document.getElementById("statusFilter").value;

  let filtered = employees;
  if (dept !== "all") filtered = filtered.filter(e => e.department === dept);
  if (status !== "all") filtered = filtered.filter(e => e.status === status);

  renderEmployees(filtered);
}

function sortByName() {
  employees.sort((a, b) => a.name.localeCompare(b.name));
  renderEmployees();
}
function sortByAttendance() {
  employees.sort((a, b) => b.attendanceCount - a.attendanceCount);
  renderEmployees();
}

renderEmployees();

