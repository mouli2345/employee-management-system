const API_BASE = window.API_BASE || "http://localhost:8080/employees";

const form = document.getElementById("employeeForm");
const employeeIdInput = document.getElementById("employeeId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const tableBody = document.getElementById("employeeTableBody");
const alertBox = document.getElementById("alertBox");

function showAlert(message, type = "success") {
  alertBox.textContent = message;
  alertBox.className = `alert ${type}`;
  setTimeout(() => {
    alertBox.className = "alert hidden";
  }, 3000);
}

function clearErrors() {
  ["name", "email", "department", "salary"].forEach((field) => {
    document.getElementById(`${field}Error`).textContent = "";
  });
}

function validateForm() {
  clearErrors();
  let isValid = true;

  if (!nameInput.value.trim()) {
    document.getElementById("nameError").textContent = "Name is required.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    document.getElementById("emailError").textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    isValid = false;
  }

  if (!departmentInput.value.trim()) {
    document.getElementById("departmentError").textContent = "Department is required.";
    isValid = false;
  }

  const salaryValue = Number(salaryInput.value);
  if (!salaryInput.value || Number.isNaN(salaryValue) || salaryValue <= 0) {
    document.getElementById("salaryError").textContent = "Salary must be greater than 0.";
    isValid = false;
  }

  return isValid;
}

function resetForm() {
  form.reset();
  employeeIdInput.value = "";
  clearErrors();
  submitBtn.textContent = "Add Employee";
}

function fillFormForEdit(employee) {
  employeeIdInput.value = employee.id;
  nameInput.value = employee.name;
  emailInput.value = employee.email;
  departmentInput.value = employee.department;
  salaryInput.value = employee.salary;
  submitBtn.textContent = "Update Employee";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTable(employees) {
  tableBody.innerHTML = "";

  if (!employees.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6">No employees found.</td>
      </tr>`;
    return;
  }

  employees.forEach((employee) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${employee.id}</td>
      <td>${employee.name}</td>
      <td>${employee.email}</td>
      <td>${employee.department}</td>
      <td>${employee.salary}</td>
      <td>
        <div class="actions">
          <button class="action-btn edit" data-action="edit" data-id="${employee.id}">Edit</button>
          <button class="action-btn delete" data-action="delete" data-id="${employee.id}">Delete</button>
        </div>
      </td>`;
    tableBody.appendChild(tr);
  });
}

async function fetchEmployees() {
  try {
    const response = await fetch(API_BASE);
    if (!response.ok) {
      throw new Error("Failed to fetch employees.");
    }
    const employees = await response.json();
    renderTable(employees);
  } catch (error) {
    showAlert(error.message, "error");
  }
}

async function createEmployee(payload) {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error("Unable to add employee.");
  }
}

async function updateEmployee(id, payload) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error("Unable to update employee.");
  }
}

async function deleteEmployee(id) {
  const response = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("Unable to delete employee.");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    department: departmentInput.value.trim(),
    salary: Number(salaryInput.value)
  };

  const employeeId = employeeIdInput.value;

  try {
    if (employeeId) {
      await updateEmployee(employeeId, payload);
      showAlert("Employee updated successfully.");
    } else {
      await createEmployee(payload);
      showAlert("Employee added successfully.");
    }
    resetForm();
    fetchEmployees();
  } catch (error) {
    showAlert(error.message, "error");
  }
});

tableBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  if (!id || !action) return;

  if (action === "edit") {
    const row = button.closest("tr");
    fillFormForEdit({
      id,
      name: row.children[1].textContent,
      email: row.children[2].textContent,
      department: row.children[3].textContent,
      salary: row.children[4].textContent
    });
    return;
  }

  if (action === "delete") {
    const confirmed = window.confirm("Are you sure you want to delete this employee?");
    if (!confirmed) return;

    try {
      await deleteEmployee(id);
      showAlert("Employee deleted successfully.");
      fetchEmployees();
    } catch (error) {
      showAlert(error.message, "error");
    }
  }
});

resetBtn.addEventListener("click", resetForm);

fetchEmployees();
