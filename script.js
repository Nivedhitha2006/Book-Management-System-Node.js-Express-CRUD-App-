let editIndex = null; // to track which row is being edited

// FORM SUBMIT
document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  if (editIndex === null) {
    // ADD NEW
    await fetch("/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } else {
    // UPDATE EXISTING
    await fetch("/update/" + editIndex, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    editIndex = null;
    document.querySelector(".btn").textContent = "Add Book"; // switch back to Add
  }

  e.target.reset();
  loadBooks();
});

// LOAD ALL BOOKS
async function loadBooks() {
  const res = await fetch("/list");
  const books = await res.json();
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  books.forEach((b, i) => {
    tbody.innerHTML += `
    <tr>
      <td>${b.bookId}</td>
      <td>${b.bookName}</td>
      <td>${b.author}</td>
      <td>${b.publishDate}</td>
      <td>${b.studentName}</td>
      <td>${b.issueDate}</td>
      <td>${b.renewalDate}</td>
      <td>${b.dueDate}</td>
      <td>${b.dueAmount}</td>
      <td>${b.status}</td>
      <td class="actions">
        <button onclick="editBook(${i})">Edit</button>
        <button onclick="del(${i})">Delete</button>
      </td>
    </tr>`;
  });
}

// DELETE BOOK
async function del(i) {
  await fetch("/delete/" + i, { method: "DELETE" });
  loadBooks();
}

// EDIT BOOK
async function editBook(i) {
  const res = await fetch("/list");
  const books = await res.json();
  const b = books[i];

  // FILL FORM WITH EXISTING VALUES
  document.querySelector("[name='bookId']").value = b.bookId;
  document.querySelector("[name='bookName']").value = b.bookName;
  document.querySelector("[name='author']").value = b.author;
  document.querySelector("[name='publishDate']").value = b.publishDate;
  document.querySelector("[name='studentName']").value = b.studentName;
  document.querySelector("[name='issueDate']").value = b.issueDate;
  document.querySelector("[name='renewalDate']").value = b.renewalDate;
  document.querySelector("[name='dueDate']").value = b.dueDate;
  document.querySelector("[name='dueAmount']").value = b.dueAmount;
  document.querySelector("[name='status']").value = b.status;

  editIndex = i;
  document.querySelector(".btn").textContent = "Update Book"; // change button text
}

// INITIAL LOAD
loadBooks();
