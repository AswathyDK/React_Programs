import { useState } from "react";

function EmployeeEvent(){

    const[name,setName]=useState("");
    const[role,setRole]=useState("");

    function handleSubmit(e){
        e.preventDefault();
        <div>
            <h1>name:{e.name}</h1>
        </div>
        

    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Employee Name" value={name} onChange={(e)=>setName(e.target.value)}></input><br></br>
            <input type="text" placeholder="Enter Employee Name"value={(role)} onChange={(e)=>setRole(e.target.value)}></input><br></br>
            <button type="submit">Submit</button>
        </form>
    )
}
export default EmployeeEvent