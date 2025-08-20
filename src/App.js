import React, { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import EmployeeForm from "./components/EmployeeForm";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  const deleteEmployee = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  return (
    <div className="App">
      <nav className="navbar">Employee Directory</nav>
      
      <EmployeeForm onAdd={addEmployee} />
      
      <h2>Total Employees: {employees.length}</h2>

      <div className="employee-list">
        {employees.map((emp, index) => (
          <EmployeeCard
            key={index}
            name={emp.name}
            role={emp.role}
            image={emp.image}
            onDelete={() => deleteEmployee(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
