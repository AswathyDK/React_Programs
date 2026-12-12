import { useState } from "react";

function Employeelist(){
    const [employee,setEmployee]=useState([
        {id:1,name:"aswathy"},
        {id:2,name:"arjun"},

    ]) 
    function Employeedelete(id){
        setEmployee(
            employee.filter((emp)=>emp.id!==id)
        );
    }
    return(
        <div>
            <n1>Employee List</n1>
            {employee.map((emp)=>(
                <div key={emp.id}>
                    <h2>name: {emp.name}</h2>
                    <button onClick={()=>Employeedelete(emp.id)}>Delete</button>
                </div>
                
            ))}
        </div>
    )

}
export default Employeelist;