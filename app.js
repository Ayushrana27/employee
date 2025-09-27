// employeeManager.js
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let employees = [];

// Show menu
function showMenu() {
  console.log("\n===== Employee Manager =====");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Remove Employee by ID");
  console.log("4. Exit");
  rl.question("Choose an option: ", handleMenu);
}

// Handle menu options
function handleMenu(option) {
  switch (option.trim()) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      removeEmployee();
      break;
    case "4":
      console.log("Exiting... Goodbye!");
      rl.close();
      break;
    default:
      console.log("Invalid option, try again.");
      showMenu();
  }
}

// Add employee
function addEmployee() {
  rl.question("Enter Employee ID: ", (id) => {
    if (employees.some((emp) => emp.id === id)) {
      console.log("❌ Employee ID already exists!");
      return showMenu();
    }
    rl.question("Enter Employee Name: ", (name) => {
      employees.push({ id, name });
      console.log(`✅ Employee added: { ID: ${id}, Name: ${name} }`);
      showMenu();
    });
  });
}

// List employees
function listEmployees() {
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    console.log("\nEmployee List:");
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. ID: ${emp.id}, Name: ${emp.name}`);
    });
  }
  showMenu();
}

// Remove employee
function removeEmployee() {
  rl.question("Enter Employee ID to remove: ", (id) => {
    const index = employees.findIndex((emp) => emp.id === id);
    if (index === -1) {
      console.log("❌ Employee not found!");
    } else {
      const removed = employees.splice(index, 1);
      console.log(`✅ Removed Employee: { ID: ${removed[0].id}, Name: ${removed[0].name} }`);
    }
    showMenu();
  });
}

// Start the app
showMenu();
