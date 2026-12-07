function Empexample(){
    const Employee=[
        {id:1,name:"Anu",role:"Developer",experience:1},
        {id:2,name:"Arun",role:"Tester",experience:2},
        {id:3,name:"John",role:"Developer",experience:1},
        {id:4,name:"Arjun",role:"UI/UX Developer",experience:2},
        {id:5,name:"Aswathy",role:"Developer",experience:3},
    ]
    return(
        <div>
            <h1>Employees</h1>
            {Employee.map((emp)=>
            <h1 key={emp.id}>
                {emp.name}
                {emp.role}
                {emp.experience}
            </h1>)}

            <div>
                <h1>Filter</h1>
                {Employee
    .filter((emp) => emp.role === "Developer" && emp.experience > 1)
    .map((emp) => (
        <h2 key={emp.id}>{emp.name}</h2>
    ))}
            </div>
        </div>
    )
}
export default Empexample;