
import { useState } from "react";

function EmployeeList() {

    const [employees, setEmployees] = useState([
        { id: 1, name: "Anu" },
        { id: 2, name: "Arun" },
        { id: 3, name: "John" }
    ]);

    const [name, setName] = useState("");

    function addEmployee() {
        if (name.trim() === "") {
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: name
        };

        setEmployees([...employees, newEmployee]);
        setName("");
    }

    return (
        <div>
            <h1>Employee List</h1>

            <input
                type="text"
                placeholder="Enter employee name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={addEmployee}>
                Add Employee
            </button>

            {employees.map((emp) => (
                <h3 key={emp.id}>{emp.name}</h3>
            ))}
        </div>
    );
}

export default EmployeeList;
