function openTab(id) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

/* NOTES SYSTEM */
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentNote = null;

const notesList = document.getElementById("notesList");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");

function renderNotes() {
    notesList.innerHTML = "";
    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note-item";
        div.textContent = note.title || "بدون عنوان";
        div.onclick = () => loadNote(index);
        notesList.appendChild(div);
    });
}
renderNotes();

function loadNote(index) {
    currentNote = index;
    noteTitle.value = notes[index].title;
    noteContent.value = notes[index].content;
}

function saveNote() {
    if (currentNote === null) {
        notes.push({ title: noteTitle.value, content: noteContent.value });
        currentNote = notes.length - 1;
    } else {
        notes[currentNote] = { title: noteTitle.value, content: noteContent.value };
    }
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
}

function newNote() {
    currentNote = null;
    noteTitle.value = "";
    noteContent.value = "";
}

function deleteNote() {
    if (currentNote !== null) {
        notes.splice(currentNote, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        newNote();
        renderNotes();
    }
}

/* TODO */
let todos = JSON.parse(localStorage.getItem("simpleTodos")) || [];

function addTodo() {
  const input = document.getElementById("todoText");
  if (!input.value) return;

  todos.push({ text: input.value, done: false });
  input.value = "";
  saveTodos();
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  saveTodos();
}

function saveTodos() {
  localStorage.setItem("simpleTodos", JSON.stringify(todos));
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = `todo-item ${t.done ? "done" : ""}`;
    li.innerHTML = `
      <div class="check"></div>
      <span>${t.text}</span>
    `;
    li.onclick = () => toggleTodo(i);
    list.appendChild(li);
  });
}

renderTodos();



/* TABLES */
let tables = JSON.parse(localStorage.getItem("tables")) || [];

function saveTables() {
  localStorage.setItem("tables", JSON.stringify(tables));
}

/* إنشاء جدول */
function createTable() {
  const name = tableName.value;
  const cols = parseInt(tableCols.value);
  if (!name || !cols) return;

  const headers = [];
  for (let i = 0; i < cols; i++) {
    headers.push(`عمود ${i + 1}`);
  }

  tables.push({
    name,
    headers,
    rows: []
  });

  saveTables();
  renderTables();
}

/* عرض الجداول */
function renderTables() {
  tablesArea.innerHTML = "";

  tables.forEach((table, tIndex) => {
    const box = document.createElement("div");
    box.className = "table-box";

    let headHTML = "<tr>";
    table.headers.forEach((h, hIndex) => {
      headHTML += `<th contenteditable
        oninput="editHeader(${tIndex},${hIndex},this.innerText)">
        ${h}
      </th>`;
    });
    headHTML += "</tr>";

    let rowsHTML = "";
    table.rows.forEach((row, rIndex) => {
      rowsHTML += "<tr>";
      row.forEach((cell, cIndex) => {
        rowsHTML += `
          <td contenteditable
            oninput="editCell(${tIndex},${rIndex},${cIndex},this.innerText)">
            ${cell}
          </td>`;
      });
      rowsHTML += "</tr>";
    });

    box.innerHTML = `
      <div class="table-header">
        <h3>${table.name}</h3>
        <button onclick="deleteTable(${tIndex})">🗑</button>
      </div>

      <table>
        <thead>${headHTML}</thead>
        <tbody>${rowsHTML}</tbody>
      </table>

      <button onclick="addRow(${tIndex})">➕ إضافة صف</button>
    `;

    tablesArea.appendChild(box);
  });
}

/* إضافة صف */
function addRow(index) {
  const cols = tables[index].headers.length;
  tables[index].rows.push(new Array(cols).fill(""));
  saveTables();
  renderTables();
}

/* تعديل */
function editHeader(t, h, value) {
  tables[t].headers[h] = value;
  saveTables();
}

function editCell(t, r, c, value) {
  tables[t].rows[r][c] = value;
  saveTables();
}

/* حذف جدول */
function deleteTable(index) {
  tables.splice(index, 1);
  saveTables();
  renderTables();
}

/* تحميل تلقائي */
renderTables();


